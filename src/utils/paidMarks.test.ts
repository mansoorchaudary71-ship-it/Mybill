import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PAID_MARKS_KEY,
  PaidMark,
  loadPaidMarks,
  savePaidMarks,
  isMarkedPaid,
  togglePaidMark,
  paidMarkKey,
  normalizePaidMarkMonth,
  resolveDisplayStatus,
} from './paidMarks';

// In-memory stand-in for localStorage: node has no DOM, and the util
// takes an injectable store so the browser path stays untouched.
// All fixtures are synthetic — no real bill data.
function memoryStore(initial: Record<string, string> = {}) {
  const data = { ...initial };
  return {
    getItem: (key: string) => (key in data ? data[key] : null),
    setItem: (key: string, value: string) => {
      data[key] = value;
    },
    dump: () => ({ ...data }),
  };
}

const REF = '01123456789011';
const OTHER_REF = '02234567890122';

test('paidMarkKey normalises month format and strips non-digits from the ref', () => {
  assert.equal(paidMarkKey(REF, 'NOV 26'), '01123456789011|NOV26');
  assert.equal(paidMarkKey(REF, 'nov26'), '01123456789011|NOV26');
  assert.equal(paidMarkKey(REF, 'NOV-26'), '01123456789011|NOV26');
  assert.equal(paidMarkKey('01 12345 6789011', 'NOV 26'), '01123456789011|NOV26');
  assert.equal(normalizePaidMarkMonth('Dec 26'), 'DEC26');
});

test('togglePaidMark marks then unmarks the same bill', () => {
  const marked = togglePaidMark([], REF, 'NOV 26');
  assert.equal(marked.length, 1);
  assert.equal(marked[0].ref, REF);
  assert.equal(marked[0].month, 'NOV26');
  assert.equal(typeof marked[0].at, 'number');
  assert.equal(isMarkedPaid(marked, REF, 'NOV 26'), true);
  // Month-format variants resolve to the same mark.
  assert.equal(isMarkedPaid(marked, REF, 'nov26'), true);
  assert.equal(isMarkedPaid(marked, REF, 'NOV-26'), true);
  const unmarked = togglePaidMark(marked, REF, 'NOV 26');
  assert.deepEqual(unmarked, []);
  assert.equal(isMarkedPaid(unmarked, REF, 'NOV 26'), false);
});

test('a mark is keyed by ref + month and never leaks onto another bill', () => {
  const marks = togglePaidMark([], REF, 'NOV 26');
  assert.equal(isMarkedPaid(marks, OTHER_REF, 'NOV 26'), false);
  assert.equal(isMarkedPaid(marks, REF, 'DEC 26'), false);
  assert.equal(isMarkedPaid(marks, OTHER_REF, 'DEC 26'), false);
  const two = togglePaidMark(marks, REF, 'DEC 26');
  assert.equal(two.length, 2);
  assert.equal(isMarkedPaid(two, REF, 'NOV 26'), true);
  assert.equal(isMarkedPaid(two, REF, 'DEC 26'), true);
});

test('savePaidMarks persists and loadPaidMarks round-trips', () => {
  const store = memoryStore();
  const marks = togglePaidMark([], REF, 'NOV 26');
  savePaidMarks(marks, store);
  assert.equal(typeof store.dump()[PAID_MARKS_KEY], 'string');
  const loaded = loadPaidMarks(store);
  assert.deepEqual(loaded, marks);
  assert.equal(isMarkedPaid(loaded, REF, 'NOV 26'), true);
});

test('loadPaidMarks tolerates corrupt or malformed stored data', () => {
  assert.deepEqual(loadPaidMarks(memoryStore({ [PAID_MARKS_KEY]: 'not json' })), []);
  assert.deepEqual(loadPaidMarks(memoryStore({ [PAID_MARKS_KEY]: '{"ref":"x"}' })), []);
  const mixed = memoryStore({
    [PAID_MARKS_KEY]: JSON.stringify([
      { ref: REF, month: 'NOV26', at: 1 },
      { ref: 123, month: 'NOV26', at: 1 },
      { ref: REF, month: 'NOV26' },
      'junk',
      null,
    ]),
  });
  assert.deepEqual(loadPaidMarks(mixed), [{ ref: REF, month: 'NOV26', at: 1 }]);
  assert.deepEqual(loadPaidMarks(null), []);
  assert.deepEqual(loadPaidMarks(memoryStore()), []);
});

test('resolveDisplayStatus: PITC Paid always wins, a mark shows distinctly', () => {
  // PITC-confirmed Paid takes precedence even with a stale mark.
  assert.equal(resolveDisplayStatus('paid', true), 'paid');
  assert.equal(resolveDisplayStatus('paid', false), 'paid');
  // A visitor mark on an unconfirmed or unpaid bill shows as marked-paid.
  assert.equal(resolveDisplayStatus('unknown', true), 'marked-paid');
  assert.equal(resolveDisplayStatus('unpaid', true), 'marked-paid');
  // Without a mark the PITC status passes through unchanged.
  assert.equal(resolveDisplayStatus('unknown', false), 'unknown');
  assert.equal(resolveDisplayStatus('unpaid', false), 'unpaid');
});
