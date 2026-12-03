import test from "node:test";
import assert from "node:assert/strict";
import { forecastMeterUsage, daysBetweenDates } from "./meterForecast";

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
