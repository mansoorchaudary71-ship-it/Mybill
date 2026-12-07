/**
 * PageShell — chrome for every routed (non-home) page: breadcrumbs,
 * sibling-provider pills, and the content card. The header and footer
 * stay in App (same chrome as home). Client-side SEO is
 * handled by useSeo in App, not here, so the home route gets it too.
 */

import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import type { RouteKind, RouteRecord } from "../router/routes";
import { toHref } from "../router/router";

/** Sibling-pills heading varies by page family — never "electricity bill" on a gas/water/guide page. */
function siblingHeading(kind: RouteKind): string {
  switch (kind) {
    case "disco":
      return "Check another electricity bill";
    case "hub":
      return "More bill hubs";
    case "info":
      return "More bills in this category";
    case "tool":
      return "More tools";
    case "guide":
      return "More guides";
    default:
      return "More pages";
  }
}

export function PageShell({
  route,
  children,
}: {
  route: RouteRecord;
  children: ReactNode;
}) {
  const crumbs = route.breadcrumbs;
  // Per-page override where the kind-based heading would duplicate
  // another page's h2 (help-center, contact, net-metering tool).
  const sibHeading = route.siblingHeading ?? siblingHeading(route.kind);
  return (
    <div className="space-y-8">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1 text-sm text-ink-3">
          {crumbs.map((crumb, i) => {
            const isLast = i === crumbs.length - 1;
            return (
              <li key={i} className="flex items-center gap-1">
                {i > 0 && (
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                )}
                {crumb.href && !isLast ? (
                  <a
                    href={toHref(crumb.href)}
                    className="font-medium text-oneui-text hover:underline"
                  >
                    {crumb.label}
                  </a>
                ) : (
                  <span
                    aria-current={isLast ? "page" : undefined}
                    className={isLast ? "font-semibold text-ink-2" : ""}
                  >
                    {crumb.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      {/*
        Last-updated badge — one shared home for every routed (non-home)
        page. Month-level wording only: guide pages and the bill
        estimator used to print their own "Last verified: 2 Dec 2026"
        line, which would have shown a second, different date on the
        same page, so those lines now print the source only. The exact
        verification dates still live in each guide's Article JSON-LD
        (dateModified) and the estimator's tariff source.
      */}
      <p className="text-xs text-ink-3">Last Updated: December 2026</p>

      {children}

      {/* Sibling pages (e.g. the other DISCOs) */}
      {route.siblings && route.siblings.length > 0 && (
        <section
          aria-label={sibHeading}
          className="space-y-3"
        >
          <h2 className="text-lg font-semibold text-ink">
            {sibHeading}
          </h2>
          <div className="flex flex-wrap gap-2">
            {route.siblings.map((s) => {
              const active =
                s.href.replace(/\/$/, "") === route.path.replace(/\/$/, "");
              return (
                <a
                  key={s.href}
                  href={toHref(s.href)}
                  aria-current={active ? "page" : undefined}
                  className={`${route.kind === "disco" ? "disco-card " : ""}min-h-[36px] inline-flex items-center px-3.5 rounded-full border text-xs font-medium transition-colors ${
                    active
                      ? "bg-white dark:bg-surface-2 text-ink border-oneui shadow-sm"
                      : "bg-surface border-line text-ink-2 hover:border-oneui hover:text-oneui-text"
                  }`}
                >
                  {s.label}
                </a>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
