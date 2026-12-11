/**
 * Route registry + auto-discovery — the contract Wave 2 content agents
 * build against.
 *
 * HOW TO ADD A ROUTE (Wave 2):
 * 1. Create `src/data/routes/<slug>.ts` exporting `export const routes:
 *    RouteRecord[]` (one file may export several records, e.g. all 11
 *    DISCOs — but prefer one file per page group so merges stay small).
 * 2. That is all. The registry below picks the file up automatically via
 *    Vite `import.meta.glob` — in BOTH the client bundle and the SSR
 *    server bundle — so the route is prerendered, appears in the sitemap,
 *    and is navigable with no other edit.
 * 3. Prefer data over bespoke components: put the page body in `content`
 *    (ContentBlock[]) and `faq`; the generic renderers in
 *    `src/components/ContentBlocks.tsx` / `DiscoPage.tsx` / `PageShell.tsx`
 *    do the rest. Only add a `component` when the page needs interactive
 *    UI that ContentBlocks cannot express (e.g. a tool).
 *
 * GOTCHA — tests run under tsx, not Vite: `import.meta.glob` is a Vite
 * transform and does not exist in plain Node/tsx, so a direct `node --test`
 * run sees only the built-in home fallback record. That is expected:
 * discovery is verified by the build itself (`npm run build` prerenders
 * every discovered route — if a route file is missed, its dist/<route>/
 * folder is missing). Do not "fix" this by hand-listing routes.
 */

import type { ComponentType } from "react";
import { FAQS } from "../data/homeFaqs";
import type { TrackedBill } from "../utils/billStorage";
import { SITE_URL, normalizePath } from "./router";
/** Type-only: the hub data payload carried by hub route records. The
 * hub data files (and their components) are lazy chunks — this import
 * is erased at compile time, so it adds nothing to the client bundle. */
import type { HubData } from "../data/hub/hubTypes";

/**
 * Props App passes to every route component. Content pages (info/guide/
 * hub/tool) may ignore them; DiscoPage needs them to host BillCheckerView.
 */
export interface RouteComponentProps {
  /** Saved bills (localStorage-backed, App-owned state). */
  trackedBills: TrackedBill[];
  /** Go home (used by the checker's "Back" action). */
  onNavigateHome: () => void;
  /** Record a successful lookup's reference so Home can show it as recent. */
  onRecordRecentRef?: (entry: {
    providerId: string;
    providerName: string;
    referenceNumber: string;
  }) => void;
}

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

/**
 * One block of page body content. Wave 2 agents write these, not JSX,
 * wherever possible — the generic renderer keeps every page on the same
 * design system and keeps the visible text identical to the JSON-LD.
 */
export type ContentBlock =
  | {
      type: "heading";
      level: 2 | 3;
      text: string;
      /**
       * lang "ur" = pure Urdu script: rendered right-to-left in the
       * Nastaliq face (Noto Nastaliq Urdu), with Latin/digit runs
       * isolated left-to-right.
       */
      lang?: "ur";
    }
  | {
      type: "paragraph";
      text: string;
      /** lang "ur" — see the heading block. */
      lang?: "ur";
    }
  | {
      type: "list";
      items: string[];
      ordered?: boolean;
      /** lang "ur" — see the heading block. */
      lang?: "ur";
    }
  | { type: "table"; headers: string[]; rows: string[][] }
  | {
      type: "faq";
      items: Array<{ q: string; a: string }>;
      /** lang "ur" — see the heading block. */
      lang?: "ur";
    }
  | {
      type: "callout";
      tone: "info" | "warning";
      /** Short plain-text message (no HTML). */
      text: string;
      /** lang "ur" — see the heading block. */
      lang?: "ur";
    }
  | {
      type: "cta";
      title: string;
      text: string;
      /** Button label, e.g. "Check LESCO bill". */
      label: string;
      /** Internal route path (e.g. '/lesco-bill/') or absolute URL. */
      href: string;
      /** lang "ur" — see the heading block. */
      lang?: "ur";
    }
  | {
      type: "image";
      /** Site-relative path under public/, e.g. "/guides/sample.svg". */
      src: string;
      /** Alt text describing the image. */
      alt: string;
      /** Short caption shown under the image. */
      caption?: string;
      /** Native pixel dimensions — rendered as width/height attributes
          so the browser reserves space before the image loads (CLS). */
      width?: number;
      height?: number;
    }
  | {
      type: "handoff";
      /** Registry provider id, e.g. 'sngpl'. Renders the Mode B
          handoff (validated ID input, save toggle, official-portal
          button) for that provider from src/utils/providers.ts. */
      provider: string;
    }
  | {
      type: "links";
      /** Link list, e.g. related pages on this site. Internal paths
          (starting with "/") navigate through the router; absolute URLs
          open in a new tab. */
      items: Array<{ label: string; href: string }>;
      /** lang "ur" — see the heading block. */
      lang?: "ur";
    };

export type RouteKind = "home" | "hub" | "disco" | "info" | "tool" | "guide";

/**
 * The single record describing one route. Every field is required except
 * where marked optional — the prerender + sitemap + client SEO all read
 * from this record, so a missing field is a build-time gap, not a runtime
 * guess.
 */
export interface RouteRecord {
  /** Route path, leading slash + trailing slash, e.g. '/lesco-bill/'. Home is '/'. */
  path: string;
  /** <title> (unique per route). Keep under ~60 chars. */
  title: string;
  /** meta description (unique per route). Keep under ~160 chars. */
  description: string;
  /** Absolute canonical URL, e.g. SITE_URL + '/lesco-bill/'. */
  canonical: string;
  /** og:title — usually the same as `title`. */
  ogTitle: string;
  /** og:description — usually the same as `description`. */
  ogDescription: string;
  /**
   * JSON-LD schema objects, one object per <script> block. Must match the
   * visible content (e.g. FAQPage questions must appear on the page).
   * Use plain JSON-able objects — no functions, no undefined.
   */
  jsonLd: Array<Record<string, unknown>>;
  /** Page family. Drives the sitemap grouping and the PageShell chrome. */
  kind: RouteKind;
  /**
   * Page body component. OPTIONAL: omit it and the page renders from
   * `content` + `faq` via the generic renderers. `home` omits it (App
   * renders the tab UI). A `disco` record normally uses DiscoPage.
   * App renders it as <component {...routeComponentProps} />.
   */
  component?: ComponentType<RouteComponentProps>;
  /** Breadcrumbs, first item always { label: 'Home', href: '/' }. */
  breadcrumbs: Array<{ label: string; href?: string }>;
  /** Sibling pages shown as pills under the content (e.g. the other DISCOs). */
  siblings?: Array<{ label: string; href: string }>;
  /**
   * Override for the sibling-pills section heading. Used where the
   * kind-based heading ("More bills in this category", "More tools")
   * would duplicate another page's h2 — keeps each page's h2 unique.
   */
  siblingHeading?: string;
  /** H1 for generic content-only rendering; defaults to the last breadcrumb label. */
  heading?: string;
  /** Page body as data blocks (rendered by ContentBlocks). */
  content?: ContentBlock[];
  /**
   * Condensed "where to find your ID" lines (info handoff pages only):
   * shown in the Find your ID tab. Must stay short — location + format.
   */
  findId?: ContentBlock[];
  /** Page FAQs (also rendered as the FAQPage JSON-LD — keep in sync). */
  faq?: Array<{ q: string; a: string }>;
  /**
   * 'working' = this page performs a real bill lookup (electricity DISCO
   * pages only — the 11 PITC companies). 'informational' = everything
   * else; these pages must NEVER present a lookup as working.
   */
  lookup: "working" | "informational";
  /**
   * True when the page shows Urdu text (home tagline + the Urdu bill
   * guides on the company pages). The Noto Nastaliq Urdu stylesheet is
   * emitted only for these routes, so other pages never download it.
   */
  usesUrdu?: boolean;
  /**
   * Hub pages only (kind 'hub'): the verified institution / portal data
   * the hub components render from. Populated by the hub loader
   * (ensureHubRoutes / hubSsr) — never hand-written in a record.
   */
  hubData?: HubData;
}

/* ------------------------------------------------------------------ */
/* Home record (built-in fallback)                                     */
/* ------------------------------------------------------------------ */

/**
 * The home record lives here as well as in src/data/routes/home.ts so
 * the '/' route can never disappear if glob discovery yields nothing
 * (e.g. a direct tsx run). The data file is the source of truth when
 * present; this fallback is used only when no discovered record has
 * kind 'home'.
 */
export const HOME_RECORD: RouteRecord = {
  path: "/",
  title: "MyBillPak — Check Duplicate Electricity Bills 2026",
  description:
    "Check duplicate electricity bills for all 11 DISCOs across Pakistan in 2026. Free, no sign-up — your real bill from the official portal, right here.",
  canonical: `${SITE_URL}/`,
  ogTitle: "MyBillPak — Check Duplicate Electricity Bills 2026",
  ogDescription:
    "Check duplicate electricity bills for all 11 DISCOs across Pakistan in 2026. Free, no sign-up — your real bill from the official portal, right here.",
  /** The home page shows Urdu text (the tagline). */
  usesUrdu: true,
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "MyBillPak",
      url: `${SITE_URL}/`,
      inLanguage: "en-PK",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "MyBillPak",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/favicon.svg`,
    },
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: "About MyBillPak",
      url: `${SITE_URL}/about/`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        ...FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
        // Mirrors the two extra questions in src/data/routes/home.ts.
        {
          "@type": "Question",
          name: "Where is my reference number?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "On every electricity bill, the Reference No. is printed in a box near the top-left, usually 14 digits (for example 24 15123 456789 U — type it as digits only, without spaces). Lost all your bills? Check a past JazzCash / Easypaisa / bank payment receipt — the reference number is on it. Or visit your local subdivision office with your CNIC and address, or call 118 and search by the mobile number or CNIC linked to the connection. Every DISCO bill uses the same 14-digit reference number — there are no other formats on this site.",
          },
        },
        {
          "@type": "Question",
          name: "What are FCA, QTA and FPA on my bill?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "FPA / FCA (Fuel Price Adjustment) — the difference between the fuel cost assumed in the tariff and the actual fuel cost in an earlier month. November 2026 bills carry Rs 2.3673 per unit for September 2026 consumption (NEPRA notification, 6 November 2026). It changes every month and is worked out on an earlier month's units, so two months with the same units can cost differently. Lifeline homes do not pay it. QTA (Quarterly Tariff Adjustment) — NEPRA revises the tariff every quarter for capacity payments and other fixed costs. September–November 2026 bills carry Rs 0.5194 per unit. It is the same for every DISCO. FC surcharge — the debt servicing surcharge that pays off power-sector loans: Rs 3.23 per unit for unprotected homes, Rs 0.43 for protected homes. On top of all of these comes 18% GST, and income tax of 7.5% only when the bill reaches Rs 25,000 and the consumer is not a filer.",
          },
        },
      ],
    },
  ],
  kind: "home",
  breadcrumbs: [{ label: "Home" }],
  lookup: "working",
};

/* ------------------------------------------------------------------ */
/* Auto-discovery                                                      */
/* ------------------------------------------------------------------ */

/**
 * Every `src/data/routes/*.{ts,tsx}` module exporting `routes: RouteRecord[]`.
 * Vite transforms this glob call in both the client bundle and the SSR
 * bundle. Under plain Node/tsx `import.meta.glob` does not exist — the
 * try/catch yields an empty set there (see the header note). Do NOT guard
 * this with `typeof import.meta.glob` — Vite only transforms the *call*,
 * so a bare reference stays `undefined` in the built bundle and would
 * silently disable discovery.
 */
let routeModules: Record<string, { routes?: RouteRecord[] }> = {};
try {
  routeModules = import.meta.glob("../data/routes/*.{ts,tsx}", { eager: true });
} catch {
  routeModules = {};
}

function discoverRoutes(): RouteRecord[] {
  const found: RouteRecord[] = [];
  for (const mod of Object.values(routeModules)) {
    if (Array.isArray(mod.routes)) found.push(...mod.routes);
  }
  // Duplicate paths would prerender over each other — fail fast.
  const seen = new Set<string>();
  for (const r of found) {
    const p = normalizePath(r.path);
    if (seen.has(p)) {
      throw new Error(`Duplicate route path in registry: ${p}`);
    }
    seen.add(p);
  }
  // The home record must always exist.
  if (!found.some((r) => normalizePath(r.path) === "/")) {
    found.unshift(HOME_RECORD);
  }
  return found;
}

/** All registered routes, in discovery order (home first). */
export const ROUTES: RouteRecord[] = discoverRoutes();

/** Look a route up by any pathname spelling ('/lesco-bill', '/lesco-bill/index.html', ...). */
export function getRoute(rawPath: string): RouteRecord | undefined {
  const path = normalizePath(rawPath);
  return ROUTES.find((r) => normalizePath(r.path) === path);
}

/** Every route, for the prerender + sitemap. */
export function getAllRoutes(): RouteRecord[] {
  return ROUTES;
}

/* ------------------------------------------------------------------ */
/* Hub routes — lazy registry (bundle guard)                           */
/* ------------------------------------------------------------------ */

/**
 * Hub routes (the 5 portals + 149 institution pages) are NOT in the
 * eager `import.meta.glob` registry: their data would add ~hundreds of
 * KB to the client main chunk, which is already at 918,390 / 921,600
 * bytes. Instead each portal's data file is a separate chunk, loaded on
 * demand here (client) and up-front in the SSR bundle only
 * (src/data/hub/hubSsr.ts, imported by entry-server.tsx — never by the
 * client). `registerRoutes` upserts by path, so loading a portal twice
 * (e.g. preload + navigation) is a no-op.
 */

/** Add (or replace, by path) records in the live registry. */
export function registerRoutes(records: RouteRecord[]): void {
  for (const rec of records) {
    const p = normalizePath(rec.path);
    const i = ROUTES.findIndex((r) => normalizePath(r.path) === p);
    if (i >= 0) ROUTES[i] = rec;
    else ROUTES.push(rec);
  }
}

const HUB_PORTAL_BY_PATH: Record<string, string> = {
  "/pak-portal": "pak",
  "/punjab-portal": "punjab",
  "/sindh-portal": "sindh",
  "/kpk-portal": "kpk",
  "/balochistan-portal": "balochistan",
};

/** True for the 5 portal paths and every /institution/<slug>/ path. */
export function isHubPath(rawPath: string): boolean {
  const p = normalizePath(rawPath);
  return p in HUB_PORTAL_BY_PATH || p.startsWith("/institution/");
}

type HubRecordsModule = {
  buildHubRecords: () => RouteRecord[];
};

/**
 * Load the portal chunk that owns `rawPath`, register its records, and
 * return the record for `rawPath` (or undefined when the path is not a
 * hub route). Results are cached in the registry — a second call for
 * the same portal returns the already-registered record without a
 * second chunk fetch (the module itself is also cached by the loader).
 */
export async function ensureHubRoutes(
  rawPath: string,
): Promise<RouteRecord | undefined> {
  const path = normalizePath(rawPath);
  const existing = getRoute(path);
  if (existing) return existing;

  let portalId: string | undefined = HUB_PORTAL_BY_PATH[path];
  if (!portalId && path.startsWith("/institution/")) {
    // Resolve slug -> portal from the light search index (its own
    // small lazy chunk), not from a static map in the main chunk.
    const { SEARCH_INDEX } = await import("../data/hub/search-index");
    portalId = SEARCH_INDEX.find(
      (e) => normalizePath(e.path) === path,
    )?.portal;
  }
  if (!portalId) return undefined;

  // Vite splits this into one chunk per portal data file.
  const mod = (await import(
    `../data/hub/hub-${portalId}.ts`,
  )) as HubRecordsModule;
  registerRoutes(mod.buildHubRecords());
  return getRoute(path);
}

/**
 * Preload the hub chunk for the current path (no-op off hub paths).
 * main.tsx awaits this (with a timeout race) before hydration so a
 * directly-loaded hub page hydrates against its prerendered HTML
 * instead of flashing a loading state.
 */
export function preloadHubForPath(
  rawPath: string,
): Promise<RouteRecord | undefined> {
  if (!isHubPath(rawPath)) return Promise.resolve(undefined);
  return ensureHubRoutes(rawPath);
}
