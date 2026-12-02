import test from 'node:test';
import assert from 'node:assert/strict';
import { parseDueDate, daysUntilDue, dueDateLabel } from './dueDate';

const NOW = new Date(2026, 11, 6, 10, 0, 0); // 6 Dec 2026, 10:00 local

test('parses PITC "11 DEC 26" as 11 Dec 2026', () => {
  const d = parseDueDate('11 DEC 26');
  assert.ok(d);
  assert.equal(d.getFullYear(), 2026);
  assert.equal(d.getMonth(), 11);
  assert.equal(d.getDate(), 11);
});

test('parses ISO dates from the tracked-bills date input', () => {
  const d = parseDueDate('2026-12-18');
  assert.ok(d);
  assert.equal(d.getFullYear(), 2026);
  assert.equal(d.getMonth(), 11);
  assert.equal(d.getDate(), 18);
});

test('rejects impossible or empty dates', () => {
  assert.equal(parseDueDate('32 DEC 26'), null);
  assert.equal(parseDueDate(''), null);
  assert.equal(parseDueDate(undefined), null);
  assert.equal(parseDueDate('not a date'), null);
});

test('days until due counts calendar days', () => {
  assert.equal(daysUntilDue('11 DEC 26', NOW), 5);
  assert.equal(daysUntilDue('06 DEC 26', NOW), 0);
  assert.equal(daysUntilDue('2026-12-18', NOW), 12);
  assert.equal(daysUntilDue('2026-12-03', NOW), -3);
});

test('labels read plainly', () => {
  assert.equal(dueDateLabel('11 DEC 26', NOW), 'Due in 5 days');
  assert.equal(dueDateLabel('06 DEC 26', NOW), 'Due today');
  assert.equal(dueDateLabel('07 DEC 26', NOW), 'Due tomorrow');
  assert.equal(dueDateLabel('03 DEC 26', NOW), 'Overdue by 3 days');
  assert.equal(dueDateLabel('garbage', NOW), null);
});
