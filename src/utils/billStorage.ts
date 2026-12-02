import { ProviderCategory } from './providers';

export type TrackedBillStatus = 'unpaid' | 'paid' | 'overdue';

export interface TrackedBill {
  id: string;
  nickname: string;
  providerId: string;
  providerName: string;
  category: ProviderCategory;
  referenceNumber: string;
  amount: number;
  dueDate: string;
  status: TrackedBillStatus;
  autoRemindDays: number;
}

export interface TrackedSummary {
  totalTracked: number;
  totalUnpaidAmount: number;
  totalPaidAmount: number;
  unpaidCount: number;
  overdueCount: number;
  paidCount: number;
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
      if (bill.status === 'paid') {
        acc.paidCount += 1;
        acc.totalPaidAmount += bill.amount;
      } else {
        acc.unpaidCount += 1;
        acc.totalUnpaidAmount += bill.amount;
        if (bill.status === 'overdue') {
          acc.overdueCount += 1;
        }
      }
      return acc;
    },
    {
      totalTracked: 0,
      totalUnpaidAmount: 0,
      totalPaidAmount: 0,
      unpaidCount: 0,
      overdueCount: 0,
      paidCount: 0,
    }
  );
}

export function filterTrackedBills(
  bills: TrackedBill[],
  category: ProviderCategory | 'all',
  status: TrackedBillStatus | 'all',
  searchQuery: string
): TrackedBill[] {
  const q = searchQuery.trim().toLowerCase();
  return bills.filter((bill) => {
    if (category !== 'all' && bill.category !== category) return false;
    if (status !== 'all' && bill.status !== status) return false;
    if (q) {
      const hay = `${bill.nickname} ${bill.providerName} ${bill.referenceNumber}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function toggleBillPaidStatus(bills: TrackedBill[], id: string): TrackedBill[] {
  return bills.map((bill) => {
    if (bill.id !== id) return bill;
    return {
      ...bill,
      status: bill.status === 'paid' ? 'unpaid' : 'paid',
    };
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
