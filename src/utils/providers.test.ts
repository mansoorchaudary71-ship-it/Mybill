import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROVIDERS,
  validateReferenceNumber,
  lookupDuplicateBill,
  normalizeReferenceInput,
} from './providers';

test('normalizeReferenceInput strips dashes and spaces', () => {
  assert.equal(normalizeReferenceInput('0414-1112-345678'), '04141112345678');
  assert.equal(normalizeReferenceInput(' 0300 1234567 '), '03001234567');
});

test('validateReferenceNumber validates 14-digit DISCO and 11-digit cellular rules', () => {
  const iesco = PROVIDERS.find((p) => p.id === 'iesco')!;
  assert.equal(validateReferenceNumber(iesco, '').valid, false);
  assert.equal(validateReferenceNumber(iesco, '12345').valid, false);
  assert.equal(validateReferenceNumber(iesco, '04141112345678').valid, true);

  const jazz = PROVIDERS.find((p) => p.id === 'jazz')!;
  assert.equal(validateReferenceNumber(jazz, '04001234567').valid, false);
  assert.equal(validateReferenceNumber(jazz, '03001234567').valid, true);
});

test('lookupDuplicateBill returns deterministic itemized bill for all sample providers', () => {
  for (const provider of PROVIDERS) {
    const bill = lookupDuplicateBill(provider, provider.sampleNumber);
    assert.equal(bill.providerId, provider.id);
    assert.equal(bill.referenceNumber, provider.sampleNumber);
    assert.ok(bill.payableWithinDueDate > 0);
    assert.ok(bill.payableAfterDueDate > bill.payableWithinDueDate);
    assert.equal(bill.history.length, 6);
    assert.ok(bill.lineItems.length >= 3);
  }
});
