import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateLateSurcharge,
  lateSurchargeRate,
} from "./lateSurcharge";

test("LP surcharge: on time pays nothing", () => {
  assert.equal(lateSurchargeRate(0), 0);
  assert.equal(lateSurchargeRate(-2), 0);
  const r = calculateLateSurcharge(10000, 0);
  assert.equal(r.surcharge, 0);
  assert.equal(r.totalAfterDueDate, 10000);
  assert.equal(r.band, "on-time");
});

test("LP surcharge: 5% for 1–3 days late", () => {
  assert.equal(lateSurchargeRate(1), 0.05);
  assert.equal(lateSurchargeRate(3), 0.05);
  const r = calculateLateSurcharge(10000, 3);
  assert.equal(r.rate, 0.05);
  assert.equal(r.surcharge, 500);
  assert.equal(r.totalAfterDueDate, 10500);
  assert.equal(r.band, "within-3-days");
});

test("LP surcharge: 10% from day 4 onwards", () => {
  assert.equal(lateSurchargeRate(4), 0.1);
  assert.equal(lateSurchargeRate(30), 0.1);
  const r = calculateLateSurcharge(10000, 4);
  assert.equal(r.surcharge, 1000);
  assert.equal(r.totalAfterDueDate, 11000);
  assert.equal(r.band, "late");
});
