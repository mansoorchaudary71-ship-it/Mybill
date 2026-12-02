/**
 * Real-bill API — the one place the site knows the Worker's address.
 *
 * After deploying the Worker (see worker/README.md), paste its URL here —
 * one line, nothing else to change:
 *
 *   export const WORKER_URL = "https://mybill-bill-api.<your-subdomain>.workers.dev";
 *
 * While WORKER_URL is empty, the checker shows a clear "real-bill lookup is
 * being connected" state and never shows a bill. It must never fall back to
 * a fabricated bill.
 */
import type { RealBill } from '../utils/parseBill';

export const WORKER_URL = 'https://mybill-bill-api.mybill-pk.workers.dev';

export const BILL_API_CONFIGURED = WORKER_URL.length > 0;

export type BillApiError =
  | 'not_configured'
  | 'invalid_company'
  | 'invalid_ref'
  | 'captcha'
  | 'expired'
  | 'upstream'
  | 'upstream_form'
  | 'upstream_captcha'
  | 'upstream_post'
  | 'upstream_parse'
  | 'network';

export interface BillStartResult {
  sessionId: string;
  /** PITC's own captcha image (base64 PNG data URL) for the visitor to read. */
  captchaImage: string;
}

export interface BillCheckResult {
  bill: RealBill;
  /** PITC's bill page, sanitised — rendered in a sandboxed iframe. */
  fullBillHtml: string;
}

async function postJson<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${WORKER_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return (await res.json()) as T;
}

/**
 * Start a real-bill lookup: the Worker fetches the official PITC form for
 * this DISCO and returns PITC's captcha image. Throws a BillApiError code
 * (as Error.message) on any failure.
 */
export async function startBillLookup(
  companyId: string,
  ref: string,
): Promise<BillStartResult> {
  if (!BILL_API_CONFIGURED) throw new Error('not_configured');
  let data: { ok: boolean; sessionId?: string; captchaImage?: string; error?: string };
  try {
    data = await postJson('/bill', { company: companyId, ref });
  } catch {
    throw new Error('network');
  }
  if (!data.ok || !data.sessionId || !data.captchaImage) {
    throw new Error((data.error as BillApiError) || 'upstream');
  }
  return { sessionId: data.sessionId, captchaImage: data.captchaImage };
}

/**
 * Submit the captcha the visitor read from PITC's image. On success the
 * real bill comes back; on a wrong code the Worker answers 'captcha' and
 * the visitor starts a fresh lookup (new captcha image).
 */
export async function checkBillCaptcha(
  sessionId: string,
  captcha: string,
): Promise<BillCheckResult> {
  if (!BILL_API_CONFIGURED) throw new Error('not_configured');
  let data: { ok: boolean; bill?: RealBill; fullBillHtml?: string; error?: string };
  try {
    data = await postJson('/bill/check', { sessionId, captcha });
  } catch {
    throw new Error('network');
  }
  if (!data.ok || !data.bill) {
    throw new Error((data.error as BillApiError) || 'upstream');
  }
  return { bill: data.bill, fullBillHtml: data.fullBillHtml ?? '' };
}

/** Human-readable message for a BillApiError code (shown in the checker). */
export function billApiErrorMessage(code: string): string {
  switch (code) {
    case 'not_configured':
      return 'Real-bill lookup is being connected. For now, use the official portal link below to see your bill.';
    case 'invalid_ref':
      return 'No bill was found for this reference number on the official portal. Please check the number and try again.';
    case 'captcha':
      return 'The security code did not match the official portal. A fresh code has been loaded — please try again.';
    case 'expired':
      return 'This lookup expired. Please start the check again for a fresh security code.';
    case 'network':
      return 'Could not reach the bill service. Please check your connection and try again.';
    case 'upstream':
    case 'upstream_form':
    case 'upstream_captcha':
    case 'upstream_post':
    case 'upstream_parse':
    default:
      return 'The official portal did not respond. Please try again in a little while.';
  }
}
