/**
 * Generic DISCO page — one component serves all 11 electricity companies.
 * Wave 2 adds the other 10 by adding a route record (src/data/routes/)
 * that points at this component with its providerId; no new component.
 *
 * Layout: H1 + company facts (from providers.ts — the only source for
 * region/helpline/SMS/portal) → BillCheckerView preselected to this
 * company (prefillLookup; a ?ref= query param also starts the lookup,
 * exactly like the old home → checker flow) → page content blocks →
 * FAQs. No network call happens during prerender: the checker is idle
 * unless a ?ref= is present, and prerender never passes one.
 *
 * KNOWN LIMIT (Wave 1, BillCheckerView untouched by design): the
 * checker's selected company is useState('iesco') inside
 * BillCheckerView and only the prefill *effect* switches it to this
 * company — effects do not run during renderToString, so the
 * prerendered HTML shows the checker with IESCO selected and the
 * client corrects it to this company on mount. The page H1, copy,
 * JSON-LD and pills are all this company in the static HTML; only the
 * checker's provider selector is IESCO until hydration. Wave 2 fix
 * (needs BillCheckerView edit approval): initialise that useState from
 * prefillLookup so SSR renders the right company too.
 */

import { useCallback, useState } from "react";
import { PROVIDERS } from "../utils/providers";
import { getRoute, type RouteComponentProps } from "../router/routes";
import { useRouteLocation } from "../router/router";
import { BillCheckerView } from "./BillCheckerView";
import { ContentBlocks } from "./ContentBlocks";

export function DiscoPage({
  providerId,
  trackedBills,
  onNavigateHome,
  onRecordRecentRef,
}: RouteComponentProps & { providerId: string }) {
  const provider = PROVIDERS.find((p) => p.id === providerId);
  const { search } = useRouteLocation();

  // Prefill is read once, from the URL, at mount: ?ref=<14 digits> starts
  // the real lookup (home search and saved-bill links land here). The
  // state identity is stable so the checker's effect runs exactly once.
  const [prefill, setPrefill] = useState<{
    providerId: string;
    referenceNumber?: string;
  } | null>(() => {
    let ref: string | null = null;
    try {
      ref = new URLSearchParams(search).get("ref");
    } catch {
      ref = null;
    }
    return { providerId, referenceNumber: ref ?? undefined };
  });
  const handleClearPrefill = useCallback(() => setPrefill(null), []);

  if (!provider) {
    return (
      <p className="text-[15px] text-ink-2">
        Unknown electricity company. Please go back home and pick a company
        from the list.
      </p>
    );
  }

  const route = getRoute(provider.route);
  const content = route?.content ?? [];
  const faq = route?.faq ?? [];

  return (
    <div className="space-y-8">
      {/* Page header — company facts come only from providers.ts. */}
      <section className="pt-2 space-y-3">
        <p className="text-sm font-medium text-ink-2">
          {provider.name} bill — {provider.fullName} · {provider.region}
        </p>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.01em] text-ink">
          {route?.heading ?? `${provider.name} Bill — Check Duplicate Bill Online`}
        </h1>
        <p className="text-[15px] leading-relaxed text-ink-2 max-w-[68ch]">
          Check your {provider.name} electricity bill with your 14-digit
          reference number. The bill is fetched live from the official
          portal — no sign-up, no fee, and your reference number never
          leaves this page except to fetch your bill.
        </p>
        <dl className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <div className="flex gap-2">
            <dt className="font-medium text-ink">Helpline:</dt>
            <dd className="text-ink-2">{provider.helpline}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="font-medium text-ink">SMS alerts:</dt>
            <dd className="text-ink-2">{provider.smsCode}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="font-medium text-ink">Official site:</dt>
            <dd>
              <a
                href={provider.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-oneui-text hover:underline"
              >
                {provider.officialUrl.replace(/^https?:\/\//, "")}
              </a>
            </dd>
          </div>
        </dl>
      </section>

      {/* Working lookup — preselected to this company. */}
      <BillCheckerView
        trackedBills={trackedBills}
        prefillLookup={prefill}
        onClearPrefill={handleClearPrefill}
        onNavigateHome={onNavigateHome}
        onRecordRecentRef={onRecordRecentRef}
      />

      {/* Page content (data blocks from the route record). */}
      {content.length > 0 && (
        <section className="bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-6 sm:p-8">
          <ContentBlocks blocks={content} />
        </section>
      )}

      {/* FAQs — the same questions as the page's FAQPage JSON-LD. */}
      {faq.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-[-0.01em] text-ink">
            Frequently asked questions about {provider.name} bills
          </h2>
          <ContentBlocks blocks={[{ type: "faq", items: faq }]} />
        </section>
      )}
    </div>
  );
}
