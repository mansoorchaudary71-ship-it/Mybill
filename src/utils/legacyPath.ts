/**
 * Legacy GitHub Pages subpath prefix.
 *
 * The site used to live at mansoorchaudary71-ship-it.github.io/Mybill/
 * and its old links still carry the "/Mybill/" prefix. On the custom domain
 * mybillpak.com that prefix is not a route, so a direct visit to
 * mybillpak.com/Mybill/<anything> would 404. Strip it and send the visitor
 * to the matching current path instead.
 */

/** Strip a leading "/Mybill/" or "/mybill/" prefix (case-insensitive).
 * Returns the remaining path, or null when there is no such prefix.
 * "/Mybill" and "/mybill" (no trailing slash) map to "/". */
export function stripLegacyMybillPrefix(pathname: string): string | null {
  const lower = pathname.toLowerCase();
  if (lower === "/mybill") return "/";
  if (lower.startsWith("/mybill/")) {
    return "/" + pathname.slice("/mybill/".length);
  }
  return null;
}

/**
 * Provider slugs that were built from registry ids (/<id>-bill/) but
 * never matched a real route — ke, wasa-fsd, wasa-rwp and kwsc. Old
 * bookmarks and in-app links to them 404; send the visitor to the real
 * company page instead. (Direct visits are also caught by the static
 * redirect pages under public/ — this covers in-app navigation.)
 */
const MOVED_SLUGS: Record<string, string> = {
  "/ke-bill/": "/k-electric-bill/",
  "/wasa-fsd-bill/": "/wasa-faisalabad-bill/",
  "/wasa-rwp-bill/": "/wasa-rawalpindi-bill/",
  "/kwsc-bill/": "/kwsc-karachi-bill/",
};

/** Map a moved provider slug to its real page path, or null.
 * The trailing slash is optional: '/ke-bill' and '/ke-bill/' agree. */
export function resolveMovedSlug(pathname: string): string | null {
  const key = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return MOVED_SLUGS[key] ?? null;
}
