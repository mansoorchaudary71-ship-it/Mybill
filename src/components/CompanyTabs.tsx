/**
 * CompanyTabs — the shared tab bar for the 20 Mode B handoff company
 * pages (src/data/routes/info.ts). The page opens on "Check Bill" so
 * the checker is visible immediately with no scrolling past text.
 *
 * Tabs: Check Bill (the PortalHandoff form), Find your ID (the record's
 * condensed findId lines — location + format only). Vehicle/challan
 * pages pass a different check label ("Check Challan" / "Check
 * Record") — the default stays "Check Bill" for the 20 bill pages.
 *
 * The record's FAQs are NOT a tab: InfoPage renders them as a section
 * at the bottom of the page (same accordion, same FAQPage JSON-LD),
 * matching the DISCO pages.
 *
 * Both panels stay in the DOM — the inactive panel gets the `hidden`
 * attribute instead of being unmounted — so the prerendered HTML
 * contains the find-ID text and the client never re-fetches it.
 * Only the active panel is shown; switching tabs is instant.
 */

import { useState, type ReactNode } from "react";
import { ContentBlocks } from "./ContentBlocks";
import type { ContentBlock } from "../router/routes";

type TabId = "check" | "find";

export function CompanyTabs({
  checkBill,
  findId,
  checkLabel = "Check Bill",
}: {
  /** The checker: PortalHandoff for handoff pages. */
  checkBill: ReactNode;
  /** Condensed "where to find your ID" blocks from the route record. */
  findId: ContentBlock[];
  /** Label of the first tab — "Check Bill" for bill pages, "Check
      Challan" / "Check Record" for vehicle/challan pages. */
  checkLabel?: string;
}) {
  const [active, setActive] = useState<TabId>("check");
  const TABS: Array<{ id: TabId; label: string }> = [
    { id: "check", label: checkLabel },
    { id: "find", label: "Find your ID" },
  ];
  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Check options"
        className="flex flex-wrap gap-2"
      >
        {TABS.map((tab) => {
          const selected = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(tab.id)}
              className={`min-h-[44px] px-4 rounded-full text-sm font-medium transition-colors ${
                selected
                  ? "banner-gradient text-white shadow-oneui"
                  : "bg-white dark:bg-surface border border-slate-200/80 dark:border-line text-ink-2 hover:border-oneui hover:text-oneui-text"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" hidden={active !== "check"}>
        {checkBill}
      </div>

      <div role="tabpanel" hidden={active !== "find"}>
        <section className="bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-6 sm:p-8">
          <ContentBlocks blocks={findId} />
        </section>
      </div>
    </div>
  );
}
