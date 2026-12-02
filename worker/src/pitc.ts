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
 * Fetch with a per-attempt timeout and bounded retries. PITC flaps — the
 * portal goes quiet for minutes at a time, and a single slow or dropped
 * request is not a failure. Retries run only while `deadlineMs` (the
 * wall-clock budget for the whole lookup) allows, so the visitor gets a
 * clean error instead of a ~20 s hang. A retryable failure is a thrown
 * fetch or a 502/503/504 from PITC; any other non-OK status is returned
 * as-is so the caller can fail fast on it.
 */
async function fetchUpstream(
  url: string,
  init: RequestInit,
  attempts: number,
  timeoutMs: number,
  deadlineMs: number,
): Promise<Response | null> {
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    const remaining = deadlineMs - Date.now();
    if (remaining <= 500) return null;
    try {
      const res = await fetch(url, {
        ...init,
        signal: AbortSignal.timeout(Math.min(timeoutMs, remaining)),
      });
      if (res.ok || ![502, 503, 504].includes(res.status)) return res;
    } catch {
      // Timed out or the connection failed — retry while the budget lasts.
    }
    if (attempt < attempts) await sleep(1000);
  }
  return null;
}

/** GET the PITC form page for a DISCO; returns its HTML + session cookies. */
export async function fetchPitcForm(
  origin: string,
  pitcId: string,
  deadlineMs: number,
): Promise<{ html: string; cookies: string } | null> {
  const res = await fetchUpstream(
    `${origin}/${pitcId}`,
    { headers: { 'User-Agent': BROWSER_UA, Accept: 'text/html' } },
    2,
    8000,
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
  const res = await fetchUpstream(
    `${origin}/CaptchaImageHandler.ashx?t=${encodeURIComponent(captchaToken)}`,
    {
      headers: {
        'User-Agent': BROWSER_UA,
        Accept: 'image/*',
        Cookie: cookies,
        Referer: `${origin}/${pitcId}`,
      },
    },
    2,
    8000,
    deadlineMs,
  );
  if (!res || !res.ok) return null;
  return res.arrayBuffer();
}

/**
 * POST ref + captcha to PITC. Returns the final bill-page HTML on success,
 * or null when PITC could not be reached at all. The POST is a lookup, so
 * retrying the same form submission is safe.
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
  const res = await fetchUpstream(
    `${origin}/${pitcId}`,
    {
      method: 'POST',
      headers: {
        'User-Agent': BROWSER_UA,
        Accept: 'text/html',
        'Content-Type': 'application/x-www-form-urlencoded',
        Cookie: cookies,
        Referer: `${origin}/${pitcId}`,
      },
      body: body.toString(),
    },
    2,
    10000,
    deadlineMs,
  );
  if (!res) return null;
  return { html: await res.text(), finalUrl: res.url };
}

/** Classify a POST response: wrong captcha, invalid ref, or a bill page. */
export function classifyPitcResult(html: string, finalUrl: string): 'captcha' | 'invalid_ref' | 'bill' | 'unknown' {
  if (/captchaInput|Enter CAPTCHA code/i.test(html)) return 'captcha';
  if (/Bill not found|Invalid Reference/i.test(html)) return 'invalid_ref';
  if (/\/general\?refno=/i.test(finalUrl) && /ONLINE BILL/i.test(html)) return 'bill';
  return 'unknown';
}
