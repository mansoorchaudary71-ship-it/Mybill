/**
 * Sanitise the official PITC bill page HTML before it is rendered in-site
 * inside a sandboxed iframe (`sandbox=""`, scripts blocked by the browser).
 *
 * The PITC bill page is a full document that depends on its own scripts to
 * finish rendering (barcode/QR generation, a "Loading your bill" overlay
 * that JavaScript hides, meter-photo zoom). With scripts blocked, the
 * overlay would stay visible and the QR/barcode canvases empty, so the
 * sanitiser removes:
 *  - all `<script>` blocks and `<noscript>` blocks (the noscript text says
 *    "You must have JavaScript enabled", which would be wrong in-site),
 *  - the `#loader-container` overlay (balanced-div removal),
 *  - inline event-handler attributes (`onclick="..."` etc.),
 *  - `javascript:` URLs,
 *  - `<form>`, `<object>`, `<embed>` and nested `<iframe>` elements.
 *
 * The page's own `<link>` stylesheets and `<style>` blocks are kept — the
 * bill layout depends on PITC's `gbill-design.css`. They are style-only and
 * load from the official portal the bill already came from. A
 * `<base href="https://bill.pitc.com.pk/">` is added first in `<head>` so
 * the page's relative URLs (stylesheets, images, links) resolve to the
 * official portal instead of our site — without it the bill renders
 * unstyled in the iframe and in the print window.
 *
 * Pure string code — no DOM — so it runs in the Worker and in node:test.
 */

/** Marker id of the injected override stylesheet (also makes injection idempotent). */
export const EMBED_FIX_STYLE_ID = 'mybill-embed-fixes';

/**
 * Screen-only overrides for the embedded bill. Selectors come from the
 * real PITC bill markup (see src/utils/__fixtures__/pitc-bill-sample.html):
 * `.gbn-app-shell > .tab-content > .bill-canvas-viewport > .a4-container`.
 */
export const EMBED_FIX_CSS = `@media screen{
html,body{height:auto!important;min-height:0!important;overflow:visible!important;margin:0!important;background:#fff!important}
[id^="loader"],.tabs,.noprint{display:none!important}
.tab-content:not(.active){display:none!important}
.gbn-app-shell,.tab-content,.bill-canvas-viewport,.canvas-viewport,.a4-container,.maincontent{height:auto!important;min-height:0!important;max-height:none!important;overflow:visible!important;aspect-ratio:auto!important;transform:none!important;zoom:1!important}
.bill-canvas-viewport,.canvas-viewport{position:static!important;padding:0!important}
}`;

function injectEmbedFixes(html: string): string {
  if (html.includes(`id="${EMBED_FIX_STYLE_ID}"`)) return html;
  const tag = `<style id="${EMBED_FIX_STYLE_ID}">${EMBED_FIX_CSS}</style>`;
  if (/<\/head\s*>/i.test(html)) return html.replace(/<\/head\s*>/i, `${tag}</head>`);
  if (/<body\b/i.test(html)) return html.replace(/<body\b/i, `${tag}<body`);
  return tag + html;
}

/** Remove one element (balanced open/close tags) starting at `start`. */
function removeBalancedElement(html: string, start: number): string {
  const openEnd = html.indexOf('>', start);
  if (openEnd === -1) return html.slice(0, start);
  // Tag name of the element being removed (div / form / ...).
  const tagMatch = /^<([a-zA-Z][a-zA-Z0-9]*)/.exec(html.slice(start, openEnd + 1));
  if (!tagMatch) return html.slice(0, start);
  const tag = tagMatch[1].toLowerCase();
  const openRe = new RegExp(`<${tag}(\\s[^>]*)?>`, 'gi');
  const closeRe = new RegExp(`</${tag}>`, 'gi');
  let depth = 0;
  let pos = start;
  while (pos < html.length) {
    openRe.lastIndex = pos;
    closeRe.lastIndex = pos;
    const nextOpen = openRe.exec(html);
    const nextClose = closeRe.exec(html);
    if (!nextClose) return html.slice(0, start);
    if (nextOpen && nextOpen.index < nextClose.index) {
      depth += 1;
      pos = openRe.lastIndex;
    } else {
      depth -= 1;
      pos = closeRe.lastIndex;
      if (depth === 0) return html.slice(0, start) + html.slice(pos);
    }
  }
  return html.slice(0, start);
}

/** Remove every element whose opening tag matches `openTagPattern`. */
function removeElements(html: string, openTagPattern: RegExp): string {
  let out = html;
  let match: RegExpExecArray | null;
  // Re-scan from the start after each removal: indices shift.
  while ((match = openTagPattern.exec(out)) !== null) {
    out = removeBalancedElement(out, match.index);
    openTagPattern.lastIndex = 0;
  }
  return out;
}

export function sanitizeBillHtml(html: string): string {
  let out = html;

  // Scripts and noscript warnings go first — nothing in them is content.
  out = out.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, '');
  out = out.replace(/<script\b[^>]*\/>/gi, '');
  out = out.replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript\s*>/gi, '');

  // The "Loading your bill" overlay: JavaScript would hide it; with scripts
  // blocked it would cover the bill, so remove the whole container.
  out = removeElements(out, /<div\b[^>]*\bid\s*=\s*["']loader-container["'][^>]*>/gi);

  // Nested frames / plugins / forms cannot run or submit in-site.
  out = removeElements(out, /<(object|embed|iframe)\b[^>]*>/gi);
  out = removeElements(out, /<form\b[^>]*>/gi);

  // Inline event handlers and javascript: URLs.
  out = out.replace(/\s+on[a-z]+\s*=\s*"[^"]*"/gi, '');
  out = out.replace(/\s+on[a-z]+\s*=\s*'[^']*'/gi, '');
  out = out.replace(/\s+on[a-z]+\s*=\s*[^\s>]+/gi, '');
  out = out.replace(/(href|src)\s*=\s*"javascript:[^"]*"/gi, '$1="#"');
  out = out.replace(/(href|src)\s*=\s*'javascript:[^']*'/gi, "$1='#'");

  // PITC's stylesheets, images and links are relative ("/styles/...").
  // In the sandboxed iframe — and in the print window — the document base
  // would otherwise be our site, so nothing loads and the bill renders
  // unstyled. Point relative URLs back at the official portal the bill
  // came from. <base> must come first in <head>, before any relative URL.
  if (!/<base\b/i.test(out)) {
    out = out.replace(
      /<head(\s[^>]*)?>/i,
      (match) => `${match}<base href="https://bill.pitc.com.pk/">`,
    );
  }

  return injectEmbedFixes(out);
}
