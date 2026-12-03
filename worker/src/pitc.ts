/**
 * PITC (bill.pitc.com.pk) form handling.
 *
 * Every PITC DISCO serves the same ASP.NET WebForms bill page:
 *   GET  https://bill.pitc.com.pk/<id>bill
 *     -> form with __VIEWSTATE / __VIEWSTATEGENERATOR / __EVENTVALIDATION /
 *        __RequestVerificationToken + a CAPTCHA image
 *        (CaptchaImageHandler.ashx?t=<token>)
 *   POST https://bill.pitc.com.pk/<id>bill
 *     (ref + captcha + all tokens + session cookies)
 *     -> 302 to /<id>bill/general?refno=<ref> with the full bill HTML.
 *
 * The CAPTCHA is never solved or bypassed here: the Worker only carries the
 * official form, its tokens and its captcha image to the visitor, who reads
 * the 6 characters and types them in. The captcha still stands — it is just
 * presented on our site instead of PITC's page.
 */

export const PITC_DISCOS: Record<string, string> = {
  iesco: 'iescobill',
  lesco: 'lescobill',
  mepco: 'mepcobill',
  fesco: 'fescobill',
  gepco: 'gepcobill',
  pesco: 'pescobill',
  hesco: 'hescobill',
  hazeco: 'hazecobill',
  sepco: 'sepcobill',
  qesco: 'qescobill',
  tesco: 'tescobill',
};

export interface PitcForm {
  viewState: string;
  viewStateGenerator: string;
  eventValidation: string;
  requestToken: string;
  captchaToken: string;
}

function hiddenInputValue(html: string, name: string): string | null {
  const tag = new RegExp(`<input[^>]*name="${name}"[^>]*>`, 'i').exec(html);
  if (!tag) return null;
  const value = /value="([^"]*)"/i.exec(tag[0]) ?? /value='([^']*)'/i.exec(tag[0]);
  return value ? value[1] : null;
}

/** Parse the ASP.NET tokens + captcha token out of a PITC form page. */
export function parsePitcForm(html: string): PitcForm | null {
  const viewState = hiddenInputValue(html, '__VIEWSTATE');
  const viewStateGenerator = hiddenInputValue(html, '__VIEWSTATEGENERATOR');
  const eventValidation = hiddenInputValue(html, '__EVENTVALIDATION');
  const requestToken = hiddenInputValue(html, '__RequestVerificationToken');
  const captcha = /CaptchaImageHandler\.ashx\?t=([A-Za-z0-9]+)/i.exec(html);
  if (!viewState || !viewStateGenerator || !eventValidation || !requestToken || !captcha) {
    return null;
  }
  return {
    viewState,
    viewStateGenerator,
    eventValidation,
    requestToken,
    captchaToken: captcha[1],
  };
}

/**
 * Collect cookies from a fetch response into a `Cookie:` header value.
 * Prefers Headers.getSetCookie() (Workers runtime); falls back to parsing
 * the combined `set-cookie` header. Only name=value pairs are kept —
 * attributes (Path, HttpOnly, Expires) are dropped.
 */
export function collectCookies(headers: Headers): string {
  const pairs: string[] = [];
  const getSetCookie = (
    headers as unknown as { getSetCookie?: () => string[] }
  ).getSetCookie;
  let raw: string[] = [];
  if (typeof getSetCookie === 'function') {
    raw = getSetCookie.call(headers);
  } else {
    const combined = headers.get('set-cookie');
    if (combined) {
      // Combined set-cookie headers are comma-joined; a cookie boundary is
      // a comma followed by a token that contains '=' before any ';'.
      raw = combined.split(/,(?=[^;,]+=[^;,]+)/);
    }
  }
  for (const entry of raw) {
    const pair = entry.split(';', 1)[0].trim();
    if (pair.includes('=')) pairs.push(pair);
  }
  return pairs.join('; ');
}

/** Merge two `Cookie:` header values, later pairs winning on name clash. */
export function mergeCookies(existing: string, extra: string): string {
  const map = new Map<string, string>();
  for (const pair of `${existing}; ${extra}`.split(';')) {
    const trimmed = pair.trim();
    if (!trimmed.includes('=')) continue;
    const eq = trimmed.indexOf('=');
    map.set(trimmed.slice(0, eq).trim(), trimmed.slice(eq + 1).trim());
  }
  return [...map.entries()].map(([k, v]) => `${k}=${v}`).join('; ');
}

const BROWSER_UA =
  'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Hedged GET: start attempt 1; if no response after `hedgeAfterMs`, start
 * attempt 2 WITHOUT cancelling attempt 1. The first OK response wins and
 * only the loser is aborted — the winner's body is never aborted. Safe
 * here because each PITC form GET is an independent session (its own
 * cookies and tokens); the loser's cookies are simply never used.
 */
async function hedgedGet(
  url: string,
  init: RequestInit,
  hedgeAfterMs: number,
  timeoutMs: number,
  deadlineMs: number,
): Promise<Response | null> {
  const attempts: { ctrl: AbortController; p: Promise<Response> }[] = [];
  const launch = () => {
    const budget = Math.min(timeoutMs, deadlineMs - Date.now());
    if (budget <= 300) return;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), budget);
    const p = fetch(url, { ...init, signal: ctrl.signal })
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r;
      })
      .finally(() => clearTimeout(timer));
    attempts.push({ ctrl, p });
  };
  launch();
  const hedgeTimer = setTimeout(launch, hedgeAfterMs);
  try {
    const winner = await Promise.any(
      [0, 1].map(
        (i) =>
          new Promise<{ r: Response; i: number }>((resolve, reject) => {
            const wait = () => {
              const a = attempts[i];
              if (a) a.p.then((r) => resolve({ r, i }), reject);
              else if (Date.now() < deadlineMs) setTimeout(wait, 50);
              else reject(new Error('deadline'));
            };
            wait();
          }),
      ),
    );
    attempts.forEach((a, i) => {
      if (i !== winner.i) a.ctrl.abort();
    });
    return winner.r;
  } catch {
    return null;
  } finally {
    clearTimeout(hedgeTimer);
  }
}

/**
 * One fetch attempt with a per-attempt timeout. Returns the response on
 * any HTTP status (callers decide what is retryable), or null when the
 * request threw (timeout / connection failure) or the deadline is spent.
 */
async function fetchOnce(
  url: string,
  init: RequestInit,
  timeoutMs: number,
  deadlineMs: number,
): Promise<Response | null> {
  const remaining = deadlineMs - Date.now();
  if (remaining <= 300) return null;
  try {
    return await fetch(url, {
      ...init,
      signal: AbortSignal.timeout(Math.min(timeoutMs, remaining)),
    });
  } catch {
    return null;
  }
}

/** GET the PITC form page for a DISCO; returns its HTML + session cookies. */
export async function fetchPitcForm(
  origin: string,
  pitcId: string,
  deadlineMs: number,
): Promise<{ html: string; cookies: string } | null> {
  // Hedged: a second attempt starts at 2.5 s if the first is still quiet;
  // first OK response wins. Per-attempt timeout 7 s.
  const res = await hedgedGet(
    `${origin}/${pitcId}`,
    { headers: { 'User-Agent': BROWSER_UA, Accept: 'text/html' } },
    2500,
    7000,
    deadlineMs,
  );
  if (!res || !res.ok) return null;
  return { html: await res.text(), cookies: collectCookies(res.headers) };
}

/** GET the PITC captcha image bytes for a form session. */
export async function fetchPitcCaptcha(
  origin: string,
  pitcId: string,
  captchaToken: string,
  cookies: string,
  deadlineMs: number,
): Promise<ArrayBuffer | null> {
  // Deliberately NOT hedged and never two at once: PITC may regenerate the
  // captcha text per request, so a parallel second request could desync the
  // image from this session. One attempt, 5 s timeout, one sequential
  // retry after a short 250 ms pause.
  const init: RequestInit = {
    headers: {
      'User-Agent': BROWSER_UA,
      Accept: 'image/*',
      Cookie: cookies,
      Referer: `${origin}/${pitcId}`,
    },
  };
  const url = `${origin}/CaptchaImageHandler.ashx?t=${encodeURIComponent(captchaToken)}`;
  let res = await fetchOnce(url, init, 5000, deadlineMs);
  if (!res || !res.ok) {
    await sleep(250);
    res = await fetchOnce(url, init, 5000, deadlineMs);
  }
  if (!res || !res.ok) return null;
  return res.arrayBuffer();
}

/**
 * POST ref + captcha to PITC. Returns the final bill-page HTML on success,
 * or null when PITC could not be reached at all. No hedging: the POST is a
 * single submission. Retried once, and only if the first attempt threw
 * before any response arrived; a non-OK response is a failure, not a
 * retry trigger.
 */
export async function postPitcBill(
  origin: string,
  pitcId: string,
  form: PitcForm,
  ref: string,
  captcha: string,
  cookies: string,
  deadlineMs: number,
): Promise<{ html: string; finalUrl: string } | null> {
  const body = new URLSearchParams({
    __VIEWSTATE: form.viewState,
    __VIEWSTATEGENERATOR: form.viewStateGenerator,
    __EVENTVALIDATION: form.eventValidation,
    __RequestVerificationToken: form.requestToken,
    rbSearchByList: 'refno',
    searchTextBox: ref,
    captchaInput: captcha,
    btnSearch: 'Search',
  });
  const init: RequestInit = {
    method: 'POST',
    headers: {
      'User-Agent': BROWSER_UA,
      Accept: 'text/html',
      'Content-Type': 'application/x-www-form-urlencoded',
      Cookie: cookies,
      Referer: `${origin}/${pitcId}`,
    },
    body: body.toString(),
  };
  // fetchOnce returns null only when the request threw (timeout / dropped
  // connection) — that is the one case worth a single retry. A non-OK
  // response means PITC answered, so it is a failure, not a retry.
  let res = await fetchOnce(`${origin}/${pitcId}`, init, 12000, deadlineMs);
  if (res === null) {
    res = await fetchOnce(`${origin}/${pitcId}`, init, 12000, deadlineMs);
  }
  if (!res || !res.ok) return null;
  return { html: await res.text(), finalUrl: res.url };
}

/** Classify a POST response: wrong captcha, invalid ref, or a bill page. */
export function classifyPitcResult(html: string, finalUrl: string): 'captcha' | 'invalid_ref' | 'bill' | 'unknown' {
  if (/captchaInput|Enter CAPTCHA code/i.test(html)) return 'captcha';
  if (/Bill not found|Invalid Reference/i.test(html)) return 'invalid_ref';
  if (/\/general\?refno=/i.test(finalUrl) && /ONLINE BILL/i.test(html)) return 'bill';
  return 'unknown';
}
