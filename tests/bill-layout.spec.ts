/**
 * Bill layout regression tests — the Dec 2026 cut-off bill fix.
 *
 * Renders the REAL PITC bill fixture (src/utils/__fixtures__/
 * pitc-bill-sample.html, sanitised by the production sanitizeBillHtml)
 * with the REAL PITC stylesheets vendored under
 * src/utils/__fixtures__/pitc/ and the REAL bill functions (bundled at
 * test time from src/ with esbuild). No live PITC calls: the fixture's
 * <base> is rewritten to the local test server, the Google Fonts link is
 * stripped (the bill falls back to Arial, as in any offline render), and
 * the test asserts no request ever leaves the local server.
 *
 * Assertions (mobile 366px and desktop 1000px):
 *  - the LAST row ("PAYABLE AFTER DUE DATE … After 14--EC") is fully
 *    visible — no ancestor clips it;
 *  - no empty area under the bill (the A4 box height tracks content);
 *  - the dead "Bill | Tax Certificate" tab bar is gone;
 *  - the PDF is ONE A4 page showing the whole bill, with the LESCO logo
 *    painted into the capture.
 * A control case renders a taller variant of the fixture (a 300px
 * spacer pushes the last row past the A4 box) WITHOUT the embed-fix
 * stylesheet and asserts the last row IS clipped, so the test is proven
 * to detect the bug it guards against. (The unmodified fixture is
 * 1121px tall and just fits the 1123px box, so it alone cannot prove
 * the clipping.)
 */
import { test, expect } from '@playwright/test';
import http from 'node:http';
import { readFileSync } from 'node:fs';
import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { sanitizeBillHtml } from '../src/utils/sanitizeBillHtml';
import { LOGO_PNG_B64 } from '../src/utils/__fixtures__/pitc/images/companies/lesco/logo.b64';
import type {
  findBillRoot,
  measureBillDocument,
  waitForBillAssets,
} from '../src/utils/billLayout';
import type { downloadOriginalBillPdf } from '../src/utils/billPdf';

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO = join(__dirname, '..');
const FIXTURE_DIR = join(REPO, 'src/utils/__fixtures__/pitc');

const HARNESS_HTML = `<!doctype html><html><head><meta charset="utf-8">
<style>html,body{margin:0;padding:0;background:#f5f5f5} #wrap{margin:0 auto;background:#fff} iframe{border:0;display:block;background:#fff}</style>
</head><body>
<div id="wrap"><iframe id="bill" sandbox="allow-same-origin allow-modals" title="bill"></iframe></div>
<script src="/bundle.js"></script>
<script>
window.__harness = {
  async mount(path) {
    const iframe = document.getElementById('bill');
    iframe.src = path;
    await new Promise((resolve) => { iframe.onload = resolve; });
    const doc = iframe.contentDocument;
    await window.__billTools.waitForBillAssets(doc);
    // Measure until stable, mirroring BillCheckerView's continuous
    // ResizeObserver re-measurement: the first measure can under-read
    // the width while the 794px bill is still centred inside a narrower
    // iframe viewport (negative left offset), and each resize re-centres
    // it until the iframe is exactly the bill's width.
    let size = window.__billTools.measureBillDocument(doc);
    if (!size) throw new Error('bill did not measure');
    for (let i = 0; i < 12; i += 1) {
      const wrap = document.getElementById('wrap');
      const scale = Math.min(1, wrap.clientWidth / size.width);
      iframe.style.width = size.width + 'px';
      iframe.style.height = size.height + 'px';
      iframe.style.transform = 'scale(' + scale + ')';
      iframe.style.transformOrigin = 'top left';
      wrap.style.height = Math.ceil(size.height * scale) + 'px';
      await new Promise((r) => requestAnimationFrame(r));
      const next = window.__billTools.measureBillDocument(doc);
      if (!next) throw new Error('bill lost its size');
      if (next.width === size.width && next.height === size.height) {
        return { size, scale };
      }
      size = next;
    }
    throw new Error('bill size did not settle');
  },
};
</script>
</body></html>`;

let server: http.Server;
let baseUrl: string;

test.beforeAll(async () => {
  // Bundle the real bill functions for the browser.
  const outDir = await mkdtemp(join(tmpdir(), 'mybill-harness-'));
  await build({
    entryPoints: [join(__dirname, 'harness-entry.ts')],
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: 'es2022',
    outfile: join(outDir, 'bundle.js'),
    logLevel: 'silent',
  });
  const bundleJs = readFileSync(join(outDir, 'bundle.js'));

  // Sanitise the real fixture with the production code, then point it
  // at the local server (no live PITC) and drop the Google Fonts link
  // (offline render falls back to Arial).
  const rawFixture = readFileSync(
    join(REPO, 'src/utils/__fixtures__/pitc-bill-sample.html'),
    'utf-8',
  );
  let fixtureHtml = sanitizeBillHtml(rawFixture);
  fixtureHtml = fixtureHtml.replace(
    /<base href="https:\/\/bill\.pitc\.com\.pk\/">/,
    '<base href="/">',
  );
  fixtureHtml = fixtureHtml.replace(
    /<link[^>]*fonts\.googleapis\.com[^>]*>/gi,
    '',
  );
  const fixtureNoFix = fixtureHtml.replace(
    /<style id="mybill-embed-fixes">[\s\S]*?<\/style>/,
    '',
  );
  // A bill taller than one A4 page: the real fixture is 1121px tall and
  // just fits the 1123px A4 box, so the control needs extra content to
  // prove the fixed-height box clips. 300px spacer before the footer
  // pushes the last row ~300px past the box. flex:none is required: the
  // A4 box is a column flex container and a plain height would be
  // shrunk away by flex-shrink.
  const fixtureTallNoFix = fixtureNoFix.replace(
    '<footer',
    '<div style="height:300px;flex:none" data-test-spacer></div><footer',
  );

  const routes = new Map<string, { body: Buffer; type: string }>([
    ['/bundle.js', { body: bundleJs, type: 'text/javascript' }],
    ['/fixture.html', { body: Buffer.from(fixtureHtml), type: 'text/html' }],
    ['/fixture-nofix.html', { body: Buffer.from(fixtureNoFix), type: 'text/html' }],
    ['/fixture-tall-nofix.html', { body: Buffer.from(fixtureTallNoFix), type: 'text/html' }],
    [
      '/styles/gbill-design.css',
      { body: readFileSync(join(FIXTURE_DIR, 'gbill-design.css')), type: 'text/css' },
    ],
    [
      '/styles/gbill-design-app.css',
      { body: readFileSync(join(FIXTURE_DIR, 'gbill-design-app.css')), type: 'text/css' },
    ],
    [
      '/styles/bill-fonts/fonts.css',
      { body: readFileSync(join(FIXTURE_DIR, 'fonts.css')), type: 'text/css' },
    ],
    [
      '/images/companies/lesco/logo.png',
      // The logo is stored base64-encoded (logo.b64.ts) because the repo
      // push route accepts text files only; these bytes are the PITC PNG.
      { body: Buffer.from(LOGO_PNG_B64, 'base64'), type: 'image/png' },
    ],
  ]);

  server = http.createServer((req, res) => {
    const url = new URL(req.url ?? '/', 'http://127.0.0.1');
    if (url.pathname === '/') {
      res.writeHead(200, { 'content-type': 'text/html' });
      res.end(HARNESS_HTML);
      return;
    }
    const hit = routes.get(url.pathname);
    if (hit) {
      res.writeHead(200, { 'content-type': hit.type });
      res.end(hit.body);
      return;
    }
    res.writeHead(404, { 'content-type': 'text/plain' });
    res.end('not found');
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  if (!address || typeof address === 'string') throw new Error('no server address');
  baseUrl = `http://127.0.0.1:${address.port}`;
});

test.afterAll(async () => {
  await new Promise<void>((resolve) => server.close(() => resolve()));
});

/** Layout facts about the bill inside the iframe, in iframe-document coords. */
async function billFacts(page: import('@playwright/test').Page) {
  return page.evaluate(() => {
    const iframe = document.querySelector<HTMLIFrameElement>('#bill')!;
    const doc = iframe.contentDocument!;
    const root = doc.querySelector<HTMLElement>('.a4-container')!;
    const tabs = doc.querySelector<HTMLElement>('.tabs');
    const inactiveTab = doc.querySelector<HTMLElement>('.tab-content:not(.active)');
    // The LAST row of the bill: the slip's "After 14--EC" cell.
    const lateBoxes = Array.from(doc.querySelectorAll<HTMLElement>('.slip-late-box'));
    const lastRow = lateBoxes[lateBoxes.length - 1];
    const rootRect = root.getBoundingClientRect();
    const rowRect = lastRow.getBoundingClientRect();
    // Walk the row's ancestors: does any of them clip it?
    const clipping: string[] = [];
    let el: HTMLElement | null = lastRow;
    while (el && el !== doc.body) {
      const cs = doc.defaultView!.getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const overflows =
        cs.overflow === 'hidden' || cs.overflowX === 'hidden' || cs.overflowY === 'hidden';
      if (overflows && (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1)) {
        const visibleBottom = r.top + el.clientHeight;
        if (rowRect.bottom > visibleBottom + 1) clipping.push(`${el.className || el.tagName} (overflow hidden, hides ${Math.round(rowRect.bottom - visibleBottom)}px of the last row)`);
      }
      el = el.parentElement;
    }
    const logo = doc.querySelector<HTMLImageElement>('img.header-brand-emblem');
    return {
      rootHeight: Math.round(rootRect.height),
      rootScrollHeight: root.scrollHeight,
      rootBottom: Math.round(rootRect.bottom),
      rowBottom: Math.round(rowRect.bottom),
      gapBelowLastRow: Math.round(rootRect.bottom - rowRect.bottom),
      bodyScrollHeight: doc.body.scrollHeight,
      tabsDisplay: tabs ? doc.defaultView!.getComputedStyle(tabs).display : 'absent',
      tabsVisible: tabs ? tabs.getBoundingClientRect().height > 0 : false,
      inactiveTabVisible: inactiveTab ? inactiveTab.getBoundingClientRect().height > 0 : false,
      clipping,
      logoLoaded: !!logo && logo.complete && logo.naturalWidth > 0,
      logoRect: logo
        ? (() => {
            const r = logo.getBoundingClientRect();
            return { x: Math.round(r.left - rootRect.left), y: Math.round(r.top - rootRect.top), w: Math.round(r.width), h: Math.round(r.height) };
          })()
        : null,
      measured: window.__billTools.measureBillDocument(doc),
    };
  });
}

for (const width of [366, 1000]) {
  test(`bill renders whole at ${width}px: last row visible, no empty area, no tab bar`, async ({ page }) => {
    const external: string[] = [];
    page.on('request', (req) => {
      const host = new URL(req.url()).hostname;
      if (!host.startsWith('127.0.0.1')) external.push(req.url());
    });
    await page.setViewportSize({ width, height: 900 });
    await page.goto(baseUrl + '/');
    const mounted = await page.evaluate(() => window.__harness.mount('/fixture.html'));
    expect(mounted.size.width).toBe(794);
    const facts = await billFacts(page);

    // The logo the bill carries must have loaded (it is what the PDF shows).
    expect(facts.logoLoaded).toBe(true);
    // The dead tab bar and the inactive Tax Certificate pane are gone.
    expect(facts.tabsDisplay).toBe('none');
    expect(facts.tabsVisible).toBe(false);
    expect(facts.inactiveTabVisible).toBe(false);
    // Nothing clips the last row.
    expect(facts.clipping).toEqual([]);
    expect(facts.rowBottom).toBeLessThanOrEqual(facts.rootBottom + 1);
    // No empty area under the bill: the A4 box ends just after the last row
    // (14px padding + footer spacing), and the document ends with the box.
    expect(facts.gapBelowLastRow).toBeLessThan(60);
    expect(facts.bodyScrollHeight - facts.rootBottom).toBeLessThan(60);
    // The measured size is the content size: the bill's bottom edge in
    // document coords (the A4 box sits 41px below the document top inside
    // PITC's tab-panel frame — border + padding — and measureBillDocument
    // deliberately includes that offset so the iframe is tall enough).
    expect(facts.measured?.height).toBe(facts.rootBottom);
    expect(external).toEqual([]);
  });
}

test('control: without the embed fix a taller bill IS clipped', async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 900 });
  await page.goto(baseUrl + '/');
  await page.evaluate(() => window.__harness.mount('/fixture-tall-nofix.html'));
  const facts = await page.evaluate(() => {
    const iframe = document.querySelector<HTMLIFrameElement>('#bill')!;
    const doc = iframe.contentDocument!;
    const root = doc.querySelector<HTMLElement>('.a4-container')!;
    const lateBoxes = Array.from(doc.querySelectorAll<HTMLElement>('.slip-late-box'));
    const lastRow = lateBoxes[lateBoxes.length - 1];
    const cs = doc.defaultView!.getComputedStyle(root);
    return {
      rootHeight: root.getBoundingClientRect().height,
      rootOverflow: cs.overflow,
      rowBottom: lastRow.getBoundingClientRect().bottom,
      rootTop: root.getBoundingClientRect().top,
    };
  });
  // The un-fixed A4 box is a fixed 1123px tall, overflow hidden.
  expect(facts.rootHeight).toBe(1123);
  expect(facts.rootOverflow).toBe('hidden');
  expect(facts.rowBottom - facts.rootTop).toBeGreaterThan(1123);
});

test('PDF is one A4 page with the LESCO logo painted in', async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 900 });
  await page.goto(baseUrl + '/');
  await page.evaluate(() => window.__harness.mount('/fixture.html'));
  const facts = await billFacts(page);
  expect(facts.logoLoaded).toBe(true);
  expect(facts.logoRect).not.toBeNull();

  // The logo region must actually paint (not a blank/failed image).
  const sample = await page.evaluate((rect) => {
    const iframe = document.querySelector<HTMLIFrameElement>('#bill')!;
    return window.__billTools.sampleBillRegion(iframe, rect);
  }, facts.logoRect!);
  expect(sample.nonWhiteRatio).toBeGreaterThan(0.3);

  // The real download path: capture the download, count PDF pages.
  const downloadPromise = page.waitForEvent('download', { timeout: 30000 });
  await page.evaluate(() => {
    const iframe = document.querySelector<HTMLIFrameElement>('#bill')!;
    return window.__billTools.downloadOriginalBillPdf(iframe, '01123456789011');
  });
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('MyBillPakPak-01123456789011.pdf');
  const path = await download.path();
  const pdf = readFileSync(path!);
  expect(pdf.subarray(0, 5).toString()).toBe('%PDF-');
  const pages = pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? [];
  expect(pages.length).toBe(1);
  expect(pdf.length).toBeGreaterThan(10000);
});

// Keep the harness typings local to the test page.
declare global {
  interface Window {
    __harness: {
      mount: (path: string) => Promise<{ size: { width: number; height: number }; scale: number }>;
    };
    // Must match the declaration in tests/harness-entry.ts exactly
    // (same typeof types) or tsc rejects the duplicate Window property.
    __billTools: {
      sanitizeBillHtml: typeof sanitizeBillHtml;
      findBillRoot: typeof findBillRoot;
      measureBillDocument: typeof measureBillDocument;
      waitForBillAssets: typeof waitForBillAssets;
      downloadOriginalBillPdf: typeof downloadOriginalBillPdf;
      sampleBillRegion: (
        iframe: HTMLIFrameElement,
        region: { x: number; y: number; w: number; h: number },
      ) => Promise<{ nonWhiteRatio: number; width: number; height: number }>;
    };
  }
}
