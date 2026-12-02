import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parsePitcBillHtml } from './parseBill';
import type { RealBill } from './parseBill';
import { generateBillPdf } from './billPdf';

function fixture(relPath: string): string {
  return readFileSync(fileURLToPath(new URL(relPath, import.meta.url)), 'utf-8');
}

// The fixture is a real PITC LESCO bill page with every personal value
// redacted (dummy ref 01123456789011, "Test Consumer", changed amounts).
const SAMPLE_BILL_HTML = fixture('./__fixtures__/pitc-bill-sample.html');

async function pdfText(blob: Blob): Promise<string> {
  return Buffer.from(await blob.arrayBuffer()).toString('latin1');
}

test('generateBillPdf returns a real PDF containing the reference and provider', async () => {
  const bill = parsePitcBillHtml(SAMPLE_BILL_HTML);
  assert.ok(bill, 'expected a bill, got null');

  const blob = generateBillPdf(bill, 'LESCO');
  assert.equal(blob.type, 'application/pdf');
  const raw = await pdfText(blob);
  assert.ok(raw.startsWith('%PDF'), 'output must start with %PDF');
  // Reference digits (not a real bill — redacted fixture value).
  assert.ok(raw.includes('01123456789011'), 'PDF must contain the reference digits');
  assert.ok(raw.includes('LESCO'), 'PDF must name the provider');
  assert.ok(raw.includes('NOV 26'), 'PDF must show the bill month');
  assert.ok(raw.includes('3,610'), 'PDF must show the payable amount');
  assert.ok(
    raw.includes('Duplicate copy generated from the official bill issued by LESCO'),
    'PDF must carry the verification footer',
  );
  assert.ok(
    raw.includes('LESCO Duplicate Bill - 01123456789011 - NOV 26'),
    'PDF metadata title must name the provider bill, ref and month',
  );
});

test('generateBillPdf works with a minimal bill — missing fields are skipped, never invented', async () => {
  const minimal: RealBill = {
    referenceNo: '01 12345 6789011',
    referenceDigits: '01123456789011',
    consumerId: '00000000',
    consumerName: 'Test Consumer',
    address: 'Test Consumer',
    charges: {},
    history: [],
    status: 'unpaid',
  };
  const blob = generateBillPdf(minimal, 'IESCO');
  assert.equal(blob.type, 'application/pdf');
  const raw = await pdfText(blob);
  assert.ok(raw.startsWith('%PDF'), 'output must start with %PDF');
  assert.ok(raw.includes('01123456789011'), 'PDF must contain the reference digits');
  assert.ok(raw.includes('IESCO'), 'PDF must name the provider');
  assert.ok(!raw.includes('undefined'), 'no field may render as "undefined"');
});

test('generateBillPdf includes the charges breakdown and history when present', async () => {
  const bill = parsePitcBillHtml(SAMPLE_BILL_HTML);
  assert.ok(bill, 'expected a bill, got null');
  const raw = await pdfText(generateBillPdf(bill, 'LESCO'));
  assert.ok(raw.includes('Grand Total'), 'charges breakdown must include Grand Total');
  assert.ok(raw.includes('Total FPA'), 'charges breakdown must include Total FPA');
  assert.ok(raw.includes('OCT26'), 'history must include the latest month');
});
