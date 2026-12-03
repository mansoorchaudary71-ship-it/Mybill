/**
 * Persistent meter-readings log — the single source of truth shared by
 * the home tracker section and the Meter Reading Tracker tool page.
 *
 * One key, `mybill_meter_readings_v1`: an array of {date, reading}
 * (ISO date, whole units), sorted by date, in localStorage only — the
 * readings never leave this browser.
 *
 * Migration: on first load, if the log key is absent and the tool
 * page's old single-pair key (`mybill_meter_tracker_tool_v1`, which
 * stores prevDate/prevReading/currDate/currReading) exists, the log is
 * seeded with those two dated readings. The home tracker's old key
 * (`mybill_meter_tracker_v1`) stores readings with no dates at all, so
 * it CANNOT be migrated into a dated log and is deliberately left
 * alone. Estimator preferences live under their own key.
 */

import type { MeterReading } from "./meterForecast";

export const READINGS_STORAGE_KEY = "mybill_meter_readings_v1";
export const TOOL_PAIR_STORAGE_KEY = "mybill_meter_tracker_tool_v1";
/** Home tracker's old key — readings without dates; NOT migrated. */
export const HOME_PAIR_STORAGE_KEY = "mybill_meter_tracker_v1";
export const ESTIMATOR_PREFS_KEY = "mybill_estimator_prefs_v1";

export interface EstimatorPrefs {
  consumerType: "lifeline" | "protected" | "unprotected";
  sanctionedLoadKw: string;
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function isValidReadingEntry(
  entry: unknown,
): entry is MeterReading {
  if (!entry || typeof entry !== "object") return false;
  const r = entry as { date?: unknown; reading?: unknown };
  return (
    typeof r.date === "string" &&
    DATE_RE.test(r.date) &&
    !Number.isNaN(new Date(`${r.date}T00:00:00`).getTime()) &&
    typeof r.reading === "number" &&
    Number.isFinite(r.reading) &&
    Number.isInteger(r.reading) &&
    r.reading >= 0
  );
}

/** Sort by date; a later entry for the same date replaces the earlier. */
export function normalizeReadings(readings: MeterReading[]): MeterReading[] {
  const byDate = new Map<string, number>();
  for (const r of readings) {
    if (isValidReadingEntry(r)) byDate.set(r.date, r.reading);
  }
  return [...byDate.entries()]
    .map(([date, reading]) => ({ date, reading }))
    .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
}

function readRaw(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) || "null");
  } catch {
    return null;
  }
}

/** The stored log, or [] when nothing is stored yet. Never throws. */
export function loadMeterReadings(): MeterReading[] {
  const raw = readRaw(READINGS_STORAGE_KEY);
  if (!Array.isArray(raw)) return [];
  return normalizeReadings(raw.filter(isValidReadingEntry));
}

export function saveMeterReadings(readings: MeterReading[]): void {
  try {
    localStorage.setItem(
      READINGS_STORAGE_KEY,
      JSON.stringify(normalizeReadings(readings)),
    );
  } catch {
    // Ignore storage errors.
  }
}

/**
 * Add one reading (whole units only). Same date replaces the old
 * entry for that day. Returns an error string, or null on success.
 */
export function addMeterReading(
  readings: MeterReading[],
  date: string,
  reading: number,
): { readings: MeterReading[]; error: string | null } {
  if (!DATE_RE.test(date) || Number.isNaN(new Date(`${date}T00:00:00`).getTime())) {
    return { readings, error: "Please choose a date for the reading." };
  }
  if (!Number.isFinite(reading) || !Number.isInteger(reading) || reading < 0) {
    return { readings, error: "Enter the meter reading in whole units only." };
  }
  return {
    readings: normalizeReadings([...readings, { date, reading }]),
    error: null,
  };
}

/**
 * Seed the log from the tool page's old dated pair, once. Returns the
 * log and whether this call performed the migration. The old pair key
 * is left in place (harmless — the log is the source of truth after
 * this); the undated home pair is never migrated.
 */
export function loadMeterReadingsWithMigration(): {
  readings: MeterReading[];
  migrated: boolean;
} {
  const existing = loadMeterReadings();
  if (existing.length > 0) return { readings: existing, migrated: false };
  try {
    if (localStorage.getItem(READINGS_STORAGE_KEY) !== null) {
      return { readings: [], migrated: false };
    }
  } catch {
    return { readings: [], migrated: false };
  }
  const pair = readRaw(TOOL_PAIR_STORAGE_KEY) as {
    prevDate?: unknown;
    prevReading?: unknown;
    currDate?: unknown;
    currReading?: unknown;
  } | null;
  const seeded = normalizeReadings(
    [
      { date: pair?.prevDate, reading: Number(pair?.prevReading) },
      { date: pair?.currDate, reading: Number(pair?.currReading) },
    ].filter(isValidReadingEntry) as MeterReading[],
  );
  if (seeded.length === 2 && seeded[0].date !== seeded[1].date) {
    saveMeterReadings(seeded);
    return { readings: seeded, migrated: true };
  }
  return { readings: [], migrated: false };
}

export function loadEstimatorPrefs(): EstimatorPrefs | null {
  const raw = readRaw(ESTIMATOR_PREFS_KEY) as EstimatorPrefs | null;
  if (!raw || typeof raw !== "object") return null;
  if (!["lifeline", "protected", "unprotected"].includes(raw.consumerType)) {
    return null;
  }
  if (typeof raw.sanctionedLoadKw !== "string") return null;
  return {
    consumerType: raw.consumerType,
    sanctionedLoadKw: raw.sanctionedLoadKw,
  };
}

export function saveEstimatorPrefs(prefs: EstimatorPrefs): void {
  try {
    localStorage.setItem(ESTIMATOR_PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage errors.
  }
}

export function clearEstimatorPrefs(): void {
  try {
    localStorage.removeItem(ESTIMATOR_PREFS_KEY);
  } catch {
    // Ignore storage errors.
  }
}
