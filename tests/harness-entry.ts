/**
 * Harness entry for tests/bill-layout.spec.ts — bundles the REAL bill
 * functions (sanitiser, layout helpers, PDF capture) into a single
 * browser script so the Playwright test exercises the production code
 * paths, not a reimplementation. Built at test time with esbuild into a
 * temp dir; never committed.
 */
import { sanitizeBillHtml } from '../src/utils/sanitizeBillHtml';
import {
  findBillRoot,
  measureBillDocument,
  waitForBillAssets,
} from '../src/utils/billLayout';
import { downloadOriginalBillPdf } from '../src/utils/billPdf';
import html2canvas from 'html2canvas';

declare global {
  interface Window {
    __billTools: {
      sanitizeBillHtml: typeof sanitizeBillHtml;
      findBillRoot: typeof findBillRoot;
      measureBillDocument: typeof measureBillDocument;
      waitForBillAssets: typeof waitForBillAssets;
      downloadOriginalBillPdf: typeof downloadOriginalBillPdf;
      /** Capture the bill element to a canvas and sample a region. */
      sampleBillRegion: (
        iframe: HTMLIFrameElement,
        region: { x: number; y: number; w: number; h: number },
      ) => Promise<{ nonWhiteRatio: number; width: number; height: number }>;
    };
  }
}

async function sampleBillRegion(
  iframe: HTMLIFrameElement,
  region: { x: number; y: number; w: number; h: number },
): Promise<{ nonWhiteRatio: number; width: number; height: number }> {
  const doc = iframe.contentDocument;
  if (!doc) throw new Error('iframe has no document');
  await waitForBillAssets(doc);
  const root = findBillRoot(doc);
  const size = measureBillDocument(doc);
  if (!root || !size) throw new Error('bill has no readable size');
  const canvas = await html2canvas(root, {
    scale: 1,
    useCORS: true,
    logging: false,
    backgroundColor: '#ffffff',
    width: size.width,
    height: size.height,
    windowWidth: size.width,
    windowHeight: size.height,
    scrollX: 0,
    scrollY: 0,
  });
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('no 2d context');
  const data = ctx.getImageData(region.x, region.y, region.w, region.h).data;
  let nonWhite = 0;
  const total = region.w * region.h;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i] < 250 || data[i + 1] < 250 || data[i + 2] < 250) nonWhite += 1;
  }
  return { nonWhiteRatio: total ? nonWhite / total : 0, width: canvas.width, height: canvas.height };
}

window.__billTools = {
  sanitizeBillHtml,
  findBillRoot,
  measureBillDocument,
  waitForBillAssets,
  downloadOriginalBillPdf,
  sampleBillRegion,
};
