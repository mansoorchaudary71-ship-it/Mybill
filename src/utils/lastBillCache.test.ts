import test from "node:test";
import assert from "node:assert/strict";
import {
  LAST_BILL_CACHE_KEY,
  MAX_CACHED_BILLS,
  findLastBill,
  formatCachedDate,
  loadLastBills,
  removeLastBill,
  saveLastBill,
  type CachedBill,
} from "./lastBillCache";
import type { RealBill } from "./parseBill";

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

function fakeBill(refDigits: string): RealBill {
  return {
    referenceNo: `01 ${refDigits.slice(2, 7)} ${refDigits.slice(7)}`,
    referenceDigits: refDigits,
    consumerId: "1234567890",
    consumerName: "Test Consumer",
    address: "Test Address",
    billMonth: "NOV 26",
    dueDate: "11 DEC 26",
    payableWithinDueDate: 1871,
    charges: {},
    history: [],
  };
}

function fakeCached(
  providerId: string,
  ref: string,
  fetchedAt = "2026-12-06T04:00:00.000Z",
): CachedBill {
  return {
    providerId,
    referenceNumber: ref,
    fetchedAt,
    bill: fakeBill(ref),
    fullBillHtml: "<html><body>bill</body></html>",
  };
}

test("loadLastBills starts empty and drops malformed entries", () => {
  installFakeStorage({
    [LAST_BILL_CACHE_KEY]: JSON.stringify([
      fakeCached("lesco", "01123456789011"),
      { providerId: "lesco" },
      "not-an-object",
      null,
    ]),
  });
  const loaded = loadLastBills();
  assert.equal(loaded.length, 1);
  assert.equal(loaded[0].referenceNumber, "01123456789011");
});

test("saveLastBill stores most recent first and caps the list", () => {
  installFakeStorage();
  for (let i = 0; i < MAX_CACHED_BILLS + 2; i += 1) {
    saveLastBill(fakeCached("lesco", `0112345678901${i}`));
  }
  const loaded = loadLastBills();
  assert.equal(loaded.length, MAX_CACHED_BILLS);
  assert.equal(loaded[0].referenceNumber, `0112345678901${MAX_CACHED_BILLS + 1}`);
});

test("saveLastBill refreshes an existing ref instead of duplicating it", () => {
  installFakeStorage();
  saveLastBill(fakeCached("lesco", "01123456789011", "2026-12-05T04:00:00.000Z"));
  saveLastBill(fakeCached("lesco", "01123456789011", "2026-12-06T04:00:00.000Z"));
  const loaded = loadLastBills();
  assert.equal(loaded.length, 1);
  assert.equal(loaded[0].fetchedAt, "2026-12-06T04:00:00.000Z");
});

test("findLastBill is scoped by provider and reference", () => {
  installFakeStorage();
  saveLastBill(fakeCached("lesco", "01123456789011"));
  saveLastBill(fakeCached("iesco", "01123456789011"));
  assert.equal(findLastBill("lesco", "01123456789011")?.providerId, "lesco");
  assert.equal(findLastBill("fesco", "01123456789011"), null);
  assert.equal(findLastBill("lesco", "01999999999999"), null);
});

test("removeLastBill deletes only the matching entry", () => {
  installFakeStorage();
  saveLastBill(fakeCached("lesco", "01123456789011"));
  saveLastBill(fakeCached("iesco", "01123456789011"));
  removeLastBill("lesco", "01123456789011");
  assert.equal(loadLastBills().length, 1);
  assert.equal(loadLastBills()[0].providerId, "iesco");
});

test("an oversized bill page is not cached", () => {
  installFakeStorage();
  const big = fakeCached("lesco", "01123456789011");
  big.fullBillHtml = "x".repeat(300_000);
  saveLastBill(big);
  assert.equal(loadLastBills().length, 0);
});

test("formatCachedDate renders a short readable date", () => {
  assert.equal(formatCachedDate("2026-12-06T04:00:00.000Z"), "6 Dec 2026");
  assert.equal(formatCachedDate("not-a-date"), "not-a-date");
});
