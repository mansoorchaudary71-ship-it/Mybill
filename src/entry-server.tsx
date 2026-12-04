/**
 * SSR entry — prerender only. NOT imported by the client bundle.
 *
 * `render(url)` renders the App for one route to a string and returns
 * the route's <head> HTML. scripts/prerender.mjs calls it once per
 * registered route and writes dist/<route>/index.html.
 *
 * SSR-safety notes (audited 2026-12-02):
 * - App/HomeView/BillCheckerView/GuidesView/TrackedBillsView read
 *   localStorage only inside try/catch useState initializers, and touch
 *   window/document/navigator only inside effects or event handlers —
 *   none of which run during renderToString. No change was needed.
 * - The prerender renders every route in its idle initial state: the
 *   checker is idle, no bill is loaded, no Worker call is made.
 * - Known benign hydration difference: HomeView's live PKT clock and
 *   any saved tracker readings / saved bills render from the prerender
 *   defaults on the server and from localStorage on the client. React 19
 *   recovers from that mismatch (main.tsx logs it via
 *   onRecoverableError); it never throws.
 */

import { renderToString } from "react-dom/server";
import App from "./App";
import { getAllRoutes, getRoute } from "./router/routes";
import type { RouteRecord } from "./router/routes";
import { splitLocation, SITE_URL } from "./router/router";
import { NOT_FOUND_SEO } from "./router/useSeo";

function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** JSON-LD as a script tag; `<` is escaped so content can never close the tag. */
function jsonLdScript(obj: Record<string, unknown>): string {
  const json = JSON.stringify(obj).replace(/</g, "\\u003c");
  return `<script type="application/ld+json" data-route-jsonld="true">${json}</script>`;
}

/** Full route-specific <head> inner HTML for one route (or the 404 head). */
export function buildHead(route: RouteRecord | undefined): string {
  const title = route?.title ?? NOT_FOUND_SEO.title;
  const description = route?.description ?? NOT_FOUND_SEO.description;
  const canonical = route?.canonical ?? `${SITE_URL}/`;
  const ogTitle = route?.ogTitle ?? title;
  const ogDescription = route?.ogDescription ?? description;
  const ogImage = `${SITE_URL}/og-default.png`;
  const lines = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${esc(canonical)}" />`,
    `<meta property="og:title" content="${esc(ogTitle)}" />`,
    `<meta property="og:description" content="${esc(ogDescription)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${esc(canonical)}" />`,
    `<meta property="og:image" content="${esc(ogImage)}" />`,
    `<meta property="og:site_name" content="MyBillPak" />`,
    `<meta property="og:locale" content="en_PK" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(ogTitle)}" />`,
    `<meta name="twitter:description" content="${esc(ogDescription)}" />`,
    `<meta name="twitter:image" content="${esc(ogImage)}" />`,
    `<meta name="theme-color" content="#2FB457" />`,
    // Noto Nastaliq Urdu only on routes that show Urdu text (home
    // tagline + the Urdu bill guides on company pages).
    ...(route?.usesUrdu
      ? [
          `<link href="https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400&display=swap" rel="stylesheet" />`,
        ]
      : []),
    ...(route?.jsonLd ?? []).map(jsonLdScript),
  ];
  return lines.join("\n    ");
}

export function render(url: string): { html: string; head: string } {
  const { path } = splitLocation(url);
  const route = getRoute(path);
  const html = renderToString(<App initialPath={url} />);
  return { html, head: buildHead(route) };
}

export { getAllRoutes };
