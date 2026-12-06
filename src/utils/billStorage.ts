import { ProviderCategory } from './providers';

export interface TrackedBill {
  id: string;
  nickname: string;
  providerId: string;
  providerName: string;
  category: ProviderCategory;
  referenceNumber: string;
  amount: number;
  dueDate: string;
  autoRemindDays: number;
}

export interface TrackedSummary {
  totalTracked: number;
  totalAmount: number;
}

/**
 * No seeded bills: the tracker starts empty. Bills appear here only when
 * the visitor saves a real bill from the checker or adds an account
 * themselves (with the amount and due date from their own bill). Nothing
 * here is a sample — a first-time visitor sees an empty tracker, not
 * somebody else's numbers.
 */
export const INITIAL_TRACKED_BILLS: TrackedBill[] = [];

export function computeTrackedSummary(bills: TrackedBill[]): TrackedSummary {
  return bills.reduce<TrackedSummary>(
    (acc, bill) => {
      acc.totalTracked += 1;
      acc.totalAmount += bill.amount;
      return acc;
    },
    { totalTracked: 0, totalAmount: 0 }
  );
}

export function filterTrackedBills(
  bills: TrackedBill[],
  category: ProviderCategory | 'all',
  searchQuery: string
): TrackedBill[] {
  const q = searchQuery.trim().toLowerCase();
  return bills.filter((bill) => {
    if (category !== 'all' && bill.category !== category) return false;
    if (q) {
      const hay = `${bill.nickname} ${bill.providerName} ${bill.referenceNumber}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function upsertTrackedBill(bills: TrackedBill[], incoming: TrackedBill): TrackedBill[] {
  const exists = bills.some(
    (b) => b.providerId === incoming.providerId && b.referenceNumber === incoming.referenceNumber
  );
  if (exists) {
    return bills.map((b) =>
      b.providerId === incoming.providerId && b.referenceNumber === incoming.referenceNumber
        ? { ...b, ...incoming, id: b.id }
        : b
    );
  }
  return [incoming, ...bills];
}

/**
 * Saved account IDs (mybill_saved_refs_v1) — the one-click chips shared
 * by the home SavedRefsBar and the Mode B handoff on provider pages.
 * One entry per (provider, ID): a custom nickname label (Home / Shop /
 * Office or free text) plus the validated ID. The ID itself is the
 * visitor's own account number, stored only in their browser.
 */
export interface SavedRef {
  providerId: string;
  referenceNumber: string;
  label: string;
}

export const SAVED_REFS_KEY = "mybill_saved_refs_v1";

export function loadSavedRefs(): SavedRef[] {
  try {
    const raw = localStorage.getItem(SAVED_REFS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (r): r is SavedRef =>
        r &&
        typeof r.providerId === "string" &&
        typeof r.referenceNumber === "string" &&
        typeof r.label === "string",
    );
  } catch {
    return [];
  }
}

export function saveSavedRefs(refs: SavedRef[]): void {
  try {
    localStorage.setItem(SAVED_REFS_KEY, JSON.stringify(refs));
  } catch {
    // Ignore storage errors (private mode, quota).
  }
}

/**
 * Auto-save a reference after a successful bill check: one entry per
 * (provider, ID). A ref the visitor already saved keeps its own label
 * (Home / Shop / Office); a new one is prepended with the given label.
 * Pure — callers persist with saveSavedRefs.
 */
export function upsertSavedRef(refs: SavedRef[], incoming: SavedRef): SavedRef[] {
  const exists = refs.some(
    (r) =>
      r.providerId === incoming.providerId &&
      r.referenceNumber === incoming.referenceNumber,
  );
  if (exists) {
    return refs.map((r) =>
      r.providerId === incoming.providerId &&
      r.referenceNumber === incoming.referenceNumber
        ? { ...incoming, label: r.label }
        : r,
    );
  }
  return [incoming, ...refs];
}
