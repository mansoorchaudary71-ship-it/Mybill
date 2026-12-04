/**
 * Parser for the official PITC electricity bill page (ASP.NET WebForms,
 * e.g. https://bill.pitc.com.pk/lescobill/general?refno=...).
 *
 * Pure string/regex code — no DOM, no Node APIs — so the same module runs
 * in the browser, in node:test, and inside the Cloudflare Worker.
 *
 * The bill page's markup (verified 2026-12-02 against a real LESCO bill):
 *  - Consumer detail / meter info: `<span class="en-lbl">LABEL</span>` then
 *    the next `<div class="val-space ...">VALUE</div>`.
 *  - Charges: `<span class="charges-bd-en">LABEL</span>` then the next
 *    `<span class="charges-bd-val">VALUE</span>`.
 *  - Right panel: `<span class="right-panel-en ...">BILL MONTH</span>` then
 *    `<div class="right-main-val ...">VALUE</div>`; reading/issue dates use
 *    `<span class="right-panel-date-val">`.
 *  - Payable within due date: `<div class="payable-card-amount">`.
 *  - Late surcharge: `<div class="lp-surcharge-top-val">` plus
 *    `<div class="lp-surcharge-period">Till 14--EC</div>` /
 *    `<div class="lp-surcharge-bottom-val">` pairs.
 *  - History: `<div class="history-row">` with five
 *    `<div class="history-cell">` children (month, status pill, units,
 *    bill, payment).
 *
 * Nothing here is guessed: every field maps to a label PITC prints.
 * Unknown/missing fields stay `undefined` — the caller renders what exists
 * and never invents a value.
 */

export interface RealBillHistoryRow {
  month: string;
  status: string;
  units: number;
  bill: number;
  payment: number;
}

export interface RealBillCharges {
  totalElectricityCharges?: number;
  subsidies?: number;
  netElectricityCharges?: number;
  taxes?: number;
  currentBill?: number;
  arrears?: number;
  installment?: number;
  adjustments?: number;
  weCredit?: number;
  lockOpenCredit?: number;
  totalFpa?: number;
  grandTotal?: number;
}

export interface RealBill {
  /** Reference number as printed on the bill, e.g. "01 12345 6789011". */
  referenceNo: string;
  /** Digits only, e.g. "01123456789011". */
  referenceDigits: string;
  consumerId: string;
  /** Name & address as printed (PITC prints one combined field). */
  consumerName: string;
  address: string;
  feeder?: string;
  subDivision?: string;
  /** e.g. "Protected". */
  category?: string;
  /** e.g. "Domestic". */
  tariffCategory?: string;
  /** Sanctioned load, as printed (e.g. "2"). */
  sanLoad?: string;
  /** e.g. "A-1A(01)". */
  tariff?: string;
  connectionDate?: string;
  meterNo?: string;
  /** Multiplying factor, as printed. */
  mf?: string;
  previousReading?: number;
  presentReading?: number;
  units?: number;
  /** e.g. "NOV 26". */
  billMonth?: string;
  readingDate?: string;
  issueDate?: string;
  /** e.g. "11 DEC 26". */
  dueDate?: string;
  payableWithinDueDate?: number;
  /** Late payment surcharge printed on the bill. */
  lpSurcharge?: number;
  payableAfterDueDate?: {
    till14Ec?: number;
    after14Ec?: number;
  };
  charges: RealBillCharges;
  history: RealBillHistoryRow[];
  /**
   * Paid/unpaid is derived, not printed by PITC — and PITC's bill page
   * cannot confirm the current month either way:
   *  - "paid": the history table already has a row for the bill month
   *    with a payment covering the bill.
   *  - "unpaid": the history table has a row for the bill month but the
   *    payment recorded for it is short of the bill.
   *  - "unknown": the history table has no row for the bill month at all
   *    (the normal case — PITC lists the 12 months BEFORE the bill
   *    month, and a payment for the current month only appears once the
   *    next bill is issued). No payment record yet is not proof the bill
   *    is unpaid, so the site must not call this "unpaid".
   * The history status pill ("EX" or blank) is not a paid marker — it
   * appears on rows whose payment covers the bill and on rows whose
   * payment does not — so it is ignored here.
   */
  status: 'paid' | 'unpaid' | 'unknown';
}

const CHARGE_LABELS: Array<[string, keyof RealBillCharges]> = [
  ['Total Electricity Charges', 'totalElectricityCharges'],
  ['Subsidies', 'subsidies'],
  ['Net Electricity Charges', 'netElectricityCharges'],
  ['Taxes', 'taxes'],
  ['Current Bill', 'currentBill'],
  ['Arrears', 'arrears'],
  ['Installment', 'installment'],
  ['Adjustments', 'adjustments'],
  ['W.E Credit', 'weCredit'],
  ['Lock Open Credit', 'lockOpenCredit'],
  ['Total FPA', 'totalFpa'],
  ['Grand Total', 'grandTotal'],
];

function stripTags(value: string): string {
  return value
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseAmount(value: string | undefined): number | undefined {
  if (value === undefined) return undefined;
  const cleaned = value.replace(/,/g, '').trim();
  if (!/^-?\d+(\.\d+)?$/.test(cleaned)) return undefined;
  return Number(cleaned);
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Value that follows a `<span class="en-lbl">LABEL</span>` in the consumer
 * detail / meter info grids. The Urdu label span and whitespace sit between
 * the English label and the value, which is either a
 * `<div class="val-space ...">` or — for the connection date — a
 * `<span class="consumer-extra-text">`.
 */
function labelValue(html: string, label: string): string | undefined {
  const labelPattern = new RegExp(
    `<span class="en-lbl[^"]*">${escapeRegExp(label).replace(/&/g, '(?:&amp;|&)')}</span>`,
    'i',
  );
  const labelAt = html.search(labelPattern);
  if (labelAt === -1) return undefined;
  const window = html.slice(labelAt, labelAt + 600);
  const valueMatch =
    /<(?:div class="val-space[^"]*"|span class="consumer-extra-text")>([\s\S]*?)<\/(?:div|span)>/i.exec(
      window,
    );
  if (!valueMatch) return undefined;
  const value = stripTags(valueMatch[1]);
  return value === '' ? undefined : value;
}

function chargeValue(html: string, label: string): number | undefined {
  const pattern = new RegExp(
    `<span class="charges-bd-en[^"]*">${escapeRegExp(label)}</span>[\\s\\S]{0,600}?<span class="charges-bd-val[^"]*">([\\s\\S]*?)</span>`,
    'i',
  );
  const match = html.match(pattern);
  if (!match) return undefined;
  return parseAmount(stripTags(match[1]));
}

function rightPanelValue(html: string, label: string): string | undefined {
  const pattern = new RegExp(
    `<span class="right-panel-en[^"]*">(?:&#9888;\\s*)?${escapeRegExp(label)}</span>[\\s\\S]{0,400}?<div class="right-main-val[^"]*">([\\s\\S]*?)</div>`,
    'i',
  );
  const match = html.match(pattern);
  if (!match) return undefined;
  const value = stripTags(match[1]);
  return value === '' ? undefined : value;
}

function rightPanelDateValue(html: string, label: string): string | undefined {
  const pattern = new RegExp(
    `<span class="right-panel-en[^"]*">${escapeRegExp(label)}</span>[\\s\\S]{0,400}?<span class="right-panel-date-val">([\\s\\S]*?)</span>`,
    'i',
  );
  const match = html.match(pattern);
  if (!match) return undefined;
  const value = stripTags(match[1]);
  return value === '' ? undefined : value;
}

function singleValue(html: string, className: string): string | undefined {
  const pattern = new RegExp(
    `<div class="${escapeRegExp(className)}">\\s*([\\s\\S]*?)\\s*</div>`,
    'i',
  );
  const match = html.match(pattern);
  if (!match) return undefined;
  const value = stripTags(match[1]);
  return value === '' ? undefined : value;
}

function parseHistory(html: string): RealBillHistoryRow[] {
  // History cells appear in document order, five per row (month, status,
  // units, bill, payment). Chunking them is sturdier than matching each
  // row's closing tag, which the last cell shares with its row.
  const cells = [...html.matchAll(/<div class="history-cell">([\s\S]*?)<\/div>/gi)].map(
    (m) => stripTags(m[1]),
  );
  const rows: RealBillHistoryRow[] = [];
  for (let i = 0; i + 4 < cells.length; i += 5) {
    const [month, status, units, bill, payment] = cells.slice(i, i + 5);
    const unitsNum = parseAmount(units);
    const billNum = parseAmount(bill);
    const paymentNum = parseAmount(payment);
    if (!month || unitsNum === undefined || billNum === undefined || paymentNum === undefined) {
      continue;
    }
    rows.push({ month, status, units: unitsNum, bill: billNum, payment: paymentNum });
  }
  return rows;
}

/**
 * Bill-month spellings differ between PITC's own fields: the right panel
 * prints "NOV 26" while the history table prints "NOV26". Compare on
 * uppercase alphanumerics only, so spacing, case and dashes never break
 * the match.
 */
function normalizeBillMonth(value: string): string {
  return value.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
}

/**
 * Parse a PITC bill page into structured fields. Returns null when the HTML
 * is not a bill page (captcha form, "bill not found", empty, or a redirect
 * to the form) — the caller must surface that as an error, never a bill.
 */
export function parsePitcBillHtml(html: string): RealBill | null {
  if (!html || !/ONLINE BILL/i.test(html)) return null;
  const referenceNo = labelValue(html, 'REFERENCE NO');
  if (!referenceNo) return null;
  const consumerId = labelValue(html, 'CONSUMER ID');
  const nameAddress = labelValue(html, 'NAME & ADDRESS');
  if (!consumerId || !nameAddress) return null;

  const charges: RealBillCharges = {};
  for (const [label, key] of CHARGE_LABELS) {
    const value = chargeValue(html, label);
    if (value !== undefined) charges[key] = value;
  }

  const history = parseHistory(html);

  const billMonth = rightPanelValue(html, 'BILL MONTH');
  const dueDate = rightPanelValue(html, 'DUE DATE');
  const payableWithinDueDate = parseAmount(singleValue(html, 'payable-card-amount'));
  const lpSurcharge = parseAmount(singleValue(html, 'lp-surcharge-top-val'));

  // Late-payment amounts, in order: "Till 14--EC" then "After 14--EC".
  const afterPeriods = [...html.matchAll(/<div class="lp-surcharge-period">([\s\S]*?)<\/div>\s*<div class="lp-surcharge-bottom-val">([\s\S]*?)<\/div>/gi)].map(
    (m) => ({ period: stripTags(m[1]), value: parseAmount(stripTags(m[2])) }),
  );
  const payableAfterDueDate: RealBill['payableAfterDueDate'] = {};
  for (const entry of afterPeriods) {
    if (/till/i.test(entry.period)) payableAfterDueDate.till14Ec = entry.value;
    if (/after/i.test(entry.period)) payableAfterDueDate.after14Ec = entry.value;
  }

  const grandTotal = charges.grandTotal ?? payableWithinDueDate;
  // The history table is the only payment record on the page, and it
  // covers the 12 months BEFORE the bill month. A row for the bill month
  // itself proves payment (or a short payment); no row proves nothing —
  // the payment may have been made and simply not posted to this bill
  // yet, so the status is "unknown", never an asserted "unpaid".
  const normalizedBillMonth = billMonth ? normalizeBillMonth(billMonth) : undefined;
  const currentRow = normalizedBillMonth
    ? history.find((row) => normalizeBillMonth(row.month) === normalizedBillMonth)
    : undefined;
  const status: RealBill['status'] =
    currentRow === undefined
      ? 'unknown'
      : currentRow.payment >= currentRow.bill
        ? 'paid'
        : 'unpaid';

  return {
    referenceNo,
    referenceDigits: referenceNo.replace(/\D/g, ''),
    consumerId,
    consumerName: nameAddress,
    address: nameAddress,
    feeder: labelValue(html, 'FEEDER'),
    subDivision: labelValue(html, 'SUB DIVISION'),
    category: labelValue(html, 'CATEGORY'),
    tariffCategory: labelValue(html, 'TARIFF CATEGORY'),
    sanLoad: labelValue(html, 'SAN LOAD'),
    tariff: labelValue(html, 'TARIFF'),
    connectionDate: labelValue(html, 'CONNECTION DATE'),
    meterNo: labelValue(html, 'METER NO'),
    mf: labelValue(html, 'MF'),
    previousReading: parseAmount(labelValue(html, 'PREVIOUS READING')),
    presentReading: parseAmount(labelValue(html, 'PRESENT READING')),
    units: parseAmount(labelValue(html, 'UNITS')),
    billMonth,
    readingDate: rightPanelDateValue(html, 'READING DATE'),
    issueDate: rightPanelDateValue(html, 'ISSUE DATE'),
    dueDate,
    payableWithinDueDate,
    lpSurcharge,
    payableAfterDueDate:
      payableAfterDueDate.till14Ec !== undefined || payableAfterDueDate.after14Ec !== undefined
        ? payableAfterDueDate
        : undefined,
    charges,
    history,
    status,
  };
}

/** True when the HTML is the PITC bill page (used by the Worker as a guard). */
export function isPitcBillPage(html: string): boolean {
  return parsePitcBillHtml(html) !== null;
}
