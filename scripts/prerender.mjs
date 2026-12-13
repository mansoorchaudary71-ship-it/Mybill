/**
 * Prerender step — runs AFTER `vite build` and AFTER the SSR server
 * bundle build, as the last step of `npm run build`:
 *
 *   vite build && vite build --ssr src/entry-server.tsx --outDir dist-server && node scripts/prerender.mjs
 *
 * For every registered route it renders the App to a string (idle
 * initial state — no Worker calls, no network) and writes
 * dist/<route>/index.html: the fully-rendered content inside #root plus
 * the route's <head> (title, meta, canonical, OG, JSON-LD). It also
 * writes dist/404.html (GitHub Pages fallback) and dist/sitemap.xml
 * from the real registry, and persists public/sitemap.xml for the repo.
 *
 * Asset paths: Vite emits relative asset refs (base './'). A nested
 * page (depth 1+) rebases them with '../' so they still resolve.
 * dist/404.html is served at ANY depth, so its refs use absolute root refs instead. Plain `vite preview` / a static server
 * serving dist/ at a domain root will still render every page.
 *
 * CI-safe: no browser, no network, only node + the built bundles.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const distDir = path.join(root, "dist");
// The SSR build should emit dist-server/entry-server.js (pinned by
// vite.config.ts), but newer Vite/Rolldown versions may hash it into
// dist-server/assets/entry-server-<hash>.js instead — that broke the
// Cloudflare build with ERR_MODULE_NOT_FOUND. Resolve dynamically so
// the prerender step works with either layout.
function resolveServerEntry() {
  const direct = path.join(root, "dist-server", "entry-server.js");
  if (fs.existsSync(direct)) return direct;
  const assetsDir = path.join(root, "dist-server", "assets");
  if (fs.existsSync(assetsDir)) {
    const match = fs
      .readdirSync(assetsDir)
      .filter((f) => /^entry-server-[A-Za-z0-9_-]+\.js$/.test(f))
      .sort()
      .at(-1);
    if (match) return path.join(assetsDir, match);
  }
  throw new Error(
    "prerender: no SSR entry found in dist-server/ (expected entry-server.js or assets/entry-server-*.js)",
  );
}
const serverEntry = resolveServerEntry();

const SITE_URL = "https://mybillpak.com";

const { render, getAllRoutes } = await import(serverEntry);

const template = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
if (!template.includes('<div id="root"></div>')) {
  throw new Error("prerender: dist/index.html has no empty #root div");
}
if (
  !template.includes("<!-- ROUTE_HEAD_START -->") ||
  !template.includes("<!-- ROUTE_HEAD_END -->")
) {
  throw new Error("prerender: dist/index.html is missing ROUTE_HEAD markers");
}

function injectHead(html, head) {
  return html.replace(
    /<!-- ROUTE_HEAD_START -->[\s\S]*?<!-- ROUTE_HEAD_END -->/,
    `<!-- ROUTE_HEAD_START -->\n    ${head}\n    <!-- ROUTE_HEAD_END -->`,
  );
}

function injectRoot(html, appHtml) {
  return html.replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`,
  );
}

/** Rebase relative asset refs (src="./ / href="./) for a page at `depth`. */
function rebaseAssets(html, depth) {
  if (depth === 0) return html;
  const prefix = "../".repeat(depth);
  return html.replace(/(src|href)="\.\//g, `$1="${prefix}`);
}

/** 404.html can be served at any depth — use absolute root refs. */
function absolutizeAssets(html) {
  return html.replace(/(src|href)="\.\//g, '$1="/');
}

function routeDepth(routePath) {
  if (routePath === "/") return 0;
  return routePath.replace(/^\/|\/$/g, "").split("/").length;
}

function writePage(outPath, html) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html);
  console.log(`prerender: ${path.relative(root, outPath)}`);
}

const routes = getAllRoutes();
console.log(`prerender: ${routes.length} route(s)`);

for (const route of routes) {
  const { html, head } = render(route.path);
  const depth = routeDepth(route.path);
  let page = injectHead(template, head);
  page = injectRoot(page, html);
  page = rebaseAssets(page, depth);
  const outPath =
    route.path === "/"
      ? path.join(distDir, "index.html")
      : path.join(distDir, route.path, "index.html");
  writePage(outPath, page);
}

// 404 fallback (GitHub Pages serves it for any unknown path).
{
  const { html } = render("/__not-found__");
  const head = [
    `<title>Page not found — MyBillPak</title>`,
    `<meta name="description" content="That page does not exist on MyBillPak. Check a duplicate electricity bill for any of the 11 DISCOs, free and without sign-up." />`,
    `<meta name="robots" content="noindex" />`,
    `<link rel="canonical" href="${SITE_URL}/" />`,
  ].join("\n    ");
  let page = injectHead(template, head);
  page = injectRoot(page, html);
  page = absolutizeAssets(page);
  writePage(path.join(distDir, "404.html"), page);
}

// Sitemap from the real registry (not hand-typed).
{
  const urls = routes
    .map(
      (r) =>
        `  <url>\n    <loc>${SITE_URL}${r.path}</loc>${
          r.lastmod ? `\n    <lastmod>${r.lastmod}</lastmod>` : ""
        }\n  </url>`,
    )
    .join("\n");
  const sitemap =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemap);
  fs.writeFileSync(path.join(root, "public", "sitemap.xml"), sitemap);
  console.log(`prerender: sitemap.xml (${routes.length} URL(s))`);
}

console.log("prerender: done");
