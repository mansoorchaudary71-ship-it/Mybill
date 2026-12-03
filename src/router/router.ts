/**
 * Tiny custom client-side router for MyBill.
 *
 * Why custom (no react-router):
 * - The site has ~39 mostly-static routes and a single-page tab UI; a
 *   100-line router is smaller than the dependency and keeps full control
 *   over the /Mybill/ GitHub Pages base prefix and the prerender contract.
 * - The router must work in three runtimes: the Vite client bundle, the
 *   Vite SSR bundle (prerender), and plain full-page loads of prerendered
 *   HTML. A dependency would not buy anything here.
 *
 * Base-prefix rule:
 * - The live site is served from GitHub Pages at /Mybill/. Every internal
 *   link is built with `toHref()` = SITE_BASE + path, so prerendered HTML
 *   and the hydrated client agree on hrefs (no hydration mismatch).
 * - `normalizePath()` strips that prefix (when present), a trailing
 *   `/index.html`, and a trailing slash, so the same code works when the
 *   build is served from a domain root, from /Mybill/, or from the Vite
 *   dev server.
 */

import { createContext, useContext } from "react";

export const SITE_BASE = "/Mybill";

/** Live base URL used for canonical + OG URLs and the sitemap. */
export const SITE_URL = "https://mansoorchaudary71-ship-it.github.io/Mybill";

/** Build an internal href, e.g. toHref('/lesco-bill/') -> '/Mybill/lesco-bill/'. */
export function toHref(path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_BASE}${p}`;
}

/**
 * Absolute URL for a file in public/ (logos, favicons), e.g.
 * publicAsset('/logos/lesco-logo.png') -> '/Mybill/logos/lesco-logo.png'.
 *
 * Why not assetUrl() from providers.ts: that helper builds from Vite's
 * import.meta.env.BASE_URL, which is './' in the client bundle (a
 * page-relative URL — resolves to /Mybill/lesco-bill/logos/... on nested
 * routes, 404) and '/' in the SSR bundle (root-absolute — 404s on the
 * /Mybill/ Pages subpath, and mismatches the client on hydration).
 * publicAsset() is identical in SSR and in the production client, so
 * prerendered <img> tags survive hydration. When the build is served
 * from a domain root instead of /Mybill/ (e.g. the Vite dev server),
 * it falls back to a root-absolute URL.
 */
export function publicAsset(path: string | undefined): string | undefined {
  if (!path) return undefined;
  const clean = path.replace(/^\.\//, "").replace(/^\//, "");
  if (
    typeof window !== "undefined" &&
    !window.location.pathname.startsWith(SITE_BASE)
  ) {
    return `/${clean}`;
  }
  return `${SITE_BASE}/${clean}`;
}

/**
 * Normalize any pathname (or full URL string) to a route path:
 * '/Mybill/lesco-bill/' -> '/lesco-bill/', '/lesco-bill/index.html' ->
 * '/lesco-bill/', '/Mybill' -> '/', '/' -> '/'. The home route is '/';
 * every other route keeps its trailing slash.
 */
export function normalizePath(raw: string): string {
  let path = raw;
  // Accept a full URL as well as a bare pathname.
  try {
    if (/^https?:\/\//i.test(path)) path = new URL(path).pathname;
  } catch {
    // Not a parseable URL — treat it as a pathname.
  }
  if (path === SITE_BASE || path.startsWith(`${SITE_BASE}/`)) {
    path = path.slice(SITE_BASE.length) || "/";
  }
  if (path.endsWith("/index.html")) {
    path = path.slice(0, -"/index.html".length) || "/";
  }
  if (path.length > 1 && path.endsWith("/")) {
    path = path.slice(0, -1);
  }
  if (!path.startsWith("/")) path = `/${path}`;
  return path || "/";
}

/** Split a location-ish string into a normalized path + query string. */
export function splitLocation(raw: string): { path: string; search: string } {
  const [beforeHash] = raw.split("#");
  const qIndex = beforeHash.indexOf("?");
  if (qIndex === -1) return { path: normalizePath(beforeHash), search: "" };
  return {
    path: normalizePath(beforeHash.slice(0, qIndex)),
    search: beforeHash.slice(qIndex),
  };
}

/** Current route from the live browser location (client only). */
export function getCurrentLocation(): { path: string; search: string } {
  if (typeof window === "undefined") return { path: "/", search: "" };
  return splitLocation(window.location.pathname + window.location.search);
}

/**
 * React context carrying the current route (path + query string) so
 * route components (e.g. DiscoPage reading ?ref=) work identically in
 * the SSR render — where there is no window.location — and on the client.
 * App is the sole provider.
 */
export interface RouteLocation {
  path: string;
  search: string;
}

export const RouteContext = createContext<RouteLocation>({
  path: "/",
  search: "",
});

export function useRouteLocation(): RouteLocation {
  return useContext(RouteContext);
}

export const ROUTE_CHANGE_EVENT = "mybill:navigate";

/**
 * Client-side navigation: pushState + notify the router hook. Scrolls to
 * the top instantly (route changes are not tab changes, which scroll
 * smoothly — see App).
 */
export function navigate(to: string): void {
  if (typeof window === "undefined") return;
  const { path, search } = splitLocation(to);
  const url = `${SITE_BASE}${path === "/" ? "/" : `${path}/`}${search}`;
  window.history.pushState(null, "", url);
  window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  window.dispatchEvent(new CustomEvent(ROUTE_CHANGE_EVENT));
}

/**
 * True when an <a> href is an internal page link the router should handle:
 * same-origin, no file extension (pages, not assets), not an anchor-only
 * link, not explicitly external. Everything else is left to the browser.
 */
export function isRouterLink(href: string | null): boolean {
  if (!href) return false;
  if (
    href.startsWith("#") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("javascript:")
  ) {
    return false;
  }
  let url: URL;
  try {
    url = new URL(href, typeof window !== "undefined" ? window.location.href : SITE_URL);
  } catch {
    return false;
  }
  // Same-origin only. Without a window (SSR / tests) the site origin is
  // the reference — an absolute https://other-site URL must never be
  // treated as an internal route.
  const origin =
    typeof window !== "undefined"
      ? window.location.origin
      : new URL(SITE_URL).origin;
  if (url.origin !== origin) return false;
  const path = normalizePath(url.pathname);
  // Asset paths (bundled JS/CSS, logos, favicons) are never routes.
  if (
    path.startsWith("/assets/") ||
    path.startsWith("/logos/") ||
    path.startsWith("/src/assets/")
  ) {
    return false;
  }
  // A dotted last segment means a file (favicon.ico, sitemap.xml, ...).
  const last = path.split("/").pop() ?? "";
  if (last.includes(".")) return false;
  return true;
}
