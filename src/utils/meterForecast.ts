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

export interface MeterReading {
  /** ISO date (YYYY-MM-DD) the reading was taken. */
  date: string;
  /** Whole meter units. */
  reading: number;
}

export interface LogForecastResult {
  startDate: string;
  endDate: string;
  startReading: number;
  endReading: number;
  /** Units used between the two readings. */
  used: number;
  /** Whole days between the two readings. */
  daysElapsed: number;
  dailyAvg: number;
  /** Central forecast: daily pace × a 30-day cycle. */
  forecastUnits: number;
  /** Low end of the range: daily pace × 29 days. */
  forecastLowUnits: number;
  /** High end of the range: daily pace × 31 days. */
  forecastHighUnits: number;
  estimatedBill: number;
  billLow: number;
  billHigh: number;
  protectedPace: boolean;
  overTarget: boolean;
  dailyBudget: number | null;
  remainingDays: number;
  cliffProtected200: number | null;
  crossDay: number | null;
}

export type LogForecastOutcome =
  | { ok: true; result: LogForecastResult }
  | {
      ok: false;
      error: string;
      code: "empty" | "single" | "same-day";
    };

/** Price a month of `units` on the predictor's stated assumptions:
 * 1 kW sanctioned load, protected at or under 200 units, unprotected
 * above it, current FPA/QTA, no duty, non-filer. */
function priceForecastUnits(units: number): number {
  return calculateElectricityEstimate({
    units: Math.round(units),
    consumerType: units <= 200 ? "protected" : "unprotected",
    sanctionedLoadKw: 1,
    fpaRatePerUnit: CURRENT_FPA_RATE,
    qtaRatePerUnit: CURRENT_QTA_RATE,
    electricityDutyRate: 0,
    isFiler: false,
  }).totalEstimatedBill;
}

/**
 * Live Bill Predictor, fed by a readings log.
 *
 * Takes the two most recent readings with at least one whole day
 * between them (if the latest two share a date, it walks back to the
 * next earlier reading that is at least a day older). dailyRate =
 * Δreading / Δdays; central forecast = dailyRate × 30 days, with the
 * range covering the 29–31 days real billing cycles run. Each of the
 * three unit figures is priced through the verified tariff, never
 * hardcoded. Nothing is invented: with fewer than two readings on
 * different days the outcome is an error naming what is missing.
 */
export function forecastFromReadings(
  readings: MeterReading[],
  targetUnits = 200,
): LogForecastOutcome {
  const valid = readings
    .filter(
      (r) =>
        typeof r?.reading === "number" &&
        Number.isFinite(r.reading) &&
        r.reading >= 0 &&
        Number.isInteger(r.reading) &&
        typeof r?.date === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(r.date) &&
        !Number.isNaN(new Date(`${r.date}T00:00:00`).getTime()),
    )
    .slice()
    .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  if (valid.length === 0) {
    return {
      ok: false,
      code: "empty",
      error: "No readings saved yet.",
    };
  }
  if (valid.length === 1) {
    return {
      ok: false,
      code: "single",
      error: "Only one reading saved — a second reading on another day is needed for a forecast.",
    };
  }
  const end = valid[valid.length - 1];
  const endDate = new Date(`${end.date}T00:00:00`);
  let start: MeterReading | null = null;
  for (let i = valid.length - 2; i >= 0; i -= 1) {
    if (daysBetweenDates(new Date(`${valid[i].date}T00:00:00`), endDate) >= 1) {
      start = valid[i];
      break;
    }
  }
  if (!start) {
    return {
      ok: false,
      code: "same-day",
      error: "Your readings are all from the same day — add a reading from another day for a forecast.",
    };
  }
  const startDate = new Date(`${start.date}T00:00:00`);
  const daysElapsed = daysBetweenDates(startDate, endDate);
  const used = end.reading - start.reading;
  if (used <= 0) {
    return {
      ok: false,
      code: "single",
      error: "The latest reading must be higher than the earlier reading.",
    };
  }
  const dailyAvg = used / daysElapsed;
  const forecastUnits = dailyAvg * 30;
  const forecastLowUnits = dailyAvg * 29;
  const forecastHighUnits = dailyAvg * 31;
  const protectedPace = forecastUnits <= 200;
  const estimatedBill = priceForecastUnits(forecastUnits);
  const billLow = priceForecastUnits(forecastLowUnits);
  const billHigh = priceForecastUnits(forecastHighUnits);
  const remainingDays = Math.max(0, 30 - daysElapsed);
  const overTarget = forecastUnits > targetUnits;
  const dailyBudget = overTarget
    ? Math.max(0, (targetUnits - used) / Math.max(1, remainingDays))
    : null;
  const cliffProtected200 = !protectedPace
    ? priceForecastUnits(200)
    : null;
  const crossDay =
    !protectedPace && used < 200 && dailyAvg > 0
      ? (() => {
          const day = daysElapsed + Math.ceil((200 - used) / dailyAvg);
          return day <= 30 ? day : null;
        })()
      : null;
  return {
    ok: true,
    result: {
      startDate: start.date,
      endDate: end.date,
      startReading: start.reading,
      endReading: end.reading,
      used,
      daysElapsed,
      dailyAvg,
      forecastUnits,
      forecastLowUnits,
      forecastHighUnits,
      estimatedBill,
      billLow,
      billHigh,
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
