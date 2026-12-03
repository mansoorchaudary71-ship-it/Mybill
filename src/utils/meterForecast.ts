/**
 * Meter-reading projection — the shared logic behind the home page's
 * tracker and the standalone Meter Reading Tracker tool.
 *
 * Method (same as HomeView): units used = today's reading − start
 * reading; daily average = used / days elapsed; month-end forecast =
 * daily average × 30 (a 30-day billing cycle). The forecast is priced
 * with calculateElectricityEstimate at 1 kW, protected when the forecast
 * stays at or under 200 units, unprotected above it — so the 200-unit
 * cliff is priced, not just described.
 */

import {
  calculateElectricityEstimate,
  CURRENT_FPA_RATE,
  CURRENT_QTA_RATE,
} from "./calculator";

export interface MeterForecastInput {
  startReading: number;
  todayReading: number;
  /** Days between the two readings (1–31). */
  daysElapsed: number;
  /** Stay-under target in units (default 200 — the protected limit). */
  targetUnits: number;
}

export interface MeterForecastResult {
  used: number;
  dailyAvg: number;
  forecastUnits: number;
  estimatedBill: number;
  protectedPace: boolean;
  overTarget: boolean;
  dailyBudget: number | null;
  remainingDays: number;
  /** What the same month costs as a protected home at exactly 200 units —
   * the cheap side of the cliff. Null when the forecast stays protected. */
  cliffProtected200: number | null;
  /** Day of the 30-day cycle (1–30) when cumulative use crosses 200 units
   * at the current pace. Null when the pace never crosses it. */
  crossDay: number | null;
}

export type MeterForecastOutcome =
  | { ok: true; result: MeterForecastResult }
  | { ok: false; error: string };

export function forecastMeterUsage(
  input: MeterForecastInput,
): MeterForecastOutcome {
  const { startReading: start, todayReading: today, daysElapsed: days, targetUnits } = input;
  if (
    !Number.isFinite(start) ||
    !Number.isFinite(today) ||
    start < 0 ||
    today < 0
  ) {
    return { ok: false, error: "Please enter both meter readings." };
  }
  if (today <= start) {
    return {
      ok: false,
      error: "Today's reading must be higher than the start reading.",
    };
  }
  if (!Number.isFinite(days) || days < 1 || days > 31) {
    return {
      ok: false,
      error: "Please enter the days since the start reading (1–31).",
    };
  }
  if (!Number.isFinite(targetUnits) || targetUnits <= 0) {
    return { ok: false, error: "Please choose a stay-under target." };
  }

  const used = today - start;
  const dailyAvg = used / days;
  const remainingDays = Math.max(0, 30 - days);
  const forecastUnits = dailyAvg * 30;
  const protectedPace = forecastUnits <= 200;
  const estimate = calculateElectricityEstimate({
    units: Math.round(forecastUnits),
    consumerType: protectedPace ? "protected" : "unprotected",
    sanctionedLoadKw: 1,
    fpaRatePerUnit: CURRENT_FPA_RATE,
    qtaRatePerUnit: CURRENT_QTA_RATE,
    electricityDutyRate: 0,
    isFiler: false,
  });
  const overTarget = forecastUnits > targetUnits;
  const dailyBudget = overTarget
    ? Math.max(0, (targetUnits - used) / Math.max(1, remainingDays))
    : null;
  const cliffProtected200 = !protectedPace
    ? calculateElectricityEstimate({
        units: 200,
        consumerType: "protected",
        sanctionedLoadKw: 1,
        fpaRatePerUnit: CURRENT_FPA_RATE,
        qtaRatePerUnit: CURRENT_QTA_RATE,
        electricityDutyRate: 0,
        isFiler: false,
      }).totalEstimatedBill
    : null;
  const crossDay =
    !protectedPace && used < 200 && dailyAvg > 0
      ? Math.min(30, days + Math.ceil((200 - used) / dailyAvg))
      : null;

  return {
    ok: true,
    result: {
      used,
      dailyAvg,
      forecastUnits,
      estimatedBill: estimate.totalEstimatedBill,
      protectedPace,
      overTarget,
      dailyBudget,
      remainingDays,
      cliffProtected200,
      crossDay,
    },
  };
}

/** Whole calendar days between two dates (date-only, time ignored). */
export function daysBetweenDates(from: Date, to: Date): number {
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const end = new Date(to.getFullYear(), to.getMonth(), to.getDate());
  return Math.round((end.getTime() - start.getTime()) / 86_400_000);
}
