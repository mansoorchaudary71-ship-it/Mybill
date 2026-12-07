/** Clean 404 page for unknown paths (also prerendered to dist/404.html
 * as the GitHub Pages fallback). */

import { useEffect } from "react";
import { toHref } from "../router/router";
import { FETCH_PROVIDERS } from "../utils/providers";
import { resolveMovedSlug, stripLegacyMybillPrefix } from "../utils/legacyPath";

export function NotFoundPage() {
  // Old github.io links still carry the "/Mybill/" prefix, which is not a
  // route on the custom domain. GitHub Pages serves this 404 page at any
  // depth, so catch those here and send the visitor to the matching path.
  useEffect(() => {
    const target = stripLegacyMybillPrefix(window.location.pathname);
    if (target !== null) {
      window.location.replace(
        target + window.location.search + window.location.hash,
      );
      return;
    }
    // Old /<id>-bill/ slugs (ke, wasa-fsd, wasa-rwp, kwsc) never matched
    // a route; send the visitor to the real company page instead.
    const moved = resolveMovedSlug(window.location.pathname);
    if (moved !== null) {
      window.location.replace(
        moved + window.location.search + window.location.hash,
      );
    }
  }, []);

  return (
    <div className="space-y-8">
      <section className="pt-2 space-y-3 text-center">
        <p className="text-5xl font-semibold tracking-[-0.01em] text-oneui-text">404</p>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.01em] text-ink">
          That page does not exist
        </h1>
        <p className="text-[15px] leading-relaxed text-ink-2 max-w-[60ch] mx-auto">
          The link may be mistyped, or the page may have moved. You can check
          any electricity bill from the home page — pick your company below.
        </p>
        <div className="pt-2">
          <a
            href={toHref("/")}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#166534] px-5 py-2 text-sm font-medium text-white shadow-oneui transition-colors hover:bg-[#166534]/90"
          >
            Go to the home page
          </a>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-ink text-center">
          Check an electricity bill
        </h2>
        <div className="flex flex-wrap justify-center gap-2">
          {FETCH_PROVIDERS.map((p) => (
            <a
              key={p.id}
              href={toHref(p.route)}
              className="min-h-[36px] inline-flex items-center px-3.5 rounded-lg bg-surface border border-line text-xs font-medium text-ink-2 hover:border-oneui hover:text-oneui-text transition-colors"
            >
              {p.name} Bill
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
