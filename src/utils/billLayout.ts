/**
 * Layout helpers for the embedded official bill (the sanitised PITC page
 * inside the full-bill iframe). Shared by the on-screen view and the PDF.
 *
 * Why this exists (Dec 2026 bug: bill cut off at the bottom, big empty
 * area under it, PDF identical):
 *
 * 1. The old measurement read `documentElement.scrollHeight`. That value is
 *    max(content height, IFRAME viewport height), so once the iframe had
 *    been sized too tall (e.g. measured before PITC's stylesheet arrived,
 *    when the unstyled bill is far taller) it could never shrink again:
 *    a permanent blank gap. We now measure the BILL ELEMENT itself, whose
 *    size does not depend on the iframe's own height.
 * 2. The bill's wrapper boxes are unlocked by the CSS that
 *    `sanitizeBillHtml` appends (heights, overflow, transforms), so the
 *    element's real size is also its visible size — nothing is clipped on
 *    screen or in the PDF capture.
 */

/** Selectors for the bill's root, most specific first. */
const BILL_ROOT_SELECTORS = [
  '.a4-container',
  '.bill-canvas-viewport',
  '.gbn-app-shell',
] as const;

export interface BillSize {
  width: number;
  height: number;
}

/** The element that IS the bill (falls back to <body> for unknown markup). */
export function findBillRoot(doc: Document): HTMLElement | null {
  for (const selector of BILL_ROOT_SELECTORS) {
    const el = doc.querySelector<HTMLElement>(selector);
    if (el) return el;
  }
  return doc.body;
}

/**
 * Natural size of the bill in CSS pixels, or null while it has no layout
 * (collapsed / not loaded yet). Independent of the iframe's own size.
 */
export function measureBillDocument(doc: Document): BillSize | null {
  const root = findBillRoot(doc);
  if (!root) return null;
  const view = doc.defaultView;
  const scrollX = view?.scrollX ?? 0;
  const scrollY = view?.scrollY ?? 0;
  const rect = root.getBoundingClientRect();
  // Right/bottom edge in document coordinates, so any margin or offset
  // above/left of the bill is included and nothing is clipped. Content that
  // overflows the root (scrollWidth/Height) is included as well.
  const width = Math.ceil(
    Math.max(rect.left + scrollX + root.scrollWidth, rect.right + scrollX),
  );
  const height = Math.ceil(
    Math.max(rect.top + scrollY + root.scrollHeight, rect.bottom + scrollY),
  );
  return width > 0 && height > 0 ? { width, height } : null;
}

/**
 * Wait (bounded) until fonts and images in the bill document have finished
 * loading, so a measurement or capture does not run on a half-loaded
 * layout. Never rejects and never waits longer than `timeoutMs`.
 */
export async function waitForBillAssets(
  doc: Document,
  timeoutMs = 3000,
): Promise<void> {
  const pending: Promise<unknown>[] = [];
  const fonts = (doc as Document & { fonts?: { ready?: Promise<unknown> } })
    .fonts;
  if (fonts?.ready) pending.push(fonts.ready.catch(() => undefined));
  for (const img of Array.from(doc.images)) {
    if (img.complete) continue;
    pending.push(
      new Promise<void>((resolve) => {
        img.addEventListener('load', () => resolve(), { once: true });
        img.addEventListener('error', () => resolve(), { once: true });
      }),
    );
  }
  if (pending.length === 0) return;
  await Promise.race([
    Promise.all(pending),
    new Promise<void>((resolve) => setTimeout(resolve, timeoutMs)),
  ]);
}
