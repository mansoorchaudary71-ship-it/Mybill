/**
 * PortalPage — renderer for one of the 5 hub portal (pillar) pages.
 * Reads the current route record via the router context (same pattern as
 * InfoPage). The record's `hubData` carries the portal meta + every
 * institution card (new hub pages + already-live pages, linked — never
 * rebuilt).
 *
 * Interactive: the category filter tabs + a live search that filters
 * the portal's own cards instantly (client-side, no network). The
 * homepage HubSearch covers the all-portal global search.
 */

import { useMemo, useState, type ReactElement } from "react";
import {
  BadgeCheck,
  Briefcase,
  Car,
  ClipboardList,
  GraduationCap,
  HandHeart,
  HeartPulse,
  IdCard,
  Landmark,
  Megaphone,
  Receipt,
  Search,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { FaqAccordion } from "../ContentBlocks";
import { getRoute } from "../../router/routes";
import { useRouteLocation, toHref, publicAsset } from "../../router/router";
import {
  HUB_CATEGORIES,
  HUB_DISCLAIMER,
  categoryLabel,
  type HubCard,
  type HubCategory,
  type HubPortalMeta,
} from "../../data/hub/hubTypes";

const H1_CLASS =
  "text-2xl sm:text-3xl font-semibold tracking-[-0.01em] text-ink";

function ModeBadge({ mode }: { mode: "A" | "B" }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap ${
        mode === "A" ? "bbb-badge-gold" : "bbb-chip-light"
      }`}
    >
      {mode === "A" ? "Instant Check" : "Official Portal"}
    </span>
  );
}

/**
 * SESSI-inspired card accent per category, rendered in MyBillPak's own
 * tokens (no SESSI branding or colours wholesale): a solid top accent
 * bar + a soft-tinted icon tile + the category label in the same text
 * colour. Static literal classes only — Tailwind v4 scans source, so
 * no dynamic `bg-${...}` construction.
 */
const CATEGORY_STYLE: Record<
  HubCategory,
  { bar: string; tile: string; label: string; icon: LucideIcon }
> = {
  utilities: {
    bar: "bg-oneui-amber",
    tile: "bg-oneui-amber-soft text-oneui-amber-text",
    label: "text-oneui-amber-text",
    icon: Zap,
  },
  welfare: {
    bar: "bg-oneui-pink",
    tile: "bg-oneui-pink-soft text-oneui-pink-text",
    label: "text-oneui-pink-text",
    icon: HandHeart,
  },
  health: {
    bar: "bg-oneui-red",
    tile: "bg-oneui-red-soft text-oneui-red-text",
    label: "text-oneui-red-text",
    icon: HeartPulse,
  },
  boards: {
    bar: "bg-oneui-violet",
    tile: "bg-oneui-violet-soft text-oneui-violet-text",
    label: "text-oneui-violet-text",
    icon: ClipboardList,
  },
  scholarships: {
    bar: "bg-oneui-sky",
    tile: "bg-oneui-sky-soft text-oneui-sky-text",
    label: "text-oneui-sky-text",
    icon: GraduationCap,
  },
  jobs: {
    bar: "bg-oneui-orange",
    tile: "bg-oneui-orange-soft text-oneui-orange-text",
    label: "text-oneui-orange-text",
    icon: Briefcase,
  },
  land: {
    bar: "bg-oneui-green",
    tile: "bg-oneui-green-soft text-oneui-green-text",
    label: "text-oneui-green-text",
    icon: Landmark,
  },
  transport: {
    bar: "bg-oneui-sky",
    tile: "bg-oneui-sky-soft text-oneui-sky-text",
    label: "text-oneui-sky-text",
    icon: Car,
  },
  tax: {
    bar: "bg-oneui-navy",
    tile: "bg-oneui-navy-soft text-oneui-navy-text",
    label: "text-oneui-navy-text",
    icon: Receipt,
  },
  services: {
    bar: "bg-oneui-teal",
    tile: "bg-oneui-teal-soft text-oneui-teal-text",
    label: "text-oneui-teal-text",
    icon: IdCard,
  },
  complaints: {
    bar: "bg-oneui-orange",
    tile: "bg-oneui-orange-soft text-oneui-orange-text",
    label: "text-oneui-orange-text",
    icon: Megaphone,
  },
  verification: {
    bar: "bg-oneui-navy",
    tile: "bg-oneui-navy-soft text-oneui-navy-text",
    label: "text-oneui-navy-text",
    icon: BadgeCheck,
  },
};

function InstitutionCard({ card, index = 0 }: { card: HubCard; index?: number }) {
  const style = CATEGORY_STYLE[card.category];
  const Icon = style.icon;
  return (
    <a
      href={toHref(card.path)}
      className="disco-card inst-card inst-4c group relative overflow-hidden text-left flex flex-col"
    >
      {/* 4C Vertical Index Rail replicated inside portals: rotated
          index + category rail, faint icon watermark, gold rule. */}
      <span className="inst-4c-rail" aria-hidden="true">
        <span>{String(index + 1).padStart(2, "0")} — {categoryLabel(card.category)}</span>
      </span>
      <Icon className="inst-4c-wm" aria-hidden="true" />
      <span className="relative z-[2] block pt-3 pl-[46px] pr-3.5">
        <span className="flex items-center gap-2">
          <span className="medallion-sm inline-flex h-9 w-9 shrink-0 items-center justify-center text-[#14532d]">
            <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
          </span>
          <span className="ml-auto shrink-0"><ModeBadge mode={card.mode} /></span>
        </span>
        <span className="mt-2 block min-w-0 text-[16px] font-extrabold leading-snug tracking-[-0.01em] text-[#0b3d1e] [overflow-wrap:anywhere] line-clamp-2 dark:text-[#e6f4e8]">
          {card.shortName}
        </span>
      </span>
      <span className="relative z-[2] flex flex-1 flex-col gap-1 pb-3 pl-[46px] pr-3.5">
        <span className="portal-4c-rule inst-4c-rule" aria-hidden="true" />
        <span className="min-w-0 text-[11px] font-semibold uppercase tracking-wide text-ink-3 line-clamp-1">{card.dept}</span>
        <span className="min-w-0 text-[13px] text-ink-2 leading-snug line-clamp-3">{card.blurb}</span>
        {/* Footer: category label flexes and wraps on its own; "Open →"
            is shrink-0 + nowrap + ml-auto, so it can never be clipped. */}
        <span className="mt-auto flex items-center gap-2 border-t border-b border-[#e6e2d2] dark:border-[rgba(231,198,90,.28)] py-2 text-xs">
          <span className={`min-w-0 flex-1 font-medium ${style.label}`}>
            {categoryLabel(card.category)}
          </span>
          {card.isNew ? (
            <span className="inline-flex shrink-0 items-center rounded-full bg-oneui-amber-soft px-2 py-0.5 text-[11px] font-bold text-oneui-amber-text">
              New
            </span>
          ) : null}
          <span className="inst-card-open ml-auto inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap">
            Open →
          </span>
        </span>
      </span>
    </a>
  );
}

/**
 * Group the unfiltered card list into cluster sections: the portal's
 * own cluster order/headings/descriptions where set, then any
 * remaining categories in HUB_CATEGORIES order.
 */
function clusterSections(
  portal: HubPortalMeta,
  cards: HubCard[],
): Array<{
  key: string;
  heading: string;
  description?: string;
  anchorLinks?: Array<{
    before: string;
    label: string;
    href: string;
    after: string;
  }>;
  cards: HubCard[];
}> {
  const byCategory = new Map<HubCategory, HubCard[]>();
  for (const card of cards) {
    const list = byCategory.get(card.category) ?? [];
    list.push(card);
    byCategory.set(card.category, list);
  }
  const sections: Array<{
    key: string;
    heading: string;
    description?: string;
    anchorLinks?: Array<{
      before: string;
      label: string;
      href: string;
      after: string;
    }>;
    cards: HubCard[];
  }> = [];
  const seen = new Set<HubCategory>();
  for (const cluster of portal.clusters ?? []) {
    const list = cluster.categories.flatMap(
      (category) => byCategory.get(category) ?? [],
    );
    if (list.length === 0) continue;
    cluster.categories.forEach((category) => seen.add(category));
    sections.push({
      key: cluster.categories.join("+"),
      heading: cluster.heading,
      description: cluster.description,
      anchorLinks: cluster.anchorLinks,
      cards: list,
    });
  }
  for (const cat of HUB_CATEGORIES) {
    if (cat.id === "all" || seen.has(cat.id)) continue;
    const list = byCategory.get(cat.id);
    if (!list || list.length === 0) continue;
    sections.push({
      key: cat.id,
      heading: categoryLabel(cat.id),
      cards: list,
    });
  }
  return sections;
}

export function PortalPage(): ReactElement {
  const { path } = useRouteLocation();
  const route = getRoute(path);
  const data = route?.hubData;
  const [tab, setTab] = useState<HubCategory | "all">("all");
  const [query, setQuery] = useState("");

  if (!data || data.kind !== "portal") {
    return (
      <div className="space-y-3 pt-2">
        <h1 className={H1_CLASS}>Portal not found</h1>
        <p className="text-[15px] text-ink-2">
          This portal page could not be loaded. Please go back home and try
          again.
        </p>
      </div>
    );
  }
  const { portal, cards } = data;

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cards.filter((c) => {
      if (tab !== "all" && c.category !== tab) return false;
      if (!q) return true;
      const hay = `${c.name} ${c.shortName} ${c.dept} ${c.blurb} ${c.keywords}`.toLowerCase();
      return q.split(/\s+/).every((tok) => hay.includes(tok));
    });
  }, [cards, tab, query]);

  const tabCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of cards) counts.set(c.category, (counts.get(c.category) ?? 0) + 1);
    return counts;
  }, [cards]);

  return (
    <div className="space-y-8">
      {/* Header — HeroShowcase gradient panel with the portal's
          original emblem on a white badge (the art is dark green, so
          never a dark-green chip) and the name in bold display type. */}
      <section className="bbb-panel overflow-hidden rounded-[28px]">
        <div className="bbb-header flex items-center gap-4 sm:gap-5 px-6 py-5 sm:px-8">
          <span className="medallion inline-flex h-24 w-24 sm:h-28 sm:w-28 shrink-0 items-center justify-center p-3">
            <img
              src={publicAsset(portal.emblem)}
              alt={`${portal.short} government emblem`}
              className="h-full w-full object-contain"
            />
          </span>
          <h1 className="min-w-0 text-2xl sm:text-3xl font-extrabold tracking-[-0.01em] text-[#0b3d1e] dark:text-[#e6f4e8]">
            {portal.name}
          </h1>
        </div>
        <div className="hatch-band" aria-hidden="true" />
        <div className="px-6 py-5 sm:px-8">
        <p className="text-[15px] leading-relaxed text-ink-2 max-w-[72ch]">
          {portal.intro[0]}
        </p>
        {/* Portal photo (verified Commons image, credited) between the
            two intro paragraphs. Figure/img/caption classes mirror the
            ContentBlocks image variants (wide/card/inset). */}
        {portal.photo && (
          <figure
            className={
              portal.photo.variant === "inset"
                ? "space-y-2 sm:float-right sm:ml-6 sm:mb-4 sm:w-2/5 mt-4"
                : portal.photo.variant === "card"
                  ? "space-y-2 rounded-3xl border border-line bg-surface-2 p-3 shadow-sm mt-4"
                  : "space-y-2 mt-4"
            }
          >
            <img
              src={publicAsset(portal.photo.src)}
              alt={portal.photo.alt}
              width={portal.photo.width}
              height={portal.photo.height}
              loading="lazy"
              className={
                portal.photo.variant === "card"
                  ? "w-full rounded-2xl border border-line bg-white object-cover"
                  : "w-full rounded-2xl border border-line bg-white"
              }
            />
            {portal.photo.caption && (
              <figcaption
                className={
                  portal.photo.variant === "inset"
                    ? "text-xs text-ink-2"
                    : "text-xs text-ink-2 text-center"
                }
              >
                {portal.photo.caption}
              </figcaption>
            )}
          </figure>
        )}
        {portal.intro.slice(1).map((p, i) => (
          <p
            key={i}
            className="text-[15px] leading-relaxed text-ink-2 max-w-[72ch] mt-3"
          >
            {p}
          </p>
        ))}
        {portal.introLink && (
          <p className="text-[15px] leading-relaxed text-ink-2 max-w-[72ch] mt-3">
            {portal.introLink.before}
            <a
              href={toHref(portal.introLink.href)}
              className="font-medium text-oneui-text hover:underline"
            >
              {portal.introLink.label}
            </a>
            {portal.introLink.after}
          </p>
        )}
        <p className="text-sm font-medium text-ink-2 mt-3">
          {cards.length} services listed ·{" "}
          {cards.filter((c) => c.mode === "A").length} instant bill checks ·{" "}
          {cards.filter((c) => c.mode === "B").length} official-portal guides
        </p>
        </div>
      </section>

      {/* Live search (this portal) */}
      <div className="search-bar flex min-w-0 items-center gap-1 rounded-full py-1.5 pl-6 pr-1.5">
        <label className="sr-only" htmlFor="portal-search">
          Search {portal.short} institutions
        </label>
        <input
          id="portal-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search ${portal.short} — try "Fard", "Vehicle", "e-Stamp"…`}
          className="min-w-0 flex-1 bg-transparent py-3 text-base font-medium text-ink placeholder:font-normal placeholder:text-ink-3 focus:outline-none"
        />
        {query.length > 0 && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-50 dark:bg-teal-500/15 text-teal-700 dark:text-teal-300 shadow-sm ring-1 ring-teal-100 dark:ring-teal-500/30 transition-colors hover:bg-teal-100 dark:hover:bg-teal-500/25"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
        <label className="sr-only" htmlFor="portal-search-category">
          Search category
        </label>
        <select
          id="portal-search-category"
          value={tab}
          onChange={(e) => setTab(e.target.value as HubCategory | "all")}
          className="search-bar-seg hidden min-[420px]:block"
        >
          {HUB_CATEGORIES.filter(
            (cat) => cat.id === "all" || (tabCounts.get(cat.id) ?? 0) > 0,
          ).map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.short}
            </option>
          ))}
        </select>
        <button
          type="button"
          aria-label="Search"
          onClick={() => document.getElementById("portal-search")?.focus()}
          className="search-bar-btn"
        >
          <Search className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Category filter tabs */}
      <div
        role="tablist"
        aria-label="Filter institutions by category"
        className="flex gap-2.5 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {HUB_CATEGORIES.filter(
          (cat) => cat.id === "all" || (tabCounts.get(cat.id) ?? 0) > 0,
        ).map((cat) => {
          const active = tab === cat.id;
          const count =
            cat.id === "all" ? cards.length : (tabCounts.get(cat.id) ?? 0);
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(cat.id)}
              className={`bbb-tab flex-none inline-flex items-center gap-1.5 whitespace-nowrap ${
                active ? "bbb-tab-active" : ""
              }`}
            >
              {cat.short}
              <span
                className={`text-[11px] font-bold ${active ? "text-[#0b3d1e] dark:text-[#cfe8d4]" : "text-[#0e6b34]/70 dark:text-[#86efac]/70"}`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Cards. Unfiltered view groups cards under real cluster
          headings (2026-12-13 hub rewrite); search/filter shows one
          flat grid. Responsive (user 2026-12-15): one card per row
          on phones, two on tablet (sm), three wider cards on
          desktop (lg) — never four, so text fits at lower height. */}
      {visible.length > 0 ? (
        <>
          <p className="text-sm text-ink-3 -mt-4" role="status">
            Showing {visible.length} of {cards.length} services
            {query ? ` for “${query.trim()}”` : ""}
          </p>
          {tab === "all" && !query.trim() ? (
            <div className="space-y-10">
              {clusterSections(portal, visible).map((section) => (
                <section key={section.key} className="space-y-4">
                  <div className="space-y-1">
                    <h2 className="bbb-h2 text-xl sm:text-2xl font-semibold tracking-[-0.01em] text-ink">
                      {section.heading}
                    </h2>
                    {section.description && (
                      <p className="text-sm leading-relaxed text-ink-2 max-w-[72ch]">
                        {section.description}
                      </p>
                    )}
                    {section.anchorLinks &&
                      section.anchorLinks.length > 0 && (
                        <p className="text-sm leading-relaxed text-ink-2 max-w-[72ch]">
                          {section.anchorLinks.map((link, i) => (
                            <span key={link.href}>
                              {i > 0 ? " " : ""}
                              {link.before}
                              <a
                                href={toHref(link.href)}
                                className="font-medium text-oneui-text hover:underline"
                              >
                                {link.label}
                              </a>
                              {link.after}
                            </span>
                          ))}
                        </p>
                      )}
                  </div>
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                    {section.cards.map((card, i) => (
                      <InstitutionCard key={card.path} card={card} index={i} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((card, i) => (
                <InstitutionCard key={card.path} card={card} index={i} />
              ))}
            </div>
          )}
        </>
      ) : (
        <div className="rounded-2xl border border-line bg-surface p-6 text-center space-y-2">
          <p className="text-[15px] font-medium text-ink">
            No institutions match that search in {portal.short}.
          </p>
          <p className="text-sm text-ink-2">
            Try a different word — or search every portal from the home
            page.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setTab("all");
            }}
            className="btn-soft min-h-[44px] px-6 rounded-full text-sm inline-flex items-center justify-center"
          >
            Show all {portal.short} institutions
          </button>
        </div>
      )}

      {/* Portal FAQs */}
      <section className="space-y-4">
        <h2 className="bbb-h2 text-2xl font-semibold tracking-[-0.01em] text-ink">
          {portal.faqHeading ??
            `Frequently asked questions about ${portal.short} services`}
        </h2>
        <FaqAccordion items={portal.faqs} />
      </section>

      {/* Sources + last verified */}
      {portal.sources && portal.sources.length > 0 && (
        <section className="space-y-3">
          <h2 className="bbb-h2 text-2xl font-semibold tracking-[-0.01em] text-ink">
            Sources
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-[15px] leading-relaxed text-ink-2">
            {portal.sources.map((source) => (
              <li key={source.href}>
                <a
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-oneui-text hover:underline"
                >
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-[15px] leading-relaxed text-ink-2">
            Institution guides on this portal list their own official
            sources on each page.
            {portal.lastUpdated
              ? ` Last updated ${new Date(
                  `${portal.lastUpdated}T00:00:00`,
                ).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}.`
              : ""}{" "}
            Check the official portal for the latest update.
          </p>
        </section>
      )}

      {/* Independent-directory disclaimer */}
      <p className="text-xs leading-relaxed text-ink-3 border-t border-line pt-4">
        {HUB_DISCLAIMER}
      </p>
    </div>
  );
}
