/**
 * InstitutionPage — renderer for one hub institution page.
 * Reads the current route record via the router context (same pattern as
 * InfoPage), so SSR prerender and client agree. The record's `hubData`
 * carries the verified institution data; the article body comes from
 * the record's `content` blocks and the FAQs from `faq`.
 *
 * Mode B honesty: the primary CTA opens the VERIFIED official portal in
 * a new tab (target="_blank" rel="nofollow noopener noreferrer"). It
 * never implies MyBillPak performs the check — except for the 10 DISCO
 * pages (which are not hub pages and are not rendered here).
 */

import { lazy, Suspense, type ReactElement } from "react";
import { ArrowUpRight } from "lucide-react";
import { ContentBlocks } from "../ContentBlocks";
import { getRoute } from "../../router/routes";
import { useRouteLocation } from "../../router/router";
import {
  HUB_DISCLAIMER,
  HUB_PORTALS,
  categoryLabel,
  type DiagramId,
} from "../../data/hub/hubTypes";
import { SEARCH_INDEX } from "../../data/hub/search-index";

/**
 * Related services (internal-link depth fix, 2026-12-15): institution
 * pages were linked almost only from their portal hub (61 pages had
 * ≤3 inlinks). Each page now links 6 siblings — same portal + same
 * category first, then same portal — rotated by the page's position
 * in the index so inlinks spread evenly instead of clustering on the
 * first entries. Descriptive anchors (full service name), no footer
 * dump. SEARCH_INDEX is already in the hub chunk, so no new weight.
 */
function relatedServices(rawPath: string) {
  const path = rawPath.endsWith("/") ? rawPath : `${rawPath}/`;
  const selfIdx = SEARCH_INDEX.findIndex((e) => e.path === path);
  const self = SEARCH_INDEX[selfIdx];
  if (!self) return [];
  const pool = SEARCH_INDEX.filter(
    (e) => e.path !== path && e.path.startsWith("/institution/"),
  );
  const sameCat = pool.filter(
    (e) => e.portal === self.portal && e.category === self.category,
  );
  const samePortal = pool.filter(
    (e) => e.portal === self.portal && e.category !== self.category,
  );
  const ordered = [...sameCat, ...samePortal];
  if (ordered.length === 0) return [];
  const start = selfIdx % ordered.length;
  const rotated = [...ordered.slice(start), ...ordered.slice(0, start)];
  const seen = new Set<string>();
  return rotated
    .filter((e) => (seen.has(e.path) ? false : (seen.add(e.path), true)))
    .slice(0, 8);
}

/**
 * In-content schematic diagram (src/data/hub/diagrams.ts), loaded
 * LAZILY: diagrams.ts is its own chunk, fetched only on institution
 * pages that set `diagram`. InstitutionPage itself already lives in
 * the lazy hub chunk (hubTypes is only ever reached through
 * ensureHubRoutes' dynamic import in routes.ts), so diagrams.ts never
 * enters the client main chunk either way — the lazy import is belt
 * and braces, and keeps the hub chunk itself lean.
 */
const DiagramFigure = lazy(() =>
  import("../../data/hub/diagrams").then((mod) => ({
    default: function DiagramFigureInner({ id }: { id: DiagramId }) {
      const d = mod.DIAGRAMS[id];
      return (
        <figure className="space-y-2">
          <div
            {...(d.alt ? { role: "img", "aria-label": d.alt } : {})}
            className="overflow-hidden rounded-2xl border border-slate-200/80 dark:border-line bg-surface shadow-sm [&>svg]:block [&>svg]:h-auto [&>svg]:w-full"
            dangerouslySetInnerHTML={{ __html: d.svg }}
          />
          <figcaption className="text-center text-xs leading-relaxed text-ink-3">
            {d.caption}
          </figcaption>
        </figure>
      );
    },
  })),
);

const H1_CLASS =
  "text-2xl sm:text-3xl font-semibold tracking-[-0.01em] text-ink";

export function InstitutionPage(): ReactElement {
  const { path } = useRouteLocation();
  const route = getRoute(path);
  const data = route?.hubData;
  if (!data || data.kind !== "institution") {
    return (
      <div className="space-y-3 pt-2">
        <h1 className={H1_CLASS}>Service not found</h1>
        <p className="text-[15px] text-ink-2">
          This service page could not be loaded. Please go back to the portal
          and try again.
        </p>
      </div>
    );
  }
  const inst = data.institution;
  const content = route.content ?? [];
  const faq = route.faq ?? [];
  const isAppOnly = Boolean(inst.isAppOnly);

  return (
    <div className="space-y-8">
      {/* Header: H1 + badges + owning department */}
      <section className="bbb-panel overflow-hidden rounded-[28px]">
        <div className="bbb-header px-6 py-5 sm:px-8 space-y-3">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.01em] text-[#0b3d1e] dark:text-[#e6f4e8]">
            {inst.h1 ?? inst.name}
          </h1>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
                inst.mode === "A" ? "bbb-badge-gold" : "bbb-chip-light"
              }`}
            >
              {inst.mode === "A" ? "Instant Check" : "Official Portal"}
            </span>
            {!inst.hideCategoryBadge && (
              <span className="bbb-chip-light inline-flex items-center px-3 py-1 text-xs font-semibold">
                {categoryLabel(inst.category)}
              </span>
            )}
            <span className="inline-flex items-center rounded-full bg-white/50 dark:bg-white/10 border border-[#0b3d1e]/15 dark:border-white/20 px-3 py-1 text-xs font-medium text-[#14532d] dark:text-[#d9efdd]">
              {inst.dept}
            </span>
          </div>
        </div>
        <div className="hatch-band" aria-hidden="true" />
        <p className="px-6 py-5 sm:px-8 text-[15px] leading-relaxed text-ink-2 max-w-[68ch]">
          {inst.sections ? (inst.intro[0] ?? inst.blurb) : inst.blurb}
        </p>
      </section>

      {/* Quick-facts box (long-form guides only) */}
      {inst.quickFacts && inst.quickFacts.length > 0 && (
        <section
          aria-label="Quick facts"
          className="bbb-panel rounded-2xl p-6"
        >
          <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {inst.quickFacts.map((f) => (
              <div key={f.label} className="flex flex-col">
                <dt className="text-xs font-semibold uppercase tracking-wide text-ink-3">
                  {f.label}
                </dt>
                <dd className="text-[15px] font-medium text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* Primary CTA — the verified official portal (or the app, where
          the service has no website, or an internal next step where the
          page is a guide hub). Never a MyBillPak-hosted check. */}
      {isAppOnly ? (
        <section
          aria-label="Get the official app"
          className="bbb-panel rounded-2xl p-6 text-center space-y-2"
        >
          <h2 className="text-lg font-semibold text-ink">
            Get the official {inst.shortName} app
          </h2>
          <p className="text-sm text-ink-2 max-w-[60ch] mx-auto">
            {inst.shortName} has no website. Get the app from Google Play or
            the App Store — the publisher is the {inst.dept}. Do not trust
            any website claiming to be {inst.shortName}.
          </p>
        </section>
      ) : inst.ctaInternal ? (
        <section
          aria-label="Next step on MyBillPak"
          className="bbb-panel rounded-2xl p-6 text-center space-y-2"
        >
          {!inst.ctaLabel && (
            <h2 className="text-lg font-semibold text-ink">Next step</h2>
          )}
          <p className="text-sm text-ink-2 max-w-[60ch] mx-auto">
            {inst.ctaNote ??
              "This is a guide page with no single official portal — the next step is on MyBillPak itself."}
          </p>
          <div className="pt-2">
            <a
              href={inst.ctaInternal.href}
              className="btn-soft inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full px-7 py-2 text-[15px]"
            >
              <span>{inst.ctaLabel ?? inst.ctaInternal.label}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      ) : inst.officialUrl ? (
        <section
          aria-label="Official portal"
          className="bbb-panel rounded-2xl p-6 text-center space-y-2"
        >
          {!inst.ctaLabel && (
            <h2 className="text-lg font-semibold text-ink">
              {inst.isInfoOnly || inst.isGuideOnly
                ? `Visit the official ${inst.shortName} website`
                : `Proceed to the official ${inst.shortName} portal`}
            </h2>
          )}
          <div className="pt-2">
            <a
              href={inst.officialUrl}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="btn-soft inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full px-7 py-2 text-[15px]"
            >
              <span>
                {inst.ctaLabel ??
                  (inst.isInfoOnly || inst.isGuideOnly
                    ? `Visit Official ${inst.shortName} Website`
                    : `Proceed to Official ${inst.shortName} Portal`)}
              </span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
          <p className="text-sm text-ink-2 max-w-[60ch] mx-auto">
            {inst.ctaNote ??
              (inst.isInfoOnly || inst.isGuideOnly
                ? "The check itself happens on the department's own website — MyBillPak only explains how to use it."
                : "You will leave MyBillPak and open the department's own official portal in a new tab.")}
          </p>
          {!inst.hideCtaUrl && (
            <p className="text-xs text-ink-3 font-mono-tabular break-all">
              {inst.officialUrl}
            </p>
          )}
        </section>
      ) : null}

      {/* Verified article body */}
      {content.length > 0 && (
        <section className="bbb-panel rounded-2xl p-6 sm:p-8">
          <ContentBlocks blocks={content} />
        </section>
      )}

      {/* In-content schematic diagram — sample only, fictitious
          numbers. Shown where it helps the user find the input the
          official portal asks for. */}
      {inst.diagram ? (
        <Suspense fallback={null}>
          <DiagramFigure id={inst.diagram} />
        </Suspense>
      ) : null}

      {/* FAQs */}
      {faq.length > 0 && (
        <section className="space-y-4">
          <h2 className="bbb-h2 text-2xl font-semibold tracking-[-0.01em] text-ink">
            {inst.faqHeading ??
              `Frequently asked questions about ${inst.shortName}`}
          </h2>
          <ContentBlocks blocks={[{ type: "faq", items: faq }]} />
        </section>
      )}

      {/* After-FAQ blocks (long-form guides: related programmes) */}
      {inst.afterFaq && inst.afterFaq.length > 0 && (
        <section className="bbb-panel rounded-2xl p-6 sm:p-8">
          <ContentBlocks blocks={inst.afterFaq} />
        </section>
      )}

      {/* Related services — contextual sibling links (link-depth fix) */}
      {(() => {
        const related = relatedServices(path);
        const portal = HUB_PORTALS.find(
          (p) => p.id === SEARCH_INDEX.find((e) => e.path === (path.endsWith("/") ? path : `${path}/`))?.portal,
        );
        if (related.length === 0) return null;
        return (
          <section aria-label="Related services" className="space-y-3">
            <h2 className="bbb-h2 text-2xl font-semibold tracking-[-0.01em] text-ink">
              Related {portal?.short ?? ""} services
            </h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {related.map((e) => (
                <li key={e.path}>
                  <a
                    href={e.path}
                    className="bbb-panel flex min-h-[52px] items-center justify-between gap-3 rounded-2xl px-5 py-3 text-[15px] font-medium text-ink hover:underline"
                  >
                    <span>{e.name}</span>
                    <ArrowUpRight
                      className="w-4 h-4 shrink-0 text-ink-3"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
            {portal && (
              <p className="text-sm text-ink-2">
                Browse every service on the{" "}
                <a href={portal.path} className="font-semibold underline">
                  {portal.name} portal
                </a>
                .
              </p>
            )}
          </section>
        );
      })()}

      {/* Independent-directory disclaimer (every handoff page). */}
      <p className="text-xs leading-relaxed text-ink-3 border-t border-line pt-4">
        {HUB_DISCLAIMER}
      </p>
    </div>
  );
}
