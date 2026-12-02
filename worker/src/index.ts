/**
 * MyBill bill API — Cloudflare Worker (free tier, no card, no paid bindings).
 *
 * The site is static (GitHub Pages) and cannot fetch PITC's bill pages
 * itself: PITC needs a captcha-solved ASP.NET session, and browsers cannot
 * call PITC cross-origin. This Worker is the small backend that carries the
 * official PITC form to the visitor and the visitor's answers back to PITC.
 *
 *   POST /bill        { company, ref }  -> { ok, sessionId, captchaImage }
 *   POST /bill/check  { sessionId, captcha } -> { ok, bill, fullBillHtml }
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
 * retries briefly inside one wall-clock budget per lookup (see pitc.ts)
 * instead of hanging ~20 s on a single dead request. No retry can fetch a
 * bill while PITC itself is down; then the visitor gets the honest
 * "official portal did not respond" error and tries again later.
 * The CAPTCHA is never solved or bypassed: the Worker only proxies PITC's
 * own captcha image to the visitor, who reads the 6 characters and types
 * them in. The captcha still stands — it is just presented on our site.
 * The only upstream ever contacted is bill.pitc.com.pk (official portal).
 * No billhelp.pk endpoint is ever called.
 *
 * Sessions live in an in-memory Map with a 10-minute TTL. That is
 * per-isolate: a /bill/check that lands on a different isolate than its
 * /bill start sees 'expired' and the visitor simply starts again. KV or a
 * Durable Object is the production follow-up.
 */
import { parsePitcBillHtml } from '../../src/utils/parseBill';
import { sanitizeBillHtml } from '../../src/utils/sanitizeBillHtml';
import {
  PITC_DISCOS,
  PitcForm,
  parsePitcForm,
  fetchPitcForm,
  fetchPitcCaptcha,
  postPitcBill,
  classifyPitcResult,
} from './pitc';

interface Env {
  PITC_ORIGIN?: string;
}

interface PitcSession {
  pitcId: string;
  ref: string;
  cookies: string;
  form: PitcForm;
  createdAt: number;
}

const SESSION_TTL_MS = 10 * 60 * 1000;
const sessions = new Map<string, PitcSession>();

function pruneSessions(now: number): void {
  for (const [id, session] of sessions) {
    if (now - session.createdAt > SESSION_TTL_MS) sessions.delete(id);
  }
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Cache-Control': 'no-store',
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

async function handleBillStart(request: Request, env: Env): Promise<Response> {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, error: 'invalid_ref' }, 400);
  }
  const { company, ref } = payload as { company?: unknown; ref?: unknown };
  const pitcId = typeof company === 'string' ? PITC_DISCOS[company] : undefined;
  if (!pitcId || typeof ref !== 'string' || !/^\d{14}$/.test(ref)) {
    return json({ ok: false, error: !pitcId ? 'invalid_company' : 'invalid_ref' }, 400);
  }

  const origin = env.PITC_ORIGIN ?? 'https://bill.pitc.com.pk';
  // One wall-clock budget for the whole start: form + captcha, retries
  // included. PITC flaps, so a single slow request is retried — but the
  // visitor must get a clean error, not a ~20 s hang.
  const deadlineMs = Date.now() + 18000;
  const formPage = await fetchPitcForm(origin, pitcId, deadlineMs);
  if (!formPage) {
    console.error('[bill] upstream_form: could not fetch PITC form page');
    return json({ ok: false, error: 'upstream_form' }, 502);
  }
  const form = parsePitcForm(formPage.html);
  if (!form) {
    console.error('[bill] upstream_parse: PITC form page had no tokens');
    return json({ ok: false, error: 'upstream_parse' }, 502);
  }

  const image = await fetchPitcCaptcha(origin, pitcId, form.captchaToken, formPage.cookies, deadlineMs);
  if (!image) {
    console.error('[bill] upstream_captcha: could not fetch PITC captcha image');
    return json({ ok: false, error: 'upstream_captcha' }, 502);
  }

  const now = Date.now();
  pruneSessions(now);
  const sessionId = crypto.randomUUID();
  sessions.set(sessionId, {
    pitcId,
    ref,
    cookies: formPage.cookies,
    form,
    createdAt: now,
  });

  return json({
    ok: true,
    sessionId,
    captchaImage: `data:image/png;base64,${arrayBufferToBase64(image)}`,
  });
}

async function handleBillCheck(request: Request, env: Env): Promise<Response> {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, error: 'expired' }, 400);
  }
  const { sessionId, captcha } = payload as { sessionId?: unknown; captcha?: unknown };
  if (typeof sessionId !== 'string' || typeof captcha !== 'string') {
    return json({ ok: false, error: 'expired' }, 400);
  }
  const captchaClean = captcha.trim().toUpperCase();
  if (!/^[A-Z0-9]{6}$/.test(captchaClean)) {
    return json({ ok: false, error: 'captcha' }, 400);
  }

  const now = Date.now();
  pruneSessions(now);
  const session = sessions.get(sessionId);
  if (!session) return json({ ok: false, error: 'expired' }, 410);
  // One-shot session: the captcha answer is spent either way.
  sessions.delete(sessionId);

  const origin = env.PITC_ORIGIN ?? 'https://bill.pitc.com.pk';
  const deadlineMs = Date.now() + 22000;
  const result = await postPitcBill(
    origin,
    session.pitcId,
    session.form,
    session.ref,
    captchaClean,
    session.cookies,
    deadlineMs,
  );
  if (!result) {
    console.error('[bill/check] upstream_post: could not POST to PITC');
    return json({ ok: false, error: 'upstream_post' }, 502);
  }

  // PITC may set fresh cookies on the POST response; they are not needed
  // after this one-shot check.
  const kind = classifyPitcResult(result.html, result.finalUrl);
  if (kind === 'captcha') return json({ ok: false, error: 'captcha' }, 200);
  if (kind === 'invalid_ref') return json({ ok: false, error: 'invalid_ref' }, 200);
  if (kind !== 'bill') return json({ ok: false, error: 'upstream_parse' }, 502);

  const bill = parsePitcBillHtml(result.html);
  if (!bill) return json({ ok: false, error: 'upstream_parse' }, 502);
  return json({ ok: true, bill, fullBillHtml: sanitizeBillHtml(result.html) });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (request.method === 'OPTIONS') return json({ ok: true });
    if (request.method === 'GET' && url.pathname === '/health') {
      return json({ ok: true, service: 'mybill-bill-api' });
    }
    if (request.method === 'POST' && url.pathname === '/bill') {
      return handleBillStart(request, env);
    }
    if (request.method === 'POST' && url.pathname === '/bill/check') {
      return handleBillCheck(request, env);
    }
    return json({ ok: false, error: 'not_found' }, 404);
  },
};
