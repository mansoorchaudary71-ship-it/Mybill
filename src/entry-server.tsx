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
import { getAllRoutes, getRoute, registerRoutes } from "./router/routes";
import type { RouteRecord } from "./router/routes";
// SSR-only: registers the hub routes (5 portals + 149 institution
// pages) into the registry at module load, so the prerender loop and
// the sitemap see them. This module is never imported by the client
// bundle — the client loads hub data on demand via ensureHubRoutes.
import "./data/hub/hubSsr";
// SSR-only (route-splitting 2026-12-11): the lazy route groups are
// statically imported here so the prerender loop and the sitemap see
// every route, exactly as the hub data above. The client bundle never
// imports this file — it loads each group on demand via
// ensureRouteGroup in src/router/routes.ts. A NEW group file must be
// added here (and to the loaders/map in routes.ts) or it will not
// prerender.
import { routes as guidesRoutes } from "./data/routes/guides";
import { routes as infoRoutes } from "./data/routes/info";
import { routes as pillarsRoutes } from "./data/routes/pillars";
import { routes as pagesRoutes } from "./data/routes/pages";
import { routes as toolsRoutes } from "./data/routes/tools";
import { routes as guidesIndexRoutes } from "./data/routes/guidesIndex";
import { normalizePath } from "./router/router";

registerRoutes([
  ...guidesRoutes,
  ...infoRoutes,
  ...pillarsRoutes,
  ...pagesRoutes,
  ...toolsRoutes,
  ...guidesIndexRoutes,
]);

// registerRoutes upserts by path, so a duplicate path across groups
// would silently overwrite instead of failing the build the way the
// old eager-glob discovery did. Restore that fail-fast guard for the
// full registry (eager + lazy groups + hub).
{
  const seen = new Set<string>();
  for (const r of getAllRoutes()) {
    const p = normalizePath(r.path);
    if (seen.has(p)) {
      throw new Error(`Duplicate route path in registry: ${p}`);
    }
    seen.add(p);
  }
}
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
  const ogImage = route?.ogImage
    ? `${SITE_URL}${route.ogImage}`
    : `${SITE_URL}/og-default.png`;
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
