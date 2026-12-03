/** Clean 404 page for unknown paths (also prerendered to dist/404.html
 * as the GitHub Pages fallback). */

import { toHref } from "../router/router";
import { PROVIDERS } from "../utils/providers";

export function NotFoundPage() {
  return (
    <div className="space-y-8">
      <section className="pt-2 space-y-3 text-center">
        <p className="text-6xl font-extrabold tracking-tight text-oneui">404</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] text-ink">
          That page does not exist
        </h1>
        <p className="text-[15px] leading-relaxed text-ink-2 max-w-[60ch] mx-auto">
          The link may be mistyped, or the page may have moved. You can check
          any electricity bill from the home page — pick your company below.
        </p>
        <div className="pt-2">
          <a
            href={toHref("/")}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-oneui px-6 py-2.5 text-[15px] font-bold text-white shadow-oneui transition-colors hover:bg-oneui/90"
          >
            Go to the home page
          </a>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-ink text-center">
          Check an electricity bill
        </h2>
        <div className="flex flex-wrap justify-center gap-2">
          {PROVIDERS.map((p) => (
            <a
              key={p.id}
              href={toHref(`/${p.id}-bill/`)}
              className="min-h-[40px] inline-flex items-center px-4 rounded-full bg-surface border border-line text-xs font-semibold text-ink-2 hover:border-oneui hover:text-oneui transition-colors"
            >
              {p.name} Bill
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
