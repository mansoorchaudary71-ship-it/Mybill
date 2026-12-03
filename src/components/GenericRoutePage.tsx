/**
 * GenericRoutePage — fallback renderer for route records that carry no
 * `component`: the page renders from the record's own `content` + `faq`
 * data (the contract in src/router/routes.ts). H1 comes from the
 * record's `heading` or, when absent, the last breadcrumb label.
 */

import { ContentBlocks } from "./ContentBlocks";
import type { RouteRecord } from "../router/routes";

export function GenericRoutePage({ route }: { route: RouteRecord }) {
  const content = route.content ?? [];
  const faq = route.faq ?? [];
  const heading =
    route.heading ??
    route.breadcrumbs[route.breadcrumbs.length - 1]?.label ??
    route.title;
  return (
    <div className="space-y-8">
      <section className="pt-2 space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] text-ink">
          {heading}
        </h1>
        <p className="text-[15px] leading-relaxed text-ink-2 max-w-[68ch]">
          {route.description}
        </p>
      </section>
      {content.length > 0 && <ContentBlocks blocks={content} />}
      {faq.length > 0 && (
        <ContentBlocks blocks={[{ type: "faq", items: faq }]} />
      )}
    </div>
  );
}
