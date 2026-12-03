/**
 * MyBill bill API — Cloudflare Worker (free tier, no card, no paid bindings).
 *
 * The site is static (GitHub Pages) and cannot fetch PITC's bill pages
 * itself: PITC needs a captcha-solved ASP.NET session, and browsers cannot
 * call PITC cross-origin. This Worker is the small backend that carries the
 * official PITC form to the visitor and the visitor's answers back to PITC.
 *
 *   POST /challenge  { company }             -> { ok, session, captchaImage, expiresAt }
 *   POST /bill        { company, ref? }       -> alias of /challenge (kept so
 *                                              the old client keeps working
 *                                              during deploy; also returns
 *                                              sessionId, the same token)
 *   POST /bill/check  { session, ref, captcha } -> { ok, bill, fullBillHtml }
 *   GET  /health      -> { ok: true }
 *
 * Upstream failures are reported by stage so a flap can be told apart from
 * a dead portal: `upstream_form` (PITC form page unreachable),
 * `upstream_parse` (PITC answered but its page was unusable),
 * `upstream_captcha` (captcha image fetch failed), `upstream_post`
 * (bill POST unreachable). The site shows the same plain message for all
 * of them; the code is for diagnosis.
 *
 * PITC flaps — it goes quiet for minutes at a time — so every PITC fetch
 * is hedged or retried briefly inside one wall-clock budget per lookup
 * (see pitc.ts) instead of hanging ~20 s on a single dead request. No
 * retry can fetch a bill while PITC itself is down; then the visitor gets
 * the honest "official portal did not respond" error and tries again later.
 * The CAPTCHA is never solved or bypassed: the Worker only proxies PITC's
 * own captcha image to the visitor, who reads the 6 characters and types
 * them in. The captcha still stands — it is just presented on our site.
 * The only upstream ever contacted is bill.pitc.com.pk (official portal).
 * No billhelp.pk endpoint is ever called.
 *
 * Sessions are stateless: the PITC form tokens + session cookies for one
 * lookup are sealed with AES-GCM under SESSION_SECRET (see session.ts)
 * and handed back as the `session` token. Nothing is stored server-side —
 * no in-memory Map, no KV, no Durable Object — so a /bill/check landing
 * on a different Cloudflare isolate than its /challenge start still works.
 * No replay storage either: a replayed token simply fails at PITC, because
 * the captcha and the form tokens are spent server-side there.
 */
import { parsePitcBillHtml } from '../../src/utils/parseBill';
import { sanitizeBillHtml } from '../../src/utils/sanitizeBillHtml';
import {
  PITC_DISCOS,
  fetchPitcForm,
  fetchPitcCaptcha,
  parsePitcForm,
  postPitcBill,
  classifyPitcResult,
} from './pitc';
import { sealSession, openSession } from './session';

interface Env {
  PITC_ORIGIN?: string;
  SESSION_SECRET: string;
}

const SESSION_TTL_MS = 8 * 60 * 1000;

function json(body: unknown, status = 200, extraHeaders?: Record<string, string>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  });
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function timingHeaders(timings: Record<string, number>): Record<string, string> {
  const value = Object.entries(timings)
    .map(([name, ms]) => `${name};dur=${Math.round(ms)}`)
    .join(', ');
  return { 'Server-Timing': value, 'Timing-Allow-Origin': '*' };
}

async function handleChallenge(
  request: Request,
  env: Env,
  alias: boolean,
): Promise<Response> {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, error: 'invalid_company' }, 400);
  }
  const { company } = payload as { company?: unknown };
  const pitcId = typeof company === 'string' ? PITC_DISCOS[company] : undefined;
  if (!pitcId) {
    return json({ ok: false, error: 'invalid_company' }, 400);
  }
  // The /bill alias may still carry a ref from the old client; it is
  // ignored here — the ref is validated at /bill/check time.
  if (!env.SESSION_SECRET) {
    console.error('[challenge] SESSION_SECRET is not set — set it with: npx wrangler secret put SESSION_SECRET --config worker/wrangler.toml');
    return json({ ok: false, error: 'upstream' }, 502);
  }

  const origin = env.PITC_ORIGIN ?? 'https://bill.pitc.com.pk';
  // One wall-clock budget for the whole start: form + captcha, hedges and
  // retries included. PITC flaps, so a single slow request is hedged or
  // retried — but the visitor must get a clean error, not a ~20 s hang.
  const deadlineMs = Date.now() + 12000;
  const t0 = Date.now();
  const formPage = await fetchPitcForm(origin, pitcId, deadlineMs);
  const formMs = Date.now() - t0;
  if (!formPage) {
    console.error('[challenge] upstream_form: could not fetch PITC form page');
    return json({ ok: false, error: 'upstream_form' }, 502);
  }
  const t1 = Date.now();
  const form = parsePitcForm(formPage.html);
  const parseMs = Date.now() - t1;
  if (!form) {
    console.error('[challenge] upstream_parse: PITC form page had no tokens');
    return json({ ok: false, error: 'upstream_parse' }, 502);
  }

  const t2 = Date.now();
  const image = await fetchPitcCaptcha(origin, pitcId, form.captchaToken, formPage.cookies, deadlineMs);
  const captchaMs = Date.now() - t2;
  if (!image) {
    console.error('[challenge] upstream_captcha: could not fetch PITC captcha image');
    return json({ ok: false, error: 'upstream_captcha' }, 502);
  }

  const now = Date.now();
  const session = await sealSession(
    {
      pitcId,
      cookies: formPage.cookies,
      viewState: form.viewState,
      viewStateGenerator: form.viewStateGenerator,
      eventValidation: form.eventValidation,
      requestToken: form.requestToken,
      createdAt: now,
    },
    env.SESSION_SECRET,
  );
  const timings = { form: formMs, parse: parseMs, captcha: captchaMs };
  console.log(`[challenge] form=${Math.round(formMs)}ms parse=${Math.round(parseMs)}ms captcha=${Math.round(captchaMs)}ms`);
  const body: Record<string, unknown> = {
    ok: true,
    session,
    captchaImage: `data:image/png;base64,${arrayBufferToBase64(image)}`,
    expiresAt: now + SESSION_TTL_MS,
  };
  // Old client reads data.sessionId; the alias returns the same sealed
  // token under both names.
  if (alias) body.sessionId = session;
  return json(body, 200, timingHeaders(timings));
}

async function handleBillCheck(request: Request, env: Env): Promise<Response> {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, error: 'expired' }, 400);
  }
  const { session, sessionId, ref, captcha } = payload as {
    session?: unknown;
    sessionId?: unknown;
    ref?: unknown;
    captcha?: unknown;
  };
  // `sessionId` is the old field name; `session` is the new one.
  const token = typeof session === 'string' ? session : typeof sessionId === 'string' ? sessionId : undefined;
  if (!token || typeof captcha !== 'string') {
    return json({ ok: false, error: 'expired' }, 400);
  }
  // The reference number is validated here, at check time — not at
  // /challenge, which no longer takes a ref.
  if (typeof ref !== 'string' || !/^\d{14}$/.test(ref)) {
    return json({ ok: false, error: 'invalid_ref' }, 400);
  }
  const captchaClean = captcha.trim().toUpperCase();
  if (!/^[A-Z0-9]{6}$/.test(captchaClean)) {
    return json({ ok: false, error: 'captcha' }, 400);
  }
  if (!env.SESSION_SECRET) {
    console.error('[bill/check] SESSION_SECRET is not set — set it with: npx wrangler secret put SESSION_SECRET --config worker/wrangler.toml');
    return json({ ok: false, error: 'upstream' }, 502);
  }

  const sessionPayload = await openSession(token, env.SESSION_SECRET, SESSION_TTL_MS);
  if (!sessionPayload) return json({ ok: false, error: 'expired' }, 410);

  const origin = env.PITC_ORIGIN ?? 'https://bill.pitc.com.pk';
  const deadlineMs = Date.now() + 20000;
  const t0 = Date.now();
  const result = await postPitcBill(
    origin,
    sessionPayload.pitcId,
    {
      viewState: sessionPayload.viewState,
      viewStateGenerator: sessionPayload.viewStateGenerator,
      eventValidation: sessionPayload.eventValidation,
      requestToken: sessionPayload.requestToken,
      captchaToken: '',
    },
    ref,
    captchaClean,
    sessionPayload.cookies,
    deadlineMs,
  );
  const postMs = Date.now() - t0;
  if (!result) {
    console.error('[bill/check] upstream_post: could not POST to PITC');
    return json({ ok: false, error: 'upstream_post' }, 502);
  }

  // PITC may set fresh cookies on the POST response; they are not needed
  // after this one-shot check.
  const timings = { post: postMs };
  const kind = classifyPitcResult(result.html, result.finalUrl);
  if (kind === 'captcha') {
    console.log(`[bill/check] post=${Math.round(postMs)}ms captcha=wrong`);
    return json({ ok: false, error: 'captcha' }, 200, timingHeaders(timings));
  }
  if (kind === 'invalid_ref') {
    console.log(`[bill/check] post=${Math.round(postMs)}ms invalid_ref`);
    return json({ ok: false, error: 'invalid_ref' }, 200, timingHeaders(timings));
  }
  if (kind !== 'bill') return json({ ok: false, error: 'upstream_parse' }, 502, timingHeaders(timings));

  const t1 = Date.now();
  const bill = parsePitcBillHtml(result.html);
  const parseMs = Date.now() - t1;
  if (!bill) return json({ ok: false, error: 'upstream_parse' }, 502, timingHeaders({ post: postMs, parse: parseMs }));
  const successTimings = { post: postMs, parse: parseMs };
  console.log(`[bill/check] post=${Math.round(postMs)}ms parse=${Math.round(parseMs)}ms`);
  return json(
    { ok: true, bill, fullBillHtml: sanitizeBillHtml(result.html) },
    200,
    timingHeaders(successTimings),
  );
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (request.method === 'OPTIONS') return json({ ok: true });
    if (request.method === 'GET' && url.pathname === '/health') {
      return json({ ok: true, service: 'mybill-bill-api' });
    }
    if (request.method === 'POST' && url.pathname === '/challenge') {
      return handleChallenge(request, env, false);
    }
    if (request.method === 'POST' && url.pathname === '/bill') {
      // Alias of /challenge for the old client; also returns sessionId.
      return handleChallenge(request, env, true);
    }
    if (request.method === 'POST' && url.pathname === '/bill/check') {
      return handleBillCheck(request, env);
    }
    return json({ ok: false, error: 'not_found' }, 404);
  },
};
