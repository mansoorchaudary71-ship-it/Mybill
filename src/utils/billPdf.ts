/**
 * Download the ORIGINAL bill as a PDF — a faithful capture of the bill
 * exactly as the official portal issued it and as it is displayed on
 * screen (the sanitised PITC HTML inside the full-bill iframe).
 *
 * This deliberately does NOT re-typeset the bill from parsed data: the
 * previous jsPDF + autotable summary rebuilt the bill from fields and
 * opened it in a new tab, which is not the authentic bill.
 *
 * Implementation: html2canvas renders the iframe's own document directly
 * (NOT jsPDF.html() — that API clones the element into the parent
 * document, where the bill's PITC stylesheets do not exist, and produced
 * a 22-page almost-blank PDF in the local probe). Rendering in the
 * iframe's own document keeps the bill's styling, and was verified in
 * the probe to preserve even cross-origin stylesheet rules. The canvas
 * is then sliced into A4 pages and saved with a direct download — no
 * new tab. html2canvas is a direct dependency (it is also jsPDF's own
 * dependency, so the module is shared, not duplicated).
 *
 * Fidelity notes (honest limits of the raster-capture path):
 * - The PDF is a high-resolution raster capture of the original bill, so
 *   the text inside it is an image, not selectable text. For selectable
 *   text use the Print button and choose "Save as PDF" in the dialog —
 *   that prints the same original bill through the browser engine.
 * - The barcode / QR graphics are drawn by PITC's JavaScript, which is
 *   blocked in the sandboxed iframe, so those graphics are empty in the
 *   on-screen bill and therefore in the PDF too. The human-readable
 *   barcode caption (the exact payment string) is part of the bill and
 *   is captured. Nothing is invented to fill the gap.
 * - Images that fail to load (e.g. a DISCO logo the portal did not serve)
 *   are skipped, never aborting the PDF.
 *
 * Pure browser code — needs a live iframe with the bill document. The
 * file name is a pure function and is unit-tested; the download itself is
 * verified end to end in the headless probe (node:test has no DOM).
 *
 * jspdf + html2canvas are loaded ON DEMAND (dynamic import), not at
 * module load: they are ~700 KB of the bundle and only needed when the
 * visitor actually downloads a PDF. The import is cached by the module
 * system, so the first download pays the load and later ones do not.
 * `warmPdfLibs()` starts that load early (e.g. on hover/focus of the
 * Download PDF button) so it is warm by click time.
 */
import { findBillRoot, measureBillDocument, waitForBillAssets } from './billLayout';

type PdfLibs = {
  jsPDF: typeof import('jspdf').jsPDF;
  html2canvas: typeof import('html2canvas').default;
};

let pdfLibsPromise: Promise<PdfLibs> | null = null;

function loadPdfLibs(): Promise<PdfLibs> {
  if (!pdfLibsPromise) {
    pdfLibsPromise = Promise.all([import('jspdf'), import('html2canvas')])
      .then(([ { jsPDF }, { default: html2canvas } ]) => ({
        jsPDF,
        html2canvas,
      }))
      .catch((err) => {
        // A failed import (e.g. a stale hashed chunk after a deploy) must
        // not poison the cache: clear it so a later retry re-attempts the
        // import instead of failing instantly on the stale error.
        pdfLibsPromise = null;
        throw err;
      });
  }
  return pdfLibsPromise;
}

/**
 * Start loading jspdf + html2canvas in the background (fire-and-forget).
 * A failed warm-up is swallowed and the cached promise cleared, so the
 * real download retries the import instead of failing on a stale error.
 */
export function warmPdfLibs(): void {
  void loadPdfLibs().catch(() => {
    pdfLibsPromise = null;
  });
}

const A4_WIDTH_PT = 595.28; // A4 width, points
const A4_HEIGHT_PT = 841.89; // A4 height, points
const A4_RATIO = A4_HEIGHT_PT / A4_WIDTH_PT; // 1.4142
const MAX_CANVAS_DIMENSION = 16000; // below the browser canvas limit

/** Direct-download file name, e.g. `MyBillPakPak-01123456789011.pdf`. */
export function billPdfFileName(referenceDigits: string): string {
  const digits = (referenceDigits || '').replace(/\D/g, '');
  return `MyBillPakPak-${digits}.pdf`;
}

export class BillPdfNotReadyError extends Error {
  constructor(message = 'The original bill is not loaded yet.') {
    super(message);
    this.name = 'BillPdfNotReadyError';
  }
}

/**
 * Render the bill document inside `iframe` into an A4 PDF and trigger a
 * direct download named `MyBillPakPak-[ReferenceNumber].pdf`. The iframe must
 * be mounted and visible (expanded) so its document has layout; the
 * caller expands it first. Throws on failure — the caller falls back to
 * the Print flow (same original bill, never a rebuilt summary) and shows
 * a friendly message, never the raw error.
 */
export async function downloadOriginalBillPdf(
  iframe: HTMLIFrameElement | null,
  referenceDigits: string,
): Promise<void> {
  const doc = iframe?.contentDocument;
  const body = doc?.body;
  if (!doc || !body) {
    throw new BillPdfNotReadyError();
  }
  // Fonts/images must be in, or the capture would paint fallback fonts and
  // blank logos.
  await waitForBillAssets(doc);
  const root = findBillRoot(doc);
  const size = measureBillDocument(doc);
  if (!root || !size) {
    throw new BillPdfNotReadyError('The original bill has no readable size yet.');
  }
  const contentWidth = size.width;
  const contentHeight = size.height;

  // Load the PDF libs only now that the bill is known ready — a caller
  // with no bill (e.g. the null-iframe test) never pays for them.
  const { jsPDF, html2canvas } = await loadPdfLibs();

  // Keep the render canvas inside the browser's canvas limits.
  const scale = Math.max(
    1,
    Math.min(
      2,
      MAX_CANVAS_DIMENSION / contentWidth,
      MAX_CANVAS_DIMENSION / contentHeight,
    ),
  );

  // Render the bill in its OWN document (stylesheets intact) — never
  // clone it into the parent page. Capture the bill element at its full measured
  // size (not <body>, which used to include the tab bar and any clipped or
  // empty area) so the PDF holds exactly the whole bill.
  const canvas = await html2canvas(root, {
    scale,
    useCORS: true,
    logging: false,
    backgroundColor: '#ffffff',
    width: contentWidth,
    height: contentHeight,
    windowWidth: contentWidth,
    windowHeight: contentHeight,
    scrollX: 0,
    scrollY: 0,
  });
  if (canvas.width <= 0 || canvas.height <= 0) {
    throw new BillPdfNotReadyError('The original bill could not be rendered.');
  }

  const pdf = new jsPDF({ unit: 'pt', format: 'a4', compress: true });
  pdf.setProperties({
    title: `MyBillPakPak duplicate bill ${referenceDigits.replace(/\D/g, '')}`,
  });

  const ratio = canvas.height / canvas.width;
  if (ratio <= A4_RATIO * 1.08) {
    // The bill is one A4 sheet (the normal case): fit the WHOLE bill on a
    // single page — never cut a row in half across two pages.
    const fit = Math.min(
      A4_WIDTH_PT / canvas.width,
      A4_HEIGHT_PT / canvas.height,
    );
    pdf.addImage(
      canvas.toDataURL('image/jpeg', 0.92),
      'JPEG',
      0,
      0,
      canvas.width * fit,
      canvas.height * fit,
    );
  } else {
    // Unusually tall bill: slice into A4 pages.
    const sliceHeight = Math.floor(canvas.width * A4_RATIO);
    const pageCount = Math.max(1, Math.ceil(canvas.height / sliceHeight));
    const slice = document.createElement('canvas');
    slice.width = canvas.width;
    slice.height = sliceHeight;
    const ctx = slice.getContext('2d');
    if (!ctx) {
      throw new BillPdfNotReadyError('The original bill could not be rendered.');
    }
    for (let page = 0; page < pageCount; page += 1) {
      if (page > 0) pdf.addPage('a4');
      const sy = page * sliceHeight;
      const sh = Math.min(sliceHeight, canvas.height - sy);
      slice.height = sh;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, slice.width, sh);
      ctx.drawImage(canvas, 0, sy, canvas.width, sh, 0, 0, canvas.width, sh);
      pdf.addImage(
        slice.toDataURL('image/jpeg', 0.92),
        'JPEG',
        0,
        0,
        A4_WIDTH_PT,
        (sh / canvas.width) * A4_WIDTH_PT,
      );
    }
  }

  await pdf.save(billPdfFileName(referenceDigits));
}
