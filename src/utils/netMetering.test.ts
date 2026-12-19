import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateLegacyNetMetering,
  calculateNetBilling,
  LEGACY_EXPORT_RATE_DEFAULT,
  NET_BILLING_EXPORT_RATE_DEFAULT,
} from "./netMetering";
import {
  calculateElectricityEstimate,
  CURRENT_FPA_RATE,
  CURRENT_QTA_RATE,
} from "./calculator";

const base = {
  consumerType: "unprotected" as const,
  sanctionedLoadKw: 1,
  isFiler: true,
};

test("net billing: import bill minus export credit at Rs 8.13", () => {
  const r = calculateNetBilling({
    ...base,
    importUnits: 300,
    exportUnits: 200,
    exportRatePerUnit: NET_BILLING_EXPORT_RATE_DEFAULT,
  });
  const importBill = calculateElectricityEstimate({
    units: 300,
    consumerType: "unprotected",
    sanctionedLoadKw: 1,
    fpaRatePerUnit: CURRENT_FPA_RATE,
    qtaRatePerUnit: CURRENT_QTA_RATE,
    electricityDutyRate: 0,
    isFiler: true,
  }).totalEstimatedBill;
  assert.equal(r.importBill, importBill);
  assert.equal(r.exportCredit, Math.round(200 * 8.13));
  assert.equal(r.netPayable, importBill - Math.round(200 * 8.13));
  assert.equal(r.surplusCredit, 0);
});

test("net billing: large export leaves a surplus credit, never a negative bill", () => {
  const r = calculateNetBilling({
    ...base,
    importUnits: 100,
    exportUnits: 1000,
    exportRatePerUnit: NET_BILLING_EXPORT_RATE_DEFAULT,
  });
  assert.equal(r.netPayable, 0);
  assert.ok(r.surplusCredit > 0);
  assert.equal(r.surplusCredit, r.exportCredit - r.importBill);
});

test("legacy net metering: units net one-for-one", () => {
  const r = calculateLegacyNetMetering({
    ...base,
    importUnits: 400,
    exportUnits: 300,
    exportRatePerUnit: LEGACY_EXPORT_RATE_DEFAULT,
  });
  assert.equal(r.netUnits, 100);
  assert.equal(r.surplusUnits, 0);
  assert.equal(r.surplusCredit, 0);
  assert.equal(
    r.bill,
    calculateElectricityEstimate({
      units: 100,
      consumerType: "unprotected",
      sanctionedLoadKw: 1,
      fpaRatePerUnit: CURRENT_FPA_RATE,
      qtaRatePerUnit: CURRENT_QTA_RATE,
      electricityDutyRate: 0,
      isFiler: true,
    }).totalEstimatedBill,
  );
});

test("legacy net metering: surplus month credits at Rs 25.32", () => {
  const r = calculateLegacyNetMetering({
    ...base,
    importUnits: 200,
    exportUnits: 500,
    exportRatePerUnit: LEGACY_EXPORT_RATE_DEFAULT,
  });
  assert.equal(r.netUnits, -300);
  assert.equal(r.surplusUnits, 300);
  assert.equal(r.bill, 0);
  assert.equal(r.surplusCredit, Math.round(300 * 25.32));
});
