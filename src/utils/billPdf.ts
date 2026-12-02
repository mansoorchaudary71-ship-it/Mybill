/**
 * Client-side PDF for a parsed PITC bill (jsPDF + jspdf-autotable).
 *
 * Pure function: (bill, providerName) -> Blob (application/pdf). Runs in
 * the browser and under node:test — no DOM, no network, no paid service.
 * Only RealBill fields are used; missing fields are skipped, never
 * invented. Mirrors the on-site bill sheet: company header, consumer
 * (name/address printed once — PITC gives one combined string),
 * grouped details, payable amounts, charges breakdown, 6-month history.
 *
 * jsPDF's built-in fonts use WinAnsi, so bill strings are sanitised to
 * printable WinAnsi characters before they are drawn.
 */
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { RealBill } from './parseBill';

const MARGIN = 40;
const PAGE_WIDTH = 595.28; // A4, points
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2;
const GREEN: [number, number, number] = [47, 180, 87];
const GREEN_DARK: [number, number, number] = [31, 122, 60];
const INK: [number, number, number] = [15, 23, 42];
const MUTED: [number, number, number] = [100, 116, 139];

function formatAmount(value: number): string {
  return `Rs. ${Math.round(value).toLocaleString('en-PK')}`;
}

/** Map the few non-WinAnsi characters bill strings can contain. */
const PDF_TEXT_MAP: Record<string, string> = {
  '→': '->',
  '≤': '<=',
  '≥': '>=',
};
/** Printable in WinAnsi: ASCII + Latin-1 + the usual punctuation set. */
const PDF_TEXT_OK =
  /[\u0020-\u007e\u00a0-\u00ff\u2013\u2014\u2018\u2019\u201c\u201d\u2022\u2026\u20ac]/;

function pdfText(value: string): string {
  return [...value]
    .map((ch) => PDF_TEXT_MAP[ch] ?? (PDF_TEXT_OK.test(ch) ? ch : ''))
    .join('');
}

const CHARGE_ROWS: Array<[string, keyof RealBill['charges']]> = [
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

interface DetailRow {
  label: string;
  value: string;
  mono?: boolean;
}

function detailGroups(bill: RealBill): Array<{ label: string; rows: DetailRow[] }> {
  const tariffValue = [bill.tariff, bill.tariffCategory]
    .filter(Boolean)
    .join(' · ');
  const groups: Array<{ label: string; rows: DetailRow[] }> = [
    {
      label: 'Consumer',
      rows: [
        { label: 'Reference No', value: bill.referenceNo, mono: true },
        { label: 'Consumer ID', value: bill.consumerId, mono: true },
        ...(bill.meterNo ? [{ label: 'Meter No', value: bill.meterNo, mono: true }] : []),
        ...(tariffValue ? [{ label: 'Tariff', value: tariffValue }] : []),
        ...(bill.feeder ? [{ label: 'Feeder', value: bill.feeder }] : []),
        ...(bill.subDivision
          ? [{ label: 'Sub Division', value: bill.subDivision }]
          : []),
      ],
    },
    {
      label: 'Billing',
      rows: [
        ...(bill.billMonth ? [{ label: 'Bill Month', value: bill.billMonth }] : []),
        ...(bill.readingDate
          ? [{ label: 'Reading Date', value: bill.readingDate }]
          : []),
        ...(bill.issueDate ? [{ label: 'Issue Date', value: bill.issueDate }] : []),
        ...(bill.dueDate ? [{ label: 'Due Date', value: bill.dueDate }] : []),
      ],
    },
    {
      label: 'Meter',
      rows: [
        ...(bill.previousReading !== undefined
          ? [{ label: 'Previous Reading', value: String(bill.previousReading), mono: true }]
          : []),
        ...(bill.presentReading !== undefined
          ? [{ label: 'Present Reading', value: String(bill.presentReading), mono: true }]
          : []),
        ...(bill.units !== undefined
          ? [{ label: 'Units', value: `${bill.units} units`, mono: true }]
          : []),
      ],
    },
  ];
  return groups.filter((g) => g.rows.length > 0);
}

/** jspdf-autotable attaches the drawn table to the doc at runtime; the
 * v5 types do not declare it, so read it through a narrow cast. */
function lastTableEndY(doc: jsPDF): number {
  const table = (doc as unknown as { lastAutoTable?: { finalY?: number } })
    .lastAutoTable;
  return table?.finalY ?? 0;
}

export function generateBillPdf(bill: RealBill, providerName: string): Blob {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const titleParts = [
    `${providerName} Duplicate Bill`,
    bill.referenceDigits,
    bill.billMonth,
  ].filter(Boolean);
  // ASCII separators only: the title is stored as a literal PDF string,
  // so it stays searchable in the raw bytes.
  doc.setProperties({ title: titleParts.join(' - ') });

  // Header band: company + "Duplicate Bill" + billing month.
  doc.setFillColor(...GREEN);
  doc.rect(0, 0, PAGE_WIDTH, 64, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text(pdfText(providerName), MARGIN, 28);
  doc.setFontSize(11);
  doc.text('Duplicate Bill', MARGIN, 47);
  if (bill.billMonth) {
    doc.setFont('helvetica', 'normal');
    doc.text(pdfText(`Bill Month: ${bill.billMonth}`), PAGE_WIDTH - MARGIN, 28, {
      align: 'right',
    });
    doc.text(
      pdfText(bill.status === 'paid' ? 'Status: Paid' : 'Status: Unpaid'),
      PAGE_WIDTH - MARGIN,
      47,
      { align: 'right' },
    );
  }

  let y = 88;

  // Consumer: name/address once (PITC prints one combined string), then
  // the reference number in courier, then the consumer ID.
  doc.setTextColor(...INK);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  const nameLines = doc.splitTextToSize(pdfText(bill.consumerName), CONTENT_WIDTH);
  doc.text(nameLines, MARGIN, y);
  y += nameLines.length * 16 + 4;
  doc.setFont('courier', 'normal');
  doc.setFontSize(11);
  doc.text(pdfText(`Reference No: ${bill.referenceNo}`), MARGIN, y);
  y += 16;
  doc.text(pdfText(`Consumer ID: ${bill.consumerId}`), MARGIN, y);
  y += 22;

  // Grouped details table.
  const groups = detailGroups(bill);
  const sectionRowIndexes = new Set<number>();
  const detailBody: Array<[string, string]> = [];
  for (const group of groups) {
    sectionRowIndexes.add(detailBody.length);
    detailBody.push([group.label.toUpperCase(), '']);
    for (const row of group.rows) {
      detailBody.push([row.label, row.value]);
    }
  }
  autoTable(doc, {
    startY: y,
    head: [['Detail', 'Value']],
    body: detailBody.map(([label, value]) => [pdfText(label), pdfText(value)]),
    theme: 'grid',
    styles: { font: 'helvetica', fontSize: 10, cellPadding: 6, textColor: INK },
    headStyles: { fillColor: GREEN_DARK, textColor: [255, 255, 255], fontStyle: 'bold' },
    columnStyles: {
      0: { cellWidth: 170 },
      1: { halign: 'right', font: 'courier' },
    },
    didParseCell: (data) => {
      if (sectionRowIndexes.has(data.row.index)) {
        data.cell.styles.fillColor = [240, 253, 244];
        data.cell.styles.fontStyle = 'bold';
        data.cell.styles.fontSize = 9;
        data.cell.styles.textColor = GREEN_DARK;
      }
    },
  });
  y = lastTableEndY(doc) + 16;

  // Payable amounts.
  const afterDueTotal =
    bill.payableAfterDueDate?.after14Ec ?? bill.payableAfterDueDate?.till14Ec;
  const payableRows: Array<[string, string]> = [];
  if (bill.payableWithinDueDate !== undefined) {
    payableRows.push([
      `Payable within due date${bill.dueDate ? ` (${bill.dueDate})` : ''}`,
      formatAmount(bill.payableWithinDueDate),
    ]);
  }
  if (bill.lpSurcharge !== undefined) {
    payableRows.push(['Late payment surcharge', formatAmount(bill.lpSurcharge)]);
  }
  if (afterDueTotal !== undefined) {
    payableRows.push(['Payable after due date', formatAmount(afterDueTotal)]);
  }
  if (payableRows.length > 0) {
    autoTable(doc, {
      startY: y,
      head: [['Payable', 'Amount']],
      body: payableRows.map(([label, value]) => [pdfText(label), pdfText(value)]),
      theme: 'grid',
      styles: { font: 'helvetica', fontSize: 11, cellPadding: 6, textColor: INK },
      headStyles: { fillColor: GREEN, textColor: [255, 255, 255], fontStyle: 'bold' },
      columnStyles: {
        0: { cellWidth: 340 },
        1: { halign: 'right', font: 'courier', fontStyle: 'bold' },
      },
    });
    y = lastTableEndY(doc) + 16;
  }

  // Charges breakdown (only the charges PITC printed).
  const chargeBody = CHARGE_ROWS.filter(
    ([, key]) => bill.charges[key] !== undefined,
  ).map(([label, key]) => [label, formatAmount(bill.charges[key]!)]);
  if (chargeBody.length > 0) {
    const grandTotalIndex = chargeBody.findIndex(([label]) => label === 'Grand Total');
    autoTable(doc, {
      startY: y,
      head: [['Charge', 'Amount']],
      body: chargeBody.map(([label, value]) => [pdfText(label), pdfText(value)]),
      theme: 'grid',
      styles: { font: 'helvetica', fontSize: 10, cellPadding: 6, textColor: INK },
      headStyles: { fillColor: GREEN_DARK, textColor: [255, 255, 255], fontStyle: 'bold' },
      columnStyles: {
        0: { cellWidth: 340 },
        1: { halign: 'right', font: 'courier' },
      },
      didParseCell: (data) => {
        if (data.row.index === grandTotalIndex) {
          data.cell.styles.fontStyle = 'bold';
        }
      },
    });
    y = lastTableEndY(doc) + 16;
  }

  // Compact 6-month history.
  const history = bill.history.slice(-6);
  if (history.length > 0) {
    autoTable(doc, {
      startY: y,
      head: [['Month', 'Status', 'Units', 'Bill (Rs)', 'Payment (Rs)']],
      body: history.map((row) => [
        pdfText(row.month),
        pdfText(row.status || '—'),
        String(row.units),
        formatAmount(row.bill),
        formatAmount(row.payment),
      ]),
      theme: 'grid',
      styles: { font: 'helvetica', fontSize: 10, cellPadding: 6, textColor: INK },
      headStyles: { fillColor: GREEN_DARK, textColor: [255, 255, 255], fontStyle: 'bold' },
      columnStyles: {
        2: { halign: 'right', font: 'courier' },
        3: { halign: 'right', font: 'courier' },
        4: { halign: 'right', font: 'courier' },
      },
    });
    y = lastTableEndY(doc) + 16;
  }

  // Footer note.
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...MUTED);
  doc.text(
    pdfText(
      `Duplicate copy generated from the official bill issued by ${providerName} — verify at bill.pitc.com.pk`,
    ),
    MARGIN,
    Math.min(y + 8, doc.internal.pageSize.height - 30),
  );

  return new Blob([doc.output('arraybuffer')], { type: 'application/pdf' });
}
