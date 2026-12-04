import type { RealBill } from "./parseBill";

/**
 * "Mark as paid" — the visitor's own assertion that a bill is paid,
 * stored only in their browser (localStorage key `mybill_paid_marks_v1`,
 * same naming as `mybill_saved_refs_v1`).
 *
 * This is NEVER a PITC confirmation: the official bill page has no way
 * to confirm a current bill is paid, so the button records only that
 * the visitor says they paid it. The mark is keyed by reference digits
 * + bill month, so it follows the same bill when it is checked again
 * and never leaks onto a different bill. When PITC later confirms the
 * payment (next month's bill history), the official Paid label takes
 * precedence and the mark is ignored.
 */

export const PAID_MARKS_KEY = "mybill_paid_marks_v1";

export interface PaidMark {
  /** 14-digit reference digits. */
  ref: string;
  /** Bill month, normalised (uppercase alphanumerics only, e.g. "NOV26"). */
  month: string;
  /** Date.now() when the visitor marked the bill. */
  at: number;
}

export interface PaidMarkStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

function defaultStore(): PaidMarkStore | null {
  try {
    return typeof localStorage !== "undefined" ? localStorage : null;
  } catch {
    return null;
  }
}

/**
 * Same rule as the parser's month comparison: uppercase alphanumerics
 * only, so "NOV 26", "nov26" and "NOV-26" all mean the same month.
 */
export function normalizePaidMarkMonth(value: string): string {
  return value.replace(/[^A-Za-z0-9]/g, "").toUpperCase();
}

export function paidMarkKey(refDigits: string, billMonth: string): string {
  return `${refDigits.replace(/\D/g, "")}|${normalizePaidMarkMonth(billMonth)}`;
}

export function loadPaidMarks(
  store: PaidMarkStore | null = defaultStore(),
): PaidMark[] {
  if (!store) return [];
  try {
    const raw = store.getItem(PAID_MARKS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (m): m is PaidMark =>
        m &&
        typeof m.ref === "string" &&
        typeof m.month === "string" &&
        typeof m.at === "number",
    );
  } catch {
    return [];
  }
}

export function savePaidMarks(
  marks: PaidMark[],
  store: PaidMarkStore | null = defaultStore(),
): void {
  if (!store) return;
  try {
    store.setItem(PAID_MARKS_KEY, JSON.stringify(marks));
  } catch {
    // Ignore storage errors (private mode, quota).
  }
}

export function isMarkedPaid(
  marks: PaidMark[],
  refDigits: string,
  billMonth: string,
): boolean {
  const key = paidMarkKey(refDigits, billMonth);
  return marks.some((m) => paidMarkKey(m.ref, m.month) === key);
}

export function togglePaidMark(
  marks: PaidMark[],
  refDigits: string,
  billMonth: string,
): PaidMark[] {
  const key = paidMarkKey(refDigits, billMonth);
  if (marks.some((m) => paidMarkKey(m.ref, m.month) === key)) {
    return marks.filter((m) => paidMarkKey(m.ref, m.month) !== key);
  }
  return [
    ...marks,
    {
      ref: refDigits.replace(/\D/g, ""),
      month: normalizePaidMarkMonth(billMonth),
      at: Date.now(),
    },
  ];
}

export type PitcStatus = RealBill["status"]; // 'paid' | 'unpaid' | 'unknown'

/** Display status for the bill sheet. "marked-paid" is the visitor's
 *  own note and is rendered distinctly from PITC-confirmed "paid". */
export type DisplayStatus = PitcStatus | "marked-paid";

export function resolveDisplayStatus(
  pitcStatus: PitcStatus,
  marked: boolean,
): DisplayStatus {
  // A PITC confirmation always wins; a stale mark is ignored.
  if (pitcStatus === "paid") return "paid";
  if (marked) return "marked-paid";
  return pitcStatus;
}
