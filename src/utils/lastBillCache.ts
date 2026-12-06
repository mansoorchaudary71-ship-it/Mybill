import type { RealBill } from "./parseBill";

/**
 * Last-fetched-bill cache (mybill_last_bill_v1) — browser-side only.
 *
 * After a bill is fetched with the visitor's own solved captcha, the
 * parsed bill + the sanitised bill page are kept here, with the fetch
 * date, so checking the same reference again can show the last fetched
 * bill instantly WITHOUT re-solving the captcha. This is a cache of our
 * own lawful fetches, not a bypass: the bill was already fetched
 * legitimately, and the cached copy is always labelled with its fetch
 * date and offered next to a "Check for a new bill" live re-fetch.
 * Never present a cached bill as current. No server store — Cloudflare
 * Workers Free has no KV/Durable Objects, so the cache lives only in
 * this browser. Capped at 6 bills (most recent first); a bill page over
 * ~250 KB is not cached, so one huge bill cannot eat the quota.
 */
export const LAST_BILL_CACHE_KEY = "mybill_last_bill_v1";
export const MAX_CACHED_BILLS = 6;
const MAX_BILL_HTML_CHARS = 250_000;

export interface CachedBill {
  providerId: string;
  /** Digits only, e.g. "01123456789011". */
  referenceNumber: string;
  /** ISO date string of the live fetch, e.g. "2026-12-06T09:00:00.000Z". */
  fetchedAt: string;
  bill: RealBill;
  /** Sanitised PITC bill page, as rendered in the full-bill iframe. */
  fullBillHtml: string;
}

function isCachedBill(value: unknown): value is CachedBill {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.providerId === "string" &&
    typeof v.referenceNumber === "string" &&
    typeof v.fetchedAt === "string" &&
    typeof v.fullBillHtml === "string" &&
    v.bill !== null &&
    typeof v.bill === "object" &&
    typeof (v.bill as Record<string, unknown>).referenceDigits === "string"
  );
}

export function loadLastBills(): CachedBill[] {
  try {
    const raw = localStorage.getItem(LAST_BILL_CACHE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isCachedBill).slice(0, MAX_CACHED_BILLS);
  } catch {
    return [];
  }
}

export function saveLastBills(bills: CachedBill[]): void {
  try {
    localStorage.setItem(
      LAST_BILL_CACHE_KEY,
      JSON.stringify(bills.slice(0, MAX_CACHED_BILLS)),
    );
  } catch {
    // Ignore storage errors (private mode, quota).
  }
}

/** Store (or refresh) one fetched bill; most recent first, capped. */
export function saveLastBill(entry: CachedBill): CachedBill[] {
  if (entry.fullBillHtml.length > MAX_BILL_HTML_CHARS) {
    return loadLastBills();
  }
  const rest = loadLastBills().filter(
    (b) =>
      !(
        b.providerId === entry.providerId &&
        b.referenceNumber === entry.referenceNumber
      ),
  );
  const next = [entry, ...rest].slice(0, MAX_CACHED_BILLS);
  saveLastBills(next);
  return next;
}

export function findLastBill(
  providerId: string,
  referenceNumber: string,
): CachedBill | null {
  return (
    loadLastBills().find(
      (b) =>
        b.providerId === providerId && b.referenceNumber === referenceNumber,
    ) ?? null
  );
}

export function removeLastBill(
  providerId: string,
  referenceNumber: string,
): CachedBill[] {
  const next = loadLastBills().filter(
    (b) =>
      !(
        b.providerId === providerId && b.referenceNumber === referenceNumber
      ),
  );
  saveLastBills(next);
  return next;
}

/** "6 Dec 2026" for a cached fetch date; falls back to the raw value. */
export function formatCachedDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
