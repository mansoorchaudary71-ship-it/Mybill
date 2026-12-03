import test from "node:test";
import assert from "node:assert/strict";
import { forecastMeterUsage, forecastFromReadings, daysBetweenDates } from "./meterForecast";

test("forecast: 185 units in 18 days projects to ~308 units, unprotected pace", () => {
  const outcome = forecastMeterUsage({
    startReading: 18420,
    todayReading: 18605,
    daysElapsed: 18,
    targetUnits: 200,
  });
  assert.equal(outcome.ok, true);
  if (!outcome.ok) return;
  const r = outcome.result;
  assert.equal(r.used, 185);
  assert.equal(r.dailyAvg.toFixed(1), "10.3");
  assert.equal(r.protectedPace, false);
  assert.equal(r.overTarget, true);
  assert.equal(Math.round(r.forecastUnits), 308);
  assert.ok(r.cliffProtected200 !== null);
  assert.ok(r.crossDay !== null && r.crossDay > 18 && r.crossDay <= 30);
});

test("forecast: slow pace stays protected and under target", () => {
  const outcome = forecastMeterUsage({
    startReading: 10000,
    todayReading: 10100,
    daysElapsed: 20,
    targetUnits: 200,
  });
  assert.equal(outcome.ok, true);
  if (!outcome.ok) return;
  assert.equal(outcome.result.protectedPace, true);
  assert.equal(outcome.result.overTarget, false);
  assert.equal(outcome.result.cliffProtected200, null);
  assert.equal(outcome.result.dailyBudget, null);
  assert.equal(Math.round(outcome.result.forecastUnits), 150);
});

test("forecast: rejects today's reading below the start reading", () => {
  const outcome = forecastMeterUsage({
    startReading: 5000,
    todayReading: 4999,
    daysElapsed: 10,
    targetUnits: 200,
  });
  assert.equal(outcome.ok, false);
  if (!outcome.ok) assert.match(outcome.error, /higher than the start/);
});

test("forecast: rejects days outside 1–31", () => {
  const outcome = forecastMeterUsage({
    startReading: 100,
    todayReading: 200,
    daysElapsed: 0,
    targetUnits: 200,
  });
  assert.equal(outcome.ok, false);
});

test("daysBetweenDates counts whole calendar days", () => {
  assert.equal(
    daysBetweenDates(new Date(2026, 11, 1), new Date(2026, 11, 19)),
    18,
  );
  assert.equal(
    daysBetweenDates(new Date(2026, 11, 19), new Date(2026, 11, 19)),
    0,
  );
});

test("forecastFromReadings: log of 3 readings uses the latest pair, 30-day centre with 29–31 range", () => {
  const outcome = forecastFromReadings([
    { date: "2026-11-01", reading: 18000 },
    { date: "2026-11-11", reading: 18100 },
    { date: "2026-11-19", reading: 18285 },
  ]);
  assert.equal(outcome.ok, true);
  if (!outcome.ok) return;
  const r = outcome.result;
  // Latest pair: 18100 -> 18285 over 8 days = 185 units, 23.125/day.
  assert.equal(r.used, 185);
  assert.equal(r.daysElapsed, 8);
  assert.equal(r.dailyAvg.toFixed(3), "23.125");
  assert.equal(Math.round(r.forecastUnits), 694);
  assert.equal(Math.round(r.forecastLowUnits), 671);
  assert.equal(Math.round(r.forecastHighUnits), 717);
  assert.equal(r.protectedPace, false);
  assert.ok(r.billLow < r.estimatedBill && r.estimatedBill < r.billHigh);
  assert.ok(r.cliffProtected200 !== null);
  assert.ok(r.crossDay !== null && r.crossDay <= 30);
});

test("forecastFromReadings: slow log stays protected, no cliff", () => {
  const outcome = forecastFromReadings([
    { date: "2026-11-01", reading: 10000 },
    { date: "2026-11-21", reading: 10100 },
  ]);
  assert.equal(outcome.ok, true);
  if (!outcome.ok) return;
  assert.equal(Math.round(outcome.result.forecastUnits), 150);
  assert.equal(outcome.result.protectedPace, true);
  assert.equal(outcome.result.cliffProtected200, null);
  assert.equal(outcome.result.crossDay, null);
});

test("forecastFromReadings: latest two share a date — walks back to an earlier reading", () => {
  const outcome = forecastFromReadings([
    { date: "2026-11-01", reading: 10000 },
    { date: "2026-11-11", reading: 10100 },
    { date: "2026-11-11", reading: 10105 },
  ]);
  assert.equal(outcome.ok, true);
  if (!outcome.ok) return;
  // Pair used: 2026-11-01 (10000) -> 2026-11-11 (10105), 105 units / 10 days.
  assert.equal(outcome.result.used, 105);
  assert.equal(outcome.result.daysElapsed, 10);
  assert.equal(Math.round(outcome.result.forecastUnits), 315);
});

test("forecastFromReadings: empty log, single reading and same-day-only readings say so", () => {
  const empty = forecastFromReadings([]);
  assert.equal(empty.ok, false);
  if (!empty.ok) assert.equal(empty.code, "empty");
  const single = forecastFromReadings([{ date: "2026-11-01", reading: 10000 }]);
  assert.equal(single.ok, false);
  if (!single.ok) assert.equal(single.code, "single");
  const sameDay = forecastFromReadings([
    { date: "2026-11-01", reading: 10000 },
    { date: "2026-11-01", reading: 10050 },
  ]);
  assert.equal(sameDay.ok, false);
  if (!sameDay.ok) assert.equal(sameDay.code, "same-day");
});

test("forecastFromReadings: bill range is priced through the tariff, not hardcoded", () => {
  const outcome = forecastFromReadings([
    { date: "2026-11-01", reading: 18420 },
    { date: "2026-11-19", reading: 18605 },
  ]);
  assert.equal(outcome.ok, true);
  if (!outcome.ok) return;
  // Same pace as the forecastMeterUsage worked case (185 units / 18 days,
  // ~308 units): the log predictor must agree with the pair forecast.
  assert.equal(Math.round(outcome.result.forecastUnits), 308);
  assert.equal(outcome.result.estimatedBill, 15947);
});
