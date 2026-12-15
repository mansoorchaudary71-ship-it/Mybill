/**
 * InfoPage — renderer for the informational utility pages
 * (src/data/routes/info.ts). Reads the current route record via the
 * router context, so SSR prerender and client agree.
 *
 * Records WITH a Mode B handoff block (the 24 providers that redirect
 * to their own portal) render as two tabs — Check Bill (the handoff
 * form, open by default) and Find your ID (the record's condensed
 * findId lines) — with the record's article content (any blocks other
 * than `handoff` and `links`), the related-links row, and the FAQs
 * section at the bottom of the page (same accordion, same FAQPage
 * JSON-LD — no FAQs tab, matching the DISCO pages).
 * Vehicle/challan pages use the same tabs with a different first-tab
 * label ("Check Challan" / "Check Record") and a WhatsApp page-share
 * row, and their headings drop the word "bill".
 *
 * Records WITHOUT a handoff (AJK) render the classic layout unchanged:
 * H1, content card, FAQ section.
 */

import type { ReactElement } from "react";
import { ContentBlocks } from "./ContentBlocks";
import { WhatsAppIcon } from "./ContactIcons";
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
    const provider = getProviderById(handoff.provider);
    const providerName = provider?.name ?? "this provider";
    // Vehicle/challan pages are not bills: the tab, FAQ and links
    // headings drop the word "bill", and a WhatsApp page-share row
    // appears below the tabs (shares the PAGE url, not a result —
    // handoff pages have no result card).
    const noun = provider?.checkNoun ?? "bill";
    const isBill = noun === "bill";
    const checkLabel =
      provider?.category === "challan"
        ? "Check Challan"
        : provider?.category === "vehicle"
          ? "Check Record"
          : "Check Bill";
    const shareable = provider?.category === "vehicle" || provider?.category === "challan";
    const shareHref = shareable
      ? `https://wa.me/?text=${encodeURIComponent(`${route?.title ?? providerName} ${route?.canonical ?? ""}`)}`
      : "";
    // Article content: any blocks other than `handoff` and `links`
    // render below the tabs (vehicle/challan pages; other handoff
    // pages have none, so this stays empty for them).
    const article = content.filter(
      (b) => b.type !== "handoff" && b.type !== "links",
    );
    return (
      <div className="space-y-8">
        <section className="pt-2 space-y-3">
          <h1 className={H1_CLASS}>{h1}</h1>
        </section>
        <CompanyTabs
          checkBill={<PortalHandoff providerId={handoff.provider} />}
          findId={route?.findId ?? []}
          checkLabel={checkLabel}
        />
        {shareable ? (
          <section className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200/80 dark:border-line bg-surface shadow-sm p-4">
            <p className="text-sm text-ink-2">
              Know someone who needs this check? Share this page:
            </p>
            <a
              href={shareHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gradient inline-flex min-h-[40px] items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-medium text-white shadow-oneui transition-all hover:brightness-[1.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oneui"
            >
              <WhatsAppIcon />
              Share on WhatsApp
            </a>
          </section>
        ) : null}
        {article.length > 0 ? (
          <section className="bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-6 sm:p-8">
            <ContentBlocks blocks={article} />
          </section>
        ) : null}
        {links ? (
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-ink">
              {isBill
                ? `Related ${providerName} bill checks and tools`
                : `Related ${providerName} checks and tools`}
            </h2>
            <ContentBlocks blocks={[links]} />
          </section>
        ) : null}
        {faq.length > 0 ? (
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-[-0.01em] text-ink">
              {isBill
                ? `Frequently asked questions about ${providerName} bills`
                : `Frequently asked questions about ${providerName}`}
            </h2>
            <ContentBlocks blocks={[{ type: "faq", items: faq }]} />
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
