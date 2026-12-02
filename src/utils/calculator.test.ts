import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateElectricityEstimate,
  CURRENT_FPA_RATE,
  CURRENT_QTA_RATE,
} from './calculator';

const base = {
  fpaRatePerUnit: CURRENT_FPA_RATE,
  qtaRatePerUnit: CURRENT_QTA_RATE,
  electricityDutyRate: 0,
  isFiler: false,
};

test('100 units protected, 1 kW matches the published worked example (Rs 1,871)', () => {
  const res = calculateElectricityEstimate({
    units: 100,
    consumerType: 'protected',
    sanctionedLoadKw: 1,
    ...base,
  });
  assert.equal(res.energyCost, 1054);
  assert.equal(res.fixedCharges, 200);
  assert.equal(res.fpaAmount, 237);
  assert.equal(res.qtaAmount, 52);
  assert.equal(res.fcSurcharge, 43);
  assert.equal(res.gstAmount, 285);
  assert.equal(res.totalEstimatedBill, 1871);
});

test('300 units unprotected, 2 kW matches the published worked example (Rs 14,709)', () => {
  const res = calculateElectricityEstimate({
    units: 300,
    consumerType: 'unprotected',
    sanctionedLoadKw: 2,
    ...base,
  });
  assert.equal(res.energyCost, 9930);
  assert.equal(res.fixedCharges, 700);
  assert.equal(res.fpaAmount, 710);
  assert.equal(res.qtaAmount, 156);
  assert.equal(res.fcSurcharge, 969);
  assert.equal(res.gstAmount, 2244);
  assert.equal(res.totalEstimatedBill, 14709);
});

test('protected domestic slab costs less than unprotected for 150 units', () => {
  const prot = calculateElectricityEstimate({
    units: 150,
    consumerType: 'protected',
    sanctionedLoadKw: 1,
    ...base,
  });
  const unprot = calculateElectricityEstimate({
    units: 150,
    consumerType: 'unprotected',
    sanctionedLoadKw: 1,
    ...base,
  });
  assert.equal(prot.totalEstimatedBill, 2954);
  assert.equal(unprot.totalEstimatedBill, 6555);
  assert.ok(prot.totalEstimatedBill < unprot.totalEstimatedBill);
});

test('650 units unprotected, 3 kW triggers income tax above Rs 25,000', () => {
  const res = calculateElectricityEstimate({
    units: 650,
    consumerType: 'unprotected',
    sanctionedLoadKw: 3,
    ...base,
  });
  assert.equal(res.energyCost, 27203);
  assert.equal(res.fixedCharges, 2025);
  assert.equal(res.incomeTax, 2939);
  assert.equal(res.totalEstimatedBill, 42121);
});

test('lifeline pays energy only, no GST, no fixed charge', () => {
  const res = calculateElectricityEstimate({
    units: 40,
    consumerType: 'lifeline',
    sanctionedLoadKw: 1,
    ...base,
  });
  assert.equal(res.energyCost, 158);
  assert.equal(res.fixedCharges, 0);
  assert.equal(res.gstAmount, 0);
  assert.equal(res.fpaAmount, 0);
  assert.equal(res.totalEstimatedBill, 158);
});

test('lifeline minimum charge of Rs 75 applies to tiny consumption', () => {
  const res = calculateElectricityEstimate({
    units: 10,
    consumerType: 'lifeline',
    sanctionedLoadKw: 1,
    ...base,
  });
  assert.equal(res.minimumChargeApplied, true);
  assert.equal(res.totalEstimatedBill, 75);
});

test('lifeline above 100 units falls back to protected rates', () => {
  const res = calculateElectricityEstimate({
    units: 150,
    consumerType: 'lifeline',
    sanctionedLoadKw: 1,
    ...base,
  });
  assert.equal(res.consumerType, 'protected');
  assert.equal(res.energyCost, 1705);
  assert.equal(res.totalEstimatedBill, 2954);
});

test('protected above 200 units is billed as unprotected for that month', () => {
  const res = calculateElectricityEstimate({
    units: 250,
    consumerType: 'protected',
    sanctionedLoadKw: 1,
    ...base,
  });
  assert.equal(res.consumerType, 'unprotected');
  assert.equal(res.energyCost, 8275);
});

test('zero units is a zero bill', () => {
  const res = calculateElectricityEstimate({
    units: 0,
    consumerType: 'protected',
    sanctionedLoadKw: 1,
    ...base,
  });
  assert.equal(res.energyCost, 0);
  assert.equal(res.totalEstimatedBill, 0);
  assert.equal(res.effectiveRatePerUnit, 0);
});
