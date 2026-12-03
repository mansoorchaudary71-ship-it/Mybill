/**
 * Stateless sealed sessions for the bill API.
 *
 * The PITC form tokens + session cookies for one lookup are sealed with
 * AES-GCM under SESSION_SECRET and handed back to the visitor as the
 * `session` token. Nothing is stored server-side: there is no in-memory
 * Map, no KV, no Durable Object — so a /bill/check landing on a different
 * Cloudflare isolate than its /challenge start still works, and the Worker
 * stays on the free tier with zero state.
 *
 * A replayed token is harmless: the captcha and the ASP.NET form tokens
 * are spent server-side at PITC, so a second POST with the same token
 * simply fails there (wrong/used captcha) and never returns a bill.
 * The token itself is opaque to the visitor — it carries no reference
 * number, which is only sent (and validated) at /bill/check time.
 */
const enc = new TextEncoder();
const dec = new TextDecoder();

async function aesKey(secret: string): Promise<CryptoKey> {
  const hash = await crypto.subtle.digest('SHA-256', enc.encode(secret));
  return crypto.subtle.importKey('raw', hash, 'AES-GCM', false, ['encrypt', 'decrypt']);
}
const toB64u = (buf: ArrayBuffer | Uint8Array): string => {
  const b = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let s = '';
  for (let i = 0; i < b.length; i += 1) s += String.fromCharCode(b[i]);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const fromB64u = (s: string): Uint8Array<ArrayBuffer> => {
  const p = s.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (s.length % 4)) % 4);
  const bin = atob(p);
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
};

export interface SessionPayload {
  pitcId: string;
  cookies: string;
  viewState: string;
  viewStateGenerator: string;
  eventValidation: string;
  requestToken: string;
  createdAt: number;
}

export async function sealSession(p: SessionPayload, secret: string): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    await aesKey(secret),
    enc.encode(JSON.stringify(p)),
  );
  return `${toB64u(iv)}.${toB64u(ct)}`;
}

export async function openSession(
  token: string,
  secret: string,
  maxAgeMs: number,
): Promise<SessionPayload | null> {
  try {
    const [ivPart, ctPart] = token.split('.');
    if (!ivPart || !ctPart) return null;
    const pt = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: fromB64u(ivPart) },
      await aesKey(secret),
      fromB64u(ctPart),
    );
    const p = JSON.parse(dec.decode(pt)) as SessionPayload;
    if (Date.now() - p.createdAt > maxAgeMs) return null;
    return p;
  } catch {
    return null;
  }
}
