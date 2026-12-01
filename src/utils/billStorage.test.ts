import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_TRACKED_BILLS,
  computeTrackedSummary,
  filterTrackedBills,
  toggleBillPaidStatus,
  upsertTrackedBill,
} from './billStorage';

test('computeTrackedSummary totals unpaid, paid, and overdue counts accurately', () => {
  const summary = computeTrackedSummary(INITIAL_TRACKED_BILLS);
  assert.equal(summary.totalTracked, 4);
  assert.equal(summary.paidCount, 1);
  assert.equal(summary.unpaidCount, 3);
  assert.equal(summary.overdueCount, 1);
  assert.equal(summary.totalPaidAmount, 6420);
  assert.equal(summary.totalUnpaidAmount, 11420 + 3240 + 2890);
});

test('toggleBillPaidStatus flips unpaid/overdue to paid and updates summary', () => {
  const updated = toggleBillPaidStatus(INITIAL_TRACKED_BILLS, 'trk-iesco-home');
  const summary = computeTrackedSummary(updated);
  assert.equal(summary.paidCount, 2);
  assert.equal(summary.unpaidCount, 2);
  assert.equal(summary.totalUnpaidAmount, 3240 + 2890);
});

test('filterTrackedBills filters by category, status, and search query', () => {
  assert.equal(filterTrackedBills(INITIAL_TRACKED_BILLS, 'gas', 'all', '').length, 1);
  assert.equal(filterTrackedBills(INITIAL_TRACKED_BILLS, 'all', 'overdue', '').length, 1);
  assert.equal(filterTrackedBills(INITIAL_TRACKED_BILLS, 'all', 'all', 'Jazz').length, 1);
});

test('upsertTrackedBill updates existing provider+ref or prepends new bill', () => {
  const updated = upsertTrackedBill(INITIAL_TRACKED_BILLS, {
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

  const inserted = upsertTrackedBill(INITIAL_TRACKED_BILLS, {
    id: 'trk-lesco-1',
    nickname: 'Office LESCO',
    providerId: 'lesco',
    providerName: 'LESCO',
    category: 'electricity',
    referenceNumber: '12112145678901',
    amount: 18500,
    dueDate: '2026-12-22',
    status: 'unpaid',
    autoRemindDays: 3,
  });
  assert.equal(inserted.length, 5);
  assert.equal(inserted[0].nickname, 'Office LESCO');
});
