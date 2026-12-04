/**
 * InfoPage — renderer for the informational utility pages
 * (src/data/routes/info.ts). Reads the current route record via the
 * router context, so SSR prerender and client agree.
 *
 * Records WITH a Mode B handoff block (the 20 providers that redirect
 * to their own portal) render as three tabs — Check Bill (the handoff
 * form, open by default), Find your ID (the record's condensed findId
 * lines) and FAQs — with the related-links row below the tabs. No
 * article prose is rendered on these pages.
 *
 * Records WITHOUT a handoff (AJK) render the classic layout unchanged:
 * H1, content card, FAQ section.
 */

import type { ReactElement } from "react";
import { ContentBlocks } from "./ContentBlocks";
import { CompanyTabs } from "./CompanyTabs";
import { PortalHandoff } from "./PortalHandoff";
import { getRoute } from "../router/routes";
import { useRouteLocation } from "../router/router";
import { getProviderById } from "../utils/providers";

const H1_CLASS =
  "text-2xl sm:text-3xl font-semibold tracking-[-0.01em] text-ink";

export function InfoPage(): ReactElement {
  const { path } = useRouteLocation();
  const route = getRoute(path);
  const content = route?.content ?? [];
  const faq = route?.faq ?? [];
  const h1 = (route?.title ?? "MyBillPak").replace(/ \| MyBillPak$/, "");
  const handoff = content.find((b) => b.type === "handoff");
  const links = content.find((b) => b.type === "links");

  if (handoff) {
    const providerName =
      getProviderById(handoff.provider)?.name ?? "this provider";
    return (
      <div className="space-y-8">
        <section className="pt-2 space-y-3">
          <h1 className={H1_CLASS}>{h1}</h1>
        </section>
        <CompanyTabs
          checkBill={<PortalHandoff providerId={handoff.provider} />}
          findId={route?.findId ?? []}
          faq={faq}
          faqHeading={`Frequently asked questions about ${providerName} bills`}
        />
        {links ? (
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-ink">
              Related {providerName} bill checks and tools
            </h2>
            <ContentBlocks blocks={[links]} />
          </section>
        ) : null}
      </div>
    );
  }

  // No handoff (AJK): classic content + FAQ layout, unchanged.
  return (
    <div className="space-y-8">
      <section className="pt-2 space-y-3">
        <h1 className={H1_CLASS}>{h1}</h1>
      </section>
      {content.length > 0 ? (
        <section className="bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-6 sm:p-8">
          <ContentBlocks blocks={content} />
        </section>
      ) : null}
      {faq.length > 0 ? (
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-[-0.01em] text-ink">
            Frequently asked questions about AJK bills
          </h2>
          <ContentBlocks blocks={[{ type: "faq", items: faq }]} />
        </section>
      ) : null}
    </div>
  );
}
