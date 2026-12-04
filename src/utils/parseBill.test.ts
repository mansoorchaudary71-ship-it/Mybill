import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parsePitcBillHtml } from './parseBill';
import { sanitizeBillHtml } from './sanitizeBillHtml';

function fixture(relPath: string): string {
  return readFileSync(fileURLToPath(new URL(relPath, import.meta.url)), 'utf-8');
}

// The fixture is a real PITC LESCO bill page with every personal value
// redacted (dummy ref 01123456789011, "Test Consumer", changed amounts).
const SAMPLE_BILL_HTML = fixture('./__fixtures__/pitc-bill-sample.html');

test('parsePitcBillHtml parses a real PITC bill page into structured fields', () => {
  const bill = parsePitcBillHtml(SAMPLE_BILL_HTML);
  assert.ok(bill, 'expected a bill, got null');

  assert.equal(bill.referenceNo, '01 12345 6789011');
  assert.equal(bill.referenceDigits, '01123456789011');
  assert.equal(bill.consumerId, '00000000');
  assert.equal(bill.consumerName, 'Test Consumer S/O Test Father, Test Address, Test Town');
  assert.equal(bill.address, bill.consumerName);
  assert.equal(bill.feeder, '(000000) Test Road');
  assert.equal(bill.subDivision, 'Test Town');
  assert.equal(bill.category, 'Protected');
  assert.equal(bill.tariffCategory, 'Domestic');
  assert.equal(bill.sanLoad, '2');
  assert.equal(bill.tariff, 'A-1A(01)');
  assert.equal(bill.connectionDate, '01-Jan-25');

  assert.equal(bill.meterNo, 'T-S 0000000');
  assert.equal(bill.mf, '1');
  assert.equal(bill.previousReading, 1410);
  assert.equal(bill.presentReading, 1508);
  assert.equal(bill.units, 98);

  assert.equal(bill.billMonth, 'NOV 26');
  assert.equal(bill.readingDate, '28 NOV 26');
  assert.equal(bill.issueDate, '30 NOV 26');
  assert.equal(bill.dueDate, '11 DEC 26');
  assert.equal(bill.payableWithinDueDate, 3610);
  assert.equal(bill.lpSurcharge, 87);
  assert.equal(bill.payableAfterDueDate?.till14Ec, 3687);
  assert.equal(bill.payableAfterDueDate?.after14Ec, 3763);

  assert.equal(bill.charges.totalElectricityCharges, 4100);
  assert.equal(bill.charges.subsidies, 1200);
  assert.equal(bill.charges.netElectricityCharges, 2900);
  assert.equal(bill.charges.taxes, 310);
  assert.equal(bill.charges.currentBill, 3210);
  assert.equal(bill.charges.arrears, 0);
  assert.equal(bill.charges.totalFpa, 400);
  assert.equal(bill.charges.grandTotal, 3610);

  assert.equal(bill.history.length, 12);
  assert.deepEqual(bill.history[0], {
    month: 'NOV25',
    status: 'EX',
    units: 49,
    bill: 610,
    payment: 610,
  });
  assert.deepEqual(bill.history[11], {
    month: 'OCT26',
    status: '',
    units: 89,
    bill: 1888,
    payment: 1888,
  });

  // The current bill month is not in the history table, so PITC's page
  // cannot confirm payment either way — the status is unknown, not unpaid.
  assert.equal(bill.status, 'unknown');
});

// Minimal synthetic bill page: only the fields the status derivation
// needs, so the history/status cases below are explicit and use no real
// bill data. History rows are [month, status pill, units, bill, payment].
function syntheticBillHtml(opts: {
  billMonth: string;
  historyRows: Array<[string, string, number, number, number]>;
}): string {
  const rows = opts.historyRows
    .map(
      ([month, status, units, bill, payment]) =>
        `<div class="history-row"><div class="history-cell">${month}</div>` +
        `<div class="history-cell"><span class="history-status-pill">${status}</span></div>` +
        `<div class="history-cell">${units}</div><div class="history-cell">${bill}</div>` +
        `<div class="history-cell">${payment}</div></div>`,
    )
    .join('');
  return `<!DOCTYPE html><html><head><title>LESCO ONLINE BILL</title></head><body>
    <span class="en-lbl">REFERENCE NO</span><div class="val-space">01 12345 6789011</div>
    <span class="en-lbl">CONSUMER ID</span><div class="val-space">00000000</div>
    <span class="en-lbl">NAME &amp; ADDRESS</span><div class="val-space">Test Consumer, Test Town</div>
    <span class="right-panel-en">BILL MONTH</span><div class="right-main-val">${opts.billMonth}</div>
    ${rows}
  </body></html>`;
}

test('paid status: the history already records the bill month as paid', () => {
  const bill = parsePitcBillHtml(
    syntheticBillHtml({
      billMonth: 'DEC 26',
      historyRows: [
        ['NOV26', '', 90, 2000, 2000],
        ['DEC26', '', 100, 2500, 2500],
      ],
    }),
  );
  assert.ok(bill, 'expected a bill, got null');
  assert.equal(bill.status, 'paid');
});

test('unpaid status: the history records the bill month but the payment is short', () => {
  const bill = parsePitcBillHtml(
    syntheticBillHtml({
      billMonth: 'DEC 26',
      historyRows: [['DEC26', '', 100, 2500, 1000]],
    }),
  );
  assert.ok(bill, 'expected a bill, got null');
  assert.equal(bill.status, 'unpaid');
});

test('unknown status: the bill month is absent from the history table', () => {
  const bill = parsePitcBillHtml(
    syntheticBillHtml({
      billMonth: 'DEC 26',
      historyRows: [['NOV26', '', 90, 2000, 2000]],
    }),
  );
  assert.ok(bill, 'expected a bill, got null');
  assert.equal(bill.status, 'unknown');
});

test('month matching ignores case, spaces and dashes', () => {
  const bill = parsePitcBillHtml(
    syntheticBillHtml({
      billMonth: 'DEC 26',
      historyRows: [['dec-26', 'EX', 100, 2500, 2500]],
    }),
  );
  assert.ok(bill, 'expected a bill, got null');
  assert.equal(bill.status, 'paid');
});

test('parsePitcBillHtml returns null for the captcha form and for empty input', () => {
  const captchaForm = `<!DOCTYPE html><html><head><title>LESCO Web Bill</title></head><body>
    <form method="post" action="./lescobill" id="SubmitForm">
      <input type="hidden" name="__VIEWSTATE" value="abc" />
      <input name="searchTextBox" placeholder="Enter 14-digit valid reference no" />
      <input name="captchaInput" placeholder="Enter CAPTCHA code" />
      <input type="submit" name="btnSearch" value="Search" />
    </form></body></html>`;
  assert.equal(parsePitcBillHtml(captchaForm), null);
  assert.equal(parsePitcBillHtml(''), null);
  assert.equal(parsePitcBillHtml('<html><head><title>Nothing here</title></head></html>'), null);
});

test('sanitizeBillHtml strips scripts, noscript, the loader and handlers, keeps the bill', () => {
  const dirty = `<html><head><title>LESCO ONLINE BILL</title>
    <script src="/js/x.js"></script><script>alert(1)</script>
    <noscript>JavaScript is required</noscript></head>
    <body><div id="loader-container"><div class="bill-loader">Loading your bill</div></div>
    <div class="bill" onclick="evil()" onmouseover='evil()'>Real bill content</div>
    <a href="javascript:evil()">link</a></body></html>`;
  const clean = sanitizeBillHtml(dirty);
  assert.ok(!clean.includes('<script'), 'script tags must go');
  assert.ok(!clean.includes('noscript'), 'noscript must go');
  assert.ok(!clean.includes('loader-container'), 'loader must go');
  assert.ok(!clean.includes('Loading your bill'), 'loader text must go');
  assert.ok(!clean.includes('onclick'), 'event handlers must go');
  assert.ok(!clean.includes('javascript:'), 'javascript: URLs must go');
  assert.ok(clean.includes('Real bill content'), 'bill content must stay');
  assert.ok(clean.includes('LESCO ONLINE BILL'), 'title must stay');
  assert.ok(
    clean.includes('<base href="https://bill.pitc.com.pk/">'),
    'base must point relative URLs at the official portal',
  );

  // The real fixture sanitises without losing the bill fields.
  const cleanFixture = sanitizeBillHtml(SAMPLE_BILL_HTML);
  assert.ok(!cleanFixture.includes('<script'), 'fixture: no scripts left');
  assert.ok(!cleanFixture.includes('loader-container'), 'fixture: no loader left');
  assert.ok(
    cleanFixture.includes('<base href="https://bill.pitc.com.pk/">'),
    'fixture: base must be present so its stylesheets load',
  );
  const reparsed = parsePitcBillHtml(cleanFixture);
  assert.ok(reparsed, 'sanitised fixture must still parse');
  assert.equal(reparsed.referenceDigits, '01123456789011');
  assert.equal(reparsed.charges.grandTotal, 3610);
});

test('sanitizeBillHtml appends the embed-fix stylesheet last in <head>, once', async () => {
  const { sanitizeBillHtml, EMBED_FIX_STYLE_ID } = await import('./sanitizeBillHtml');
  const { readFileSync } = await import('node:fs');
  const raw = readFileSync(new URL('./__fixtures__/pitc-bill-sample.html', import.meta.url), 'utf8');
  const out = sanitizeBillHtml(raw);
  const once = sanitizeBillHtml(out);
  assert.equal(out.split(`id="${EMBED_FIX_STYLE_ID}"`).length - 1, 1);
  assert.equal(once, out, 'sanitising twice must not duplicate the style');
  // It must come after PITC's own stylesheet links so it wins the cascade.
  assert.ok(out.indexOf(EMBED_FIX_STYLE_ID) > out.lastIndexOf('rel="stylesheet"'));
  assert.ok(out.indexOf(EMBED_FIX_STYLE_ID) < out.indexOf('</head>'));
  // Unlocks the clipping A4 box and hides the dead tab UI.
  assert.match(out, /\.a4-container[^}]*overflow:visible!important/);
  assert.match(out, /\.tabs[^}]*display:none!important/);
});
