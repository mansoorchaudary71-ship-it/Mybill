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

export const INITIAL_TRACKED_BILLS: TrackedBill[] = [
  {
    id: 'trk-iesco-home',
    nickname: 'Home Electricity (F-10)',
    providerId: 'iesco',
    providerName: 'IESCO',
    category: 'electricity',
    referenceNumber: '04141112345678',
    amount: 11420,
    dueDate: '2026-12-18',
    status: 'unpaid',
    autoRemindDays: 3,
  },
  {
    id: 'trk-sngpl-home',
    nickname: 'Kitchen Gas (SNGPL)',
    providerId: 'sngpl',
    providerName: 'SNGPL',
    category: 'gas',
    referenceNumber: '41122334455',
    amount: 3240,
    dueDate: '2026-12-15',
    status: 'unpaid',
    autoRemindDays: 3,
  },
  {
    id: 'trk-ptcl-fiber',
    nickname: 'PTCL Flash Fiber 100M',
    providerId: 'ptcl',
    providerName: 'PTCL',
    category: 'internet',
    referenceNumber: '0512891234',
    amount: 6420,
    dueDate: '2026-12-10',
    status: 'paid',
    autoRemindDays: 2,
  },
  {
    id: 'trk-jazz-postpaid',
    nickname: 'Jazz Postpaid SIM',
    providerId: 'jazz',
    providerName: 'Jazz',
    category: 'cellular',
    referenceNumber: '03001234567',
    amount: 2890,
    dueDate: '2026-12-08',
    status: 'overdue',
    autoRemindDays: 5,
  },
];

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
