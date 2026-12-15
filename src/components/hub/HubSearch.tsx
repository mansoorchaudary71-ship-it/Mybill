/**
 * HubSearch — instant live search across ALL hub institutions (all 5
 * portals) by name, acronym or task ("Fard", "Vehicle", "e-Stamp",
 * "LESCO", "PPSC", "e-Pay", "IMEI").
 *
 * Client-side, over the light search index
 * (src/data/hub/search-index.ts), which is dynamic-imported on first
 * use — the index never enters the main chunk. The category tabs
 * filter the results. Used on the home page; portal pages filter their
 * own card grid locally (PortalPage) instead.
 */

import { useMemo, useState, type ReactElement } from "react";
import { Search, X } from "lucide-react";
import { toHref } from "../../router/router";
import {
  HUB_CATEGORIES,
  categoryLabel,
  type HubCategory,
} from "../../data/hub/hubTypes";
import type { SearchEntry } from "../../data/hub/search-index";

type IndexState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "ready"; entries: SearchEntry[] }
  | { status: "error" };

const PORTAL_SHORT: Record<string, string> = {
  pak: "Pakistan",
  punjab: "Punjab",
  sindh: "Sindh",
  kpk: "Khyber Pakhtunkhwa",
  balochistan: "Balochistan",
};

export function HubSearch(): ReactElement {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<HubCategory | "all">("all");
  const [index, setIndex] = useState<IndexState>({ status: "idle" });

  const loadIndex = () => {
    if (index.status !== "idle") return;
    setIndex({ status: "loading" });
    import("../../data/hub/search-index")
      .then((mod) => setIndex({ status: "ready", entries: mod.SEARCH_INDEX }))
      .catch(() => setIndex({ status: "error" }));
  };

  const results = useMemo(() => {
    if (index.status !== "ready") return [];
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    const tokens = q.split(/\s+/);
    return index.entries
      .filter((e) => {
        if (tab !== "all" && e.category !== tab) return false;
        const hay =
          `${e.name} ${e.short} ${e.dept} ${e.keywords}`.toLowerCase();
        return tokens.every((tok) => hay.includes(tok));
      })
      .slice(0, 8);
  }, [index, query, tab]);

  const q = query.trim();
  const showHint = q.length === 0;
  const showTooShort = q.length === 1;
  const showEmpty =
    q.length >= 2 && index.status === "ready" && results.length === 0;

  return (
    <div className="space-y-3">
      {/* Search bar — Dribbble-style pill: soft wash, segment
          selector inside right, circular green search button. */}
      <div className="search-bar flex min-w-0 items-center gap-1 rounded-full py-1.5 pl-6 pr-1.5">
        <label className="sr-only" htmlFor="hub-search">
          Search all government services
        </label>
        <input
          id="hub-search"
          type="search"
          value={query}
          onFocus={loadIndex}
          onChange={(e) => {
            loadIndex();
            setQuery(e.target.value);
          }}
          placeholder='Search all services — try "Fard", "Vehicle", "e-Stamp", "LESCO", "PPSC", "e-Pay", "IMEI"…'
          autoComplete="off"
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
        <label className="sr-only" htmlFor="hub-search-category">
          Search category
        </label>
        <select
          id="hub-search-category"
          value={tab}
          onChange={(e) => setTab(e.target.value as HubCategory | "all")}
          className="search-bar-seg hidden min-[420px]:block"
        >
          {HUB_CATEGORIES.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.short}
            </option>
          ))}
        </select>
        <button
          type="button"
          aria-label="Search"
          onClick={() => {
            loadIndex();
            document.getElementById("hub-search")?.focus();
          }}
          className="search-bar-btn"
        >
          <Search className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Category tabs (filter the search results). */}
      <div
        role="tablist"
        aria-label="Filter search results by category"
        className="flex gap-2.5 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {HUB_CATEGORIES.map((cat) => {
          const active = tab === cat.id;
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
            </button>
          );
        })}
      </div>

      {/* Results */}
      {index.status === "loading" && q.length >= 2 ? (
        <p className="text-sm text-ink-3" role="status">
          Loading search…
        </p>
      ) : null}
      {index.status === "error" ? (
        <p className="text-sm text-oneui-red-text" role="alert">
          Search could not be loaded. Please reload the page and try again.
        </p>
      ) : null}
      {showHint ? (
        <p className="text-sm text-ink-3">
          Search 177 government services across Pakistan — by name, acronym
          or task. Results link to the service&apos;s own page on this site.
        </p>
      ) : null}
      {showTooShort ? (
        <p className="text-sm text-ink-3" role="status">
          Type at least 2 characters to search.
        </p>
      ) : null}
      {showEmpty ? (
        <p className="text-sm text-ink-3" role="status">
          No service matches “{q}”. Try a different word — for example
          “Fard”, “Vehicle”, “e-Stamp” or “PPSC”.
        </p>
      ) : null}
      {results.length > 0 ? (
        <ul className="space-y-2" aria-label="Search results">
          {results.map((r) => (
            <li key={r.path}>
              <a
                href={toHref(r.path)}
                className="disco-card flex items-center gap-3 rounded-2xl border border-slate-200/80 dark:border-line bg-surface shadow-sm px-4 py-3 text-left"
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-ink">
                    {r.name}
                  </span>
                  <span className="block truncate text-xs text-ink-3">
                    {r.dept}
                  </span>
                </span>
                <span className="shrink-0 inline-flex items-center rounded-full bg-oneui-sky-soft px-2.5 py-0.5 text-[11px] font-semibold text-oneui-sky-text">
                  {PORTAL_SHORT[r.portal] ?? r.portal}
                </span>
                <span
                  className={`shrink-0 hidden sm:inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    r.mode === "A"
                      ? "bg-oneui-green-soft text-oneui-green-text"
                      : "bg-oneui-teal-soft text-oneui-teal-text"
                  }`}
                >
                  {r.mode === "A" ? "Instant Check" : "Official Portal"}
                </span>
                <span className="shrink-0 text-xs font-medium text-ink-3">
                  {categoryLabel(r.category)}
                </span>
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
