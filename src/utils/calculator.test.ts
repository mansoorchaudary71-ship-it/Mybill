import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateElectricityEstimate } from './calculator';

test('calculateElectricityEstimate handles zero units cleanly', () => {
  const res = calculateElectricityEstimate({
    units: 0,
    isProtected: true,
    isThreePhase: false,
    fpaRatePerUnit: 0,
  });
  assert.equal(res.energyCost, 0);
  assert.equal(res.effectiveRatePerUnit, 0);
  assert.ok(res.totalEstimatedBill > 0);
});

test('protected domestic slab costs less than unprotected for 150 units', () => {
  const prot = calculateElectricityEstimate({
    units: 150,
    isProtected: true,
    isThreePhase: false,
    fpaRatePerUnit: 2.0,
  });
  const unprot = calculateElectricityEstimate({
    units: 150,
    isProtected: false,
    isThreePhase: false,
    fpaRatePerUnit: 2.0,
  });
  assert.ok(prot.totalEstimatedBill < unprot.totalEstimatedBill);
});

test('three-phase high consumption triggers income tax above Rs. 25,000', () => {
  const high = calculateElectricityEstimate({
    units: 650,
    isProtected: false,
    isThreePhase: true,
    fpaRatePerUnit: 2.5,
  });
  assert.equal(high.fixedCharges, 1000);
  assert.ok(high.incomeTax > 0);
  assert.ok(high.totalEstimatedBill > 25000);
});
