import test from "node:test";
import assert from "node:assert/strict";
import {
  addMeterReading,
  loadEstimatorPrefs,
  loadMeterReadings,
  loadMeterReadingsWithMigration,
  normalizeReadings,
  saveEstimatorPrefs,
  saveMeterReadings,
  READINGS_STORAGE_KEY,
  TOOL_PAIR_STORAGE_KEY,
} from "./meterReadings";

/** Minimal localStorage stand-in for these pure storage helpers. */
function installFakeStorage(initial: Record<string, string> = {}) {
  const store = new Map(Object.entries(initial));
  const fake = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => {
      store.set(k, v);
    },
    removeItem: (k: string) => {
      store.delete(k);
    },
    clear: () => store.clear(),
    get length() {
      return store.size;
    },
    key: (i: number) => [...store.keys()][i] ?? null,
  };
  (globalThis as unknown as { localStorage: unknown }).localStorage = fake;
  return store;
}

test("normalizeReadings sorts by date and later same-day entry wins", () => {
  const out = normalizeReadings([
    { date: "2026-11-19", reading: 18285 },
    { date: "2026-11-01", reading: 18000 },
    { date: "2026-11-11", reading: 18100 },
    { date: "2026-11-11", reading: 18105 },
  ]);
  assert.deepEqual(out, [
    { date: "2026-11-01", reading: 18000 },
    { date: "2026-11-11", reading: 18105 },
    { date: "2026-11-19", reading: 18285 },
  ]);
});

test("addMeterReading rejects fractional readings and bad dates", () => {
  const base = [{ date: "2026-11-01", reading: 18000 }];
  assert.equal(addMeterReading(base, "2026-11-02", 18010.5).error !== null, true);
  assert.equal(addMeterReading(base, "not-a-date", 18010).error !== null, true);
  assert.equal(addMeterReading(base, "2026-11-02", -5).error !== null, true);
  const ok = addMeterReading(base, "2026-11-02", 18010);
  assert.equal(ok.error, null);
  assert.equal(ok.readings.length, 2);
});

test("migration seeds the log from the tool pair key once", () => {
  installFakeStorage({
    [TOOL_PAIR_STORAGE_KEY]: JSON.stringify({
      prevDate: "2026-11-01",
      prevReading: "18420",
      currDate: "2026-11-19",
      currReading: "18605",
    }),
  });
  const first = loadMeterReadingsWithMigration();
  assert.equal(first.migrated, true);
  assert.deepEqual(first.readings, [
    { date: "2026-11-01", reading: 18420 },
    { date: "2026-11-19", reading: 18605 },
  ]);
  // Second load: the log now exists, so no second migration.
  const second = loadMeterReadingsWithMigration();
  assert.equal(second.migrated, false);
  assert.deepEqual(second.readings, first.readings);
  assert.equal(loadMeterReadings().length, 2);
});

test("migration does not seed from an undated pair or a same-day pair", () => {
  installFakeStorage({
    [TOOL_PAIR_STORAGE_KEY]: JSON.stringify({
      prevDate: "2026-11-01",
      prevReading: "18420",
      currDate: "2026-11-01",
      currReading: "18605",
    }),
  });
  const out = loadMeterReadingsWithMigration();
  assert.equal(out.migrated, false);
  assert.deepEqual(out.readings, []);
});

test("migration leaves an existing log untouched", () => {
  const existing = [{ date: "2026-12-01", reading: 19000 }];
  installFakeStorage({
    [READINGS_STORAGE_KEY]: JSON.stringify(existing),
    [TOOL_PAIR_STORAGE_KEY]: JSON.stringify({
      prevDate: "2026-11-01",
      prevReading: "18420",
      currDate: "2026-11-19",
      currReading: "18605",
    }),
  });
  const out = loadMeterReadingsWithMigration();
  assert.equal(out.migrated, false);
  assert.deepEqual(out.readings, existing);
});

test("estimator prefs round-trip through localStorage", () => {
  installFakeStorage();
  assert.equal(loadEstimatorPrefs(), null);
  saveEstimatorPrefs({ consumerType: "protected", sanctionedLoadKw: "2" });
  assert.deepEqual(loadEstimatorPrefs(), {
    consumerType: "protected",
    sanctionedLoadKw: "2",
  });
  saveMeterReadings([{ date: "2026-12-01", reading: 19000 }]);
  assert.deepEqual(loadMeterReadings(), [{ date: "2026-12-01", reading: 19000 }]);
});
