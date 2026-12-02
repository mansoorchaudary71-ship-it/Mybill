import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_TRACKED_BILLS,
  TrackedBill,
  computeTrackedSummary,
  filterTrackedBills,
  toggleBillPaidStatus,
  upsertTrackedBill,
} from './billStorage';

// Test-only fixture: the tracker starts empty in the product, so tests use
// their own local bills instead of seeded sample data. All fixtures are
// electricity DISCOs — the site is electricity-only.
const FIXTURE_BILLS: TrackedBill[] = [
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
    id: 'trk-lesco-office',
    nickname: 'Office LESCO',
    providerId: 'lesco',
    providerName: 'LESCO',
    category: 'electricity',
    referenceNumber: '12112145678901',
    amount: 3240,
    dueDate: '2026-12-15',
    status: 'unpaid',
    autoRemindDays: 3,
  },
  {
    id: 'trk-fesco-shop',
    nickname: 'Shop FESCO',
    providerId: 'fesco',
    providerName: 'FESCO',
    category: 'electricity',
    referenceNumber: '13113123456789',
    amount: 6420,
    dueDate: '2026-12-10',
    status: 'paid',
    autoRemindDays: 2,
  },
  {
    id: 'trk-mepco-flat',
    nickname: 'Flat MEPCO',
    providerId: 'mepco',
    providerName: 'MEPCO',
    category: 'electricity',
    referenceNumber: '14114123456789',
    amount: 2890,
    dueDate: '2026-12-08',
    status: 'overdue',
    autoRemindDays: 5,
  },
];

test('the tracker starts empty — no seeded sample bills', () => {
  assert.deepEqual(INITIAL_TRACKED_BILLS, []);
  assert.equal(computeTrackedSummary(INITIAL_TRACKED_BILLS).totalTracked, 0);
});

test('computeTrackedSummary totals unpaid, paid, and overdue counts accurately', () => {
  const summary = computeTrackedSummary(FIXTURE_BILLS);
  assert.equal(summary.totalTracked, 4);
  assert.equal(summary.paidCount, 1);
  assert.equal(summary.unpaidCount, 3);
  assert.equal(summary.overdueCount, 1);
  assert.equal(summary.totalPaidAmount, 6420);
  assert.equal(summary.totalUnpaidAmount, 11420 + 3240 + 2890);
});

test('toggleBillPaidStatus flips unpaid/overdue to paid and updates summary', () => {
  const updated = toggleBillPaidStatus(FIXTURE_BILLS, 'trk-iesco-home');
  const summary = computeTrackedSummary(updated);
  assert.equal(summary.paidCount, 2);
  assert.equal(summary.unpaidCount, 2);
  assert.equal(summary.totalUnpaidAmount, 3240 + 2890);
});

test('filterTrackedBills filters by category, status, and search query', () => {
  assert.equal(filterTrackedBills(FIXTURE_BILLS, 'electricity', 'all', '').length, 4);
  assert.equal(filterTrackedBills(FIXTURE_BILLS, 'all', 'overdue', '').length, 1);
  assert.equal(filterTrackedBills(FIXTURE_BILLS, 'all', 'all', 'Office').length, 1);
});

test('upsertTrackedBill updates existing provider+ref or prepends new bill', () => {
  const updated = upsertTrackedBill(FIXTURE_BILLS, {
    id: 'new-id',
    nickname: 'Updated IESCO',
    providerId: 'iesco',
    providerName: 'IESCO',
    category: 'electricity',
    referenceNumber: '04141112345678',
    amount: 12000,
    dueDate: '2026-12-20',
    status: 'unpaid',
    autoRemindDays: 3,
  });
  assert.equal(updated.length, 4);
  assert.equal(updated.find((b) => b.providerId === 'iesco')?.amount, 12000);

  const inserted = upsertTrackedBill(FIXTURE_BILLS, {
    id: 'trk-lesco-1',
    nickname: 'Office LESCO',
    providerId: 'lesco',
    providerName: 'LESCO',
    category: 'electricity',
    referenceNumber: '24124123456789',
    amount: 18500,
    dueDate: '2026-12-22',
    status: 'unpaid',
    autoRemindDays: 3,
  });
  assert.equal(inserted.length, 5);
  assert.equal(inserted[0].nickname, 'Office LESCO');
});
