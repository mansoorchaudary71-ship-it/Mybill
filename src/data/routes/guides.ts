/**
 * Wave 2E — the 6 SEO guides. One file, one RouteRecord per guide,
 * rendered from content + faq (no bespoke page components).
 *
 * RENDERING NOTE (contract gap found while building): src/router/routes.ts
 * says a record may omit `component` and "the page renders from content +
 * faq via the generic renderers", but src/App.tsx only renders
 * `route && RouteComponent` — a component-less route renders the 404
 * page (head is still correct). So each record here carries a tiny
 * inline component (GuidePageView, via createElement — this file is .ts,
 * not .tsx) that renders the record's own content + faq exactly the way
 * DiscoPage does. If Wave 1 later adds a generic fallback to App.tsx,
 * these inline components can be deleted and the records left as data.
 *
 * SOURCES: every rate/tax figure is from src/utils/calculator.ts
 * (NEPRA uniform tariff S.R.O. 279(I)/2026; Dec 2026–Feb 2027 fuel
 * adjustment FFCA 2.86, QTA 1.1948; GST 18%, duty defaults 0, PTV fee
 * removed July 2025). The 200-vs-201 worked totals were computed by
 * running calculateElectricityEstimate (1 kW, FFCA 2.86, QTA 1.1948,
 * duty 0, filer): 200 protected = Rs 4,191; 201 unprotected =
 * Rs 9,991; 200 unprotected = Rs 8,896.
 * DISCO helplines/regions are from src/utils/providers.ts. Peak-hour
 * windows, the 6-month protected rule, ENC steps, KE's 13-digit account
 * number and the non-DISCO helplines were verified against public
 * sources by browser search on 2026-12-02 (see the wave report for the
 * source list and the numbers that were dropped as unverifiable).
 */

import { createElement } from "react";
import { ContentBlocks } from "../../components/ContentBlocks";
import type { ContentBlock, RouteRecord } from "../../router/routes";
import { SITE_URL } from "../../router/router";
import { PEAK_PERIODS, peakHoursLabel } from "../../utils/peakHours";

const GUIDES_HUB = "/guides/";

interface GuideDef {
  path: string;
  /** Short label used for the breadcrumb + sibling pills. */
  crumb: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  /**
   * lang "ur" = the whole guide is Urdu script: H1, intro and the FAQ
   * heading render right-to-left in the Nastaliq face, and every content
   * block carries lang "ur" (see ContentBlocks). Title/meta are Urdu
   * script too. Only set for a fully-Urdu guide.
   */
  lang?: "ur";
  /** Cover illustration (public/guides/*.svg) — also the Article image. */
  cover: string;
  /** First published date (defaults to 2026-12-02). */
  published?: string;
  /** Last modified date for Article JSON-LD (defaults to 2026-12-02). */
  modified?: string;
  /** The official source the guide's facts come from. */
  source: { label: string; href: string };
  content: ContentBlock[];
  faq: Array<{ q: string; a: string }>;
  /**
   * Optional HowTo schema: steps must match a visible ordered list on
   * the page (the guide's step-by-step list), transcribed verbatim.
   * An array covers guides with two separate procedures (the SNGPL /
   * SSGC guide has one per company) — one HowTo block each.
   */
  howTo?:
    | { name: string; steps: string[] }
    | Array<{ name: string; steps: string[] }>;
}

/** H1 + intro + content blocks + FAQ accordion, mirroring DiscoPage. */
function GuidePageView({ def }: { def: GuideDef }) {
  return createElement(
    "div",
    { className: "space-y-8" },
    createElement(
      "section",
      { className: "pt-2 space-y-3" },
      createElement(
        "h1",
        {
          className:
            def.lang === "ur"
              ? "urdu-heading text-2xl sm:text-3xl text-ink"
              : "text-2xl sm:text-3xl font-semibold tracking-[-0.01em] text-ink",
          dir: def.lang === "ur" ? "rtl" : undefined,
          lang: def.lang,
        },
        def.heading,
      ),
      createElement(
        "p",
        {
          className:
            def.lang === "ur"
              ? "urdu text-[15px] text-ink-2 max-w-[68ch]"
              : "text-[15px] leading-relaxed text-ink-2 max-w-[68ch]",
          dir: def.lang === "ur" ? "rtl" : undefined,
          lang: def.lang,
        },
        def.intro,
      ),
      createElement(
        "p",
        { className: "text-xs text-ink-3" },
        "Source: ",
        createElement(
          "a",
          {
            href: def.source.href,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "font-medium text-oneui-text hover:underline",
          },
          def.source.label,
        ),
        ".",
      ),
    ),
    createElement(
      "section",
      {
        className:
          "bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-6 sm:p-8",
      },
      createElement(ContentBlocks, { blocks: def.content }),
    ),
    createElement(
      "section",
      { className: "space-y-4" },
      createElement(
        "h2",
        {
          className:
            def.lang === "ur"
              ? "urdu-heading text-2xl text-ink"
              : "text-2xl font-semibold tracking-[-0.01em] text-ink",
          dir: def.lang === "ur" ? "rtl" : undefined,
          lang: def.lang,
        },
        def.lang === "ur"
          ? "اکثر پوچھے جانے والے سوالات"
          : "Frequently asked questions",
      ),
      createElement(ContentBlocks, {
        blocks: [{ type: "faq", items: def.faq, lang: def.lang }],
      }),
    ),
  );
}

function guideJsonLd(def: GuideDef): Array<Record<string, unknown>> {
  const canonical = `${SITE_URL}${def.path}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Guides",
          item: `${SITE_URL}${GUIDES_HUB}`,
        },
        { "@type": "ListItem", position: 3, name: def.crumb, item: canonical },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: def.heading,
      description: def.description,
      image: `${SITE_URL}${def.cover}`,
      mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
      datePublished: def.published ?? "2026-12-02",
      dateModified: def.modified ?? "2026-12-02",
      author: { "@type": "Organization", name: "MyBillPak" },
      publisher: { "@type": "Organization", name: "MyBillPak" },
    },
    ...(def.howTo
      ? (Array.isArray(def.howTo) ? def.howTo : [def.howTo]).map((h) => ({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: h.name,
          step: h.steps.map((text, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            text,
          })),
        }))
      : []),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: def.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
}

function makeGuide(def: GuideDef, all: GuideDef[]): RouteRecord {
  return {
    path: def.path,
    title: def.title,
    description: def.description,
    canonical: `${SITE_URL}${def.path}`,
    ogTitle: def.title,
    ogDescription: def.description,
    jsonLd: guideJsonLd(def),
    kind: "guide",
    component: () => createElement(GuidePageView, { def }),
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Guides", href: GUIDES_HUB },
      { label: def.crumb },
    ],
    siblings: all
      .filter((d) => d.path !== def.path)
      .map((d) => ({ label: d.crumb, href: d.path })),
    content: def.content,
    faq: def.faq,
    lookup: "informational",
  };
}

const GUIDES: GuideDef[] = [
  {
    path: "/guides/protected-vs-unprotected-electricity-slabs/",
    cover: "/guides/slabs.svg",
    source: { label: "NEPRA uniform tariff S.R.O. 279(I)/2026", href: "https://www.nepra.org.pk" },
    crumb: "Protected vs Unprotected Slabs",
    title: "Protected vs Unprotected Electricity Slabs 2026 | MyBillPak",
    description:
      "Protected or unprotected? The 200-unit rule, the 6-month test and the 200-vs-201 unit bill jump in 2026 — worked out from the Feb 2026 NEPRA tariff.",
    heading: "Protected vs Unprotected Electricity Slabs",
    intro:
      "Two homes can use almost the same electricity and pay wildly different bills. The reason is the category printed on the bill: protected, unprotected or lifeline. This guide explains the 200-unit rule, the six-month test, the exact rates from the February 2026 NEPRA tariff, and — with the numbers worked out — what one extra unit really costs.",
    content: [
      { type: "heading", level: 2, text: "Who is a protected consumer?" },
      {
        type: "paragraph",
        text: "A protected consumer is a home (domestic) connection on an ordinary, non time-of-use meter, with a sanctioned load below 5 kW, that has used 200 units or less in each of the previous six months. You do not apply for the category — your distribution company assigns it automatically from the meter readings recorded against your reference number, and your current category is printed on your bill, usually near the tariff code.",
      },
      {
        type: "paragraph",
        text: "Protected homes get the previous-slab benefit: the first 100 units are charged at the lower rate even when the month's total is above 100. Unprotected homes do not — every unit in the month is charged at the rate of the slab the month's total reaches. That single difference is why the same 200 units can cost roughly half as much for a protected home.",
      },
      { type: "heading", level: 2, text: "The 200-unit rule, in plain words" },
      {
        type: "paragraph",
        text: "The test looks at each of the previous six months, one by one — not at a six-month average. Every one of those months must be at or below 200 units. Use 201 units in any one month and that month is billed at unprotected rates, and the heavy month stays inside your six-month window until it rolls out. There is no separate penalty clause in the tariff schedule that locks you out for a fixed period; the six-month look-back itself decides when the protected rate comes back — once the last six months are all at or below 200 again.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Check your bill, not a website's guess: your bill prints your category — Protected, Unprotected or Lifeline — near the tariff code. That is the category you were actually charged on, and it is the one that decides your rate.",
      },
      {
        type: "heading",
        level: 2,
        text: "Protected vs unprotected rates (February 2026 tariff)",
      },
      {
        type: "paragraph",
        text: "Rates below are the energy charge per unit from the NEPRA uniform tariff notified as S.R.O. 279(I)/2026 (12 February 2026), before fuel and quarterly adjustments, surcharge and tax. The fixed charge is per kW of sanctioned load per month, and the FC surcharge is charged per unit.",
      },
      {
        type: "table",
        headers: ["Category", "Units in the month", "Energy rate", "Fixed charge", "FC surcharge"],
        rows: [
          ["Protected", "1 – 100", "Rs 10.54 / unit", "Rs 200 / kW", "Rs 0.43 / unit"],
          ["Protected", "101 – 200", "Rs 13.01 / unit *", "Rs 300 / kW", "Rs 0.43 / unit"],
          ["Unprotected", "1 – 100", "Rs 22.44 / unit", "Rs 275 / kW", "Rs 3.23 / unit"],
          ["Unprotected", "101 – 200", "Rs 28.91 / unit", "Rs 300 / kW", "Rs 3.23 / unit"],
          ["Unprotected", "201 – 300", "Rs 33.10 / unit", "Rs 350 / kW", "Rs 3.23 / unit"],
          ["Unprotected", "301 – 400", "Rs 36.46 / unit", "Rs 400 / kW", "Rs 3.23 / unit"],
          ["Unprotected", "401 – 500", "Rs 38.95 / unit", "Rs 500 / kW", "Rs 3.23 / unit"],
          ["Unprotected", "501 – 600", "Rs 40.22 / unit", "Rs 675 / kW", "Rs 3.23 / unit"],
          ["Unprotected", "601 – 700", "Rs 41.85 / unit", "Rs 675 / kW", "Rs 3.23 / unit"],
          ["Unprotected", "Above 700", "Rs 47.20 / unit", "Rs 675 / kW", "Rs 3.23 / unit"],
        ],
      },
      {
        type: "paragraph",
        text: "* Protected homes pay the first 100 units at Rs 10.54 and only the units above 100 at Rs 13.01 — the one previous-slab benefit. Unprotected homes pay every unit at the single slab rate the month reaches.",
      },
      {
        type: "paragraph",
        text: "Lifeline is a third, cheaper category for the lightest users: up to 50 units at Rs 3.95 per unit, and 51 to 100 units at Rs 7.74, with no fixed charge, no fuel or quarterly adjustment, no FC surcharge, no GST and no duty. The minimum bill is Rs 75. Use more than 100 units in a month and the lifeline rate no longer applies to that month.",
      },
      {
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Kos-Kos_city-Electricity_meter-01ASD.jpg/960px-Kos-Kos_city-Electricity_meter-01ASD.jpg",
        alt: "Electricity meters mounted on the outside wall of a house",
        caption: "Electricity meters on the outside wall of a house in Kos, Greece. Photo: Asurnipal, CC BY-SA 4.0, via Wikimedia Commons.",
        width: 900,
        height: 599,
        variant: "wide",
      },
      { type: "heading", level: 2, text: "The 200-vs-201 unit jump, worked out" },
      {
        type: "paragraph",
        text: "Assumptions for the worked example below: sanctioned load 1 kW, fuel adjustment Rs 2.86 per unit and quarterly tariff adjustment Rs 1.1948 per unit (December 2026 to February 2027 bills), no electricity duty, and a filer (so no income tax). The totals were computed with the same method as this site's bill estimator — energy, fixed charge, adjustments and surcharge first, then 18% GST on that subtotal.",
      },
      {
        type: "table",
        headers: ["Bill line", "200 units, protected", "201 units, unprotected", "200 units, unprotected"],
        rows: [
          ["Energy charge", "Rs 2,355", "Rs 6,653", "Rs 5,782"],
          ["Fixed charge (1 kW)", "Rs 300", "Rs 350", "Rs 300"],
          ["Fuel adjustment (FFCA)", "Rs 572", "Rs 575", "Rs 572"],
          ["Quarterly adjustment (QTA)", "Rs 239", "Rs 240", "Rs 239"],
          ["FC surcharge", "Rs 86", "Rs 649", "Rs 646"],
          ["GST (18%)", "Rs 639", "Rs 1,524", "Rs 1,357"],
          ["Total bill", "Rs 4,191", "Rs 9,991", "Rs 8,896"],
          ["Effective rate per unit", "Rs 20.96", "Rs 49.71", "Rs 44.48"],
        ],
      },
      {
        type: "paragraph",
        text: "One extra unit — from 200 to 201 — raises the bill by Rs 5,800, from Rs 4,191 to Rs 9,991. The unit itself costs almost nothing; what changes is the whole month: every unit is repriced from Rs 13.01 to Rs 33.10, the FC surcharge jumps from Rs 0.43 to Rs 3.23 per unit, and GST is then charged on the much larger subtotal. Even without crossing 200, losing protected status is expensive: the same 200 units cost Rs 8,896 unprotected — Rs 4,705 more than the protected Rs 4,191.",
      },
      { type: "heading", level: 2, text: "Why the jump is so big" },
      {
        type: "list",
        items: [
          "Unprotected billing is not telescopic: crossing a slab boundary reprices the whole month, not just the units above the line.",
          "The energy rate more than doubles at the boundary — from Rs 13.01 to Rs 33.10 per unit.",
          "The FC surcharge rises more than sevenfold, from Rs 0.43 to Rs 3.23 per unit.",
          "GST at 18% is charged on the higher energy, surcharge and adjustments, so the tax grows with the rest of the bill.",
          "The heavy month then sits in your six-month window, so the higher rate can follow you for months after a single heavy month.",
        ],
      },
      { type: "heading", level: 2, text: "How to stay under 200 units" },
      {
        type: "list",
        items: [
          "Read your meter once a week and write the reading down — a month rarely jumps by surprise if you are watching it.",
          "Check the reading again a few days before the month ends; if you are close to 200, hold off the washing machine, water pump and iron until after the reading date.",
          "Run the biggest loads — water pump, washing machine, geyser — once a day instead of in short bursts across the day.",
          "Fix a running water pump, a faulty fridge thermostat or a geyser left on all day; a stuck appliance can add dozens of units in a month.",
          "Compare this month with the same month last year on the 12-month history printed on your bill, and treat a sudden rise as a fault to check, not a habit to accept.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "My bill says unprotected but I used under 200 units",
      },
      {
        type: "paragraph",
        text: "That is normal when an earlier heavy month is still inside your six-month window: the category is decided by the previous six months, not by this month alone. Look at the 12-month consumption history on your bill — if all six previous months are at or below 200 and the category still says unprotected, take the bill to your sub-division office or complain on 118 and ask for the category to be corrected.",
      },
      {
        type: "cta",
        title: "See what your units would cost",
        text: "Run your own units through the estimator — protected and unprotected side by side — before the month ends.",
        label: "Open the bill estimator",
        href: "/tools/electricity-bill-calculator/",
      },
      {
        type: "cta",
        title: "Track your readings, stay protected",
        text: "Save each meter reading and watch your monthly total climb toward 200 before the bill does.",
        label: "Open the meter tracker",
        href: "/tools/meter-reading-tracker/",
      },
    ],
    faq: [
      {
        q: "What is a protected electricity consumer in Pakistan?",
        a: "A home connection on an ordinary (non time-of-use) meter, with a sanctioned load below 5 kW, that has used 200 units or less in each of the previous six months. Protected homes pay Rs 10.54 per unit for the first 100 units and Rs 13.01 for units 101 to 200.",
      },
      {
        q: "What happens if I use 201 units in one month?",
        a: "That month is billed at unprotected rates: every unit is charged at the 201–300 slab rate of Rs 33.10, the FC surcharge rises to Rs 3.23 per unit, and GST is charged on the higher total. On a 1 kW connection the bill jumps from about Rs 4,191 at 200 protected units to about Rs 9,991 at 201 units.",
      },
      {
        q: "How do I get protected status back after losing it?",
        a: "Keep your usage at or below 200 units every month. The category is decided by the previous six months, so once the last six months are all at or below 200, the protected rate applies again. There is no separate penalty period in the tariff schedule — the six-month look-back itself decides it.",
      },
      {
        q: "Is the 200-unit rule based on a six-month average?",
        a: "No. The test is applied month by month: every one of the previous six months must be at or below 200 units. A single heavy month breaks the run even if the six-month average is under 200. Some guides describe it as an average, but the tariff rule — and this site's estimator — use the month-by-month test.",
      },
      {
        q: "Where do I see my category on my electricity bill?",
        a: "Your bill prints your category — Protected, Unprotected or Lifeline — near the tariff code, and the 12-month consumption history on the bill shows the units that decided it. That printed category is what you were actually charged on.",
      },
      {
        q: "Do protected rates apply to time-of-use (ToU) meters?",
        a: "No. The protected category is for ordinary non-ToU connections with a sanctioned load below 5 kW. Homes at 5 kW and above are on a time-of-use meter and tariff A-1(b), with separate peak and off-peak rates instead of protected slabs.",
      },
    ],
  },
  {
    path: "/guides/electricity-bill-taxes-fca-qta-explained/",
    cover: "/guides/taxes-fca-qta.svg",
    source: { label: "NEPRA uniform tariff S.R.O. 279(I)/2026", href: "https://www.nepra.org.pk" },
    crumb: "Bill Taxes, FCA & QTA",
    title: "Electricity Tax, FCA & QTA on Your Bill 2026 | MyBillPak",
    description:
      "Electricity tax on your bill explained: FPA/FCA, QTA, FC surcharge, fixed charge, 18% GST and income tax — plus the PTV fee, removed in July 2025.",
    modified: "2026-12-19",
    heading: "Electricity Bill Taxes, FCA & QTA Explained",
    intro:
      "The units you used are often less than half of what you pay. The rest is adjustments, surcharges and taxes — each with its own rule, and each changing on its own schedule. This guide goes through every line on a Pakistani electricity bill, with the current figures from the February 2026 NEPRA tariff and two worked examples.",
    content: [
      { type: "heading", level: 2, text: "Energy charge — the units you used" },
      {
        type: "paragraph",
        text: "The energy charge is your month's units multiplied by the per-unit rate of your category and slab. Protected homes pay Rs 10.54 per unit for the first 100 units and Rs 13.01 for units 101 to 200; unprotected homes pay one slab rate on every unit, from Rs 22.44 up to Rs 47.20 above 700 units; lifeline homes pay Rs 3.95 up to 50 units and Rs 7.74 for 51 to 100 units. All the other lines on the bill are built on top of this charge, so a wrong slab here makes everything else wrong too.",
      },
      { type: "heading", level: 2, text: "Fuel Price Adjustment (FPA / FCA)" },
      {
        type: "paragraph",
        text: "The FPA — also written FCA, fuel cost adjustment — is the gap between what power plants actually spent on fuel and the fuel cost already built into the tariff. NEPRA sets it every month, so it changes every month and can be positive or, rarely, negative. For December 2026 to February 2027 bills the fuel adjustment (FFCA) is Rs 2.86 per unit. Because it moves regularly, never copy an old FPA into an estimate — read it off your own bill.",
      },
      {
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Aurora_electronic_calculator_DT210_04.jpg/960px-Aurora_electronic_calculator_DT210_04.jpg",
        alt: "An electronic desktop calculator",
        caption: "An electronic desktop calculator. Photo: Coyau, CC BY-SA 3.0, via Wikimedia Commons.",
        width: 900,
        height: 1350,
        variant: "inset",
      },
      { type: "heading", level: 2, text: "Quarterly Tariff Adjustment (QTA)" },
      {
        type: "paragraph",
        text: "The QTA is a quarterly adjustment that passes through costs the tariff did not cover in the previous quarter, such as capacity payments. It changes once a quarter rather than monthly. For December 2026 to February 2027 bills it is Rs 1.1948 per unit, notified by NEPRA for the third quarter of calendar 2026. Lifeline, incremental-package and prepaid consumers do not pay it, and bills already issued before the notification pick it up the following month. Like the FPA, it is charged per unit on top of the energy charge. Together the fuel adjustment and QTA add Rs 4.0548 per unit before GST on December bills, against Rs 2.8867 per unit on November 2026 bills — about Rs 206 more on a 150-unit protected bill and about Rs 413 more on a 300-unit unprotected bill once 18% GST is added, as the worked examples below show.",
      },
      {
        type: "paragraph",
        text: "Source note: both December rates are verified from NEPRA's own documents (checked 19 December 2026) — the fuel adjustment (FFCA) of Rs 2.86 per unit approved in NEPRA's decision of 8 December 2026 (S.R.O. 2353(I)/2026), and the QTA of Rs 1.1948 per unit notified by NEPRA on 9 December 2026 (S.R.O. 2356(I)/2026) for the third quarter of calendar 2026. Still check the lines on your own bill, as a December bill issued before the notifications may carry them the following month.",
      },
      {
        type: "links",
        items: [
          { label: "NEPRA — QTA notification S.R.O. 2356(I)/2026, 9 December 2026 (PDF)", href: "https://nepra.org.pk/tariff/Tariff/Notifications/2026/12%20Dec/SRO%202356(I)-2026%20Dated%2009-12-2026.pdf" },
          { label: "NEPRA — FFCA decision, 8 December 2026 (PDF)", href: "https://nepra.org.pk/tariff/Tariff/Ex-WAPDA%20DISCOS/2026/TRF-100%20XWDISCOS%20FFCA%20OCT-DEC%202026%2008-12-2026%2023084-101.PDF" },
        ],
      },
      { type: "heading", level: 2, text: "FC surcharge" },
      {
        type: "paragraph",
        text: "The FC surcharge — the financing cost / debt servicing surcharge — is a per-unit surcharge set in the tariff. Protected consumers pay Rs 0.43 per unit; unprotected consumers pay Rs 3.23 per unit. It is one of the quiet reasons a 200-unit bill costs so much more unprotected than protected: on 200 units the surcharge is Rs 86 protected and Rs 646 unprotected.",
      },
      { type: "heading", level: 2, text: "Fixed charge" },
      {
        type: "paragraph",
        text: "The fixed charge is a monthly charge per kW of your sanctioned load — the load printed on your bill — and it depends on your slab: Rs 200 per kW for protected homes up to 100 units, Rs 300 per kW for protected homes at 101 to 200 units, and Rs 275 to Rs 675 per kW for unprotected homes, rising with the slab. A bigger sanctioned load means a bigger fixed charge every month, even in a month you barely use electricity.",
      },
      { type: "heading", level: 2, text: "GST — 18%" },
      {
        type: "paragraph",
        text: "General Sales Tax of 18% is charged on the subtotal of energy charge, fixed charge, FPA, QTA and FC surcharge — not on the total after other taxes. Lifeline consumers are exempt from GST. Because GST is charged on the FPA and QTA as well, a high fuel adjustment month also raises the tax line.",
      },
      { type: "heading", level: 2, text: "Worked example 1: 150 units, protected, 1 kW" },
      {
        type: "table",
        headers: ["Bill line", "How it is worked out", "Rs"],
        rows: [
          ["Energy charge", "100 × 10.54 + 50 × 13.01", "1,705"],
          ["Fixed charge", "1 kW × 300", "300"],
          ["Fuel adjustment (FFCA)", "150 × 2.86", "429"],
          ["Quarterly adjustment (QTA)", "150 × 1.1948", "179"],
          ["FC surcharge", "150 × 0.43", "65"],
          ["GST (18%)", "18% of 2,678", "482"],
          ["Total bill", "", "3,160"],
        ],
      },
      { type: "heading", level: 2, text: "Worked example 2: 300 units, unprotected, 2 kW" },
      {
        type: "table",
        headers: ["Bill line", "How it is worked out", "Rs"],
        rows: [
          ["Energy charge", "300 × 33.10", "9,930"],
          ["Fixed charge", "2 kW × 350", "700"],
          ["Fuel adjustment (FFCA)", "300 × 2.86", "858"],
          ["Quarterly adjustment (QTA)", "300 × 1.1948", "358"],
          ["FC surcharge", "300 × 3.23", "969"],
          ["GST (18%)", "18% of 12,815", "2,307"],
          ["Total bill", "", "15,122"],
        ],
      },
      {
        type: "paragraph",
        text: "Both examples use the December 2026 to February 2027 fuel adjustment (Rs 2.86) and QTA (Rs 1.1948), no electricity duty, and a filer (no income tax). Your own bill will differ when the FPA or QTA changes — that is expected, and it is why the estimator on this site lets you overwrite both rates from your bill.",
      },
      { type: "heading", level: 2, text: "The 200-unit cliff: 200 protected vs 201 unprotected" },
      {
        type: "paragraph",
        text: "One extra unit can nearly triple a bill. A protected home using 200 units on a 1 kW load pays about Rs 4,191; the same home using 201 units pays about Rs 9,991 — because crossing 200 units loses protected status, and almost every line on the bill jumps at once: the slab rate, the fixed charge per kW and the FC surcharge (Rs 0.43 a unit protected, Rs 3.23 unprotected).",
      },
      {
        type: "table",
        headers: ["", "200 units, protected, 1 kW", "201 units, unprotected, 1 kW"],
        rows: [
          ["Total bill", "About Rs 4,191", "About Rs 9,991"],
          ["Slab rate", "Rs 10.54 / 13.01 per unit", "Rs 33.10 per unit (201–300 slab)"],
          ["FC surcharge", "Rs 0.43 per unit", "Rs 3.23 per unit"],
        ],
      },
      {
        type: "paragraph",
        text: "Protected means using 200 units or fewer in each of the previous six months — one month above 200 and the protection is gone, and the next bills are worked out at unprotected rates until six straight months stay at or below 200 again. That is why a bill that jumps from 199 to 201 units hurts far more than a jump from 250 to 252. If your bill crossed the line, the fastest fix is the months ahead: keep each month at or below 200 units and the protection comes back.",
      },
      { type: "heading", level: 2, text: "Electricity duty — mostly gone" },
      {
        type: "paragraph",
        text: "Electricity duty was a provincial charge of 1.5% of the energy charge plus fixed charge. It was removed from most Punjab bills in July 2025, so the estimator and the worked examples above use a duty rate of zero. If your own bill still shows a duty line, the duty applies at the rate printed there; if it does not, you are not paying it.",
      },
      { type: "heading", level: 2, text: "PTV fee — removed in July 2025" },
      {
        type: "paragraph",
        text: "The Rs 35 PTV (television) fee used to appear on every electricity bill. It was removed from bills from July 2025 and should not appear on any current bill. Do not use the old Rs 35 figure in any estimate, and if a current bill still shows a TV fee line, raise it with your distribution company on 118.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Old guides still list the Rs 35 PTV fee and 1.5% electricity duty as current charges. Both were removed from most Punjab bills in July 2025. If a bill calculator still adds them, its total will be too high.",
      },
      { type: "heading", level: 2, text: "Income tax — Section 236 (non-filers only)" },
      {
        type: "paragraph",
        text: "Under Section 236 of the Income Tax Ordinance, an advance income tax of 7.5% is charged when the pre-tax bill reaches Rs 25,000 and the consumer is not a filer. It is an adjustable advance tax — it counts against the income tax you owe for the year — not a final charge, and filers do not pay it. Most home bills never reach Rs 25,000, so most homes never see this line.",
      },
      { type: "heading", level: 2, text: "What to check on your own bill" },
      {
        type: "list",
        items: [
          "Read the FPA and QTA off your bill before believing any estimate — both change regularly and drive the total.",
          "Check that the GST is 18% of energy + fixed + FPA + QTA + FC surcharge, and nothing else.",
          "Look for a PTV fee or electricity duty line: on a current Punjab bill neither should be there.",
          "If the bill is Rs 25,000 or more and you are a filer, check that no income tax was charged — and keep your filer status updated with the company.",
          "Compare the units on the bill with your own meter reading; a wrong reading makes every tax line wrong too.",
        ],
      },
      {
        type: "links",
        items: [
          { label: "Protected vs unprotected slabs", href: "/guides/protected-vs-unprotected-electricity-slabs/" },
          { label: "Wrong meter reading? Correct your bill", href: "/guides/correct-wrong-meter-reading-overbilling/" },
          { label: "Pay your bill in installments", href: "/guides/electricity-bill-installment-plan/" },
          { label: "Electricity bill estimator", href: "/tools/electricity-bill-calculator/" },
        ],
      },
      {
        type: "cta",
        title: "Estimate your own bill, line by line",
        text: "Enter your units and load, overwrite the FPA and QTA from your latest bill, and see every line before the bill arrives.",
        label: "Open the bill estimator",
        href: "/tools/electricity-bill-calculator/",
      },
      {
        type: "cta",
        title: "Not sure which bill is yours?",
        text: "Start from the electricity bills hub and pick your company to check the real bill from the official portal.",
        label: "Browse electricity bills",
        href: "/electricity-bills/",
      },
    ],
    faq: [
      {
        q: "What is electricity tax on my bill?",
        a: "It is not one line — it is several: the fuel adjustment (FPA/FCA), the quarterly adjustment (QTA), the FC surcharge, the fixed charge, 18% GST on those lines, and income tax of 7.5% if the pre-tax bill reaches Rs 25,000 and you are a non-filer. The PTV fee and electricity duty were removed from most Punjab bills in July 2025, so neither should appear on a current bill.",
      },
      {
        q: "What is FCA / FPA on an electricity bill?",
        a: "The Fuel Price Adjustment (also called FCA, fuel cost adjustment) is the gap between what power plants actually spent on fuel and the fuel cost already built into the tariff. For December 2026 to February 2027 bills the fuel adjustment (FFCA) is Rs 2.86 per unit.",
      },
      {
        q: "What is QTA on an electricity bill?",
        a: "The Quarterly Tariff Adjustment passes through costs the tariff did not cover in the previous quarter. It changes once a quarter. For December 2026 to February 2027 bills it is Rs 1.1948 per unit; lifeline, incremental-package and prepaid consumers do not pay it.",
      },
      {
        q: "Why is GST charged on the fuel adjustment too?",
        a: "GST at 18% is charged on the subtotal of energy charge, fixed charge, FPA, QTA and FC surcharge — so when the fuel adjustment rises, the tax rises with it. Lifeline consumers are exempt from GST.",
      },
      {
        q: "Is there still a Rs 35 PTV fee on electricity bills?",
        a: "No. The Rs 35 PTV (television) fee was removed from bills from July 2025 and should not appear on any current bill. If a current bill still shows a TV fee line, raise it with your distribution company on 118.",
      },
      {
        q: "Do I still pay electricity duty on my bill?",
        a: "In most cases no. Electricity duty (1.5% of energy plus fixed charge) was removed from most Punjab bills in July 2025, so the duty is zero unless your own bill still prints a duty line. If it does, the duty applies at the rate printed there.",
      },
      {
        q: "When is income tax charged on an electricity bill?",
        a: "Under Section 236, a 7.5% advance income tax is charged when the pre-tax bill reaches Rs 25,000 and the consumer is a non-filer. Filers do not pay it, and it is adjustable against the income tax owed for the year. Most home bills never reach Rs 25,000.",
      },
      {
        q: "Why did my bill double when I used only one more unit?",
        a: "Because crossing 200 units loses protected status. A protected home on 200 units and a 1 kW load pays about Rs 4,191; the same home on 201 units pays about Rs 9,991 — the slab rate, the fixed charge and the FC surcharge (Rs 0.43 to Rs 3.23 a unit) all jump at once. Protection comes back only after six straight months at or below 200 units.",
      },
    ],
  },
  {
    path: "/guides/find-reference-number-consumer-id/",
    cover: "/guides/find-reference-number.svg",
    source: { label: "Official bill portal (PITC)", href: "https://bill.pitc.com.pk" },
    crumb: "Find Your Reference Number",
    title: "Reference Number & Consumer ID 2026 | MyBillPak",
    description:
      "Where the 14-digit reference number, the 10-digit consumer ID and K-Electric's 13-digit account number sit on your bill — and what to do if it is lost.",
    heading: "Find Your Reference Number & Consumer ID",
    intro:
      "Every electricity bill lookup in Pakistan starts with one number from an old bill. For the 11 government distribution companies it is the 14-digit reference number; the 10-digit consumer ID works too. K-Electric in Karachi uses a different number altogether. This guide shows exactly where each number sits, what it is for, and how to recover it if every old bill is gone.",
    content: [
      { type: "heading", level: 2, text: "The three numbers on your bill" },
      {
        type: "table",
        headers: ["Number", "Digits", "Where it sits", "What it is used for"],
        rows: [
          ["Reference No.", "14 digits", "Top-left Consumer Detail box, labelled Reference No.", "Checking your bill on the official PITC portal and on MyBillPak"],
          ["Consumer ID", "10 digits", "Directly below the reference number, in the same box", "Also opens your bill on the PITC portal, when the reference number is unreadable"],
          ["K-Electric Account No.", "13 digits", "On a KE bill, often starting with 0400", "KE bills on ke.com.pk, the KE Live app, SMS and WhatsApp"],
        ],
      },
      { type: "heading", level: 2, text: "Where to find the 14-digit reference number" },
      {
        type: "paragraph",
        text: "Take any old bill for the same connection — any month will do, because the number never changes. Look at the Consumer Detail box at the top left of the bill, under the heading Reference No. The number is also printed again in the payment block at the foot of the bill, beside the barcode, so if the top of the bill is torn, check the bottom.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Copy all 14 digits, with no spaces and no dashes.",
          "Leave off the letter printed after the digits — U for urban or R for rural. The checker only needs the digits; the portal may ask you to pick U or R separately.",
          "Enter the digits exactly as printed. One wrong digit opens someone else's bill or no bill at all.",
          "Save the number in your phone. It belongs to the connection, not to you, so it stays the same every month, even if the tenant or owner changes.",
        ],
      },
      { type: "heading", level: 2, text: "What the trailing R or U means" },
      {
        type: "paragraph",
        text: "The letter after the 14 digits says whether the connection is urban (U) or rural (R). It is not part of the number. The official PITC portal sometimes asks you to choose U or R after entering the digits — pick the letter printed on your bill. If a checker asks for the number only, enter the 14 digits and nothing else.",
      },
      {
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Mechanical_electricity_meter_1965_%281%29.jpg/960px-Mechanical_electricity_meter_1965_%281%29.jpg",
        alt: "Close-up of a mechanical electricity meter showing its dials",
        caption: "Close-up of a mechanical electricity meter with dials. Photo: Mike1024, Public domain, via Wikimedia Commons.",
        width: 900,
        height: 675,
        variant: "card",
      },
      { type: "heading", level: 2, text: "The 10-digit Consumer ID" },
      {
        type: "paragraph",
        text: "The consumer ID is the 10-digit number printed in the same top-left box, directly below the reference number — and in the payment block at the foot of the bill, directly above it. The official PITC portal accepts it instead of the reference number, so it is the fallback when the reference number is faded, torn or smudged. Either number opens the same bill. Keep both numbers saved; a bank, JazzCash or Easypaisa payment receipt may store only one of them.",
      },
      { type: "heading", level: 2, text: "K-Electric is different" },
      {
        type: "paragraph",
        text: "K-Electric is not on the PITC portal — it runs its own billing system for Karachi. Its bill carries a 13-digit account number, printed near the top of the bill and usually starting with 0400. That is the only number KE's online bill check wants: enter it on the Digital Bills and Payments page at ke.com.pk, or in the KE Live app. The 8-digit consumer number also printed on a KE bill is for manual complaints and new connection applications, not for checking a bill.",
      },
      {
        type: "paragraph",
        text: "Without the website, KE customers can register once by sending REG followed by the 13-digit account number to 8119, and then text BILL to 8119 for the current bill. KE also gives duplicate bills on WhatsApp at 0348-0000118. MyBillPak's checker covers the 11 PITC companies only; for a KE bill, use KE's own channels above.",
      },
      { type: "heading", level: 2, text: "I lost every old bill" },
      {
        type: "list",
        items: [
          "Check an old bank, JazzCash or Easypaisa payment receipt — the reference number is printed on it.",
          "Call the electricity helpline 118 with your name and address and ask for your reference number.",
          "Visit your sub-division office with your CNIC and the address of the premises; the office can look the connection up.",
          "Ask a neighbour for their bill only to confirm which company and sub-division serves your street — a neighbour's reference number will not open your bill.",
          "Once you have the number, save it in your phone and in the meter tracker so you never have to hunt for it again.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Never share your reference number publicly or with strangers — anyone who has it can view your bill and its payment history. MyBillPak never asks for your CNIC, password or bank details to check a bill.",
      },
      {
        type: "links",
        items: [
          { label: "Check electricity bill by CNIC", href: "/guides/check-electricity-bill-by-cnic/" },
          { label: "Electricity meter name change", href: "/guides/electricity-meter-name-change/" },
          { label: "Bill check karne ka tarika (Roman Urdu)", href: "/guides/bijli-ka-bill-check-karne-ka-tarika/" },
        ],
      },
      {
        type: "cta",
        title: "Have the number? Check your bill",
        text: "Enter the 14 digits and your real bill appears from the official portal — amount, due date and a Download PDF button.",
        label: "Check your bill now",
        href: "/",
      },
      {
        type: "cta",
        title: "Save the number for next month",
        text: "Store the reference number and each meter reading in the tracker, so next month's check is one tap.",
        label: "Open the meter tracker",
        href: "/tools/meter-reading-tracker/",
      },
      {
        type: "cta",
        title: "Estimate your bill from your units",
        text: "Found the number? Run your monthly units through the estimator and see what the bill should be, line by line.",
        label: "Open the bill estimator",
        href: "/tools/electricity-bill-calculator/",
      },
    ],
    howTo: {
      name: "Where to find the 14-digit reference number",
      steps: [
        "Copy all 14 digits, with no spaces and no dashes.",
        "Leave off the letter printed after the digits — U for urban or R for rural. The checker only needs the digits; the portal may ask you to pick U or R separately.",
        "Enter the digits exactly as printed. One wrong digit opens someone else's bill or no bill at all.",
        "Save the number in your phone. It belongs to the connection, not to you, so it stays the same every month, even if the tenant or owner changes.",
      ],
    },
    faq: [
      {
        q: "Where exactly is the reference number on my electricity bill?",
        a: "In the Consumer Detail box at the top left of any old bill, under the heading Reference No. It is 14 digits long and is printed again in the payment block at the foot of the bill, beside the barcode.",
      },
      {
        q: "Can I check my electricity bill with my CNIC?",
        a: "No. The official PITC system finds bills by the 14-digit reference number or the 10-digit consumer ID, not by CNIC, name, address or meter number. If you have neither number, call 118 with your name and address to get the reference number.",
      },
      {
        q: "What is the difference between the reference number and the consumer ID?",
        a: "The reference number has 14 digits and the consumer ID has 10 digits; both are printed in the same top-left box, the consumer ID directly below the reference number. Either one opens the same bill on the official PITC portal.",
      },
      {
        q: "What does the R or U after my reference number mean?",
        a: "U stands for urban and R for rural. The letter is not part of the number — enter only the 14 digits, and pick U or R separately if the portal asks for it.",
      },
      {
        q: "What if the portal says my reference number is not found?",
        a: "Count the digits — it must be exactly 14, with no spaces, dashes or letters. Check you picked the right company for your area, and check the U or R choice. If it still fails, try the 10-digit consumer ID instead, or check the number against a different old bill.",
      },
      {
        q: "Does my reference number change if I move house?",
        a: "The reference number belongs to the connection, not to the person, so it stays with the premises. A new home has a new reference number; your old number will not open the new home's bill.",
      },
    ],
  },
  {
    path: "/guides/wapda-peak-hours-schedule/",
    cover: "/guides/peak-hours.svg",
    source: { label: "NEPRA schedule of tariff", href: "https://www.nepra.org.pk" },
    crumb: "Peak Hours Schedule",
    title: "WAPDA Peak Hours Schedule 2026 | MyBillPak",
    description:
      "Peak hours for all DISCOs and K-Electric by season: Dec–Feb 5–9 PM, Mar–May and Sep–Nov 6–10 PM, Jun–Aug 7–11 PM, plus who pays them.",
    heading: "WAPDA Peak Hours Schedule",
    intro:
      "On a time-of-use meter, a unit used at 8 in the evening costs more than the same unit used at noon — but only during the four peak hours, and only if your meter is a time-of-use meter at all. The peak window moves with the seasons, so a fixed idea of peak time is wrong for most of the year. This guide gives the seasonal timetable for every distribution company and for K-Electric, and explains who it actually applies to.",
    content: [
      { type: "heading", level: 2, text: "Peak hours, season by season" },
      {
        type: "paragraph",
        text: "NEPRA writes the peak windows into each distribution company's schedule of tariff, and the same table applies across all the former WAPDA companies — LESCO, IESCO, MEPCO, FESCO, GEPCO, PESCO, HESCO, HAZECO, SEPCO, QESCO and TESCO. The peak block is always four hours; only its position moves, tracking sunset and the evening demand spike. The other 20 hours of the day are off-peak.",
      },
      {
        type: "table",
        headers: ["Months", "Peak hours (all DISCOs)", "Off-peak"],
        // Rows come from the single source of truth (peakHours.ts) —
        // the same schedule the home widget reads.
        rows: PEAK_PERIODS.map((p) => [
          p.monthsLabel,
          peakHoursLabel(p),
          "Remaining 20 hours",
        ]),
      },
      {
        type: "paragraph",
        text: "In December 2026, that means peak is 5 to 9 in the evening for every government distribution company. The next change comes on 1 March, when the window moves to 6 to 10 PM.",
      },
      { type: "heading", level: 2, text: "Why K-Electric (Karachi) peak hours differ" },
      {
        type: "table",
        headers: ["Months", "Peak hours (K-Electric)", "Off-peak"],
        rows: [
          ["November – March", "6:00 PM – 10:00 PM", "Remaining 20 hours"],
          ["April – October", "6:30 PM – 10:30 PM", "Remaining 20 hours"],
        ],
      },
      {
        type: "paragraph",
        text: "K-Electric uses a simpler two-season split published on its own tariff page: 6 to 10 PM from November to March, and 6:30 to 10:30 PM from April to October. So in December, Karachi's peak starts an hour later than the rest of the country.",
      },
      {
        type: "callout",
        tone: "info",
        text: "The peak window applies seven days a week. No Sunday or public-holiday exemption is written into the tariff — a unit used at 8 PM on a Sunday is a peak unit, same as on a weekday.",
      },
      {
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Electricity_pylon_dusk_cheshire.jpg/960px-Electricity_pylon_dusk_cheshire.jpg",
        alt: "Electricity pylons silhouetted at dusk",
        caption: "Electricity pylons at dusk in Cheshire, England. Photo: Benjamin Shaw, CC BY-SA 4.0, via Wikimedia Commons.",
        width: 900,
        height: 600,
        variant: "wide",
      },
      { type: "heading", level: 2, text: "Who actually pays peak rates?" },
      {
        type: "paragraph",
        text: "Peak hours change your bill only if you have a time-of-use (ToU) meter. A ToU meter keeps two counts — units used in the four peak hours and units used in the other 20 hours — and the bill charges them at different rates. Homes with a sanctioned load of 5 kW or more are on a ToU meter and tariff A-1(b). Homes below 5 kW pay the single-rate tariff A-1(a): for them a unit at 8 PM costs exactly the same as a unit at noon, and what matters is only the month's total units. Shops, offices and small industry follow the same 5 kW line in their own tariff categories.",
      },
      { type: "heading", level: 2, text: "Peak vs off-peak rates" },
      {
        type: "paragraph",
        text: "The rates below are the variable charges as of August 2026 under S.R.O. 279(I)/2026, before adjustments and taxes. Rates are revised by notification, so treat these as the reference figures and check your own bill for the current ones.",
      },
      {
        type: "table",
        headers: ["Category", "Peak rate", "Off-peak rate", "Difference"],
        rows: [
          ["Residential ToU — DISCOs", "Rs 46.85 / unit", "Rs 34.53 / unit", "Rs 12.32"],
          ["Residential ToU — K-Electric", "Rs 46.85 / unit", "Rs 34.53 / unit", "Rs 12.32"],
          ["Commercial ToU — DISCOs", "Rs 43.82 / unit", "Rs 35.15 / unit", "Rs 8.67"],
        ],
      },
      {
        type: "paragraph",
        text: "Time-of-use connections also carry a fixed charge of Rs 675 per kW per month, applied to the greater of 50% of your sanctioned load or your recorded maximum demand (MDI). On a ToU bill, shifting even a few units a day out of the peak window is worth more than it looks: each shifted unit saves the peak-to-off-peak difference, and it does not change your total consumption at all.",
      },
      { type: "heading", level: 2, text: "How to tell if you are on a ToU meter" },
      {
        type: "list",
        items: [
          "Your bill shows tariff A-1(b) instead of A-1(a) — that is the ToU tariff for homes.",
          "Your bill lists peak units and off-peak units as two separate lines, instead of one total.",
          "Your sanctioned load, printed on the bill, is 5 kW or more.",
          "If none of these apply, you are on a single-rate meter and peak hours do not change what you pay — your month's total units decide the bill.",
        ],
      },
      { type: "heading", level: 2, text: "How to shift load out of peak hours" },
      {
        type: "list",
        items: [
          "Run the washing machine, water pump and iron before the peak window starts, or after it ends — these are the biggest movable loads in most homes.",
          "Heat the geyser before peak hours and switch it off during them; a full geyser stays hot for hours.",
          "Pre-cool rooms with the air conditioner before 5 PM in winter (or 7 PM in summer) and run it on a lower setting during the peak window.",
          "Charge phones, laptops and power banks overnight or in the afternoon, not in the evening peak.",
          "If you run a tube well or a shop motor, schedule it for the morning — the off-peak rate is roughly a quarter cheaper per unit for residential ToU.",
          "Do not run everything at once the moment peak ends: the saving is the same whenever you use the unit in off-peak hours.",
        ],
      },
      { type: "heading", level: 2, text: "Winter peak hours: December to February" },
      {
        type: "paragraph",
        text: "Winter is when peak hours bite hardest, because the peak window lands exactly on the evening heating hours. From December to February, peak is 5 to 9 PM for every government distribution company, and 6 to 10 PM for K-Electric in Karachi. On a time-of-use meter that means the heater and the geyser are running at Rs 46.85 a unit instead of Rs 34.53 off-peak — a difference of Rs 12.32 on every unit. The window moves to 6–10 PM on 1 March.",
      },
      {
        type: "paragraph",
        text: "The winter fix is timing, not less heat: heat the geyser before 5 PM and switch it off during the peak window — a full geyser stays hot for hours — warm rooms before the window starts, and run the washing machine and water pump in the morning or after 9 PM. For the full winter picture — how heaters and geysers push a home over the 200-unit protected line, and how one cold month can cost protected status for half a year — see the winter bill tips guide.",
      },
      {
        type: "cta",
        title: "Winter electricity bill tips",
        text: "Heater and geyser load, the 200-unit protected line, and seven ways to keep the winter bill down.",
        label: "Read the winter tips",
        href: "/guides/winter-electricity-bill-tips/",
      },
      {
        type: "cta",
        title: "How to reduce your electricity bill",
        text: "Timing heavy appliances off-peak is one way to bring the bill down — the full guide covers the others.",
        label: "Read the reduce-bill guide",
        href: "/guides/how-to-reduce-electricity-bill/",
      },
      {
        type: "cta",
        title: "Track your readings against the peak window",
        text: "Save each meter reading and see your monthly total before the bill arrives — so a heavy month never surprises you.",
        label: "Open the meter tracker",
        href: "/tools/meter-reading-tracker/",
      },
      {
        type: "cta",
        title: "Estimate a ToU-style month",
        text: "The estimator uses the standard domestic tariff — run your units through it to see the scale of a heavy month.",
        label: "Open the bill estimator",
        href: "/tools/electricity-bill-calculator/",
      },
    ],
    faq: [
      {
        q: "What are peak hours for electricity in Pakistan?",
        a: "For the government distribution companies, peak is 5–9 PM from December to February, 6–10 PM from March to May, 7–11 PM from June to August, and 6–10 PM from September to November. K-Electric in Karachi uses 6–10 PM from November to March and 6:30–10:30 PM from April to October. The other 20 hours are off-peak.",
      },
      {
        q: "Do peak hours apply to my home electricity bill?",
        a: "Only if you have a time-of-use (ToU) meter, which applies to homes with a sanctioned load of 5 kW or more (tariff A-1(b)). Homes below 5 kW pay the single-rate tariff A-1(a), where the time of day makes no difference to the price.",
      },
      {
        q: "What are the peak hours right now, in December 2026?",
        a: "In December, peak is 5 to 9 PM for LESCO, IESCO, MEPCO, FESCO, GEPCO, PESCO, HESCO, HAZECO, SEPCO, QESCO and TESCO, and 6 to 10 PM for K-Electric in Karachi. The DISCO window moves to 6–10 PM on 1 March.",
      },
      {
        q: "Do peak hours change on weekends or public holidays?",
        a: "No. The peak window applies seven days a week, including Sundays and public holidays — no weekend exemption is written into the tariff.",
      },
      {
        q: "How do I know if I have a time-of-use meter?",
        a: "Your bill shows tariff A-1(b) instead of A-1(a), lists peak and off-peak units as two separate lines, and shows a sanctioned load of 5 kW or more. If your bill has a single units total and tariff A-1(a), you are on a single-rate meter.",
      },
      {
        q: "How much more does a peak unit cost than an off-peak unit?",
        a: "As of August 2026 under S.R.O. 279(I)/2026, a residential ToU unit costs Rs 46.85 in peak hours and Rs 34.53 off-peak — a difference of Rs 12.32 per unit. The tariff is uniform nationwide, so K-Electric customers in Karachi pay the same ToU rates as the DISCOs. Rates are revised by notification, so check your own bill for the current figures.",
      },
    ],
  },
  {
    path: "/guides/new-electricity-connection-enc-guide/",
    cover: "/guides/new-connection.svg",
    source: { label: "PITC ENC portal", href: "https://enc.com.pk" },
    crumb: "New Connection (ENC) Guide",
    title: "ENC — New Electricity Connection Guide 2026 | MyBillPak",
    description:
      "ENC — apply for a new electricity connection online on PITC's ENC portal: which portal for your DISCO, the documents, the demand notice and the timelines.",
    modified: "2026-12-08",
    heading: "New Electricity Connection (ENC) Guide",
    intro:
      "A new electricity connection for a home or shop is now applied for online, on PITC's Electricity New Connection (ENC) portal — no visit needed to start. This guide covers which portal serves your company, the five documents to upload, the demand notice, how to track the application, and how long the connection should take once you have paid.",
    content: [
      { type: "heading", level: 2, text: "Which portal is yours?" },
      {
        type: "table",
        headers: ["Portal", "For these companies"],
        rows: [
          ["enc.com.pk", "LESCO, GEPCO, PESCO, HESCO, SEPCO, QESCO, TESCO, HAZECO"],
          ["fesco.enc.com.pk", "FESCO (Faisalabad area)"],
          ["iesco.enc.com.pk", "IESCO (Islamabad and Rawalpindi area)"],
          ["MEPCO Smart App / PowerSmart app, or a Customer Facilitation Centre", "MEPCO (Multan area)"],
          ["K-Electric website or app, or a Customer Care Centre", "K-Electric (Karachi)"],
        ],
      },
      {
        type: "paragraph",
        text: "The ENC portal is run by PITC, the same company behind the bill portal. It handles the application, the tracking, the form printout and the demand notice in one place. MEPCO customers do not use the ENC website — MEPCO takes new connection applications through its apps and facilitation centres — and Karachi is served by K-Electric, which runs its own application process.",
      },
      { type: "heading", level: 2, text: "Documents you need" },
      {
        type: "paragraph",
        text: "The ENC form asks you to upload five documents. Each file must be a JPG or PDF under 300 KB, so compress phone photos before uploading. The ENC Downloads section also has specimen forms — an NOC, an affidavit and undertakings — that some offices ask for.",
      },
      {
        type: "list",
        items: [
          "Property document: registry, fard, allotment letter or sale deed in your name. Tenants need the owner's NOC instead.",
          "Attested CNIC copy of the applicant.",
          "Attested CNIC copy of a witness.",
          "A neighbour's electricity bill — a recent bill from the house next door. If there is already a connection at your premises, give that reference number instead.",
          "Wiring test report from a licensed electrical contractor, confirming the house wiring is safe.",
          "Wiring must be complete before you apply — the connection cannot be energised on unfinished wiring.",
        ],
      },
      { type: "heading", level: 2, text: "Before you apply — a checklist" },
      {
        type: "list",
        items: [
          "Wiring is complete — the connection cannot be energised on unfinished wiring.",
          "Property document in the applicant's name, or the owner's NOC if you are a tenant.",
          "Attested CNIC copies of the applicant and one witness.",
          "A neighbour's recent electricity bill, or the reference number of an existing connection at the premises.",
          "Wiring test report from a licensed electrical contractor.",
          "Every file as a JPG or PDF under 300 KB — compress phone photos before uploading.",
        ],
      },
      {
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Power_pole_replacement_1.JPG/960px-Power_pole_replacement_1.JPG",
        alt: "Workers with a crane truck replacing a power pole",
        caption: "Workers replacing a power pole in Albury, Australia. Photo: Thennicke, CC BY-SA 4.0, via Wikimedia Commons.",
        width: 900,
        height: 539,
        variant: "wide",
      },
      { type: "heading", level: 2, text: "How to apply for a new electricity connection, step by step" },
      {
        type: "list",
        ordered: true,
        items: [
          "Open your company's ENC portal and choose Apply. FESCO and IESCO customers use their own portals listed above.",
          "Select your distribution company and sub-division, then the category and load. Most homes need Load up to 15 kW.",
          "Enter the neighbour's reference number (or your existing connection's reference number), the connection type (domestic, commercial and so on), your details and the premises address in English.",
          "Enter the covered area in square feet and add your appliances — type, quantity and watts. This decides your sanctioned load, so list what you will actually run.",
          "Upload the five documents, accept the terms and submit.",
          "Save the Tracking ID you are given, and print the application form from Print Form.",
          "Site inspection: company staff visit and inspect the site. A company representative may collect hard copies of your documents during the survey.",
          "Demand notice: once the application is approved, print the demand notice with Print DN and pay it — through Pay DN on the portal, or at a bank.",
          "Meter installation: the meter is installed after the payment is confirmed, and supply is switched on.",
        ],
      },
      { type: "heading", level: 2, text: "How long does it take?" },
      {
        type: "paragraph",
        text: "NEPRA's Consumer Service Manual sets the time from payment of the demand notice to installation. The clock starts when you pay, not when you apply — so pay the demand notice promptly once it is issued.",
      },
      {
        type: "table",
        headers: ["Load", "Time from paying the demand notice"],
        rows: [
          ["Up to 15 kW (most homes and small shops)", "Within 20 days"],
          ["Above 15 kW up to 70 kW", "Within 34 days"],
        ],
      },
      { type: "heading", level: 2, text: "The demand notice (DN)" },
      {
        type: "paragraph",
        text: "The demand notice is the bill for your connection charges, issued after the application is approved and the site is inspected. It is printed from the portal with Print DN and paid at a bank or through Pay DN. Nothing moves until it is paid — the meter is installed only after the payment is confirmed — so keep the paid receipt safe. If the demand notice amount looks wrong for your load, ask the sub-division office for the breakup before paying.",
      },
      { type: "heading", level: 2, text: "How to track your application" },
      {
        type: "paragraph",
        text: "Use Track on the ENC portal with your Tracking ID (or your CNIC without dashes) to see the current status. Note the Tracking ID the day you apply — without it, tracking means a visit to the office. If the status does not move for weeks, take the Tracking ID and the printed form to your sub-division office and ask in person.",
      },
      { type: "heading", level: 2, text: "Name change and load change" },
      {
        type: "paragraph",
        text: "After a connection is live, changing the name on it or increasing or reducing the sanctioned load is handled by your distribution company — apply at the sub-division office or customer service centre, or through the ENC portal where that option is offered. A load increase is assessed afresh and can bring a new demand notice, because the company must check whether the line and transformer can carry it. The exact form, fee and documents change from time to time, so confirm the current requirement with your own distribution company before paying anything, and never pay a fee that does not come with an official demand notice or receipt.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Never pay cash to anyone who promises a faster connection. The official route gives you a demand notice and a bank challan — if someone asks for cash in hand, it is not the official process.",
      },
      {
        type: "links",
        items: [
          { label: "Electricity meter name change", href: "/guides/electricity-meter-name-change/" },
          { label: "Find your reference number & consumer ID", href: "/guides/find-reference-number-consumer-id/" },
          { label: "Electricity bill estimator", href: "/tools/electricity-bill-calculator/" },
        ],
      },
      {
        type: "cta",
        title: "Meter installed? Check your first bill",
        text: "Once supply is on, your first bill arrives with your new 14-digit reference number — check it here from the official portal.",
        label: "Check your bill now",
        href: "/",
      },
      {
        type: "cta",
        title: "Estimate the bill before you apply",
        text: "Work out what your planned load will cost each month, so you apply for the right sanctioned load the first time.",
        label: "Open the bill estimator",
        href: "/tools/electricity-bill-calculator/",
      },
    ],
    howTo: {
      name: "How to apply for a new electricity connection, step by step",
      steps: [
        "Open your company's ENC portal and choose Apply. FESCO and IESCO customers use their own portals listed above.",
        "Select your distribution company and sub-division, then the category and load. Most homes need Load up to 15 kW.",
        "Enter the neighbour's reference number (or your existing connection's reference number), the connection type (domestic, commercial and so on), your details and the premises address in English.",
        "Enter the covered area in square feet and add your appliances — type, quantity and watts. This decides your sanctioned load, so list what you will actually run.",
        "Upload the five documents, accept the terms and submit.",
        "Save the Tracking ID you are given, and print the application form from Print Form.",
        "Site inspection: company staff visit and inspect the site. A company representative may collect hard copies of your documents during the survey.",
        "Demand notice: once the application is approved, print the demand notice with Print DN and pay it — through Pay DN on the portal, or at a bank.",
        "Meter installation: the meter is installed after the payment is confirmed, and supply is switched on.",
      ],
    },
    faq: [
      {
        q: "What is ENC in electricity?",
        a: "ENC is Electricity New Connection — PITC's online portal (enc.com.pk) for applying for a new electricity connection, tracking the application, printing the form and paying the demand notice. FESCO and IESCO have their own ENC portals; MEPCO uses its apps and facilitation centres, and Karachi applies to K-Electric.",
      },
      {
        q: "Can I apply for a new connection online without visiting the office?",
        a: "Yes — the application itself is online on your company's ENC portal, and you track it there with your Tracking ID. Company staff still visit for the site inspection, and a representative may collect hard copies of your documents during the survey. The meter is installed only after you pay the demand notice.",
      },
      {
        q: "Which website do I use to apply for a new electricity connection?",
        a: "Use enc.com.pk for LESCO, GEPCO, PESCO, HESCO, SEPCO, QESCO, TESCO and HAZECO; fesco.enc.com.pk for FESCO; and iesco.enc.com.pk for IESCO. MEPCO customers use the MEPCO Smart App or PowerSmart app, or a Customer Facilitation Centre. Karachi customers apply to K-Electric directly.",
      },
      {
        q: "What documents are needed for a new electricity connection?",
        a: "Five uploads: a property document (registry, fard, allotment letter or sale deed), an attested CNIC copy of the applicant, an attested CNIC copy of a witness, a neighbour's electricity bill (or the existing connection's reference number), and a wiring test report from a licensed contractor. Each file must be JPG or PDF under 300 KB. Tenants need the owner's NOC.",
      },
      {
        q: "How do I track my new connection application?",
        a: "Use Track on the ENC portal with the Tracking ID you received when you submitted the form — or your CNIC without dashes. Save the Tracking ID on the day you apply; without it, tracking means a visit to the sub-division office.",
      },
      {
        q: "How long does a new connection take after I pay the demand notice?",
        a: "Under NEPRA's Consumer Service Manual, a connection up to 15 kW should be installed within 20 days of paying the demand notice, and a connection above 15 kW up to 70 kW within 34 days. The clock starts at payment, not at application.",
      },
      {
        q: "What is a demand notice (DN)?",
        a: "The demand notice is the bill for your connection charges, issued after your application is approved and the site is inspected. Print it with Print DN on the ENC portal and pay it through Pay DN or at a bank. The meter is installed only after the payment is confirmed.",
      },
      {
        q: "Can I apply for a new connection if I am a tenant?",
        a: "Yes, with the property owner's NOC — the property document is normally in the owner's name, so a tenant applies with the owner's no-objection certificate plus the other documents. Confirm the exact NOC format from the ENC Downloads section before submitting.",
      },
    ],
  },
  {
    path: "/guides/utility-helplines-complaint-numbers/",
    cover: "/guides/helplines.svg",
    source: { label: "PITC complaint system", href: "https://ccms.pitc.com.pk/complaint" },
    crumb: "Utility Helplines",
    title: "Utility Helpline Numbers 118, 1199, 1218, 1334 | MyBillPak",
    description:
      "Bijli vibhag ka helpline number is 118 — plus all 11 DISCO direct lines, gas 1199, SNGPL, PTCL 1218, WASA 1334, NEPRA and Wafaqi Mohtasib.",
    modified: "2026-12-08",
    heading: "Utility Helplines & Complaint Numbers",
    intro:
      "One wrong number can waste an afternoon. This guide puts every utility helpline number in one place — 118 for electricity, 1199 for gas, 1218 for PTCL and 1334 for WASA — with the direct line for each electricity company and the escalation route for when the company does not fix the problem. Every number below was checked against the company's own published listings or the regulator.",
    content: [
      { type: "heading", level: 2, text: "Utility helpline numbers — start with 118 for any electricity complaint" },
      {
        type: "paragraph",
        text: "One number reaches every distribution company in Pakistan: dial 118, toll-free from any mobile or landline, 24 hours a day, 7 days a week. It covers billing errors, power cuts, meter faults, transformer failures and new connection delays. Always ask for — and write down — the complaint reference number you are given; every later step, including escalation, needs it. You can also complain by SMS to 8118, online at the PITC complaint system (ccms.pitc.com.pk), or by email to ccms@pitc.com.pk.",
      },
      { type: "heading", level: 2, text: "Your DISCO's direct number" },
      {
        type: "paragraph",
        text: "118 routes to your company automatically, but if you prefer to call the company directly, use the numbers below. Each line is the number the company itself publishes, and the 118 short code works for all of them as well.",
      },
      {
        type: "table",
        headers: ["Company", "Areas served", "Helpline"],
        rows: [
          ["IESCO", "Islamabad, Rawalpindi, Attock, Chakwal, Jhelum", "118 / 051-9252933"],
          ["LESCO", "Lahore, Sheikhupura, Kasur, Okara, Nankana", "118 / 042-99204811"],
          ["MEPCO", "Multan, Bahawalpur, DG Khan, Sahiwal, Vehari", "118 / 061-9220313"],
          ["FESCO", "Faisalabad, Jhang, Sargodha, Mianwali, Toba Tek Singh", "118 / 041-9220229"],
          ["GEPCO", "Gujranwala, Sialkot, Gujrat, Narowal, Mandi Bahauddin", "118 / 055-9200516"],
          ["PESCO", "Peshawar, Mardan, Swat, Kohat", "118 / 091-9212010"],
          ["HESCO", "Hyderabad, Mirpurkhas, Nawabshah, Thatta, Badin", "118 / 022-9260161"],
          ["HAZECO", "Abbottabad, Mansehra, Haripur, Battagram, Kohistan", "118 / 0992-9310124"],
          ["SEPCO", "Sukkur, Larkana, Shikarpur, Jacobabad, Dadu", "118 / 071-9310801"],
          ["QESCO", "Quetta, Gwadar, Turbat, Khuzdar, Sibi", "118 / 081-9202211"],
          ["TESCO", "Khyber, Bajaur, Kurram, Mohmand, Waziristan", "118 / 091-9217065"],
        ],
      },
      {
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Man_responds_to_telephone_call.jpg/960px-Man_responds_to_telephone_call.jpg",
        alt: "A man wearing a telephone headset answering a call",
        caption: "A technician wearing a telephone headset. Photo: Diane A. Reid, Public domain, via Wikimedia Commons.",
        width: 900,
        height: 640,
        variant: "card",
      },
      { type: "heading", level: 2, text: "K-Electric (Karachi)" },
      {
        type: "paragraph",
        text: "K-Electric customers can also dial 118, and KE runs its own channels alongside it: SMS to 8119 (send REG followed by your 13-digit account number once to register, then BILL for the current bill), WhatsApp at 0348-0000118 for a duplicate bill and complaints, and the KE Live app. KE is not on the PITC complaint system, so its online complaints go through ke.com.pk.",
      },
      { type: "heading", level: 2, text: "Gas — SNGPL and SSGC: 1199" },
      {
        type: "paragraph",
        text: "Both gas companies use 1199 as their helpline. If you smell gas, call 1199 at once from outside the house — do not touch electric switches, do not use a phone inside the room, and get everyone out first. For a wrong bill, low pressure or a meter problem, lodge the complaint online (SNGPL's Lodge Complaint and Track Your Complaint pages on sngpl.com.pk, or SSGC's complaint form on ssgc.com.pk) and keep the complaint number. SSGC also lists 021-99021000 for Karachi. If the company does not resolve a gas complaint, escalate to the regulator OGRA at complaint.ogra.org.pk within 90 days.",
      },
      { type: "heading", level: 2, text: "PTCL — landline, broadband and Smart TV: 1218" },
      {
        type: "paragraph",
        text: "PTCL's one-window helpline is 1218, for any fault, billing or service problem on a landline, broadband or TV line. You can also complain by SMS to 1219 (send CMP, your full number, and LL for landline, BB for internet or TV for television), on WhatsApp at 0331-2181218 (send Hi, type 3 to register a complaint and 6 to check its status), or by email to care@ptcl.net.pk. Keep the complaint number: you can track it on ptcl.com.pk under Complaint Status. If PTCL does not fix the fault, escalate to the regulator, the Pakistan Telecommunication Authority, on 0800-55055 or at complaint.pta.gov.pk.",
      },
      { type: "heading", level: 2, text: "Water and sewerage — WASA: 1334" },
      {
        type: "paragraph",
        text: "For water supply, sewerage and drainage complaints in the Punjab WASA cities — Lahore, Rawalpindi, Faisalabad, Multan and Gujranwala — call 1334, which runs 24 hours. Use it for no water, low pressure, dirty water, a blocked sewer, an overflowing drain or a missing manhole cover, and for billing questions; keep your account number and address ready and note the complaint number. In Lahore, complaints are also taken on WhatsApp at 0334-1334470, and the Central Complaint Center at the Gulberg II head office is (042) 99268439. Karachi's water utility, KW&SC, also lists 1334.",
      },
      { type: "heading", level: 2, text: "How to track your complaint" },
      {
        type: "paragraph",
        text: "Every complaint route gives you a reference number — write it down the moment you get it, because nothing else tracks the complaint. For electricity, check the status on the PITC complaint system at ccms.pitc.com.pk with the complaint number, or call 118 again and quote it. For PTCL, check Complaint Status on ptcl.com.pk, or WhatsApp 0331-2181218 (send Hi, type 6). For gas, use the Track Your Complaint page on sngpl.com.pk or the SSGC complaint form. Electricity billing complaints are normally fixed within about 3 days under NEPRA's Consumer Service Manual — if yours is still open after that, escalate with the complaint number and the date you first complained.",
      },
      { type: "heading", level: 2, text: "If nobody fixes it — escalate" },
      {
        type: "list",
        ordered: true,
        items: [
          "Complain to your company first — 118 or its own helpline for electricity, 1199 for gas, 1218 for PTCL, 1334 for water — and keep the complaint number and the date.",
          "Electricity: if the company does not resolve it, file with NEPRA, the regulator, on 051-2013200 or through the complaint system at nepra.org.pk (the NEPRA Asaan Approach app gives you a tracking ID). NEPRA can order refunds and penalties.",
          "Gas: escalate to OGRA at complaint.ogra.org.pk within 90 days of the company's reply.",
          "Telecom: escalate to PTA on 0800-55055 or complaint.pta.gov.pk with your PTCL complaint number.",
          "Last step for federal agencies: the Wafaqi Mohtasib (Federal Ombudsman) on 1055, online at mohtasib.gov.pk, or by email to complaints@mohtasib.gov.pk. It is free, needs no lawyer, and complaints should be filed within 3 months of the problem. It covers maladministration — delay, neglect or unfair treatment — by federal bodies including the DISCOs, SNGPL and SSGC. K-Electric is private, so the Mohtasib route does not apply to it; use NEPRA instead.",
        ],
      },
      { type: "heading", level: 2, text: "Emergencies — not complaint numbers" },
      {
        type: "paragraph",
        text: "For an electric shock, a fire, fallen wires or a sparking pole, call Rescue 1122 — not 118. For a crime or an immediate danger to people, call Police 15. The complaint numbers above are for billing, faults and service problems; they are not emergency lines.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Numbers change. If a number here does not connect, check the company's own website before trusting any other list — and never pay anyone who calls you claiming to be from a helpline and asking for a fee to fix your complaint. Complaints are free.",
      },
      {
        type: "links",
        items: [
          { label: "Correct a wrong meter reading or overbilling", href: "/guides/correct-wrong-meter-reading-overbilling/" },
          { label: "Find your reference number & consumer ID", href: "/guides/find-reference-number-consumer-id/" },
          { label: "Electricity bill taxes, FCA & QTA explained", href: "/guides/electricity-bill-taxes-fca-qta-explained/" },
        ],
      },
      {
        type: "cta",
        title: "Check the bill you are complaining about",
        text: "Have the amount, due date and units in front of you before you call — it makes the complaint much faster.",
        label: "Check your bill now",
        href: "/",
      },
      {
        type: "cta",
        title: "More bill guides",
        text: "Reference numbers, protected slabs, taxes and peak hours — the guides that explain what is on your bill.",
        label: "Browse all bill guides",
        href: "/guides/",
      },
      {
        type: "cta",
        title: "Estimate the bill you are complaining about",
        text: "Before you call, run your units through the estimator so you know what the bill should be.",
        label: "Open the bill estimator",
        href: "/tools/electricity-bill-calculator/",
      },
    ],
    howTo: {
      name: "If nobody fixes it — escalate",
      steps: [
        "Complain to your company first — 118 or its own helpline for electricity, 1199 for gas, 1218 for PTCL, 1334 for water — and keep the complaint number and the date.",
        "Electricity: if the company does not resolve it, file with NEPRA, the regulator, on 051-2013200 or through the complaint system at nepra.org.pk (the NEPRA Asaan Approach app gives you a tracking ID). NEPRA can order refunds and penalties.",
        "Gas: escalate to OGRA at complaint.ogra.org.pk within 90 days of the company's reply.",
        "Telecom: escalate to PTA on 0800-55055 or complaint.pta.gov.pk with your PTCL complaint number.",
        "Last step for federal agencies: the Wafaqi Mohtasib (Federal Ombudsman) on 1055, online at mohtasib.gov.pk, or by email to complaints@mohtasib.gov.pk. It is free, needs no lawyer, and complaints should be filed within 3 months of the problem. It covers maladministration — delay, neglect or unfair treatment — by federal bodies including the DISCOs, SNGPL and SSGC. K-Electric is private, so the Mohtasib route does not apply to it; use NEPRA instead.",
      ],
    },
    faq: [
      {
        q: "Bijli vibhag ka helpline number kya hai?",
        a: "118 — the toll-free electricity helpline for all 11 DISCOs, 24 hours a day. For your company's direct line, call IESCO 051-9252933, LESCO 042-99204811, MEPCO 061-9220313, FESCO 041-9220229, GEPCO 055-9200516, PESCO 091-9212010, HESCO 022-9260161, HAZECO 0992-9310124, SEPCO 071-9310801, QESCO 081-9202211 or TESCO 091-9217065. For gas call 1199, for PTCL 1218, and for WASA water complaints 1334.",
      },
      {
        q: "What number do I call for any electricity complaint in Pakistan?",
        a: "Dial 118 — the universal, toll-free electricity helpline for all 11 distribution companies, available 24 hours a day. You can also complain by SMS to 8118 or online at ccms.pitc.com.pk. Always note the complaint reference number you are given.",
      },
      {
        q: "What do I do if 118 does not resolve my electricity complaint?",
        a: "Escalate to NEPRA, the regulator, on 051-2013200 or through the complaint system at nepra.org.pk (the NEPRA Asaan Approach app gives a tracking ID). If it is maladministration — delay, neglect or unfair treatment — you can also go to the Wafaqi Mohtasib on 1055 or mohtasib.gov.pk, free and within 3 months of the problem.",
      },
      {
        q: "How do I check the status of my electricity complaint?",
        a: "Use the complaint reference number you were given when you first complained. Check the status on the PITC complaint system at ccms.pitc.com.pk, or call 118 and quote the number. Electricity billing complaints are normally fixed within about 3 days — if yours is still open, escalate to NEPRA with the complaint number and the date you complained.",
      },
      {
        q: "Who do I call for a gas leak?",
        a: "Call 1199 at once from outside the house — the helpline for both SNGPL and SSGC. Do not touch electric switches or use a phone inside the room, and get everyone out first. For a gas fire, call Rescue 1122.",
      },
      {
        q: "What is the PTCL complaint number?",
        a: "Call 1218, PTCL's one-window helpline, or complain by SMS to 1219, on WhatsApp at 0331-2181218, or by email to care@ptcl.net.pk. If PTCL does not fix it, escalate to the PTA on 0800-55055 or complaint.pta.gov.pk.",
      },
      {
        q: "What is the WASA complaint number?",
        a: "Call 1334 for water supply, sewerage and drainage complaints in the Punjab WASA cities (Lahore, Rawalpindi, Faisalabad, Multan, Gujranwala), 24 hours a day. In Lahore you can also use WhatsApp at 0334-1334470. Karachi's KW&SC also lists 1334.",
      },
      {
        q: "Is there a fee for complaining to a utility or the ombudsman?",
        a: "No. Registering a complaint with your distribution company, NEPRA, OGRA, PTA or the Wafaqi Mohtasib is free. Never pay anyone who asks for cash to speed up a complaint — official charges come only as a demand notice or a bill, never as cash in hand.",
      },
    ],
  },
  {
    path: "/guides/correct-wrong-meter-reading-overbilling/",
    cover: "/guides/wrong-reading.svg",
    published: "2026-12-03",
    modified: "2026-12-08",
    source: { label: "PITC complaint system (CCMS)", href: "https://ccms.pitc.com.pk/complaint" },
    crumb: "Correct a Wrong Meter Reading",
    title: "Wrong Meter Reading? Correct Your Bill 2026 | MyBillPak",
    description:
      "Wrong meter reading on your bill? How to prove it in 2026, complain on 118, SMS 8118 or CCMS, and what to take to the SDO office.",
    heading: "How to Correct a Wrong Meter Reading or Overbilling Complaint",
    intro:
      "A bill that is far higher than usual usually starts with one thing: the reading. Either the meter reader wrote down the wrong number, or the reading on the bill does not match the meter on your wall. This guide shows how to prove it with a photograph, where to complain — 118, SMS 8118, the CCMS portal or your sub-division office — and what happens next.",
    content: [
      { type: "heading", level: 2, text: "First, check the reading yourself" },
      {
        type: "paragraph",
        text: "Go to your meter and photograph the reading — the numbers on the dial or display, with the meter number visible in the same photo if you can. Then compare it with the bill: the bill prints the previous reading and the current reading, and the units charged are the current reading minus the previous reading. If the current reading on the bill is higher than the number on your meter right now, the bill is wrong — the meter cannot have gone backwards.",
      },
      {
        type: "list",
        items: [
          "Photograph the meter reading today, with the date visible (a newspaper or your phone's date in the same shot helps).",
          "Check the 12-month consumption history on the bill: a sudden jump in one month, against steady months before it, points to a reading error rather than real use.",
          "Check whether the reading was estimated: if the reader could not reach the meter, the company may have billed an estimated reading, which is corrected when the real reading is taken.",
          "Keep the photo and the bill together — every complaint route below asks for them.",
        ],
      },
      { type: "heading", level: 2, text: "How to complain: 118, SMS 8118 or CCMS" },
      {
        type: "paragraph",
        text: "Start with the electricity helpline 118 — toll-free, 24 hours, for all 11 distribution companies. Tell them the reference number, the reading on the bill and the reading on your meter, and ask for a complaint reference number; write it down, because every later step needs it. You can also complain by SMS to 8118, or online at the PITC complaint system, ccms.pitc.com.pk (email ccms@pitc.com.pk). Billing complaints are normally resolved within about 3 days.",
      },
      {
        type: "list",
        items: [
          "Call 118 and give your 14-digit reference number, the bill reading and the meter reading from your photograph.",
          "Ask for — and write down — the complaint reference number.",
          "If you prefer to write, use SMS 8118 or the CCMS portal at ccms.pitc.com.pk, and keep the tracking number.",
          "If the complaint is not resolved in about 3 days, escalate with the complaint number: to NEPRA on 051-2013200 or through nepra.org.pk, or to the Wafaqi Mohtasib on 1055 for maladministration.",
        ],
      },
      {
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/2008-08-12_Technician_reading_electricity_meter_at_a_residence.jpg/960px-2008-08-12_Technician_reading_electricity_meter_at_a_residence.jpg",
        alt: "A technician reading the electricity meter on the side of a house",
        caption: "A technician reading an electricity meter at a home in Durham, North Carolina. Photo: Ildar Sagdejev (Specious), CC BY-SA 4.0, via Wikimedia Commons.",
        width: 900,
        height: 1350,
        variant: "inset",
      },
      { type: "heading", level: 2, text: "What to take to the SDO office" },
      {
        type: "paragraph",
        text: "If the phone complaint does not fix it, visit your sub-division office (SDO office) — the office that serves your street, named on your bill. Take your CNIC, the bill in question, and the photograph of your meter reading. The office can look the connection up, send a reader to re-check the meter, and correct the reading so the next bill is worked out on the real units. Ask for the correction in writing, and keep a copy.",
      },
      {
        type: "list",
        items: [
          "Your CNIC and the address of the premises.",
          "The bill with the wrong reading, plus any earlier bill for comparison.",
          "The photograph of the meter reading, printed or on your phone.",
          "Your complaint reference number from 118, SMS 8118 or CCMS, if you already complained.",
        ],
      },
      { type: "heading", level: 2, text: "What a wrong meter reading costs on your bill" },
      {
        type: "paragraph",
        text: "A reading error is charged at your slab rate, so a small mistake becomes a big bill. Take a home on the 201–300 unit slab, where the rate is Rs 33.10 a unit: if the bill's current reading is 260 units higher than the meter shows today, the energy charge alone is Rs 8,606 too high (260 × 33.10) — and the fuel adjustment, quarterly adjustment, FC surcharge and 18% GST are all charged on those phantom units too, so the real overcharge is larger still. That is why the photograph matters: one picture of the meter is worth more than a phone call arguing about the total.",
      },
      { type: "heading", level: 2, text: "What happens after you complain?" },
      {
        type: "paragraph",
        text: "The company re-checks the reading — usually by sending a reader to your meter — and if the bill reading was wrong, the units are corrected and the extra amount is adjusted on the next bill. The Consumer Service Manual requires a billing complaint to be fixed within 3 days. If the meter itself is faulty rather than misread, the company tests or replaces it; do not let anyone charge you cash for a meter test or a correction — official charges come only as a demand notice or a bill, never as cash in hand.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Never pay anyone personally by Easypaisa or JazzCash for a bill correction, a meter change or a connection — that is always a scam. Official payments only go through banks, apps and counters.",
      },
      { type: "heading", level: 2, text: "Can I still be charged a late surcharge while the complaint is open?" },
      {
        type: "paragraph",
        text: "The due date still stands while a complaint is being checked, and the surcharge is added automatically if the bill is not paid in full by the due date. If the bill arrived late, the Consumer Service Manual says it must reach you at least 7 clear days before the due date — ask your sub-divisional officer for a date extension before the due date passes.",
      },
      {
        type: "links",
        items: [
          { label: "LESCO detection bill — extra units explained", href: "/guides/lesco-detection-bill/" },
          { label: "Check electricity bill by CNIC", href: "/guides/check-electricity-bill-by-cnic/" },
        ],
      },
      {
        type: "cta",
        title: "Check the bill you are complaining about",
        text: "Have the amount, due date and units in front of you before you call — it makes the complaint much faster.",
        label: "Check your bill now",
        href: "/",
      },
      {
        type: "cta",
        title: "Every helpline in one place",
        text: "118, 8118, CCMS, NEPRA and the Wafaqi Mohtasib — with the direct line for each DISCO.",
        label: "Open the Help Center",
        href: "/help-center/",
      },
      {
        type: "cta",
        title: "Estimate the corrected bill",
        text: "Once you know the right reading, run the corrected units through the estimator to see what the bill should have been.",
        label: "Open the bill estimator",
        href: "/tools/electricity-bill-calculator/",
      },
      {
        type: "cta",
        title: "Stop the next wrong reading before it happens",
        text: "Record your meter reading every month in the tracker — a sudden jump shows up at once, and you have the photo and the numbers ready.",
        label: "Open the meter tracker",
        href: "/tools/meter-reading-tracker/",
      },
    ],
    faq: [
      {
        q: "How do I prove my meter reading is wrong?",
        a: "Photograph the reading on your meter and compare it with the current reading printed on the bill. If the bill's reading is higher than the number on your meter right now, the bill is wrong. Keep the photo and the bill together — every complaint route asks for them.",
      },
      {
        q: "Where do I complain about a wrong electricity bill?",
        a: "Call the electricity helpline 118 (toll-free, 24 hours), send an SMS to 8118, or complain online at ccms.pitc.com.pk. Always ask for and write down the complaint reference number — escalation needs it.",
      },
      {
        q: "What do I take to the SDO office for a wrong reading?",
        a: "Your CNIC, the bill with the wrong reading, a photograph of your meter reading, and your complaint reference number from 118, SMS 8118 or CCMS if you already complained. The sub-division office can send a reader to re-check the meter and correct the reading.",
      },
      {
        q: "How long does a billing complaint take to fix?",
        a: "Billing complaints are normally resolved within about 3 days, and the Consumer Service Manual requires them to be fixed within 3 days. If yours is not, escalate with your complaint number to NEPRA on 051-2013200 or to the Wafaqi Mohtasib on 1055.",
      },
      {
        q: "Will the extra amount be refunded if the reading was wrong?",
        a: "The units are corrected and the extra amount is adjusted on the next bill once the company re-checks the reading. Keep the corrected bill and check that the adjustment appears on it.",
      },
      {
        q: "My bill is estimated, not read — what do I do?",
        a: "If the reader could not reach the meter, the company may bill an estimated reading. Photograph your meter, complain on 118 or CCMS with the real reading, and the estimate is corrected when the real reading is taken.",
      },
      {
        q: "How do I get a wrong meter reading corrected?",
        a: "Photograph the reading on your meter, then complain on 118, by SMS to 8118, or online at ccms.pitc.com.pk with the bill reading and the meter reading. The company re-checks the reading — usually by sending a reader — and if the bill reading was wrong, the units are corrected and the extra amount is adjusted on the next bill. Billing complaints are normally resolved within about 3 days.",
      },
      {
        q: "How much extra could a wrong reading cost me?",
        a: "It depends on your slab. On the 201–300 unit slab the rate is Rs 33.10 a unit, so a reading 260 units too high adds Rs 8,606 to the energy charge alone — before the fuel adjustment, quarterly adjustment, FC surcharge and 18% GST, which are all charged on the extra units too. Photograph your meter and complain on 118, SMS 8118 or CCMS.",
      },
    ],
  },
  {
    path: "/guides/net-metering-solar-import-export-readings/",
    cover: "/guides/net-metering.svg",
    published: "2026-12-03",
    modified: "2026-12-03",
    source: { label: "NEPRA (Prosumer) Regulations, 2026 — SRO 251(I)/2026", href: "https://www.nepra.org.pk" },
    crumb: "Net Metering & Solar Export",
    title: "Net Metering & Solar Export Units 2026 | MyBillPak",
    description:
      "How to read import and export readings on a solar bill: net billing for new connections, one-for-one netting for old agreements, and the export rates.",
    heading: "Net Metering & Solar Export Units on DISCO Bills",
    intro:
      "A home with rooftop solar has a bidirectional meter: it counts the units you take from the grid (import) and the units your panels send back (export) separately. How those two numbers are turned into a bill changed in 2026. This guide shows how to read the import and export readings on your bill, and which rules apply to you.",
    content: [
      { type: "heading", level: 2, text: "Net metering import and export: the two solar readings on your bill" },
      {
        type: "paragraph",
        text: "Your bidirectional meter keeps two counts. Import is the electricity you took from the grid — at night, or when your panels were not producing enough. Export is the electricity your solar system sent to the grid — on sunny afternoons when your panels produced more than the house used. Your bill lists both: the import units, the export units, and how they were combined into the amount you pay.",
      },
      {
        type: "list",
        items: [
          "Import units: what you took from the grid this month. These are billed at your normal tariff — slab rate, fixed charge, fuel and quarterly adjustments and GST — exactly as if you had no solar.",
          "Export units: what your panels sent to the grid. These are credited separately, at the export rate — not swapped one-for-one with imports.",
          "Check both numbers against your own meter: the meter shows import and export as separate readings, and the bill should match them.",
        ],
      },
      { type: "heading", level: 2, text: "New connections: net billing since 9 February 2026" },
      {
        type: "paragraph",
        text: "Since 9 February 2026, new solar connections are on net billing under NEPRA's (Prosumer) Regulations, 2026 (SRO 251(I)/2026). Imports are billed at your normal tariff and exports are credited separately at the national average energy purchase price — units are no longer swapped one for one. The default export rate is Rs 8.13 per unit (NEPRA's figure for April–June 2026, SRO 1501(I)/2026). NEPRA revises the rate by notification, so check your own bill for the current figure. New agreements last five years.",
      },
      { type: "heading", level: 2, text: "Existing agreements: old net metering until expiry" },
      {
        type: "paragraph",
        text: "Agreements signed before 9 February 2026 keep the old terms until they expire, under the April 2026 amendment. That means one-for-one netting — exported units cancel imported units directly — and a surplus is credited at the old rate: Rs 25.32 per unit (NEPRA's figure for April–June 2026, SRO 1501(I)/2026). Existing agreements run to the end of their original term, against seven years under the old net metering rules.",
      },
      {
        type: "table",
        headers: ["", "New connections (net billing)", "Existing agreements (net metering)"],
        rows: [
          ["Applies to", "Agreements from 9 Feb 2026", "Agreements signed before 9 Feb 2026"],
          ["How units combine", "Priced separately — no one-for-one swap", "One-for-one netting"],
          ["Export credit", "Rs 8.13 / unit (default)", "Rs 25.32 / unit (default)"],
          ["Agreement length", "5 years", "Original term (old rules: 7 years)"],
        ],
      },
      {
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Rooftop_Solar_panels_on_homes_in_Mehsana%2C_Gujarat%2C_India.jpg/960px-Rooftop_Solar_panels_on_homes_in_Mehsana%2C_Gujarat%2C_India.jpg",
        alt: "Solar panels installed on the roofs of homes",
        caption: "Rooftop solar panels on homes in Mehsana, Gujarat, India. Photo: Nizil Shah, CC BY-SA 4.0, via Wikimedia Commons.",
        width: 900,
        height: 678,
        variant: "wide",
      },
      { type: "heading", level: 2, text: "How to read the import/export lines on your bill" },
      {
        type: "list",
        ordered: true,
        items: [
          "Find the import units: the units taken from the grid, billed at your normal tariff.",
          "Find the export units: the units sent to the grid, credited at the export rate for your agreement.",
          "Under net billing, the export credit is set against the import bill — the two are priced separately, so the credit is smaller than the import cost for the same number of units.",
          "Under old net metering, the export units are subtracted from the import units first, and only the net units are billed; a surplus is credited at Rs 25.32 per unit.",
          "If the export credit is bigger than the import bill, the surplus credit is carried forward to the next bill or paid out each quarter.",
        ],
      },
      { type: "heading", level: 2, text: "Why exporting earns less than importing costs" },
      {
        type: "paragraph",
        text: "Under net billing your exports are worth far less per unit than your imports cost — Rs 8.13 a unit against a tariff that starts above Rs 22 a unit for unprotected homes. The saving comes from using your own solar during the day, not from exporting it: every unit you use yourself is a unit you do not buy at the full tariff.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Both export rates are NEPRA's April–June 2026 figures and can be revised by notification. If your DISCO quotes a different rate, use the rate on your own bill — and the net metering calculator on this site lets you change the rate.",
      },
      {
        type: "cta",
        title: "Work out your solar month",
        text: "Enter your import and export units and see the credit and payable balance under net billing or old net metering.",
        label: "Open the net metering calculator",
        href: "/tools/net-metering-calculator/",
      },
      {
        type: "cta",
        title: "How to apply for net metering with LESCO",
        text: "The PITC net billing portal, the 5 kW rule, the documents and the NEPRA deadlines — for a new solar connection.",
        label: "Read the apply guide",
        href: "/guides/net-metering-apply-lesco/",
      },
      {
        type: "cta",
        title: "Understand the import side of the bill",
        text: "Slab rates, fixed charge, fuel and quarterly adjustments and GST — how the import bill is worked out.",
        label: "Bill taxes, FCA & QTA — explained",
        href: "/guides/electricity-bill-taxes-fca-qta-explained/",
      },
      {
        type: "cta",
        title: "Estimate the import side of your solar bill",
        text: "Run your import units through the estimator to see what the grid side of a solar month costs.",
        label: "Open the bill estimator",
        href: "/tools/electricity-bill-calculator/",
      },
    ],
    howTo: {
      name: "How to read the import/export lines on your bill",
      steps: [
        "Find the import units: the units taken from the grid, billed at your normal tariff.",
        "Find the export units: the units sent to the grid, credited at the export rate for your agreement.",
        "Under net billing, the export credit is set against the import bill — the two are priced separately, so the credit is smaller than the import cost for the same number of units.",
        "Under old net metering, the export units are subtracted from the import units first, and only the net units are billed; a surplus is credited at Rs 25.32 per unit.",
        "If the export credit is bigger than the import bill, the surplus credit is carried forward to the next bill or paid out each quarter.",
      ],
    },
    faq: [
      {
        q: "What is the difference between import and export units on a solar bill?",
        a: "Import is the electricity you took from the grid; export is the electricity your solar panels sent back to it. A bidirectional meter counts them separately, and your bill lists both.",
      },
      {
        q: "Is net metering still available for new solar connections?",
        a: "No. Since 9 February 2026, new connections are on net billing under NEPRA's (Prosumer) Regulations, 2026. Imports are billed at your normal tariff and exports are credited separately at the national average energy purchase price — units are no longer swapped one for one.",
      },
      {
        q: "What are exported units worth now?",
        a: "For new connections, the national average energy purchase price — NEPRA used Rs 8.13 per unit for April–June 2026. NEPRA can revise the rate by notification, so check your own bill for the current figure.",
      },
      {
        q: "I already have a net metering agreement — do the new rules apply to me?",
        a: "Agreements signed before 9 February 2026 keep the old terms until they expire. That means one-for-one netting and the old export rate — NEPRA used Rs 25.32 per unit for April–June 2026.",
      },
      {
        q: "How do I read the import and export readings on my bill?",
        a: "The bill lists import units (billed at your normal tariff) and export units (credited at your export rate) separately. Under net billing they are priced separately; under old net metering the exports are subtracted from the imports first and only the net units are billed.",
      },
      {
        q: "What happens to a surplus credit I cannot use this month?",
        a: "Under net billing the balance is credited to the next bill or paid out each quarter. Under old net metering a surplus is credited at Rs 25.32 per unit.",
      },
    ],
  },
  {
    path: "/guides/check-electricity-bill-online-pakistan/",
    cover: "/guides/check-bill-online.svg",
    source: { label: "PITC official bill portal", href: "https://bill.pitc.com.pk" },
    crumb: "Check Electricity Bill Online",
    title: "Check Electricity Bill Online in Pakistan 2026 | MyBillPak",
    description:
      "Check a Pakistani electricity bill online in 2026 with the 14-digit reference number — the real bill from the official portal, free, for all 11 DISCOs.",
    heading: "How to Check Your Electricity Bill Online in Pakistan",
    intro:
      "You can check any Pakistani electricity bill online in under a minute: take the 14-digit reference number from any old bill, type it into the checker for your distribution company, type the 6-character security code shown, and your real bill — amount, due date and units — appears straight from the official PITC portal. It is free, needs no account, and works for all 11 DISCOs.",
    content: [
      { type: "heading", level: 2, text: "The short answer: check on the official PITC portal" },
      {
        type: "paragraph",
        text: "Open your DISCO's page on this site, enter the 14-digit reference number from the top-left box of any previous bill, type the security code shown, and the bill opens. The bill is fetched live from bill.pitc.com.pk — the same portal the DISCOs use — so the amount and due date are the real ones, not an estimate.",
      },
      { type: "heading", level: 2, text: "What you need" },
      {
        type: "table",
        headers: ["What you need", "Details"],
        rows: [
          ["Reference number", "14 digits, from the top-left box of any old bill"],
          ["Security code", "6 characters shown by the checker — you type it once"],
          ["Your DISCO", "One of the 11 companies below"],
          ["Sign-up or fee", "None — checking is free"],
        ],
      },
      {
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Couple_working_at_home_%28Unsplash%29.jpg/960px-Couple_working_at_home_%28Unsplash%29.jpg",
        alt: "Two people working on a laptop at a table at home",
        caption: "Working on a laptop at home. Photo: Crew, CC0, via Wikimedia Commons.",
        width: 900,
        height: 745,
        variant: "card",
      },
      { type: "heading", level: 2, text: "How to check your electricity bill in Pakistan, step by step" },
      {
        type: "list",
        ordered: true,
        items: [
          "Find your 14-digit reference number in the top-left box of any previous bill, labelled Reference No.",
          "Open your DISCO's page and enter the 14 digits — no spaces, no dashes, and leave off the trailing R or U letter printed after the number.",
          "Type the 6-character security code shown by the checker, exactly as it appears. A wrong code gives you a fresh one to try.",
          "Your real bill appears on the page, with the payable amount, the due date, the units used and a Download PDF button.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "بل چیک کرنے کا طریقہ",
        lang: "ur",
      },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "اپنا پرانا بجلی کا بل نکالیں اور اوپر بائیں جانب والے خانے میں Reference No. دیکھیں — یہ 14 ہندسوں کا نمبر ہے۔",
          "اپنی کمپنی کا صفحہ کھولیں اور 14 ہندسے چیکر میں لکھیں، بغیر اسپیس یا ڈیش کے، اور آخر میں لکھا ہوا R یا U نہ لکھیں۔",
          "چیکر پر نظر آنے والا 6 حرفوں کا سیکیورٹی کوڈ ویسا ہی ٹائپ کریں جیسا نظر آ رہا ہے۔",
          "آپ کا اصل بل اسکرین پر آ جائے گا — رقم، آخری تاریخ اور یونٹ دیکھیں، اور Download PDF بٹن سے PDF محفوظ کریں۔",
        ],
      },
      { type: "heading", level: 2, text: "All 11 DISCOs you can check" },
      {
        type: "paragraph",
        text: "The checker covers every distribution company on the PITC system. Pick yours below — the steps are the same on every page.",
      },
      {
        type: "table",
        headers: ["Company", "Area"],
        rows: [
          ["IESCO", "Islamabad"],
          ["LESCO", "Lahore"],
          ["MEPCO", "Multan"],
          ["FESCO", "Faisalabad"],
          ["GEPCO", "Gujranwala"],
          ["PESCO", "Peshawar"],
          ["HESCO", "Hyderabad"],
          ["HAZECO", "Abbottabad"],
          ["SEPCO", "Sukkur"],
          ["QESCO", "Quetta"],
          ["TESCO", "Multi-district service"],
        ],
      },
      { type: "heading", level: 2, text: "What the bill shows" },
      {
        type: "paragraph",
        text: "The bill sheet shows the consumer name and address, the payable amount within the due date and after it, the due date with a countdown, the units used, and the surcharge for late payment. The full original bill appears below the summary, with a Print button and a Download PDF button.",
      },
      { type: "heading", level: 2, text: "Save, print or download your bill" },
      {
        type: "paragraph",
        text: "Download PDF saves the original bill as a one-page PDF. PRINT BILL prints the original bill through your browser — choose Save as PDF in the print dialog and you get a copy with selectable text. You can also save the reference number on the home page with your own label, so the next check is one tap.",
      },
      { type: "heading", level: 2, text: "If the check does not work" },
      {
        type: "list",
        items: [
          "Wrong number: check the top-left box again — all 14 digits, no spaces, and no trailing R or U.",
          "Faded or torn number: the same box prints a 10-digit consumer ID directly below the reference number, and the official portal accepts that instead.",
          "No old bill at all: a past JazzCash, Easypaisa or bank payment receipt carries the reference number, or call 118, or visit your subdivision office with your CNIC and address.",
          "Portal slow or down: the official portal itself can be slow or unavailable — try again in a little while.",
        ],
      },
      {
        type: "links",
        items: [
          { label: "Check LESCO bill", href: "/lesco-bill/" },
          { label: "Check IESCO bill", href: "/iesco-bill/" },
          { label: "Check MEPCO bill", href: "/mepco-bill/" },
          { label: "Check FESCO bill", href: "/fesco-bill/" },
          { label: "Check GEPCO bill", href: "/gepco-bill/" },
          { label: "Check PESCO bill", href: "/pesco-bill/" },
          { label: "Find your reference number", href: "/guides/find-reference-number-consumer-id/" },
          { label: "Duplicate bill download guide", href: "/guides/duplicate-electricity-bill-download/" },
          { label: "Protected vs unprotected slabs", href: "/guides/protected-vs-unprotected-electricity-slabs/" },
          { label: "Bill check karne ka tarika (Roman Urdu)", href: "/guides/bijli-ka-bill-check-karne-ka-tarika/" },
          { label: "Check your electricity bill from abroad", href: "/guides/check-electricity-bill-from-abroad/" },
          { label: "Electricity bill calculator", href: "/tools/electricity-bill-calculator/" },
        ],
      },
    ],
    howTo: {
      name: "How to check your electricity bill in Pakistan, step by step",
      steps: [
        "Find your 14-digit reference number in the top-left box of any previous bill, labelled Reference No.",
        "Open your DISCO's page and enter the 14 digits — no spaces, no dashes, and leave off the trailing R or U letter printed after the number.",
        "Type the 6-character security code shown by the checker, exactly as it appears. A wrong code gives you a fresh one to try.",
        "Your real bill appears on the page, with the payable amount, the due date, the units used and a Download PDF button.",
      ],
    },
    faq: [
      {
        q: "Can I check my electricity bill online without a reference number?",
        a: "No. You need the 14-digit reference number from an old bill, or the 10-digit consumer ID printed directly below it in the same box. If you have lost both, a past JazzCash, Easypaisa or bank payment receipt carries the reference number, or call 118, or visit your subdivision office with your CNIC and address.",
      },
      {
        q: "Is checking my bill online free?",
        a: "Yes. Checking is free, with no sign-up, no account and no fee — on this site and on the official portal.",
      },
      {
        q: "Which electricity companies can I check?",
        a: "All 11 distribution companies on the PITC system: IESCO, LESCO, MEPCO, FESCO, GEPCO, PESCO, HESCO, HAZECO, SEPCO, QESCO and TESCO. K-Electric bills are not on the PITC system — check those on K-Electric's own portal with the 13-digit account number.",
      },
      {
        q: "What is the security code I have to type?",
        a: "A 6-character code shown by the checker, from the official portal. You type it yourself — MyBillPak never solves or bypasses it. If you type it wrong, the checker shows a fresh code to try.",
      },
      {
        q: "Can I check someone else's bill?",
        a: "Only with their reference number. Use the site for your own bills — do not bulk-check other people's bills or automate checks against the official portal.",
      },
      {
        q: "Does MyBillPak store my bill?",
        a: "No. Saved bills and reference numbers live only in your own browser, and the server that talks to the portal keeps nothing after the check. There is no account and no database.",
      },
    ],
  },
  {
    path: "/guides/duplicate-electricity-bill-download/",
    cover: "/guides/duplicate-bill.svg",
    source: { label: "PITC official bill portal", href: "https://bill.pitc.com.pk" },
    crumb: "Duplicate Bill Download",
    title: "Duplicate Electricity Bill Download 2026 | MyBillPak",
    description:
      "Download a duplicate electricity bill for LESCO, MEPCO, IESCO and all 11 DISCOs — the real bill as a PDF, free, with the 14-digit reference number.",
    modified: "2026-12-07",
    heading: "Duplicate Electricity Bill Download",
    intro:
      "A duplicate bill is your real bill, fetched again from the official portal — the same figures, the same due date, accepted for payment like the original. You need only the 14-digit reference number and the security code, and the download is free for LESCO, MEPCO, IESCO and all 11 DISCOs.",
    content: [
      { type: "heading", level: 2, text: "What a duplicate bill is" },
      {
        type: "paragraph",
        text: "A duplicate bill is not a copy you type out yourself — it is the bill re-issued by the official portal, with the same reference number, consumer ID, payable amounts within and after the due date, and units. It is usually accepted at banks, JazzCash and Easypaisa exactly like the original, because it carries the same reference number and totals. Confirm with your bank first if you are unsure.",
      },
      { type: "heading", level: 2, text: "Download a duplicate bill in 4 steps" },
      {
        type: "list",
        ordered: true,
        items: [
          "Open your DISCO's page and enter the 14-digit reference number from the top-left box of any previous bill.",
          "Type the 6-character security code shown by the checker.",
          "Your real bill appears on the page — check that the name, address and amount are yours.",
          "Tap Download PDF to save it, or PRINT BILL to print it. In the print dialog, choose Save as PDF for a copy with selectable text.",
        ],
      },
      {
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Canon_PIXMA_TS_3480_Multifunction_ink-jet_Printer_%284%29.jpg/960px-Canon_PIXMA_TS_3480_Multifunction_ink-jet_Printer_%284%29.jpg",
        alt: "A Canon PIXMA home ink-jet printer",
        caption: "A home ink-jet printer. Photo: Dinkun Chen, CC BY-SA 4.0, via Wikimedia Commons.",
        width: 900,
        height: 602,
        variant: "card",
      },
      { type: "heading", level: 2, text: "LESCO, MEPCO and IESCO duplicate bills" },
      {
        type: "paragraph",
        text: "LESCO (Lahore), MEPCO (Multan) and IESCO (Islamabad) are the most-searched duplicate bills, and the steps are identical on each page: the same 14-digit reference, the same security code, the same official portal. The only thing that changes is which company's page you open — the links are below.",
      },
      { type: "heading", level: 2, text: "All 11 DISCOs" },
      {
        type: "table",
        headers: ["Company", "Area"],
        rows: [
          ["IESCO", "Islamabad"],
          ["LESCO", "Lahore"],
          ["MEPCO", "Multan"],
          ["FESCO", "Faisalabad"],
          ["GEPCO", "Gujranwala"],
          ["PESCO", "Peshawar"],
          ["HESCO", "Hyderabad"],
          ["HAZECO", "Abbottabad"],
          ["SEPCO", "Sukkur"],
          ["QESCO", "Quetta"],
          ["TESCO", "Multi-district service"],
        ],
      },
      { type: "heading", level: 2, text: "Save it as a PDF" },
      {
        type: "paragraph",
        text: "Download PDF saves the original bill as a one-page PDF — a capture of the bill exactly as the portal issued it. The human-readable payment reference printed on the bill is included; the barcode graphic itself is drawn by the portal's own scripts and may not appear. PRINT BILL prints the original through your browser, and choosing Save as PDF in that dialog gives you a copy with selectable text.",
      },
      { type: "heading", level: 2, text: "Paying with a duplicate bill" },
      {
        type: "paragraph",
        text: "Pay at a bank counter with the printed duplicate, or through JazzCash, Easypaisa, or your bank's app using the reference number. MyBillPak cannot confirm whether a bill has been paid — check your bank or wallet receipt, or call the electricity helpline 118.",
      },
      {
        type: "heading",
        level: 2,
        text: "ڈپلیکیٹ بل ڈاؤن لوڈ کرنے کا طریقہ",
        lang: "ur",
      },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "اپنا پرانا بجلی کا بل نکالیں اور اوپر بائیں جانب والے خانے میں 14 ہندسوں کا ریفرنس نمبر دیکھیں۔",
          "اپنی کمپنی کا صفحہ کھولیں اور 14 ہندسے چیکر میں لکھیں۔",
          "6 حرفوں کا سیکیورٹی کوڈ ٹائپ کریں۔",
          "بل کھلنے پر Download PDF بٹن دبائیں یا PRINT BILL سے پرنٹ کریں۔",
        ],
      },
      {
        type: "links",
        items: [
          { label: "Download LESCO duplicate bill", href: "/lesco-bill/" },
          { label: "Download MEPCO duplicate bill", href: "/mepco-bill/" },
          { label: "Download IESCO duplicate bill", href: "/iesco-bill/" },
          { label: "How to check your bill online", href: "/guides/check-electricity-bill-online-pakistan/" },
          { label: "Find your reference number", href: "/guides/find-reference-number-consumer-id/" },
          { label: "Check electricity bill by CNIC", href: "/guides/check-electricity-bill-by-cnic/" },
          { label: "Electricity meter name change", href: "/guides/electricity-meter-name-change/" },
          { label: "Help Center", href: "/help-center/" },
        ],
      },
    ],
    howTo: {
      name: "Download a duplicate bill in 4 steps",
      steps: [
        "Open your DISCO's page and enter the 14-digit reference number from the top-left box of any previous bill.",
        "Type the 6-character security code shown by the checker.",
        "Your real bill appears on the page — check that the name, address and amount are yours.",
        "Tap Download PDF to save it, or PRINT BILL to print it. In the print dialog, choose Save as PDF for a copy with selectable text.",
      ],
    },
    faq: [
      {
        q: "Is a duplicate bill accepted at banks?",
        a: "Usually, yes — a duplicate bill is accepted if it shows your reference number, consumer ID, and the payable amounts within and after the due date. Confirm with your bank first if you are unsure.",
      },
      {
        q: "Is the duplicate bill the same as the original?",
        a: "Yes. It is the same bill, fetched live from the official portal — the same figures, the same due date, the same reference number. Nothing is retyped or rebuilt.",
      },
      {
        q: "Which month's bill do I get?",
        a: "The current bill, as the official portal returns it — the latest billing month for your reference number.",
      },
      {
        q: "What do I need to download a duplicate bill?",
        a: "The 14-digit reference number from any old bill and the 6-character security code shown by the checker. No account, no sign-up, no fee.",
      },
      {
        q: "Can I download a bill without the reference number?",
        a: "No. Find it on an old bill, on a past JazzCash, Easypaisa or bank payment receipt, or call 118, or visit your subdivision office with your CNIC and address.",
      },
      {
        q: "How do I download a QESCO duplicate bill?",
        a: "Open the QESCO bill page and enter the 14-digit reference number from any previous QESCO bill, then type the 6-character security code. Your real bill appears — tap Download PDF to save it. A duplicate bill is usually accepted for payment if it shows your reference number; confirm with your bank first if you are unsure.",
      },
      {
        q: "How do I download a PESCO duplicate bill?",
        a: "Open the PESCO bill page and enter the 14-digit reference number from any previous PESCO bill, then type the 6-character security code. Your real bill appears — tap Download PDF to save it. A duplicate bill is usually accepted for payment if it shows your reference number; confirm with your bank first if you are unsure.",
      },
      {
        q: "How do I download a LESCO duplicate bill online?",
        a: "Open the LESCO bill page and enter the 14-digit reference number from any previous LESCO bill, then type the 6-character security code. Your real bill appears — tap Download PDF to save it. A duplicate bill is usually accepted for payment if it shows your reference number; confirm with your bank first if you are unsure.",
      },
      {
        q: "How do I download a duplicate WASA bill?",
        a: "WASA bills are not checked on MyBillPak — use your city's official portal: the WASA Lahore bill search at cms.wasalhr.pk/DuplicateBill/searchBill with the 8-digit account number from any old bill, the WASA Punjab portal for the other Punjab WASAs, or kwsc.gos.pk for Karachi. If you have lost every old bill, call 1334 with your home address and CNIC ready.",
      },
      {
        q: "How do I check my previous electricity bill online?",
        a: "Use the same steps as a duplicate bill: open your DISCO's page, enter the 14-digit reference number from any old bill and the 6-character security code, and the latest bill appears with Download PDF. The portal returns the current bill for your reference number — for an older month's bill, use a past JazzCash, Easypaisa or bank payment receipt, which shows the reference number and the amount paid, or a saved copy of that month's bill.",
      },
    ],
  },
  {
    path: "/guides/sngpl-ssgc-duplicate-gas-bill/",
    cover: "/guides/gas-bill.svg",
    source: { label: "SNGPL official site", href: "https://www.sngpl.com.pk" },
    crumb: "SNGPL & SSGC Gas Bill",
    title: "SNGPL & SSGC Duplicate Gas Bill 2026 | MyBillPak",
    description:
      "Download a duplicate SNGPL or SSGC gas bill in 2026: the 11-digit SNGPL consumer number, the 10-digit SSGC customer number, and the official portals.",
    heading: "SNGPL & SSGC Duplicate Gas Bill",
    intro:
      "Gas bills are not on the electricity system, so they are checked on the gas companies' own official portals — SNGPL on sngpl.com.pk with your 11-digit consumer number, SSGC on viewbill.ssgc.com.pk with your 10-digit customer number. Both checks are free, with no sign-up. MyBillPak does not fetch gas bills; this guide shows you exactly where to get the duplicate.",
    content: [
      {
        type: "callout",
        tone: "info",
        text: "MyBillPak does not fetch gas bills. The electricity lookup on this site covers the 11 PITC electricity companies only — gas bills are not on the PITC system at all. Check your gas bill on the official portal below.",
      },
      { type: "heading", level: 2, text: "The short answer: check on the official gas portal" },
      {
        type: "paragraph",
        text: "SNGPL supplies gas in Punjab, Khyber Pakhtunkhwa and Islamabad; SSGC supplies Sindh and Balochistan, including Karachi, Hyderabad, Sukkur, Larkana, Quetta and Gwadar. Take the number from the top of any old bill — 11 digits for SNGPL, 10 digits for SSGC — open the company's portal, type the number, and the duplicate bill opens to download or print.",
      },
      { type: "heading", level: 2, text: "SNGPL duplicate bill — step by step" },
      {
        type: "list",
        ordered: true,
        items: [
          "Find the 11-digit consumer number in the top part of any old SNGPL bill, near your name and address. Some bills label it Account ID or Consumer No.",
          "Open sngpl.com.pk and choose Customer Services, then Get Your Gas Bill. The form is titled Consumer Bill.",
          "Type the 11 digits, no spaces or dashes, then type the letters and numbers shown in the captcha image. If it is hard to read, press the refresh button beside it.",
          "Press Submit. The bill opens in a new window — print it or save it as a PDF. If nothing happens, your browser has probably blocked the pop-up; allow pop-ups for sngpl.com.pk and try again.",
        ],
      },
      { type: "heading", level: 2, text: "SSGC duplicate bill — step by step" },
      {
        type: "list",
        ordered: true,
        items: [
          "Find the 10-digit customer number in the top section of any old SSGC bill, above the billing period. Do not use the meter serial number — the portal rejects it.",
          "Open viewbill.ssgc.com.pk — from SSGC's main site, the same page sits under Customer Management, then View Bill.",
          "Type the 10-digit customer number in the box and submit.",
          "Check that the name and address on the bill are yours, then download the bill or print it. A printed duplicate is valid for payment at any bank or franchise.",
        ],
      },
      {
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Gas_meter.JPG/960px-Gas_meter.JPG",
        alt: "A residential gas meter with its dials",
        caption: "A residential gas meter. Photo: RadRafe, Public domain, via Wikimedia Commons.",
        width: 900,
        height: 900,
        variant: "inset",
      },
      { type: "heading", level: 2, text: "SNGPL vs SSGC at a glance" },
      {
        type: "table",
        headers: ["", "SNGPL", "SSGC"],
        rows: [
          ["Area", "Punjab, Khyber Pakhtunkhwa, Islamabad", "Sindh and Balochistan"],
          ["Number you need", "11-digit consumer number", "10-digit customer number"],
          ["Official portal", "sngpl.com.pk", "viewbill.ssgc.com.pk"],
          ["Bill opens as", "New window — print or save as PDF", "PDF — download or print"],
          ["Helpline", "1199, round the clock", "1199 or 021-99021000"],
        ],
      },
      { type: "heading", level: 2, text: "Fixed charges on a gas bill" },
      {
        type: "paragraph",
        text: "Under the OGRA notification effective 1 July 2025, the SSGC monthly fixed charge is Rs 600 for protected consumers, and Rs 1,500 for non-protected consumers using up to 1.5 hm3, or Rs 3,000 above that, plus Rs 40 meter rent. Per-unit slab rates change by OGRA notification, so confirm the current rates on your bill or on ssgc.com.pk. For SNGPL, the current slab and fixed charges are printed on your bill — check there rather than trusting a website's old figures.",
      },
      { type: "heading", level: 2, text: "Gas safety — read this first" },
      {
        type: "paragraph",
        text: "If you smell gas: do not switch any light or appliance on or off, do not light a match, and do not use your phone inside the house. Turn the stove off, open the windows and doors, leave the house, and call 1199 from outside. Never try to fix a gas leak yourself. For a gas fire, call Rescue 1122.",
      },
      { type: "heading", level: 2, text: "Paying a gas bill" },
      {
        type: "paragraph",
        text: "Pay an SNGPL bill through internet or mobile banking, the SNGPL ConnectOn app, Easypaisa, JazzCash or another wallet, at an ATM or NADRA kiosk, at any scheduled bank, or at a post office. Pay an SSGC bill through your bank's mobile app or a wallet such as Easypaisa or JazzCash using your customer number, or at a bank counter or franchise with the printed duplicate bill.",
      },
      {
        type: "heading",
        level: 2,
        text: "گیس کا بل چیک کرنے کا طریقہ",
        lang: "ur",
      },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "SNGPL کے لیے پرانے بل کے اوپر والے حصے میں 11 ہندسوں کا کنزیومر نمبر دیکھیں؛ SSGC کے لیے 10 ہندسوں کا کسٹمر نمبر دیکھیں۔",
          "SNGPL کے لیے sngpl.com.pk کھولیں، SSGC کے لیے viewbill.ssgc.com.pk کھولیں۔",
          "نمبر لکھیں — SNGPL میں کیپچا بھی ٹائپ کریں — اور Submit دبائیں۔",
          "بل کھلنے پر نام اور پتہ چیک کریں، پھر ڈاؤن لوڈ کریں یا پرنٹ کر لیں۔",
        ],
      },
      {
        type: "links",
        items: [
          { label: "SNGPL Bill", href: "/sngpl-bill/" },
          { label: "SSGC Bill", href: "/ssgc-bill/" },
          { label: "Gas Bills hub", href: "/gas-bills/" },
          { label: "Utility helplines & complaint numbers", href: "/guides/utility-helplines-complaint-numbers/" },
          { label: "Check electricity bill online", href: "/guides/check-electricity-bill-online-pakistan/" },
          { label: "Help Center", href: "/help-center/" },
        ],
      },
    ],
    howTo: [
      {
        name: "SNGPL duplicate bill — step by step",
        steps: [
          "Find the 11-digit consumer number in the top part of any old SNGPL bill, near your name and address. Some bills label it Account ID or Consumer No.",
          "Open sngpl.com.pk and choose Customer Services, then Get Your Gas Bill. The form is titled Consumer Bill.",
          "Type the 11 digits, no spaces or dashes, then type the letters and numbers shown in the captcha image. If it is hard to read, press the refresh button beside it.",
          "Press Submit. The bill opens in a new window — print it or save it as a PDF. If nothing happens, your browser has probably blocked the pop-up; allow pop-ups for sngpl.com.pk and try again.",
        ],
      },
      {
        name: "SSGC duplicate bill — step by step",
        steps: [
          "Find the 10-digit customer number in the top section of any old SSGC bill, above the billing period. Do not use the meter serial number — the portal rejects it.",
          "Open viewbill.ssgc.com.pk — from SSGC's main site, the same page sits under Customer Management, then View Bill.",
          "Type the 10-digit customer number in the box and submit.",
          "Check that the name and address on the bill are yours, then download the bill or print it. A printed duplicate is valid for payment at any bank or franchise.",
        ],
      },
    ],
    faq: [
      {
        q: "Can I check a gas bill on MyBillPak?",
        a: "No. Gas bills are not on the PITC electricity system that MyBillPak's checker uses. Check an SNGPL bill on sngpl.com.pk under Get Your Gas Bill, and an SSGC bill at viewbill.ssgc.com.pk.",
      },
      {
        q: "What number does SNGPL ask for?",
        a: "The 11-digit consumer number from the top of any old bill, near your name and address. Some bills label it Account ID or Consumer No. A 14-digit electricity reference number will not work here.",
      },
      {
        q: "What number does SSGC ask for?",
        a: "The 10-digit customer number from the top section of any old bill, above the billing period. Do not use the meter serial number — the portal rejects it.",
      },
      {
        q: "What are the fixed charges on an SSGC bill?",
        a: "Under the OGRA notification effective 1 July 2025: Rs 600 a month for protected consumers, Rs 1,500 for non-protected consumers up to 1.5 hm3 and Rs 3,000 above that, plus Rs 40 meter rent. Per-unit slab rates change by OGRA notification — confirm them on your bill.",
      },
      {
        q: "I have lost all my old gas bills. How do I get my number?",
        a: "For SNGPL, call 1199 or visit your nearest SNGPL office with your CNIC and address. For SSGC, call 1199 or 021-99021000 with your CNIC and the exact address of the connection, or visit a Customer Facilitation Centre with your original CNIC.",
      },
      {
        q: "What do I do if I smell gas at home?",
        a: "Do not switch any light or appliance on or off, do not light a match, and do not use your phone inside. Open the windows and doors, leave the house, and call 1199 from outside. For a gas fire, call Rescue 1122.",
      },
    ],
  },
  {
    path: "/guides/lesco-detection-bill/",
    cover: "/guides/detection-bill.svg",
    source: { label: "NEPRA Consumer Service Manual", href: "https://www.nepra.org.pk" },
    crumb: "LESCO Detection Bill",
    title: "LESCO Detection Bill 2026 | MyBillPak",
    description:
      "A LESCO detection bill charges for electricity the company says went unrecorded. What it is, the October 2026 portal-only rule, and how to dispute it.",
    heading: "LESCO Detection Bill",
    intro:
      "A detection bill is not your normal monthly bill. It is a separate charge a distribution company raises when it says electricity was used but not recorded — because of theft, a tampered meter or a slow meter. Detection bills are often large, and they come with a disconnection notice. This guide explains what a detection bill is, how to tell whether one is genuine, how the units are worked out, and how to dispute it — including the October 2026 rule that bans manual detection bills.",
    published: "2026-12-06",
    modified: "2026-12-06",
    content: [
      { type: "heading", level: 2, text: "What a detection bill is" },
      {
        type: "paragraph",
        text: "A detection bill is a separate bill raised to recover electricity the company says was consumed but never recorded on the meter. It is charged on top of your normal monthly bill, not instead of it. The distribution companies' own FAQ lists the triggers as illegal abstraction of electricity, direct hooking, and meter slowness. For dishonest abstraction the assessment follows section 26-A of the Electricity Act, 1910; direct hooking is an offence under sections 39 and 39-A of the same Act and needs an FIR with the police, and the detection bill to compensate the loss follows section 48.",
      },
      {
        type: "paragraph",
        text: "A detection bill for slowness is different: it is served where the meter is found slow on mechanical or technical grounds, checked with a check meter or testing equipment. Slowness is attributed only to mechanical or technical faults where no dishonest abstraction is involved, and charging continues until the meter is replaced.",
      },
      { type: "heading", level: 2, text: "A slow meter is not always a detection bill" },
      {
        type: "paragraph",
        text: "A meter that is merely slow or faulty through age or a defect — with no tampering — is not a detection-bill case. It falls under the metering rules of NEPRA's Consumer Service Manual: the units lost to a slow meter can be charged for at most the two previous billing cycles, and a burnt or defective meter may be billed on average for two months at most. If your bill says 'detection' but the meter was only slow or faulty, that distinction is the first thing to raise in your reply.",
      },
      {
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Food_Street_Lahore_Pakistan.JPG/960px-Food_Street_Lahore_Pakistan.JPG",
        alt: "Food Street in Lahore, Pakistan",
        caption: "Food Street in Lahore. Photo: Sohailsarwar12, CC BY-SA 3.0, via Wikimedia Commons.",
        width: 900,
        height: 598,
        variant: "wide",
      },
      { type: "heading", level: 2, text: "The October 2026 rule: portal only, no manual bills" },
      {
        type: "paragraph",
        text: "On 23 October 2026 the Power Division ordered all distribution companies to issue detection bills only through the centralised online portal developed by PITC. Manual or discretionary detection bills written by field staff or sub-divisional officers are banned, and issuing one is treated as severe misconduct liable to disciplinary proceedings and major penalties. So the first check on any detection bill is to ask the sub-division office for the detection proforma showing the units and the period, and whether the bill was entered on the PITC portal — under the October 2026 order, a detection bill not issued through the portal should not exist.",
      },
      { type: "heading", level: 2, text: "What a genuine detection bill must show" },
      {
        type: "paragraph",
        text: "A detection bill must be issued separately from the monthly bill, and it must show the reason, the number of units, the amount, the period and the taxes. It comes with a disconnection notice giving seven days to pay. If the paper you received shows only an amount with no reason, no units and no period, ask for the full proforma before you pay anything.",
      },
      { type: "heading", level: 2, text: "How the units are worked out" },
      {
        type: "paragraph",
        text: "NEPRA's Consumer Service Manual sets three methods, in priority order: first, the consumer's previous consumption and billing history; second, future undisputed consumption if no reliable past record exists; third, a load formula — load in kW, times a load factor, times 730 hours, times the number of months — where the load is the connected or sanctioned load, whichever is higher. Units already billed in normal bills during the detection period must be subtracted.",
      },
      {
        type: "table",
        headers: ["Consumer category", "Load factor (single-phase)", "Load factor (three-phase)"],
        rows: [
          ["A-1 Residential", "20%", "25%"],
          ["A-2 Commercial", "20%", "25%"],
          ["A-3 General services", "15%", "20%"],
        ],
      },
      { type: "heading", level: 2, text: "How long a detection bill can cover" },
      {
        type: "paragraph",
        text: "The Consumer Service Manual caps the period a detection bill can cover. For tampering by a registered domestic, commercial or general-services consumer the cap is 3 billing cycles, extendable to 6 months only with the approval of the company's CEO or a committee of at least three Chief Engineer or Director-level officers, decided case by case. For other registered consumers the cap is 6 billing cycles. Direct theft by a registered consumer is capped at 6 months, and direct theft by a non-consumer at 12 months. The Power Division's October 2026 release proposes the same caps as amendments to the manual — they are proposals, not yet confirmed as amended rules.",
      },
      {
        type: "callout",
        tone: "info",
        text: "The period caps above are from NEPRA's Consumer Service Manual as summarised in independent guides. If a detection bill covers more months than the caps allow, ask the sub-division to show the approval for the extension.",
      },
      { type: "heading", level: 2, text: "How to dispute a detection bill" },
      {
        type: "paragraph",
        text: "Before a detection bill is served, the procedure is fixed: the meter is secured without removing it, in front of you or your representative; a check meter is installed and becomes the billing meter; and once tampering is confirmed, the SDO serves a written notice stating the allegations and gives you seven days to reply. The XEN examines your reply — only if it is unsatisfactory, or no reply comes, or you admit the allegation does the SDO, with the XEN's approval, serve the detection bill.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Reply in writing within seven days of the notice or the bill, and keep a received copy stamped by the office.",
          "Complain at the sub-division office or customer service centre — detection-bill complaints must be settled within 15 days.",
          "Ask for a review committee hearing. The committee hears objections and you have the right to a personal hearing.",
          "Take evidence with you: your bills for the past year, photos of the meter and its seals, the notice, check-meter readings, and a list of your appliances.",
          "If the bill was not issued through the PITC portal, say so in writing — manual detection bills have been banned since October 2026.",
        ],
      },
      { type: "heading", level: 2, text: "Where to complain" },
      {
        type: "paragraph",
        text: "Call the electricity helpline 118 (toll-free for all distribution companies) or SMS 8118. Register the complaint online on PITC's complaint system, CCMS, at ccms.pitc.com.pk/complaint — choose Detection Bill under the non-line complaints; PITC aims to resolve complaints within 14 days. Or go to the sub-division office in person with the bill, your CNIC and a photo of the meter. If the company does not resolve it, complain to NEPRA through its online complaint system or the NEPRA Asaan Approach app, with your CNIC, reference number and documents. You can also go to the Provincial Office of Inspection for metering and billing disputes and appeal its order to NEPRA within 30 days.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Never pay any individual to cancel or reduce a detection bill. No officer, agent or middleman can remove it for cash — anyone asking for money through Easypaisa, JazzCash or a bank transfer to a personal account is committing fraud. Report it to 118.",
      },
      {
        type: "heading",
        level: 2,
        text: "ڈیٹیکشن بل کی شکایت کیسے کریں",
        lang: "ur",
      },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "نوٹس یا بل ملنے کے سات دن کے اندر تحریری جواب دیں اور اس کی مہر لگی رسید اپنے پاس رکھیں۔",
          "SDO آفس یا کسٹمر سروس سینٹر میں شکایت درج کروائیں؛ ڈیٹیکشن بل کی شکایت 15 دن میں حل ہونی چاہیے۔",
          "ریویو کمیٹی کی سماعت کا مطالبہ کریں — آپ کو ذاتی سماعت کا حق حاصل ہے۔",
          "پچھلے سال کے بل، میٹر اور سیل کی تصاویر، اور نوٹس ساتھ لے جائیں۔",
          "ڈیٹیکشن بل ختم کروانے کے لیے کسی شخص کو رقم نہ دیں — یہ فراڈ ہے، 118 پر اطلاع دیں۔",
        ],
      },
      {
        type: "links",
        items: [
          { label: "LESCO Bill", href: "/lesco-bill/" },
          { label: "Correct a wrong meter reading or overbilling", href: "/guides/correct-wrong-meter-reading-overbilling/" },
          { label: "Utility helplines & complaint numbers", href: "/guides/utility-helplines-complaint-numbers/" },
          { label: "Duplicate electricity bill download", href: "/guides/duplicate-electricity-bill-download/" },
          { label: "Find your reference number", href: "/guides/find-reference-number-consumer-id/" },
          { label: "Help Center", href: "/help-center/" },
        ],
      },
    ],
    howTo: {
      name: "How to dispute a detection bill",
      steps: [
        "Reply in writing within seven days of the notice or the bill, and keep a received copy stamped by the office.",
        "Complain at the sub-division office or customer service centre — detection-bill complaints must be settled within 15 days.",
        "Ask for a review committee hearing. The committee hears objections and you have the right to a personal hearing.",
        "Take evidence with you: your bills for the past year, photos of the meter and its seals, the notice, check-meter readings, and a list of your appliances.",
        "If the bill was not issued through the PITC portal, say so in writing — manual detection bills have been banned since October 2026.",
      ],
    },
    faq: [
      {
        q: "What is a detection bill?",
        a: "A separate bill a distribution company raises to recover electricity it says was used but not recorded — because of theft, direct hooking, a tampered meter or a slow meter. It is charged on top of your normal monthly bill, not instead of it.",
      },
      {
        q: "How do I know if my detection bill is genuine?",
        a: "It must be issued separately from the monthly bill and must show the reason, the units, the amount, the period and the taxes. Since 23 October 2026 detection bills may only be issued through PITC's centralised online portal — ask the sub-division office for the detection proforma and whether the bill was entered on the portal. Manual detection bills are banned.",
      },
      {
        q: "Can a detection bill cover a whole year?",
        a: "Not for an ordinary home, shop or general-services connection: NEPRA's Consumer Service Manual caps tampering cases at 3 billing cycles, extendable to 6 months only with the CEO's or a senior committee's approval. Direct theft by a registered consumer is capped at 6 months and by a non-consumer at 12 months.",
      },
      {
        q: "My meter was just slow — can they still charge a detection bill?",
        a: "A merely slow or faulty meter with no tampering is not a detection-bill case. Under the metering rules the units lost to a slow meter can be charged for at most the two previous billing cycles, and a burnt or defective meter may be billed on average for two months at most. Raise this distinction in your written reply.",
      },
      {
        q: "How do I dispute a detection bill?",
        a: "Reply in writing within seven days and keep a stamped received copy. Complain at the sub-division office or customer service centre — detection-bill complaints must be settled within 15 days — and ask for a review committee hearing, where you have the right to a personal hearing. Take your past year's bills, photos of the meter and seals, the notice and check-meter readings.",
      },
      {
        q: "What if the company does not resolve my complaint?",
        a: "Complain to NEPRA through its online complaint system or the NEPRA Asaan Approach app, with your CNIC, reference number and documents. You can also go to the Provincial Office of Inspection for metering and billing disputes and appeal its order to NEPRA within 30 days.",
      },
    ],
  },
  {
    path: "/guides/electricity-bill-installment-plan/",
    cover: "/guides/installment-plan.svg",
    source: { label: "NEPRA Consumer Service Manual, clause 6.8 (PDF)", href: "https://nepra.org.pk/Legislation/7-Manuals/Amendment%20in%20Consumer%20Service%20Mannual%20CSM-2021%2014-05-2025.PDF" },
    crumb: "Electricity Bill Installments",
    title: "Electricity Bill Installment Plan 2026 | MyBillPak",
    description:
      "Pay your electricity bill in installments: the NEPRA rule, who qualifies, the LESCO procedure, the 14% markup on later ones, and who must approve it.",
    heading: "Electricity Bill Installment Plan",
    intro:
      "A big electricity bill does not always have to be paid in one go. NEPRA's Consumer Service Manual lets distribution companies split a bill into installments — but it is a facility the company may allow, not a right you can demand, and the rules for the current month's bill and for old arrears are different. This guide explains the NEPRA rule, who qualifies, the LESCO procedure, what it costs, and how to apply.",
    published: "2026-12-06",
    modified: "2026-12-06",
    content: [
      { type: "heading", level: 2, text: "Can you pay your electricity bill in installments?" },
      {
        type: "paragraph",
        text: "Yes — NEPRA's Consumer Service Manual, clause 6.8 (amended 14 May 2025), covers extension of the due date and installments of electricity bills. But read the wording carefully: the manual says distribution companies may provide installments and due-date extensions as per their business requirements. It is a facility the company may allow, not a consumer's right, and the company decides case by case. No income test, arrears threshold or consumer-category restriction is written into clause 6.8 itself.",
      },
      { type: "heading", level: 2, text: "Current bill vs arrears — the rules are different" },
      {
        type: "paragraph",
        text: "The two kinds of bill are treated differently. For the current month's bill, clause 6.8 says there is no late payment surcharge where the due date is extended, and if an installment of the current month's bill is requested, there is no markup and no surcharge on the first installment if it is paid within the due date — the remaining installments carry markup at 14% per annum on a pro-rata basis. For old arrears, the distribution companies' own FAQ says installments are not admissible on the running (current) bill; they can be given on arrears of electricity dues, interest is charged at the prevailing bank rates, they are given only in genuine and deserving cases, and only where the consumer has not defaulted in payment during the last six months.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "LESCO currently restricts installments to previous dues (arrears) only — it stopped installments on current monthly bills in November 2026 as part of a recovery campaign. NEPRA's rule still allows current-bill splits, but LESCO's current practice is arrears-only, so confirm at your sub-division before you apply.",
      },
      { type: "heading", level: 2, text: "How many installments can you get?" },
      {
        type: "paragraph",
        text: "For arrears, the approving officer depends on the amount owed — the bigger the arrears, the more senior the officer who must approve. For the current month's bill, clause 6.8 states no maximum number of installments and no maximum period — only the 14% markup rule applies.",
      },
      {
        type: "table",
        headers: ["Approving officer", "Arrears the officer can approve", "Maximum installments"],
        rows: [
          ["SDO", "Up to Rs 2,000", "3 equal monthly installments"],
          ["XEN", "Up to Rs 10,000", "3 equal monthly installments"],
          ["SE", "Up to Rs 100,000", "4 equal monthly installments"],
          ["CEO", "Above Rs 100,000", "6 equal monthly installments"],
        ],
      },
      {
        type: "paragraph",
        text: "Six equal monthly installments is the most that can be allowed, and only the CEO can allow six. How often you can ask is not settled in the published rules — reports differ between once and twice a year — so ask your sub-division when you apply.",
      },
      {
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/HK_Central_%E4%B8%AD%E7%92%B0%E4%B8%AD%E5%BF%83_The_Center_mall_shop_interior_service_counters_queue_line_barrier_visitors.jpg/960px-HK_Central_%E4%B8%AD%E7%92%B0%E4%B8%AD%E5%BF%83_The_Center_mall_shop_interior_service_counters_queue_line_barrier_visitors.jpg",
        alt: "People queuing behind barriers at service counters",
        caption: "People queuing at service counters in Hong Kong. Photo: Womeodemen, CC BY-SA 3.0, via Wikimedia Commons.",
        width: 900,
        height: 675,
        variant: "card",
      },
      { type: "heading", level: 2, text: "How to apply, step by step" },
      {
        type: "list",
        ordered: true,
        items: [
          "Go to your sub-division office or customer service centre — the sub-division is printed on your bill. Apply before the due date: the no-markup benefit on the first installment depends on paying it by the due date.",
          "Take your current bill (for the reference number), a copy of your CNIC, and a short written request stating your reference number, the amount, the reason and how many installments you want.",
          "For arrears, sign the written undertaking the office gives you — you promise to pay the installment bills along with the current consumption bills regularly, and not to ask for further installments on those dues.",
          "Once approved, the company must issue a computerised bill showing the installment. Pay the first installment by its due date.",
          "Each later installment is shown on the bill under 'Installments' and is paid together with the current month's charges.",
        ],
      },
      { type: "heading", level: 2, text: "What it costs" },
      {
        type: "paragraph",
        text: "For a current month's bill split under clause 6.8: no markup and no late payment surcharge on the first installment if it is paid by the due date, and 14% per annum markup, pro-rata, on the remaining installments. For arrears installments: interest at the prevailing bank rates — no figure is published, it varies, and you should ask the office for the rate before you sign the undertaking.",
      },
      { type: "heading", level: 2, text: "Reconnecting after disconnection" },
      {
        type: "paragraph",
        text: "If your connection was disconnected and you are applying for reconnection with installments, the undertaking is on stamped paper — the supply is liable to be disconnected forthwith if any installment or current bill is not paid. A fresh security deposit at the prevalent rates is payable, a fresh agreement must be executed, and supply is restored only on payment of the first installment and completion of the formalities.",
      },
      { type: "heading", level: 2, text: "There is no online application" },
      {
        type: "paragraph",
        text: "No official online form or portal for requesting installments could be verified — the process everywhere is in person at the sub-division or customer service centre. What is online is bill checking and downloading through the official bill portal, and complaint registration through 118 and CCMS. Do not trust any website or agent claiming to arrange installments online for a fee.",
      },
      { type: "heading", level: 2, text: "If the arrears on your bill are wrong" },
      {
        type: "paragraph",
        text: "Get the arrears corrected first: show the previous bill's bank receipt at the sub-division, the customer service centre or the bank branch while depositing the bill. Do not accept an installment plan on arrears you do not actually owe.",
      },
      {
        type: "heading",
        level: 2,
        text: "قسطوں میں بل ادا کرنے کا طریقہ",
        lang: "ur",
      },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "اپنے سب ڈویژن آفس یا کسٹمر سروس سینٹر جائیں — سب ڈویژن بل پر لکھا ہوتا ہے۔ مقررہ تاریخ سے پہلے درخواست دیں۔",
          "موجودہ بل، شناختی کارڈ کی کاپی اور تحریری درخواست ساتھ لے جائیں۔",
          "بقایا جات پر قسطوں کے لیے تحریری اقرار نامہ دستخط کرنا ہوگا۔",
          "پہلی قسط مقررہ تاریخ تک ادا کریں — اس پر کوئی مارک اپ نہیں لگتا۔",
          "قسطوں کی آن لائن درخواست کا کوئی سرکاری طریقہ نہیں — دفتر جانا ضروری ہے۔",
        ],
      },
      {
        type: "links",
        items: [
          { label: "LESCO Bill", href: "/lesco-bill/" },
          { label: "Electricity bill taxes, FCA & QTA explained", href: "/guides/electricity-bill-taxes-fca-qta-explained/" },
          { label: "Correct a wrong meter reading or overbilling", href: "/guides/correct-wrong-meter-reading-overbilling/" },
          { label: "Utility helplines & complaint numbers", href: "/guides/utility-helplines-complaint-numbers/" },
          { label: "Estimate my bill", href: "/tools/electricity-bill-calculator/" },
          { label: "Help Center", href: "/help-center/" },
        ],
      },
    ],
    howTo: {
      name: "How to apply, step by step",
      steps: [
        "Go to your sub-division office or customer service centre — the sub-division is printed on your bill. Apply before the due date: the no-markup benefit on the first installment depends on paying it by the due date.",
        "Take your current bill (for the reference number), a copy of your CNIC, and a short written request stating your reference number, the amount, the reason and how many installments you want.",
        "For arrears, sign the written undertaking the office gives you — you promise to pay the installment bills along with the current consumption bills regularly, and not to ask for further installments on those dues.",
        "Once approved, the company must issue a computerised bill showing the installment. Pay the first installment by its due date.",
        "Each later installment is shown on the bill under 'Installments' and is paid together with the current month's charges.",
      ],
    },
    faq: [
      {
        q: "Can I pay my LESCO bill in installments?",
        a: "Yes, NEPRA's Consumer Service Manual (clause 6.8) lets distribution companies split a bill into installments, but it is a facility the company may allow, not a right — the company decides case by case. LESCO currently allows installments on previous dues (arrears) only, not on the current month's bill.",
      },
      {
        q: "Can I split the current month's bill?",
        a: "NEPRA's rule allows it: no markup and no late payment surcharge on the first installment if it is paid by the due date, and 14% per annum markup, pro-rata, on the remaining installments. But LESCO stopped current-bill installments in November 2026, so in practice ask your sub-division first.",
      },
      {
        q: "How much extra does an installment plan cost?",
        a: "For a current month's bill: nothing extra on the first installment if it is paid by the due date, then 14% per annum markup, pro-rata, on the rest. For arrears: interest at the prevailing bank rates — no figure is published, so ask the office for the rate before you sign.",
      },
      {
        q: "How many installments can I get?",
        a: "For arrears, at most 3 from the SDO or XEN, 4 from the SE and 6 from the CEO, depending on the amount owed. Six equal monthly installments is the most, and only the CEO can allow six. For the current month's bill, NEPRA's rule states no maximum number.",
      },
      {
        q: "How do I apply for installments?",
        a: "In person at your sub-division office or customer service centre, before the due date. Take the current bill, a copy of your CNIC and a short written request. For arrears you will sign a written undertaking. There is no official online application.",
      },
      {
        q: "What happens if I miss an installment?",
        a: "The undertaking you signed lets the company disconnect the supply — for reconnection cases the undertaking is on stamped paper and disconnection is immediate on non-payment. Pay each installment by its due date and keep every receipt.",
      },
    ],
  },
  {
    path: "/guides/check-electricity-bill-by-cnic/",
    cover: "/guides/cnic-check.svg",
    source: { label: "Official bill portal (PITC)", href: "https://bill.pitc.com.pk" },
    crumb: "Check Bill by CNIC",
    title: "Check Electricity Bill by CNIC 2026 | MyBillPak",
    description:
      "You cannot check an electricity bill by CNIC — the portal needs a reference number or consumer ID. How to recover your number, and the IESCO batch change.",
    heading: "Check Electricity Bill by CNIC",
    intro:
      "Many people search for a way to check their electricity bill with their CNIC. The honest answer is that there is no such lookup: Pakistan's official bill portal finds bills by the reference number or the consumer ID printed on the bill — not by CNIC, name, meter number or phone number. This guide explains why, and the real ways to get your reference number back when every old bill is gone.",
    published: "2026-12-06",
    modified: "2026-12-08",
    content: [
      { type: "heading", level: 2, text: "The short answer: no — you cannot check your electricity bill by CNIC" },
      {
        type: "paragraph",
        text: "The official bill portal at bill.pitc.com.pk says it plainly: access your latest bill using your reference or consumer number. Open any company's page — for example the IESCO page — and the only search options are Reference No and Customer ID, plus a security code. There is no CNIC field, no name field and no meter-number field anywhere on the portal. No website, agent or app can check a PITC bill by CNIC, because the system itself has no such lookup.",
      },
      {
        type: "paragraph",
        text: "It is not 'reference number only' either: the consumer ID printed on your bill is a second, official lookup key on the same form. Use the number printed on your own bill — the length of the consumer ID differs between companies, so do not rely on a fixed digit count from a helper site.",
      },
      { type: "heading", level: 2, text: "Why there is no CNIC lookup" },
      {
        type: "paragraph",
        text: "The billing system is keyed to the connection, not to the person. The reference number belongs to the premises — it stays the same even if the tenant or owner changes — and the portal looks the bill up by that number. Your CNIC is used for other things: registering as the occupant of a connection at mnr.pitc.com.pk, and cross-subsidy registration at css.pitc.com.pk. Both of those need the 14-digit reference number first, so they cannot help you find it. And the PITC complaint system, CCMS at ccms.pitc.com.pk, is for complaints only — it has no bill or connection lookup, despite what some helper sites claim.",
      },
      { type: "heading", level: 2, text: "The MEPCO-app claim is wrong" },
      {
        type: "paragraph",
        text: "One claim you will see on helper sites is that a MEPCO app can check a bill by CNIC — type in the CNIC and the bill appears. That is not how the system works. The bill lookup behind every DISCO app and the PITC portal is the same one, and it takes a reference number or a consumer ID. There is no CNIC field in the app or on the portal, so no app can do what the claim promises.",
      },
      {
        type: "paragraph",
        text: "If an app or an agent asks for your CNIC, it is not checking a bill. CNIC is used to register yourself as the occupant of a connection, or for cross-subsidy registration — and both of those need the 14-digit reference number first. A bill check by CNIC does not exist in any official channel, so any site or app advertising one is describing something the system cannot do.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Do not pay anyone who offers to check your bill by CNIC, and do not hand your CNIC copy to a stranger or an unofficial app for this. There is no such lookup to sell — anyone charging for it is selling something that cannot work. MyBillPak never asks for your CNIC, password or bank details to check a bill.",
      },
      {
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/3/35/Poland_people_queues_October_2018_government_office_voivodeship.jpg",
        alt: "People queuing inside a government office",
        caption: "People queuing at a government office in Poland. Photo: Rakoon, CC0, via Wikimedia Commons.",
        width: 900,
        height: 668,
        variant: "wide",
      },
      { type: "heading", level: 2, text: "How to get your reference number back" },
      {
        type: "list",
        ordered: true,
        items: [
          "Any old bill is the best route. The reference number is printed at the top of every bill — in the Consumer Detail box at the top left, under the heading Reference No — and again in the payment block at the foot of the bill, beside the barcode. It never changes for a connection, so even a bill from a previous tenant works.",
          "If the reference number is faded, torn or smudged, use the 10-digit consumer ID printed directly below it in the same top-left box. The portal accepts it instead of the reference number, and it opens the same bill.",
          "Check a past payment receipt. A bank, JazzCash or Easypaisa payment receipt, or a saved bill-payee entry in your wallet app, may show the number — though a receipt may store only one of the two numbers. This is reported by helper guides, not confirmed on any official or wallet page, so treat it as worth checking, not guaranteed.",
          "Visit the sub-division office or customer service centre with your CNIC and the address of the premises. Staff can find the account by CNIC, address or meter number and print a duplicate bill on the spot. If you do not know which sub-division serves your street, a neighbour's bill will show the company and sub-division — a neighbour's reference number will not open your bill, so do not use it for the check itself.",
          "Call the electricity helpline 118 with your CNIC and address and ask for the number. 118 is toll-free, 24 hours a day, and routes automatically to your company. No official page confirms that agents will read a reference number back, so ask rather than assuming it — and write down any complaint reference number you are given.",
          "Do not try SMS 8118 for this. It needs the reference number itself — you text the reference number to 8118 — so it cannot help you recover it.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Your number never changes: the reference number belongs to the connection, so any old bill for the same premises works — even one from a previous tenant. Once you have it, save it in your phone so you never have to hunt for it again.",
      },
      { type: "heading", level: 2, text: "Each way to get the number back, in detail" },
      {
        type: "paragraph",
        text: "An old bill is the fastest route, and it does not have to be recent. The reference number is in the Consumer Detail box at the top left of any bill, under the heading Reference No, and printed again in the payment block at the foot of the bill, beside the barcode. A bill from any month works, and so does a bill from a previous tenant — the number belongs to the connection, not to the person who paid it.",
      },
      {
        type: "paragraph",
        text: "If the reference number itself is unreadable, do not give up on the bill: the 10-digit consumer ID is printed directly below the reference number in the same top-left box, and again in the payment block at the foot of the bill, directly above the reference number. The official portal accepts the consumer ID instead of the reference number, so either number opens the same bill.",
      },
      {
        type: "paragraph",
        text: "At the sub-division office or customer service centre, take your CNIC and the full address of the premises. The meter number — printed on the meter itself — also helps staff find the account. Staff can look the connection up by CNIC, address or meter number and print a duplicate bill on the spot. If you do not know which sub-division serves your street, a neighbour's bill will show the company and sub-division; the neighbour's reference number itself is useless to you, since it opens only their bill.",
      },
      {
        type: "paragraph",
        text: "On helpline 118, have your CNIC and address ready before you dial. The call is toll-free, 24 hours a day, and routes automatically to your distribution company. Ask directly for your reference number, and if the agent cannot give it, ask what to do next — and write down any complaint reference number you are given, because every later step, including escalation, needs it. If the office cannot find your account either, raise it as a complaint on CCMS at ccms.pitc.com.pk or by email to ccms@pitc.com.pk, and keep the complaint reference number.",
      },
      {
        type: "paragraph",
        text: "A past payment receipt is worth checking before you travel anywhere: look in your bank app, JazzCash or Easypaisa transaction history, or a saved bill-payee entry in your wallet app. The receipt may show only one of the two numbers — the reference number or the consumer ID — but either one opens the bill. This is reported by helper guides, not confirmed on any official or wallet page, so treat it as a quick check, not a guarantee.",
      },
      { type: "heading", level: 2, text: "The IESCO batch change (Rawalpindi, July 2026)" },
      {
        type: "paragraph",
        text: "If you are in Rawalpindi City or Rawalpindi Cantt and your IESCO reference number seems to have changed, it is probably the July 2026 AMI smart-meter batch reorganisation. IESCO reorganised billing batch numbers for smart-meter consumers under a directive from the Chief Engineer (Commercial), Letter No. 4121-29 dated 1 July 2026, to make automated meter reading timely and accurate. Affected consumers get the new number from the Consumer ID printed on their bill or from the IESCO website.",
      },
      {
        type: "table",
        headers: ["Old batch", "New batch"],
        rows: [
          ["1–2", "17"],
          ["3–4", "18"],
          ["5–6", "19"],
          ["7–8", "20"],
          ["9–10", "21"],
          ["11–12", "22"],
          ["13–15", "23"],
          ["24–25", "31"],
        ],
      },
      {
        type: "paragraph",
        text: "One myth to ignore: several helper sites report a new '17-digit reference number'. The reference number is still 14 digits — 17 is the new batch number, the first digits of the reference, not a longer number. Enter the 14 digits as printed on your latest bill.",
      },
      { type: "heading", level: 2, text: "What about checking by name or meter number?" },
      {
        type: "paragraph",
        text: "The same answer applies: the portal has no name field and no meter-number field. The meter number is printed on the meter itself and on the bill, but it does not open a bill online. The only two keys are the reference number and the consumer ID, both printed on the bill.",
      },
      {
        type: "heading",
        level: 2,
        text: "ریفرنس نمبر کیسے حاصل کریں",
        lang: "ur",
      },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "پرانا بل دیکھیں — ریفرنس نمبر ہر بل کے اوپر لکھا ہوتا ہے اور کبھی نہیں بدلتا۔",
          "اگر ریفرنس نمبر دھندلا ہو تو اس کے نیچے لکھا 10 ہندسوں کا کنزیومر آئی ڈی استعمال کریں — اس سے بھی وہی بل کھلتا ہے۔",
          "بینک، جاز کیش یا ایزی پیسہ کی پرانی رسید یا محفوظ شدہ بل چیک کریں۔",
          "شناختی کارڈ اور پتہ لے کر سب ڈویژن آفس یا کسٹمر سروس سینٹر جائیں۔",
          "118 پر کال کر کے شناختی کارڈ اور پتہ بتا کر نمبر پوچھیں۔",
          "CNIC سے بل چیک کرنے کا کوئی سرکاری طریقہ نہیں — یہ بات ذہن میں رکھیں۔",
        ],
      },
      {
        type: "links",
        items: [
          { label: "Find your reference number & consumer ID", href: "/guides/find-reference-number-consumer-id/" },
          { label: "LESCO Bill", href: "/lesco-bill/" },
          { label: "IESCO Bill", href: "/iesco-bill/" },
          { label: "Duplicate electricity bill download", href: "/guides/duplicate-electricity-bill-download/" },
          { label: "Utility helplines & complaint numbers", href: "/guides/utility-helplines-complaint-numbers/" },
          { label: "Help Center", href: "/help-center/" },
        ],
      },
    ],
    howTo: {
      name: "How to get your reference number back",
      steps: [
        "Any old bill is the best route. The reference number is printed at the top of every bill — in the Consumer Detail box at the top left, under the heading Reference No — and again in the payment block at the foot of the bill, beside the barcode. It never changes for a connection, so even a bill from a previous tenant works.",
        "If the reference number is faded, torn or smudged, use the 10-digit consumer ID printed directly below it in the same top-left box. The portal accepts it instead of the reference number, and it opens the same bill.",
        "Check a past payment receipt. A bank, JazzCash or Easypaisa payment receipt, or a saved bill-payee entry in your wallet app, may show the number — though a receipt may store only one of the two numbers. This is reported by helper guides, not confirmed on any official or wallet page, so treat it as worth checking, not guaranteed.",
        "Visit the sub-division office or customer service centre with your CNIC and the address of the premises. Staff can find the account by CNIC, address or meter number and print a duplicate bill on the spot. If you do not know which sub-division serves your street, a neighbour's bill will show the company and sub-division — a neighbour's reference number will not open your bill, so do not use it for the check itself.",
        "Call the electricity helpline 118 with your CNIC and address and ask for the number. 118 is toll-free, 24 hours a day, and routes automatically to your company. No official page confirms that agents will read a reference number back, so ask rather than assuming it — and write down any complaint reference number you are given.",
        "Do not try SMS 8118 for this. It needs the reference number itself — you text the reference number to 8118 — so it cannot help you recover it.",
      ],
    },
    faq: [
      {
        q: "Can I check my electricity bill with my CNIC?",
        a: "No. The official PITC portal finds bills by the 14-digit reference number or the consumer ID printed on the bill, not by CNIC, name, address, meter number or phone number. There is no CNIC lookup anywhere in the system.",
      },
      {
        q: "Can I check my bill by CNIC through the MEPCO app?",
        a: "No. The bill lookup behind every DISCO app and the PITC portal is the same one, and it takes a reference number or a consumer ID — there is no CNIC field in the app or on the portal. If an app asks for your CNIC, it is for registering yourself as the occupant of a connection, not for finding a bill, and even that needs the reference number first.",
      },
      {
        q: "What numbers does the bill portal accept?",
        a: "Two: the 14-digit reference number, or the consumer ID printed on the same bill, plus the security code. Use the number printed on your own bill — the consumer ID's length differs between companies.",
      },
      {
        q: "I lost all my old bills. How do I get my reference number?",
        a: "Check a past bank, JazzCash or Easypaisa payment receipt, or a saved bill-payee entry in your wallet app. If the reference number on an old bill is faded, use the 10-digit consumer ID printed directly below it — it opens the same bill. Otherwise visit the sub-division office or customer service centre with your CNIC and the address — staff can find the account and print a duplicate bill. You can also call 118 with your CNIC and address and ask.",
      },
      {
        q: "What should I take to the sub-division office?",
        a: "Your CNIC and the full address of the premises. The meter number, printed on the meter itself, also helps staff find the account. If you do not know which sub-division serves your street, a neighbour's bill will show the company and sub-division.",
      },
      {
        q: "Can I check my bill by meter number or by name?",
        a: "No. The portal has no name field and no meter-number field. The meter number is printed on the meter and on the bill, but it does not open a bill online.",
      },
      {
        q: "What is the 17-digit IESCO reference number I heard about?",
        a: "It is a misunderstanding. IESCO reorganised billing batch numbers for smart-meter consumers in Rawalpindi City and Cantt in July 2026 — old batches 1–2 became batch 17, and so on. The reference number is still 14 digits; 17 is the new batch number, not a longer reference.",
      },
      {
        q: "Can I look up my bill on CCMS with my CNIC?",
        a: "No. CCMS at ccms.pitc.com.pk is the complaint management system — it handles complaints and lists helpline 118 and SMS 8118, but it has no bill or connection lookup. The CNIC-related PITC portals (occupant registration and cross-subsidy registration) both need the reference number first.",
      },
    ],
  },
  {
    path: "/guides/suthra-punjab-fee-rates/",
    cover: "/guides/suthra-fee.svg",
    source: { label: "Suthra Punjab (official portal)", href: "https://suthra.punjab.gov.pk" },
    crumb: "Suthra Punjab Fee Rates",
    title: "Suthra Punjab Fee Rates 2026 | MyBillPak",
    description:
      "Suthra Punjab sanitation fee rates by property size and type, how to pay by 20-digit PSID, where to confirm your exact amount, and the 1139 helpline.",
    heading: "Suthra Punjab Fee Rates",
    intro:
      "Suthra Punjab is the Punjab government's province-wide sanitation programme — door-to-door collection, street sweeping and drain cleaning — funded by a monthly sanitation fee charged to property owners. This guide gives the published fee rates by property size, explains where the fee appears (not on your electricity bill), how to check and pay it by PSID, and where to confirm your exact amount — including the two figures that published sources disagree on.",
    published: "2026-12-06",
    modified: "2026-12-06",
    content: [
      { type: "heading", level: 2, text: "What the Suthra Punjab fee is" },
      {
        type: "paragraph",
        text: "Suthra Punjab is the Punjab government's province-wide sanitation and solid-waste programme: door-to-door collection, street sweeping, drain cleaning and waste disposal. It is funded by a monthly sanitation (cleanliness) fee charged to property owners, set by property size and type and by urban versus rural. Collection was assigned to the Excise, Taxation and Narcotics Control Department, Punjab, by a Local Government and Community Development Department notification effective 1 July 2026. The Suthra Punjab Authority and Excise signed a service-level agreement in September 2026 under which Excise handles surveys, bill printing and distribution, and complaints and corrections.",
      },
      { type: "heading", level: 2, text: "It is not on your electricity bill" },
      {
        type: "paragraph",
        text: "The sanitation fee is a separate bill carrying a 20-digit PSID (Payment Slip ID). The official bill-check page says to enter the 20-digit PSID printed on your sanitation bill to view the latest bill amount, due date, arrears and payment status. From 2026-27 the Excise Department collects the fee along with property tax and may generate a combined annual bill for property tax and sanitation fee — so it sits with property tax, not with electricity, gas or water.",
      },
      {
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Street_sweeper_vehicles_in_Iran_Qom_city-Canon_Photography_01.jpg/960px-Street_sweeper_vehicles_in_Iran_Qom_city-Canon_Photography_01.jpg",
        alt: "A street sweeper vehicle cleaning a road",
        caption: "A street sweeper vehicle in Qom, Iran. Photo: Mostafameraji, CC0, via Wikimedia Commons.",
        width: 900,
        height: 600,
        variant: "wide",
      },
      { type: "heading", level: 2, text: "Urban fee rates" },
      {
        type: "paragraph",
        text: "The urban residential rates below are agreed by the Tribune, The News, Business Recorder and ProPakistani. Urban commercial rates are agreed by the same sources.",
      },
      {
        type: "table",
        headers: ["Urban residential property", "Monthly fee"],
        rows: [
          ["Up to 5 marla", "Rs 300"],
          ["5–10 marla", "Rs 500"],
          ["10–20 marla", "Rs 1,000"],
          ["20–40 marla", "Rs 2,000"],
          ["Above 40 marla", "Rs 5,000 *"],
        ],
      },
      {
        type: "table",
        headers: ["Urban commercial property", "Monthly fee"],
        rows: [
          ["Small", "Rs 500"],
          ["Medium", "Rs 1,000"],
          ["Large", "Rs 3,000"],
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "* One figure is disputed: most papers report Rs 5,000 a month for homes above 40 marla, but Dawn's 25 September 2026 report of the cabinet-approved figures says Rs 4,000. This guide does not pick a number — your bill is the final word for the top band.",
      },
      { type: "heading", level: 2, text: "Rural rates: not settled" },
      {
        type: "paragraph",
        text: "Rural homes pay less than urban homes, but the published rural figures disagree. The programme site lists residential rural rates of Rs 200, 200, 400, 400 and 400 across the five size bands, while The News (30 August 2026, quoting the Suthra Punjab Authority's communications manager) reports Rs 200 up to 5 marla, Rs 400 for 5–10 marla and Rs 700 for 10–20 marla, scaling higher above. Because the two sources conflict on the middle bands, this guide does not list rural slabs as fact — confirm your amount on your bill or by calling 1139.",
      },
      { type: "heading", level: 2, text: "No district-wise list — the fee is uniform" },
      {
        type: "paragraph",
        text: "There is no official district-wise fee list anywhere — not on either official site and not in the notification reporting. The fee is a uniform rate across urban Punjab, varying only by property size, property type and urban versus rural, never by district. Any website showing a 'district-wise Suthra fee list' is guessing. Cantonments, DHAs and private housing schemes are not covered — they run their own systems.",
      },
      { type: "heading", level: 2, text: "How to check and pay your bill" },
      {
        type: "paragraph",
        text: "Enter the 20-digit PSID from your sanitation bill at suthra.punjab.gov.pk/bill-check.php — no login is needed — and it shows the amount, due date, arrears, fine, challan ID and payment status. Payment is digital and banking only; the programme site says no cash transactions. Wallet and bank-app payment steps are reported by helper sites but are not confirmed on any official or wallet page, so check the payment options printed on your own bill rather than following a helper site's instructions. If the PSID is not accepted, call helpline 1139 for billing assistance.",
      },
      { type: "heading", level: 2, text: "Helpline 1139" },
      {
        type: "paragraph",
        text: "1139 is the official Suthra Punjab citizen helpline, listed on the portal homepage and on the bill-check page, for billing assistance and complaints. The portal also offers a Register Complaint form and Track Complaint (complaint ID plus mobile number), a Locate Us page to find a local Suthra office by district, tehsil or town, and the Suthra Punjab Shehri app. Whether the helpline is toll-free or round the clock is claimed only by helper sites, not on the official site, so this guide does not state it.",
      },
      { type: "heading", level: 2, text: "How to confirm your exact amount" },
      {
        type: "paragraph",
        text: "Your printed bill is the final word — especially for rural properties and homes above 40 marla, where published sources disagree. Check the bill itself through the PSID lookup, call 1139, or visit the local Excise office, which handles billing and corrections.",
      },
      {
        type: "heading",
        level: 2,
        text: "ستھرا پنجاب فیس کیسے ادا کریں",
        lang: "ur",
      },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "اپنے سینیٹیشن بل پر چھپا 20 ہندسوں کا PSID دیکھیں۔",
          "suthra.punjab.gov.pk/bill-check.php پر PSID لکھ کر رقم اور مقررہ تاریخ چیک کریں۔",
          "ادائیگی ڈیجیٹل یا بینک کے ذریعے کریں — نقد ادائیگی نہیں ہوتی۔",
          "PSID قبول نہ ہو تو ہیلپ لائن 1139 پر کال کریں۔",
          "صحیح رقم کے لیے اپنا بل ہی حتمی ہے — خاص طور پر دیہی علاقوں اور 40 مرلہ سے بڑے گھروں کے لیے۔",
        ],
      },
      {
        type: "links",
        items: [
          { label: "Suthra Punjab Bill", href: "/suthra-punjab-bill/" },
          { label: "Suthra Punjab hub", href: "/suthra-punjab/" },
          { label: "Utility helplines & complaint numbers", href: "/guides/utility-helplines-complaint-numbers/" },
          { label: "How to check your electricity bill online", href: "/guides/check-electricity-bill-online-pakistan/" },
          { label: "Help Center", href: "/help-center/" },
        ],
      },
    ],
    howTo: {
      name: "ستھرا پنجاب فیس کیسے ادا کریں",
      steps: [
        "اپنے سینیٹیشن بل پر چھپا 20 ہندسوں کا PSID دیکھیں۔",
        "suthra.punjab.gov.pk/bill-check.php پر PSID لکھ کر رقم اور مقررہ تاریخ چیک کریں۔",
        "ادائیگی ڈیجیٹل یا بینک کے ذریعے کریں — نقد ادائیگی نہیں ہوتی۔",
        "PSID قبول نہ ہو تو ہیلپ لائن 1139 پر کال کریں۔",
        "صحیح رقم کے لیے اپنا بل ہی حتمی ہے — خاص طور پر دیہی علاقوں اور 40 مرلہ سے بڑے گھروں کے لیے۔",
      ],
    },
    faq: [
      {
        q: "Is the Suthra fee on my electricity bill?",
        a: "No. It is a separate sanitation bill carrying a 20-digit PSID (Payment Slip ID). From 2026-27 the Excise Department collects it along with property tax — it does not appear on electricity, gas or water bills.",
      },
      {
        q: "How much is the Suthra fee for my house?",
        a: "For urban homes: Rs 300 a month up to 5 marla, Rs 500 for 5–10 marla, Rs 1,000 for 10–20 marla, Rs 2,000 for 20–40 marla, and Rs 5,000 above 40 marla — though Dawn's report of the cabinet-approved figures says Rs 4,000 for the top band, so confirm on your bill. Urban commercial: Rs 500 small, Rs 1,000 medium, Rs 3,000 large. Rural rates are disputed between sources and are not listed here.",
      },
      {
        q: "Is there a different rate for my district?",
        a: "No. The fee is uniform across urban Punjab and varies only by property size, property type and urban versus rural — never by district. No official district-wise fee list exists, so any site showing one is guessing.",
      },
      {
        q: "How do I pay the Suthra fee?",
        a: "Check the amount with the 20-digit PSID at suthra.punjab.gov.pk/bill-check.php, then pay through digital or banking channels — the programme site says no cash transactions. Wallet and bank-app steps are reported by helper sites but not confirmed officially, so follow the payment options printed on your own bill.",
      },
      {
        q: "What is the Suthra Punjab helpline?",
        a: "1139, the official citizen helpline listed on the Suthra Punjab portal homepage and bill-check page, for billing assistance and complaints. The portal also has a complaint form, complaint tracking and a Locate Us page for local offices.",
      },
      {
        q: "I did not receive my Suthra bill. What do I do?",
        a: "Call helpline 1139 or visit the local Excise office — Excise handles billing and corrections under the 2026 system. You can also use the portal's Locate Us page to find the nearest Suthra office by district, tehsil or town.",
      },
    ],
  },
  {
    path: "/guides/net-metering-apply-lesco/",
    cover: "/guides/net-metering-apply.svg",
    source: { label: "NEPRA (Prosumer) Regulations, 2026 — SRO 251(I)/2026", href: "https://www.nepra.org.pk" },
    crumb: "Apply for Net Metering (LESCO)",
    title: "Apply for Net Metering (LESCO) 2026 | MyBillPak",
    description:
      "How to apply for net metering with LESCO in 2026: the PITC net billing portal, the 5 kW rule, the documents, NEPRA deadlines and costs, step by step.",
    heading: "How to Apply for Net Metering with LESCO",
    intro:
      "Applying for rooftop solar with LESCO is now an online process on PITC's net billing portal — but since 9 February 2026 a new application no longer gets old-style net metering. It gets net billing instead: your imports are billed at the normal tariff and your exports are credited separately. This guide covers the portal, who qualifies, the documents, the deadlines NEPRA gives LESCO at each step, and what it costs.",
    published: "2026-12-06",
    modified: "2026-12-06",
    content: [
      { type: "heading", level: 2, text: "The short answer: apply on the PITC net billing portal" },
      {
        type: "paragraph",
        text: "For LESCO and the other ten government distribution companies, applications go through PITC's net billing portal at nmp.pitc.com.pk. You or your installer apply there — LESCO does not take these applications on paper at the sub-division office. K-Electric customers in Karachi use K-Electric's own system instead. Before you open the form, check the four conditions below: the portal checks your connection as soon as you enter your reference number and stops you if any of them fails.",
      },
      { type: "heading", level: 2, text: "Who can apply: the four conditions" },
      {
        type: "list",
        items: [
          "Three-phase connection. The regulations define an applicant as a three-phase 400V or 11kV consumer — a single-phase home must first convert to three-phase.",
          "Sanctioned load of at least 5 kW. The portal checks this from your reference number; below 5 kW the application does not proceed. If you need a bigger load, raise it through the ENC portal first.",
          "Solar system no bigger than your sanctioned load. A 5 kW load means at most a 5 kW system — the old rule that allowed up to 1.5 times the load no longer applies to new applications.",
          "Room on your transformer. LESCO may not accept an application once solar on your distribution transformer reaches 80% of its rated capacity.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Net metering is the old name. Since 9 February 2026, new connections are on net billing under NEPRA's (Prosumer) Regulations, 2026 (SRO 251(I)/2026): exports are credited at the national average energy purchase price — Rs 8.13 per unit by default — instead of cancelling imports one for one. The application steps are the same either way.",
      },
      { type: "heading", level: 2, text: "How to apply for net metering with LESCO, step by step" },
      {
        type: "list",
        ordered: true,
        items: [
          "Engage an AEDB-certified installer and sign a customer agreement with them before work starts. The installer must be registered on the portal — you will need their portal password to verify them in the form.",
          "Open nmp.pitc.com.pk and click “Apply For Net Billing (By Consumer)”. Your installer can apply for you with the installer button instead.",
          "Pick the case: “Convert to Net Meter” for an existing connection, “Connection Applied in ENC” for a new connection still in process, or “New Net Meter Connection”.",
          "Enter your 14-digit LESCO reference number (or the 10-digit consumer ID), choose LESCO, and click “Check Eligibility for net metering”.",
          "Verify the installer: the installer types its portal password and you click “Verify Installer”.",
          "Fill in your details in English, your system size in kW, and the feeder and tariff shown on your bill, plus your CNIC, email, two mobile numbers and two witnesses' CNICs.",
          "Add the inverter and panel details, upload the documents as JPG, JPEG or PDF, and submit. Save the tracking ID — it is how you follow the application.",
        ],
      },
      {
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Installing_solar_panels_%283077176261%29.jpg/960px-Installing_solar_panels_%283077176261%29.jpg",
        alt: "A worker aligning a solar panel during installation",
        caption: "A worker installing solar panels in Oregon, USA. Photo: Oregon Department of Transportation, CC BY 2.0, via Wikimedia Commons.",
        width: 900,
        height: 603,
        variant: "wide",
      },
      { type: "heading", level: 2, text: "Documents to upload" },
      {
        type: "list",
        items: [
          "NEPRA Schedules II to V (2026 set) — the application form and the papers for NEPRA's concurrence where your system needs it — and the Schedule I interconnection agreement with LESCO. The forms come free from the portal, and LESCO must give you NEPRA's documents free within 2 working days if you ask.",
          "Attested CNIC copy and your last paid LESCO bill in the same name — the applicant's name and the name on the bill must match.",
          "Panel and inverter data with datasheets, a single-line diagram of the system, a site plan, and the installer's inspection certificate.",
          "A customer agreement with your installer under the AEDB rules.",
        ],
      },
      { type: "heading", level: 2, text: "Deadlines: what NEPRA gives LESCO at each step" },
      {
        type: "paragraph",
        text: "The deadlines below are working days from the Prosumer Regulations, regulations 3 and 4. They add up to about 56 working days from application to a working meter — roughly two to three months on the calendar — and real timelines are often longer.",
      },
      {
        type: "table",
        headers: ["Step", "Who acts", "Deadline"],
        rows: [
          ["Give you the forms and information on request, free", "LESCO", "2 working days"],
          ["Acknowledge the application, say if anything is missing", "LESCO", "5 working days"],
          ["Supply any missing documents", "You", "3 working days"],
          ["Initial technical review", "LESCO", "15 working days"],
          ["Sign the interconnection agreement", "Both", "7 working days"],
          ["Connection charge estimate (demand notice) issued", "LESCO", "7 working days"],
          ["Pay the demand notice", "You", "7 working days"],
          ["Install the bidirectional meter after payment", "LESCO", "15 working days"],
        ],
      },
      { type: "heading", level: 2, text: "What it costs" },
      {
        type: "paragraph",
        text: "For a system of 25 kW or less there is no NEPRA fee and no NEPRA approval step — LESCO approves the application itself. Above 25 kW, LESCO forwards the case to NEPRA for concurrence, with the Schedule III form, a Schedule V affidavit on Rs 50 stamp paper and a fee of Rs 1,000 per kW; NEPRA can decide within 7 working days. The bidirectional meter and connection cost are charged through LESCO's own estimate — the demand notice issued after the agreement is signed — so the meter price is whatever your estimate says, not a fixed published figure.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Do not pay anyone for the application forms — they are free from the portal and from LESCO. And do not trust a fixed meter price quoted by a helper site: several quote figures for the meter and a processing fee, but they disagree with each other and none of them is on an official page, so this guide does not repeat them. Your demand notice is the only authoritative price.",
      },
      { type: "heading", level: 2, text: "What you get once it is running" },
      {
        type: "paragraph",
        text: "New agreements last five years. Your imports are billed at your normal tariff and your exports are credited separately at the national average energy purchase price — NEPRA used Rs 8.13 per unit for April–June 2026, and revises the rate by notification, so check your own bill for the current figure. Because exports earn far less per unit than imports cost, the saving comes from using your own solar during the day, not from exporting it.",
      },
      {
        type: "links",
        items: [
          { label: "Net metering & solar export units on DISCO bills", href: "/guides/net-metering-solar-import-export-readings/" },
          { label: "LESCO Bill", href: "/lesco-bill/" },
          { label: "New electricity connection (ENC) guide", href: "/guides/new-electricity-connection-enc-guide/" },
          { label: "Net metering calculator", href: "/tools/net-metering-calculator/" },
          { label: "How to reduce your electricity bill", href: "/guides/how-to-reduce-electricity-bill/" },
          { label: "Help Center", href: "/help-center/" },
        ],
      },
    ],
    howTo: {
      name: "How to apply for net metering with LESCO, step by step",
      steps: [
        "Engage an AEDB-certified installer and sign a customer agreement with them before work starts. The installer must be registered on the portal — you will need their portal password to verify them in the form.",
        "Open nmp.pitc.com.pk and click “Apply For Net Billing (By Consumer)”. Your installer can apply for you with the installer button instead.",
        "Pick the case: “Convert to Net Meter” for an existing connection, “Connection Applied in ENC” for a new connection still in process, or “New Net Meter Connection”.",
        "Enter your 14-digit LESCO reference number (or the 10-digit consumer ID), choose LESCO, and click “Check Eligibility for net metering”.",
        "Verify the installer: the installer types its portal password and you click “Verify Installer”.",
        "Fill in your details in English, your system size in kW, and the feeder and tariff shown on your bill, plus your CNIC, email, two mobile numbers and two witnesses' CNICs.",
        "Add the inverter and panel details, upload the documents as JPG, JPEG or PDF, and submit. Save the tracking ID — it is how you follow the application.",
      ],
    },
    faq: [
      {
        q: "Where do I apply for net metering with LESCO?",
        a: "On PITC's net billing portal at nmp.pitc.com.pk — click “Apply For Net Billing (By Consumer)”, or let your AEDB-certified installer apply with the installer button. LESCO does not take these applications on paper at the sub-division office.",
      },
      {
        q: "Is net metering still available for new solar connections?",
        a: "Not under the old rules. Since 9 February 2026, new connections are on net billing under NEPRA's (Prosumer) Regulations, 2026. Imports are billed at your normal tariff and exports are credited separately at the national average energy purchase price — units are no longer swapped one for one.",
      },
      {
        q: "How big a solar system can I install?",
        a: "No bigger than your sanctioned load — a 5 kW load means at most a 5 kW system — and your connection must be three-phase with a sanctioned load of at least 5 kW. Solar on your distribution transformer must also stay within 80% of its rated capacity.",
      },
      {
        q: "How long does a LESCO net metering application take?",
        a: "NEPRA's deadlines add up to about 56 working days from application to a working meter — roughly two to three months — including 15 working days for the meter installation after you pay the demand notice. Real timelines are often longer.",
      },
      {
        q: "What does it cost to apply?",
        a: "For a system of 25 kW or less there is no NEPRA fee and no NEPRA approval step. Above 25 kW the NEPRA fee is Rs 1,000 per kW. The bidirectional meter and connection cost come through LESCO's own estimate (demand notice) — there is no fixed published meter price, so do not trust one quoted by a helper site.",
      },
      {
        q: "Net metering ke liye apply karne ke liye kam az kam kitne kW ka load chahiye?",
        a: "Kam az kam 5 kW ka sanctioned load chahiye, aur connection three-phase hona chahiye. Solar system aap ke sanctioned load se bara nahi ho sakta — 5 kW load par zyada se zyada 5 kW ka system lag sakta hai.",
      },
    ],
  },
  {
    path: "/guides/electricity-meter-name-change/",
    cover: "/guides/meter-name-change.svg",
    source: { label: "NEPRA Consumer Service Manual (LESCO copy)", href: "https://lesco.gov.pk/DCS/CONSUMER%20SERVICE%20MANUAL%20(CSM)%20NOV-2025.pdf" },
    crumb: "Electricity Meter Name Change",
    title: "Electricity Meter Name Change 2026 | MyBillPak",
    description:
      "Change the name on your electricity meter in Pakistan: the NEPRA rule, the documents for buyers, heirs and companies, the 10-day timeline and the cost.",
    heading: "Electricity Meter Name Change",
    intro:
      "When a house changes hands, the electricity meter should change hands too — until the name on the bill matches the new owner, the bills, the notices and the legal responsibility all stay with the old owner. The process is the same across Pakistan under NEPRA's Consumer Service Manual, and much of it can now be started online. This guide covers when a name change is needed, the documents, the steps and how long it takes.",
    published: "2026-12-06",
    modified: "2026-12-06",
    content: [
      { type: "heading", level: 2, text: "The short answer" },
      {
        type: "paragraph",
        text: "A change of name is covered by clause 2.13 of NEPRA's Consumer Service Manual. It applies when ownership changes, when the consumer dies, or when a company changes hands. Clear any arrears first, fill in the application form (Annex-I) with “Change of Name” ticked, attach ownership proof, the last paid bill and an attested CNIC copy, and submit it at your sub-division office — or start it on the ENC portal where your company offers the option. Once all requirements are met, the name should change within 10 days. The meter and the reference number stay the same; only the registered name changes.",
      },
      { type: "heading", level: 2, text: "When you need a name change — and when you do not" },
      {
        type: "list",
        items: [
          "Buying a house or plot: the buyer moves the connection into their own name — the most common case.",
          "Inheritance: the legal heirs move the connection after the owner's death, with a succession certificate from a competent court.",
          "Gift or family transfer: a parent transferring the house to a child, with a gift or transfer deed.",
          "Company change: a business connection moving to a new company name, with SECP documents and a board resolution.",
          "Tenants do not need one: if you rent, the connection stays in the owner's name. You can still register your own mobile number for bill alerts.",
        ],
      },
      {
        type: "image",
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Filling_out_a_form_%289787696074%29.jpg/960px-Filling_out_a_form_%289787696074%29.jpg",
        alt: "A clerk going over a form with a customer at a counter",
        caption: "A clerk going over a form with a customer \u2014 a meter name change starts with the application form and supporting documents. Photo: Oregon Department of Transportation, CC BY 2.0, via Wikimedia Commons.",
        width: 900,
        height: 598,
        variant: "card",
      },
      { type: "heading", level: 2, text: "Documents you need" },
      {
        type: "paragraph",
        text: "The application is made on the standard form (Annex-I), available free at your distribution company's sub-division, division and circle offices and on its website. The supporting documents depend on who you are:",
      },
      {
        type: "table",
        headers: ["Applicant", "Documents"],
        rows: [
          ["Buyer of a house or plot", "Registry or sale deed, last paid bill, attested CNIC copy, power supply contract"],
          ["Legal heirs", "Succession certificate from a competent court, ownership documents, CNICs, last paid bill"],
          ["Gift or family transfer", "Gift or transfer deed, attested CNIC copy, last paid bill, power supply contract"],
          ["Company", "Certificate of incorporation, board resolution, list of directors with CNICs, ownership proof, last paid bill"],
        ],
      },
      {
        type: "paragraph",
        text: "In every case the last bill must have nothing pending — no arrears, no installments and no deferred amounts. Some offices also ask for an undertaking on stamp paper, especially where there is a dispute or an original document is missing; the manual itself does not list an affidavit or NOC, so ask your own office what it requires rather than assuming.",
      },
      { type: "heading", level: 2, text: "How to apply: at the office" },
      {
        type: "list",
        ordered: true,
        items: [
          "Clear the bill. Pay off any arrears, installments or deferred amounts first — the last bill must have nothing pending.",
          "Get the forms. Pick up the application form (Annex-I) and the power supply contract free from your sub-division, division or circle office, or download them from your company's website.",
          "Fill in the form. Tick “Change of Name” under Purpose of application and fill in the details. The sub-division's one-window desk or customer service centre can help.",
          "Attach the documents. Ownership proof, the last paid bill, an attested CNIC copy and the power supply contract — plus the succession certificate if you are an heir.",
          "Submit and get a receipt. Hand the file in at your area's sub-division office and keep the stamped receipt.",
          "Pay the security deposit difference. A change of name updates the security deposit to current rates, after adjusting what was already paid — the office issues a demand notice for the difference, payable only through official banking channels.",
          "Check the next bill. The name should change within 10 days of meeting all requirements.",
        ],
      },
      { type: "heading", level: 2, text: "How to apply: online on the ENC portal" },
      {
        type: "paragraph",
        text: "Most distribution companies now work through the ENC portal, the same national system used for new connections — LESCO included. Open the portal, choose the Change of Name option, enter your 14-digit reference number so the system loads your connection details, fill in the new owner's details exactly as they appear on the CNIC, upload clear scans of the CNIC, the ownership proof and the contract, and submit. Note the tracking ID the portal gives you. When the demand notice is issued, pay it through a bank branch or mobile banking. If the online option is not offered for your company, the sub-division office route above is the reliable one.",
      },
      { type: "heading", level: 2, text: "What it costs and how long it takes" },
      {
        type: "paragraph",
        text: "The manual lists no separate application fee for a name change — the forms are free, and what you actually pay is the security deposit difference, updated to current rates after adjusting what the old owner already paid. For a standard single-phase home connection that difference is commonly a few thousand rupees, but the amount depends on your sanctioned load and what was already deposited, so your demand notice is the only authoritative figure. NEPRA's Consumer Service Manual says the name should change within 10 days once all requirements are complete.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Ignore anyone charging for the forms — they are free. And do not trust a flat fee quoted by a helper site: some quote a fixed Rs 500 processing fee and a 7-day timeline, but the manual lists no separate fee and gives 10 days, so this guide follows the manual and your demand notice, not the helper sites.",
      },
      { type: "heading", level: 2, text: "Two things people get wrong" },
      {
        type: "list",
        items: [
          "The reference number does not change. It belongs to the connection, not the person — the same meter keeps the same 14-digit reference number, so old bills and saved bill-payee entries keep working.",
          "A net-metering connection needs a second change. For a solar connection, the generation licence name must be changed separately too — the meter name change alone does not move the licence.",
        ],
      },
      {
        type: "links",
        items: [
          { label: "LESCO Bill", href: "/lesco-bill/" },
          { label: "New electricity connection (ENC) guide", href: "/guides/new-electricity-connection-enc-guide/" },
          { label: "Find your reference number & consumer ID", href: "/guides/find-reference-number-consumer-id/" },
          { label: "Check electricity bill by CNIC", href: "/guides/check-electricity-bill-by-cnic/" },
          { label: "Utility helplines & complaint numbers", href: "/guides/utility-helplines-complaint-numbers/" },
          { label: "Help Center", href: "/help-center/" },
        ],
      },
    ],
    howTo: {
      name: "How to apply for a meter name change at the office",
      steps: [
        "Clear the bill. Pay off any arrears, installments or deferred amounts first — the last bill must have nothing pending.",
        "Get the forms. Pick up the application form (Annex-I) and the power supply contract free from your sub-division, division or circle office, or download them from your company's website.",
        "Fill in the form. Tick “Change of Name” under Purpose of application and fill in the details. The sub-division's one-window desk or customer service centre can help.",
        "Attach the documents. Ownership proof, the last paid bill, an attested CNIC copy and the power supply contract — plus the succession certificate if you are an heir.",
        "Submit and get a receipt. Hand the file in at your area's sub-division office and keep the stamped receipt.",
        "Pay the security deposit difference. A change of name updates the security deposit to current rates, after adjusting what was already paid — the office issues a demand notice for the difference, payable only through official banking channels.",
        "Check the next bill. The name should change within 10 days of meeting all requirements.",
      ],
    },
    faq: [
      {
        q: "How do I change the name on my electricity bill in Pakistan?",
        a: "Clear any arrears, fill in the application form (Annex-I) with “Change of Name” ticked, attach ownership proof, the last paid bill, an attested CNIC copy and the power supply contract, and submit it at your sub-division office — or start it on the ENC portal where your company offers the option. The name should change within 10 days once all requirements are met.",
      },
      {
        q: "What documents are needed to transfer a meter to my name?",
        a: "The application form (Annex-I), proof of ownership such as the registry or sale deed, a copy of the last paid bill with nothing pending, an attested CNIC copy and the power supply contract. Heirs also need a succession certificate from a competent court; companies need SECP documents and a board resolution.",
      },
      {
        q: "How much does a meter name change cost?",
        a: "The manual lists no separate application fee — the forms are free. What you pay is the security deposit difference: the deposit is updated to current rates, after adjusting what was already paid, and the office issues a demand notice for the difference.",
      },
      {
        q: "How long does a name change take?",
        a: "NEPRA's Consumer Service Manual says the name should change within 10 days once all requirements are complete — documents in, arrears cleared and the security deposit difference paid.",
      },
      {
        q: "Does the reference number change when the name changes?",
        a: "No. The reference number belongs to the connection, not the person, so the same meter keeps the same 14-digit reference number. Old bills and saved bill-payee entries keep working.",
      },
      {
        q: "Meter ka naam change karne ke liye kya documents chahiye?",
        a: "Application form (Annex-I), malkiyat ka saboot jaise registry ya sale deed, aakhri paid bill, attested CNIC ki copy aur power supply contract. Waris hon to succession certificate bhi chahiye.",
      },
    ],
  },
  {
    path: "/guides/sngpl-gas-tariff-rates/",
    cover: "/guides/sngpl-gas-tariff.svg",
    source: { label: "OGRA domestic gas sale prices notification, 29 June 2025", href: "https://www.ogra.org.pk" },
    crumb: "SNGPL Gas Tariff Rates",
    title: "SNGPL Gas Tariff Rates 2026 | MyBillPak",
    description:
      "SNGPL gas tariff rates for 2026: protected and non-protected domestic slabs per MMBTU, fixed charges, meter rent, and how your gas bill is worked out.",
    heading: "SNGPL Gas Tariff Rates",
    intro:
      "Gas is not priced like electricity: your SNGPL bill charges by energy (rupees per MMBTU), in slabs set by how much gas you used, with a fixed charge on top — and the rate you pay depends on whether your home is protected or non-protected. This guide gives the full domestic tariff in force for 2026, explains the protected test, and works out a real bill so you can check your own.",
    published: "2026-12-06",
    modified: "2026-12-06",
    content: [
      { type: "heading", level: 2, text: "The short answer" },
      {
        type: "paragraph",
        text: "The domestic gas tariff in force for 2026 is the one OGRA notified on 29 June 2025, effective 1 July 2025 — the government kept the same consumer prices for 2026-27 even after OGRA lowered the companies' prescribed prices in July 2026. The same schedule applies to SNGPL (Punjab, Khyber Pakhtunkhwa and Islamabad) and to SSGC (Sindh and Balochistan). Protected homes pay Rs 200 to Rs 350 per MMBTU with a Rs 600 fixed charge; non-protected homes pay Rs 500 to Rs 4,200 per MMBTU with a Rs 1,500 or Rs 3,000 fixed charge. Meter rent is Rs 40 a month for both.",
      },
      { type: "heading", level: 2, text: "Protected or non-protected: the winter test" },
      {
        type: "paragraph",
        text: "A home is protected when its average gas use over the last four winter months — November to February — is 0.9 hm3 or less a month. One hm3 is a hundred cubic metres, so the limit is 90 cubic metres a month on average. Every other home is non-protected. The category is decided by your past winter readings, not chosen by you each month, and it is printed on your bill — so one heavy winter can move your home to non-protected rates for the following billing year, even if your use later drops. That is why winter gas use matters twice: it raises this winter's bill and it can raise next year's rates.",
      },
      { type: "heading", level: 2, text: "SNGPL gas tariff rates: protected homes" },
      {
        type: "table",
        headers: ["Monthly use", "Rate (Rs per MMBTU)"],
        rows: [
          ["Up to 0.25 hm3 (25 m3)", "200"],
          ["0.25 to 0.5 hm3 (25 to 50 m3)", "250"],
          ["0.5 to 0.6 hm3 (50 to 60 m3)", "300"],
          ["0.6 to 0.9 hm3 (60 to 90 m3)", "350"],
          ["Fixed charge", "Rs 600 a month"],
          ["Meter rent", "Rs 40 a month"],
        ],
      },
      {
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/GasStoveBurner_20220521_181829.jpg/960px-GasStoveBurner_20220521_181829.jpg",
        alt: "A gas stove burner with a blue flame",
        caption: "A lit gas stove burner. Photo: Ka23 13, CC BY-SA 4.0, via Wikimedia Commons.",
        width: 900,
        height: 506,
        variant: "wide",
      },
      { type: "heading", level: 2, text: "Domestic gas tariff: non-protected homes" },
      {
        type: "table",
        headers: ["Monthly use", "Rate (Rs per MMBTU)"],
        rows: [
          ["Up to 0.25 hm3 (25 m3)", "500"],
          ["0.25 to 0.6 hm3 (25 to 60 m3)", "850"],
          ["0.6 to 1 hm3 (60 to 100 m3)", "1,250"],
          ["1 to 1.5 hm3 (100 to 150 m3)", "1,450"],
          ["1.5 to 2 hm3 (150 to 200 m3)", "1,900"],
          ["2 to 3 hm3 (200 to 300 m3)", "3,300"],
          ["3 to 4 hm3 (300 to 400 m3)", "3,800"],
          ["Above 4 hm3 (400 m3)", "4,200"],
          ["Fixed charge", "Rs 1,500 a month up to 1.5 hm3; Rs 3,000 above 1.5 hm3"],
          ["Meter rent", "Rs 40 a month"],
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "One preceding slab benefit: the gas up to the previous slab's limit is charged at that slab's rate, and only the rest at your own slab's rate. The exception is use above 4 hm3, where all the gas is charged at Rs 4,200 per MMBTU.",
      },
      { type: "heading", level: 2, text: "How the bill is worked out: hm3, MMBTU and GCV" },
      {
        type: "paragraph",
        text: "Your meter measures cubic metres. Divide by 100 to get hm3 — the unit the slabs are defined in. The price, though, is per MMBTU (million British thermal units) of energy, so the volume is converted using the gas calorific value (GCV) printed on your bill: MMBTU equals cubic metres divided by 28.17385, times GCV, divided by 1,000. Then the gas charge, the fixed charge and the meter rent are added, and GST is applied — GST on gas bills is 18%.",
      },
      { type: "heading", level: 2, text: "Worked example: a non-protected home using 1 hm3" },
      {
        type: "paragraph",
        text: "Take a non-protected home that used 100 cubic metres (1 hm3) in the month, with a GCV of 942 — an example value; your own bill prints your GCV. The energy is 100 divided by 28.17385, times 942, divided by 1,000: about 3.34 MMBTU. The month falls in the 0.6 to 1 hm3 slab at Rs 1,250 per MMBTU, with the one preceding slab benefit: the first 0.6 hm3 (about 2.01 MMBTU) at Rs 850, and the remaining 0.4 hm3 (about 1.34 MMBTU) at Rs 1,250. That is about Rs 1,705 plus about Rs 1,672 — a gas charge of about Rs 3,377. Add the Rs 1,500 fixed charge and Rs 40 meter rent: about Rs 4,917 before GST, or about Rs 5,802 once 18% GST is added.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Watch the fixed charge: SNGPL's own bill-calculation page still shows the older fixed charges (Rs 400 protected, Rs 1,000 and Rs 2,000 non-protected). The 29 June 2025 OGRA notification raised them to Rs 600, Rs 1,500 and Rs 3,000, and three independent tariff guides agree on the new figures. If a page shows the old numbers, it predates the notification — your own bill is the final word.",
      },
      { type: "heading", level: 2, text: "Why winter gas bills jump" },
      {
        type: "paragraph",
        text: "Gas use in winter is dominated by heating water and rooms, and the slabs climb steeply: a non-protected home crossing from 1.5 to 2 hm3 moves from Rs 1,450 to Rs 1,900 per MMBTU, and crossing 2 hm3 jumps to Rs 3,300. On top of the bigger bill, heavy winter use can push the November-to-February average above 0.9 hm3 and cost the home its protected status for the next year. Keeping winter use down protects both this month's bill and next year's rates.",
      },
      { type: "heading", level: 2, text: "Where to check your own rates" },
      {
        type: "paragraph",
        text: "Your own bill is the final word: it prints your category (protected or non-protected), your hm3 use, the GCV, the slab rate applied and the fixed charge. Rates are revised by OGRA notification — normally around July — so if a new notification appears, the tables above are what changes. SNGPL's helpline is 1199.",
      },
      {
        type: "links",
        items: [
          { label: "SNGPL Bill", href: "/sngpl-bill/" },
          { label: "SNGPL & SSGC duplicate gas bill", href: "/guides/sngpl-ssgc-duplicate-gas-bill/" },
          { label: "Winter electricity bill tips", href: "/guides/winter-electricity-bill-tips/" },
          { label: "How to reduce your electricity bill", href: "/guides/how-to-reduce-electricity-bill/" },
          { label: "Utility helplines & complaint numbers", href: "/guides/utility-helplines-complaint-numbers/" },
          { label: "Help Center", href: "/help-center/" },
        ],
      },
    ],
    faq: [
      {
        q: "What are the SNGPL gas tariff rates for 2026?",
        a: "The OGRA-notified domestic rates effective 1 July 2025, kept unchanged for 2026-27: protected homes pay Rs 200 to Rs 350 per MMBTU with a Rs 600 fixed charge, and non-protected homes pay Rs 500 to Rs 4,200 per MMBTU with a Rs 1,500 fixed charge up to 1.5 hm3 and Rs 3,000 above it. Meter rent is Rs 40 a month. The same schedule applies to SNGPL and SSGC.",
      },
      {
        q: "What is a protected gas consumer?",
        a: "A domestic consumer whose average gas use over the last four winter months, November to February, is 0.9 hm3 (90 cubic metres) a month or less. Protected homes get the four lower slabs and the Rs 600 fixed charge; everyone else is non-protected.",
      },
      {
        q: "What is 1 hm3 of gas?",
        a: "One hm3 is a hundred cubic metres — the unit the gas slabs are defined in. Divide the cubic metres on your meter by 100 to get hm3. The price is per MMBTU of energy, converted from volume using the GCV printed on your bill.",
      },
      {
        q: "Why is my winter gas bill so high?",
        a: "Winter use climbs into the steep upper slabs — a non-protected home pays Rs 1,900 per MMBTU at 1.5 to 2 hm3 and Rs 3,300 above 2 hm3 — and heavy winter use can also push your November-to-February average above 0.9 hm3, costing protected status for the next year.",
      },
      {
        q: "Do SNGPL and SSGC charge the same gas rates?",
        a: "Yes. Both companies bill homes on the same OGRA-notified domestic schedule — the same slabs, the same fixed charges and the same Rs 40 meter rent.",
      },
      {
        q: "SNGPL gas tariff kitne ka hai?",
        a: "Protected gharon ke liye Rs 200 se Rs 350 per MMBTU aur Rs 600 fixed charge; non-protected ke liye Rs 500 se Rs 4,200 per MMBTU aur Rs 1,500 ya Rs 3,000 fixed charge. Meter rent Rs 40 mahina hai. Yeh rates 1 July 2025 se lagu hain aur 2026-27 ke liye wahi hain.",
      },
    ],
  },
  {
    path: "/guides/check-electricity-bill-from-abroad/",
    cover: "/guides/check-bill-abroad.svg",
    source: { label: "State Bank of Pakistan — Roshan Digital Account", href: "https://www.sbp.org.pk" },
    crumb: "Check Bill from Abroad",
    title: "Check Electricity Bill from Abroad 2026 | MyBillPak",
    description:
      "Check an electricity bill from abroad: why the official portal blocks overseas users, how to check it anyway, and how to pay it from outside Pakistan.",
    heading: "How to Check Your Electricity Bill from Abroad",
    intro:
      "Overseas Pakistanis run into the same wall every month: the house back home has a bill, but the official portal will not open from outside Pakistan. The bill itself is not the problem — it is the same 14-digit reference number and the same portal. This guide explains why the official site blocks you, how to check the bill anyway, and how to pay it from abroad before the due date.",
    published: "2026-12-06",
    modified: "2026-12-06",
    content: [
      { type: "heading", level: 2, text: "The short answer" },
      {
        type: "paragraph",
        text: "Yes, you can check a Pakistani electricity bill from abroad — but not always on the official portal itself, which overseas users report as inaccessible from outside Pakistan, likely because of regional IP restrictions. The workaround is a checker whose server fetches the bill from inside Pakistan: MyBillPak's checker works that way, so it opens from abroad with the same 14-digit reference number and the same 6-character security code. Once you have the bill, you can pay it from abroad through a Roshan Digital Account, a Pakistani bank app, or a relative in Pakistan.",
      },
      { type: "heading", level: 2, text: "Why the official portal does not open abroad" },
      {
        type: "paragraph",
        text: "PITC's official bill site, which holds every DISCO bill, is reported as geo-blocked for international users — overseas Pakistanis find it does not load from the UAE, the UK, the USA, Canada, Saudi Arabia or Australia. The block is on the portal's side, not on your connection: the same reference number works fine from inside Pakistan. Independent checkers get around it by fetching the bill from a server inside Pakistan and showing it to you — that is what MyBillPak's checker does, through its own bill-fetching service, and why it works from abroad where the official portal does not.",
      },
      {
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Airplane_wing_sky_and_clouds.jpg/960px-Airplane_wing_sky_and_clouds.jpg",
        alt: "An aeroplane wing seen from a window above clouds",
        caption: "An aeroplane wing above the clouds. Photo: Tobias1984, CC BY-SA 3.0, via Wikimedia Commons.",
        width: 900,
        height: 675,
        variant: "wide",
      },
      { type: "heading", level: 2, text: "Check the bill from abroad, step by step" },
      {
        type: "list",
        ordered: true,
        items: [
          "Get the 14-digit reference number. It never changes for a connection, so one old bill is enough — ask family at home to photograph the top of any old bill, or find the number in a saved bill-payee entry in your bank or wallet app, or on a past payment receipt.",
          "Open the checker for your company on MyBillPak — LESCO, MEPCO, IESCO, FESCO, GEPCO, PESCO, HESCO, HAZECO, SEPCO, QESCO or TESCO — and enter the 14 digits, with no spaces, dashes or letters.",
          "Type the 6-character security code shown, and your real bill appears: amount, due date and units, straight from the official PITC system.",
          "Download the PDF or save the bill, and save the reference number in your phone so next month is a single tap.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "If you have no old bill at all, ask family at home to read the number off any bill, or call helpline 118 with the CNIC and address and ask. There is no way to look a bill up by CNIC, name or phone number — the portal only takes the reference number or the consumer ID.",
      },
      { type: "heading", level: 2, text: "Other bills from abroad" },
      {
        type: "list",
        items: [
          "K-Electric (Karachi): use the 13-digit account number on the KE bill — no Pakistani SIM or physical presence is needed to check it.",
          "SNGPL gas: the 11-digit consumer number from any old gas bill opens the bill on the SNGPL portal.",
          "SSGC gas: the 10-digit customer number on the SSGC bill.",
          "Water, PTCL and cellular postpaid: the consumer or account number printed on that bill — the same number you would use in Pakistan.",
        ],
      },
      { type: "heading", level: 2, text: "How to pay the bill from abroad" },
      {
        type: "paragraph",
        text: "Checking is the easy half; paying needs a Pakistani payment route, because foreign cards do not pay a DISCO bill directly. The realistic options are:",
      },
      {
        type: "table",
        headers: ["Way to pay", "Works from abroad?", "What you need"],
        rows: [
          ["Roshan Digital Account (RDA)", "Yes — made for non-resident Pakistanis", "An RDA funded with money sent from abroad; SBP told RDA banks to offer utility and 1BILL payments in their apps"],
          ["Pakistani bank app or internet banking", "Yes, if the bank's security codes can reach you abroad", "A Pakistani account with digital banking"],
          ["A relative in Pakistan", "Yes — the most common route", "Their bank account or wallet, and your reference number"],
          ["JazzCash or Easypaisa", "Check before relying on it", "Easypaisa says its accounts operate only in Pakistan; JazzCash does not say"],
        ],
      },
      {
        type: "paragraph",
        text: "In every case you need the same three things: the bill's reference or consumer number, the company name, and the amount due before the due date. Pay through the bill-payments or 1BILL section of the bank app, check the amount the app shows against your bill, and save the receipt with the transaction ID. Raast only transfers money within Pakistan, to a person — it does not pay a bill — so it helps only as a way to get money to someone in Pakistan who pays for you.",
      },
      { type: "heading", level: 2, text: "Mind the due date and the time zone" },
      {
        type: "paragraph",
        text: "The due date on the bill is in Pakistan time, and a late payment adds a surcharge — so check the bill as soon as it is issued rather than waiting for the paper copy to reach the house. Bills are usually issued a few days after the meter reading date printed on the previous bill, so that date tells you when to start checking. If the bill is already past due when you check it, pay the amount shown including the surcharge rather than the original amount.",
      },
      {
        type: "links",
        items: [
          { label: "LESCO Bill", href: "/lesco-bill/" },
          { label: "K-Electric Bill", href: "/k-electric-bill/" },
          { label: "SNGPL Bill", href: "/sngpl-bill/" },
          { label: "How to check your electricity bill online", href: "/guides/check-electricity-bill-online-pakistan/" },
          { label: "Check electricity bill by CNIC", href: "/guides/check-electricity-bill-by-cnic/" },
          { label: "Duplicate electricity bill download", href: "/guides/duplicate-electricity-bill-download/" },
          { label: "Help Center", href: "/help-center/" },
        ],
      },
    ],
    howTo: {
      name: "Check the bill from abroad, step by step",
      steps: [
        "Get the 14-digit reference number. It never changes for a connection, so one old bill is enough — ask family at home to photograph the top of any old bill, or find the number in a saved bill-payee entry in your bank or wallet app, or on a past payment receipt.",
        "Open the checker for your company on MyBillPak — LESCO, MEPCO, IESCO, FESCO, GEPCO, PESCO, HESCO, HAZECO, SEPCO, QESCO or TESCO — and enter the 14 digits, with no spaces, dashes or letters.",
        "Type the 6-character security code shown, and your real bill appears: amount, due date and units, straight from the official PITC system.",
        "Download the PDF or save the bill, and save the reference number in your phone so next month is a single tap.",
      ],
    },
    faq: [
      {
        q: "Can I check my electricity bill from abroad?",
        a: "Yes. The official PITC portal is reported as blocked outside Pakistan, but a checker whose server fetches the bill from inside Pakistan works from abroad — MyBillPak's checker works that way. You need the same 14-digit reference number and the 6-character security code.",
      },
      {
        q: "Why does the official LESCO bill portal not open outside Pakistan?",
        a: "Overseas users report that PITC's official bill site is inaccessible from outside Pakistan, likely because of regional IP restrictions. The block is on the portal's side — the same reference number works fine from inside Pakistan.",
      },
      {
        q: "What do I need to check a bill from abroad?",
        a: "Only the 14-digit reference number from any old bill — it never changes for a connection — plus the 6-character security code shown when you check. There is no lookup by CNIC, name or phone number.",
      },
      {
        q: "How can I pay a Pakistani electricity bill from abroad?",
        a: "Through a Roshan Digital Account — SBP told RDA banks to offer utility and 1BILL payments in their apps — or a Pakistani bank app with digital banking, or a relative in Pakistan who pays from their account or wallet. You need the reference number, the company name and the amount due before the due date.",
      },
      {
        q: "Can I pay with JazzCash or Easypaisa from abroad?",
        a: "Check before relying on it. Easypaisa says its accounts operate only in Pakistan; JazzCash does not say. A Roshan Digital Account or a Pakistani bank app is the reliable route from abroad.",
      },
      {
        q: "Bahir mulk se bijli ka bill kaise check karein?",
        a: "Purane bill se 14-digit reference number lein — yeh kabhi nahi badalta — aur MyBillPak par apni company ka checker kholein. Official PITC portal bahir mulk se aksar nahi khulta, lekin MyBillPak ka checker Pakistan ke andar se bill fetch karta hai, is liye bahir se bhi chal jata hai.",
      },
    ],
  },
  {
    path: "/guides/how-to-reduce-electricity-bill/",
    cover: "/guides/reduce-bill.svg",
    source: { label: "NEPRA uniform tariff S.R.O. 279(I)/2026", href: "https://www.nepra.org.pk" },
    crumb: "Reduce Electricity Bill",
    title: "How to Reduce Electricity Bill 2026 | MyBillPak",
    description:
      "How to reduce your electricity bill in Pakistan: protect your 200-unit status, cut the heaviest appliances, and shift load off-peak — with worked numbers.",
    heading: "How to Reduce Your Electricity Bill",
    intro:
      "Most advice about cutting your electricity bill is vague — “use less” — and most of it misses the one thing that matters most in Pakistan: the slab you land in. Your bill is decided by three things only: how many units you used, whether you kept protected status, and (on a time-of-use meter) when you used them. This guide works through each one with real numbers from the February 2026 tariff, so you can see which change is actually worth making.",
    published: "2026-12-06",
    modified: "2026-12-06",
    content: [
      { type: "heading", level: 2, text: "How to reduce your electricity bill: three levers, in order" },
      {
        type: "list",
        ordered: true,
        items: [
          "Stay at or below 200 units in every month. That keeps protected status — the cheapest rates — and one month over 200 breaks it for the next six months.",
          "Cut the heaviest appliances first. A heater and a geyser can add more units than everything else in the house combined.",
          "If you are on a time-of-use meter (sanctioned load 5 kW or more), move heavy loads out of the four peak hours — each shifted unit saves Rs 12.32.",
        ],
      },
      { type: "heading", level: 2, text: "Lever 1: protected status is worth more than any gadget" },
      {
        type: "paragraph",
        text: "A protected home is one that used 200 units or less in each of the previous six months. Protected homes pay Rs 10.54 a unit for the first 100 units and Rs 13.01 above that, with the previous-slab benefit; unprotected homes pay every unit at the slab rate of the month's total — Rs 22.44 up to 100 units, Rs 28.91 up to 200, Rs 33.10 up to 300. Worked out with the same method as this site's bill estimator (1 kW load, fuel adjustment Rs 2.86, quarterly adjustment Rs 1.1948, no duty, filer), 200 units protected costs Rs 4,191 — and 201 units unprotected costs Rs 9,991. One extra unit, in the wrong month, can nearly triple the bill.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "The test looks at each of the previous six months one by one, not at an average — and a heavy month stays inside your six-month window until it rolls out. So the month to protect is the one before the heavy season, not the heavy month itself: keep the months before winter and before summer under 200, and the expensive months hurt less.",
      },
      { type: "heading", level: 2, text: "Lever 2: find your heaviest appliances" },
      {
        type: "paragraph",
        text: "One unit is 1,000 watts running for one hour, so an appliance's monthly units are its watts times the hours it runs each day times 30, divided by 1,000. The watts below are typical rating-plate figures from K-Electric's energy consumption calculator — check your own appliance's plate for the exact figure.",
      },
      {
        type: "table",
        headers: ["Appliance", "Typical watts", "Units in a month"],
        rows: [
          ["Electric room heater (1,500 W)", "1,500", "4 hours a day: 180 units"],
          ["Electric geyser (2,000 W)", "2,000", "2 hours a day: 120 units"],
          ["Inverter AC 1.5 ton", "1,000–1,200", "8 hours a day: 240–288 units"],
          ["Non-inverter AC 1.5 ton", "1,800–2,000", "8 hours a day: 432–480 units"],
          ["Water pump / motor 1 HP", "750", "1 hour a day: 22 units"],
          ["Electric iron", "1,020", "Half an hour a day: 15 units"],
          ["Electric kettle", "1,500", "12 minutes a day: 9 units"],
        ],
      },
      {
        type: "paragraph",
        text: "Read the table from the top: a single 1,500-watt heater running four hours an evening adds 180 units a month — enough on its own to push a home over the 200-unit line. A 2,000-watt geyser left on two hours a day adds 120. The kettle, the iron and the pump are small by comparison, however often you use them.",
      },
      {
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Light_bulb_glowing_and_additional_lights_in_a_blurry_background._Bokeh_effect_-_Flickr_-_Ivan_Radic.jpg/960px-Light_bulb_glowing_and_additional_lights_in_a_blurry_background._Bokeh_effect_-_Flickr_-_Ivan_Radic.jpg",
        alt: "A glowing light bulb with blurred lights behind it",
        caption: "A glowing light bulb. Photo: Ivan Radic, CC BY 2.0, via Wikimedia Commons.",
        width: 900,
        height: 599,
        variant: "wide",
      },
      { type: "heading", level: 2, text: "What to actually change" },
      {
        type: "list",
        items: [
          "Heat one room, not the house. A heater in the room you are sitting in, switched off when you leave it, is the single biggest saving in winter — 180 units a month becomes 90 if you halve the hours.",
          "Put the geyser on a timer. Heat it for an hour before bathing time and switch it off after; a full geyser stays hot for hours, and two hours a day is already 120 units.",
          "Run the AC at 26°C and pre-cool before peak hours. Every degree lower adds load, and on a time-of-use meter the evening hours cost the most.",
          "Run the washing machine, water pump and iron outside the peak window if you are on a time-of-use meter — these are the biggest movable loads in most homes.",
          "Switch things off at the socket. Standby load is small per device, but it runs 24 hours a day — and unlike the heater, it is pure waste.",
          "Check the meter weekly. Save a reading in the meter tracker and compare it with last month: a home heading for 210 units can still be pulled back under 200 in the last week, and that is worth more than any saving after the reading date.",
        ],
      },
      { type: "heading", level: 2, text: "Lever 3: shift load off-peak (time-of-use homes only)" },
      {
        type: "paragraph",
        text: "Peak hours change your bill only if you have a time-of-use (ToU) meter — homes with a sanctioned load of 5 kW or more, on tariff A-1(b). For them a residential unit costs Rs 46.85 in the four peak hours and Rs 34.53 off-peak, a difference of Rs 12.32 per unit. Shifting 5 units a day out of the peak window saves about Rs 1,850 a month — 150 units times Rs 12.32 — without using one unit less. Homes below 5 kW pay the single-rate tariff A-1(a): for them the time of day makes no difference, and only the month's total units matter.",
      },
      { type: "heading", level: 2, text: "Solar: use it yourself, do not export it" },
      {
        type: "paragraph",
        text: "If you have rooftop solar on a new net billing agreement, your exports are credited at Rs 8.13 a unit by default — far less than the Rs 22 to Rs 47 a unit your imports cost. The saving comes from using your own solar during the day: every unit you use yourself is a unit you do not buy at the full tariff. Run the washing machine, the pump and the iron in the sunny hours, and the panels pay for themselves far faster than they do by exporting.",
      },
      {
        type: "callout",
        tone: "info",
        text: "No gadget on the market cuts your bill by itself. Anything sold as a “power saver” that plugs into a socket does not change what your meter records — the meter counts real units, and only using fewer units, or using them at a cheaper time, changes the bill.",
      },
      {
        type: "links",
        items: [
          { label: "Protected vs unprotected electricity slabs", href: "/guides/protected-vs-unprotected-electricity-slabs/" },
          { label: "WAPDA peak hours schedule", href: "/guides/wapda-peak-hours-schedule/" },
          { label: "Winter electricity bill tips", href: "/guides/winter-electricity-bill-tips/" },
          { label: "Electricity bill & slab estimator", href: "/tools/electricity-bill-calculator/" },
          { label: "Net metering & solar export units", href: "/guides/net-metering-solar-import-export-readings/" },
          { label: "Meter reading tracker", href: "/tools/meter-reading-tracker/" },
          { label: "Help Center", href: "/help-center/" },
        ],
      },
    ],
    howTo: {
      name: "How to reduce your electricity bill: three levers, in order",
      steps: [
        "Stay at or below 200 units in every month. That keeps protected status — the cheapest rates — and one month over 200 breaks it for the next six months.",
        "Cut the heaviest appliances first. A heater and a geyser can add more units than everything else in the house combined.",
        "If you are on a time-of-use meter (sanctioned load 5 kW or more), move heavy loads out of the four peak hours — each shifted unit saves Rs 12.32.",
      ],
    },
    faq: [
      {
        q: "What is the best way to reduce my electricity bill in Pakistan?",
        a: "Stay at or below 200 units in every month to keep protected status — one month over 200 can nearly triple the bill, from Rs 4,191 for 200 protected units to Rs 9,991 for 201 unprotected units. Then cut the heaviest appliances: a 1,500-watt heater adds 180 units a month at four hours a day, and a 2,000-watt geyser adds 120 at two hours a day.",
      },
      {
        q: "How many units does a room heater use in a month?",
        a: "A 1,500-watt heater uses 1.5 units an hour, so four hours an evening is 180 units a month — enough on its own to push a home over the 200-unit protected line. A 1,000-watt heater uses 1 unit an hour, or 120 units a month at four hours a day.",
      },
      {
        q: "Does using appliances at night save money?",
        a: "Only on a time-of-use meter — homes with a sanctioned load of 5 kW or more, on tariff A-1(b). For them a peak unit costs Rs 46.85 and an off-peak unit Rs 34.53, so shifting load out of the four peak hours saves Rs 12.32 a unit. Homes below 5 kW pay the single rate whatever time they use electricity.",
      },
      {
        q: "Will solar panels reduce my bill?",
        a: "Yes, mainly by replacing grid units you use during the day — every unit you use yourself is a unit you do not buy at the full tariff. On a new net billing agreement your exports are only credited at Rs 8.13 a unit by default, so exporting earns far less than self-use saves.",
      },
      {
        q: "Do power saver devices reduce the electricity bill?",
        a: "No. A plug-in “power saver” does not change what your meter records — the meter counts real units. Only using fewer units, or using them at a cheaper time on a time-of-use meter, changes the bill.",
      },
      {
        q: "Bijli ka bill kam karne ka sab se asaan tarika kya hai?",
        a: "Har mahine 200 units se neeche rahein — is se protected status bachta hai aur bill aadha reh jata hai. Phir heater aur geyser ka istemal kam karein: 1,500 watt ka heater roz 4 ghante chalane se mahine ke 180 units ban jate hain.",
      },
    ],
  },
  {
    path: "/guides/winter-electricity-bill-tips/",
    cover: "/guides/winter-bill-tips.svg",
    source: { label: "NEPRA schedule of tariff", href: "https://www.nepra.org.pk" },
    crumb: "Winter Electricity Bill Tips",
    title: "Winter Electricity Bill Tips 2026 | MyBillPak",
    description:
      "Why winter electricity bills rise in Pakistan and how to keep them down: heater and geyser load, the 200-unit protected line, and winter peak hours.",
    heading: "Winter Electricity Bill Tips",
    intro:
      "Winter bills surprise people twice: first when the bill arrives, and again when the next six months' bills come in at unprotected rates. The cause is simple — heaters and geysers are the heaviest loads in the house, and winter is when they run longest. This guide shows where the winter units come from, how to keep them under control, and how one cold month can cost you protected status for half a year.",
    published: "2026-12-06",
    modified: "2026-12-06",
    content: [
      { type: "heading", level: 2, text: "Why winter bills are high" },
      {
        type: "paragraph",
        text: "In summer the air conditioner is the heavy load; in winter it is the heater and the geyser. A 1,500-watt room heater uses 1.5 units an hour, so four hours an evening is 180 units a month. A 2,000-watt electric geyser uses 2 units an hour while heating, so two hours a day is 120 units a month. Together they add up to 300 units — more than the whole rest of the house — and they arrive in exactly the months when daylight is shortest and evenings are longest.",
      },
      {
        type: "table",
        headers: ["Winter appliance", "Typical watts", "Units in a month"],
        rows: [
          ["Electric room heater (1,500 W)", "1,500", "4 hours a day: 180 units"],
          ["Electric room heater (1,000 W)", "1,000", "4 hours a day: 120 units"],
          ["Electric geyser (2,000 W)", "2,000", "2 hours a day: 120 units"],
          ["Electric geyser (1,500 W)", "1,500", "2 hours a day: 90 units"],
          ["Inverter AC on heat mode (1.5 ton)", "1,000–1,200", "6 hours a day: 180–216 units"],
        ],
      },
      { type: "heading", level: 2, text: "The real cost: one winter month can break protected status" },
      {
        type: "paragraph",
        text: "A protected home pays Rs 10.54 a unit for the first 100 units and Rs 13.01 above that; an unprotected home pays every unit at the slab rate of the month's total. Worked out with the same method as this site's bill estimator, 200 units protected costs Rs 4,191 — and 201 units unprotected costs Rs 9,991. The danger is the six-month rule: protected status needs 200 units or less in each of the previous six months, and a heavy month stays inside that window until it rolls out. So a January of 260 units does not just make January expensive — it makes the next five months expensive too, because every one of them is judged against a window that still contains January.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Protect the months before winter, not just winter itself. If October and November stay under 200 units, a heavy December still costs you one expensive month; if October was already over 200, December's bill arrives with protected status already gone.",
      },
      {
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Electric_Ceramic_Space_Heater_%2832569563908%29.jpg/960px-Electric_Ceramic_Space_Heater_%2832569563908%29.jpg",
        alt: "A small ceramic electric space heater",
        caption: "A ceramic electric space heater. Photo: Tony Webster, CC BY 2.0, via Wikimedia Commons.",
        width: 900,
        height: 600,
        variant: "card",
      },
      { type: "heading", level: 2, text: "Winter peak hours: 5 to 9 PM" },
      {
        type: "paragraph",
        text: "From December to February, peak hours for all government distribution companies are 5 to 9 in the evening — the four hours when winter heating load is at its highest. K-Electric in Karachi uses 6 to 10 PM from November to March. Peak hours change your bill only if you have a time-of-use meter (sanctioned load 5 kW or more, tariff A-1(b)): for those homes a peak unit costs Rs 46.85 against Rs 34.53 off-peak, a difference of Rs 12.32 a unit. Homes below 5 kW pay the single rate whatever time they use electricity — for them the total units are all that matters.",
      },
      {
        type: "list",
        items: [
          "Heat the geyser before 5 PM and switch it off during the peak window — a full geyser stays hot for hours.",
          "Warm the room before the peak window starts, then run the heater on a lower setting during it.",
          "Run the washing machine and water pump in the morning or after 9 PM, not in the evening peak.",
        ],
      },
      { type: "heading", level: 2, text: "Seven ways to keep the winter bill down" },
      {
        type: "list",
        ordered: true,
        items: [
          "Heat one room, not the house. Close the doors, heat the room you are sitting in, and switch the heater off when you leave it — halving the hours halves the 180 units.",
          "Put the geyser on a timer. One hour before each bathing time is enough; a geyser left on all day heats water nobody uses.",
          "Use gas for water heating if you have it. A gas geyser heats the same water without touching your electricity units — and keeps you under the 200-unit line.",
          "Seal the draughts. A towel under the door and closed curtains at night keep the heat you have already paid for inside the room.",
          "Wear the winter indoors. An extra layer is free; an extra hour of heater is 1.5 units.",
          "Check the meter every week. Save a reading in the meter tracker and compare it with last month — a home heading for 210 units can still be pulled back under 200 in the last week.",
          "Do not run everything the moment peak ends. The saving is the same whenever you use the unit in off-peak hours — there is no rush at 9 PM.",
        ],
      },
      { type: "heading", level: 2, text: "Winter gas matters too" },
      {
        type: "paragraph",
        text: "Gas has its own winter trap: a home is protected for gas only when its average use over the last four winter months — November to February — is 0.9 hm3 (90 cubic metres) a month or less. Heavy gas heating this winter can move your home to non-protected gas rates for the following year, where the top slabs reach Rs 4,200 per MMBTU. The same discipline applies on both bills: the winter months set next year's rates.",
      },
      {
        type: "links",
        items: [
          { label: "WAPDA peak hours schedule", href: "/guides/wapda-peak-hours-schedule/" },
          { label: "How to reduce your electricity bill", href: "/guides/how-to-reduce-electricity-bill/" },
          { label: "Protected vs unprotected electricity slabs", href: "/guides/protected-vs-unprotected-electricity-slabs/" },
          { label: "SNGPL gas tariff rates", href: "/guides/sngpl-gas-tariff-rates/" },
          { label: "Electricity bill & slab estimator", href: "/tools/electricity-bill-calculator/" },
          { label: "Meter reading tracker", href: "/tools/meter-reading-tracker/" },
          { label: "Help Center", href: "/help-center/" },
        ],
      },
    ],
    faq: [
      {
        q: "Why is my electricity bill so high in winter?",
        a: "Heaters and geysers are the heaviest loads in the house: a 1,500-watt heater adds 180 units a month at four hours an evening, and a 2,000-watt geyser adds 120 at two hours a day. Together they can add 300 units — more than the rest of the house — and push the month over the 200-unit protected line.",
      },
      {
        q: "What are the peak hours in winter?",
        a: "From December to February, peak is 5 to 9 PM for all government distribution companies, and 6 to 10 PM for K-Electric in Karachi. Peak hours only change the bill on a time-of-use meter (sanctioned load 5 kW or more); homes below 5 kW pay the single rate at any time of day.",
      },
      {
        q: "Can one winter month make my bills expensive for months?",
        a: "Yes. Protected status needs 200 units or less in each of the previous six months, and a heavy month stays inside that window until it rolls out. A January of 260 units makes the next five months unprotected too — 201 unprotected units cost Rs 9,991 against Rs 4,191 for 200 protected units.",
      },
      {
        q: "Is it cheaper to heat water with gas or electricity in winter?",
        a: "For the electricity bill, gas is cheaper in units — a gas geyser adds no electricity units at all, which helps keep you under the 200-unit line. But watch the gas bill too: heavy winter gas use can push your November-to-February average above 0.9 hm3 and cost protected gas status for the next year.",
      },
      {
        q: "How can I reduce my heater's electricity use?",
        a: "Heat one room with the doors closed, switch the heater off when you leave the room, and warm the room before the 5 PM peak window starts. Halving four hours a day to two cuts a 1,500-watt heater from 180 units a month to 90.",
      },
      {
        q: "Sardiyon mein bijli ka bill zyada kyun aata hai?",
        a: "Heater aur geyser ghar ke sab se bhari load hain: 1,500 watt ka heater roz 4 ghante chale to mahine ke 180 units, aur 2,000 watt ka geyser roz 2 ghante chale to 120 units. Yeh dono mil kar bill ko 200 units se upar le jate hain aur protected status khatam ho jata hai.",
      },
    ],
  },
  {
    path: "/guides/bijli-ka-bill-check-karne-ka-tarika/",
    cover: "/guides/bijli-ka-bill-roman-urdu.svg",
    source: { label: "PITC official bill portal", href: "https://bill.pitc.com.pk" },
    crumb: "Bijli Ka Bill Check Karne Ka Tarika",
    title: "Bijli Ka Bill Check Karne Ka Tarika | MyBillPak",
    description:
      "Bijli ka bill check karne ka tarika: 14-digit reference number se LESCO, MEPCO, IESCO aur tamam DISCOs ka bill check karein, free aur bina login ke.",
    heading: "Bijli Ka Bill Check Karne Ka Tarika",
    intro:
      "Bijli ka bill check karna bohat asaan hai: purane bill se 14-digit reference number lein, apni company ka checker kholein, 6 characters ka security code likhein, aur aap ka asli bill — raqam, due date aur units — foran screen par aa jayega. Yeh free hai, is ke liye koi account ya login nahi chahiye, aur yeh tamam 11 DISCOs ke liye kaam karta hai.",
    published: "2026-12-06",
    modified: "2026-12-06",
    content: [
      { type: "heading", level: 2, text: "Mukhtasar jawab: bill 1 minute mein check karein" },
      {
        type: "paragraph",
        text: "Aap ko sirf aik number chahiye: 14-digit reference number, jo har purane bill ke upar likha hota hai aur kabhi nahi badalta. MyBillPak par apni bijli company chunein — LESCO, MEPCO, IESCO, FESCO, GEPCO, PESCO, HESCO, HAZECO, SEPCO, QESCO ya TESCO — reference number likhein, security code likhein, aur bill dekh lein. Koi app download karne ki zaroorat nahi, koi paisa nahi, aur koi login nahi.",
      },
      { type: "heading", level: 2, text: "Reference number kahan se milega?" },
      {
        type: "list",
        items: [
          "Purana bill dekhein: reference number bill ke upar wale box mein pehli line par likha hota hai — 14 digits, baghair kisi space ya dash ke.",
          "Consumer ID bhi wahin hota hai: reference number ke neeche 10-digit consumer ID likha hota hai, is se bhi bill khul jata hai.",
          "Bank ya wallet ki purani receipt dekhein: JazzCash, Easypaisa ya bank ki payment receipt par bhi reference number likha hota hai.",
          "Agar purane bill gum ho gaye hon to sub-division office ya customer service centre CNIC aur pata le kar jayein — wahan se duplicate bill mil jata hai.",
          "Helpline 118 par call kar ke CNIC aur pata bata kar number pooch sakte hain.",
        ],
      },
      {
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Rural_power_lines_-_geograph.org.uk_-_7221213.jpg/960px-Rural_power_lines_-_geograph.org.uk_-_7221213.jpg",
        alt: "Wooden poles carrying power lines across green fields",
        caption: "Power lines in the countryside in England. Photo: Jeff Gogarty, CC BY-SA 2.0, via Wikimedia Commons.",
        width: 900,
        height: 675,
        variant: "card",
      },
      { type: "heading", level: 2, text: "Bill check karne ke steps" },
      {
        type: "list",
        ordered: true,
        items: [
          "Apni company chunein: bill ke upar company ka naam likha hota hai — LESCO Lahore ke liye, MEPCO Multan ke liye, IESCO Islamabad aur Rawalpindi ke liye, aur isi tarah baqi.",
          "14-digit reference number likhein: sirf digits likhein, koi space, dash ya harf nahi. Agar number ke baad U ya R likha ho to sirf 14 digits likhein.",
          "Security code likhein: screen par 6 characters ka code nazar aayega, wahi likh kar Check Bill dabayein.",
          "Bill dekhein aur save karein: raqam, due date aur units nazar aayenge. PDF download kar lein ya print kar lein, aur reference number phone mein save kar lein taake agle mahine dobara na dhoondna pare.",
        ],
      },
      { type: "heading", level: 2, text: "LESCO bill check karne ka tarika" },
      {
        type: "paragraph",
        text: "LESCO ka bill check karne ke liye bhi wahi tarika hai: purane LESCO bill se 14-digit reference number lein aur MyBillPak par LESCO Bill kholein. LESCO Lahore, Kasur, Okara, Sheikhupura aur Nankana Sahib ko bijli deta hai. Bill mein raqam, due date, units aur pichle 12 mahine ki history nazar aati hai. Karachi ke liye LESCO nahi — wahan K-Electric hai, jis ka bill 13-digit account number se check hota hai.",
      },
      { type: "heading", level: 2, text: "Sui gas ka bill bhi isi tarah check hota hai" },
      {
        type: "paragraph",
        text: "SNGPL gas ka bill 11-digit consumer number se check hota hai aur SSGC ka bill 10-digit customer number se. Yeh number bhi gas ke purane bill par likha hota hai. Bijli ki tarah gas ka bill bhi free check hota hai aur is ke liye bhi koi login nahi chahiye.",
      },
      { type: "heading", level: 2, text: "CNIC se bill check ho sakta hai?" },
      {
        type: "paragraph",
        text: "Nahi. Official portal par bill sirf reference number ya consumer ID se khulta hai — CNIC, naam, pata, meter number ya mobile number se bill check karne ka koi tareeqa nahi hai. Jo website CNIC se bill check karne ka dawa kare, woh ghalat hai. Agar reference number gum ho gaya ho to purani receipt dekhein ya sub-division office jayein.",
      },
      { type: "heading", level: 2, text: "Bahir mulk se bill check karna" },
      {
        type: "paragraph",
        text: "Agar aap Pakistan se bahir rehte hain to official PITC portal aksar bahir mulk se nahi khulta. MyBillPak ka checker Pakistan ke andar se bill fetch karta hai, is liye woh bahir se bhi chal jata hai — wahi reference number aur wahi security code. Bill check karne ke baad Roshan Digital Account, Pakistani bank app ya Pakistan mein kisi rishtedar ke zariye bill pay kar sakte hain.",
      },
      {
        type: "links",
        items: [
          { label: "LESCO Bill", href: "/lesco-bill/" },
          { label: "MEPCO Bill", href: "/mepco-bill/" },
          { label: "IESCO Bill", href: "/iesco-bill/" },
          { label: "K-Electric Bill", href: "/k-electric-bill/" },
          { label: "SNGPL Bill", href: "/sngpl-bill/" },
          { label: "Bill bahir mulk se check karne ka tarika", href: "/guides/check-electricity-bill-from-abroad/" },
          { label: "Reference number kahan se milega", href: "/guides/find-reference-number-consumer-id/" },
          { label: "Help Center", href: "/help-center/" },
        ],
      },
    ],
    howTo: {
      name: "Bill check karne ke steps",
      steps: [
        "Apni company chunein: bill ke upar company ka naam likha hota hai — LESCO Lahore ke liye, MEPCO Multan ke liye, IESCO Islamabad aur Rawalpindi ke liye, aur isi tarah baqi.",
        "14-digit reference number likhein: sirf digits likhein, koi space, dash ya harf nahi. Agar number ke baad U ya R likha ho to sirf 14 digits likhein.",
        "Security code likhein: screen par 6 characters ka code nazar aayega, wahi likh kar Check Bill dabayein.",
        "Bill dekhein aur save karein: raqam, due date aur units nazar aayenge. PDF download kar lein ya print kar lein, aur reference number phone mein save kar lein taake agle mahine dobara na dhoondna pare.",
      ],
    },
    faq: [
      {
        q: "Bijli ka bill online check karne ka tarika kya hai?",
        a: "Purane bill se 14-digit reference number lein, MyBillPak par apni company ka checker kholein, number aur 6 characters ka security code likhein — bill foran aa jayega. Yeh free hai aur is ke liye koi login nahi chahiye.",
      },
      {
        q: "LESCO bill check karne ka tarika kya hai?",
        a: "Purane LESCO bill se 14-digit reference number lein aur MyBillPak par LESCO Bill kholein. LESCO Lahore, Kasur, Okara, Sheikhupura aur Nankana Sahib ko bijli deta hai. Bill mein raqam, due date aur units nazar aate hain.",
      },
      {
        q: "Reference number kahan likha hota hai?",
        a: "Bill ke upar wale box mein pehli line par — 14 digits. Is ke neeche 10-digit consumer ID likha hota hai, is se bhi bill khul jata hai. Yeh number kabhi nahi badalta.",
      },
      {
        q: "Kya CNIC se bijli ka bill check ho sakta hai?",
        a: "Nahi. Official portal par bill sirf reference number ya consumer ID se khulta hai. CNIC, naam ya mobile number se bill check karne ka koi tareeqa nahi hai.",
      },
      {
        q: "Bill check karne ke liye kya zaroori hai?",
        a: "Sirf 14-digit reference number aur 6 characters ka security code. Koi account, koi app aur koi paisa nahi chahiye.",
      },
      {
        q: "Bahir mulk se bijli ka bill kaise check karein?",
        a: "MyBillPak ka checker bahir mulk se bhi chal jata hai, kyun ke woh Pakistan ke andar se bill fetch karta hai. Wahi reference number aur wahi security code istemal hota hai.",
      },
    ],
  },
  {
    // Urdu-script guide: the same how-to as the Roman-Urdu guide above,
    // written fully in Urdu script. The re-score (2026-12-08) found only
    // 3 results for بجلی کا بل چیک کرنے کا طریقہ, all small niche sites,
    // so a dedicated Urdu page can plausibly take #1. Slug is flat (not
    // /guides/...) because /guides/bijli-ka-bill-check-karne-ka-tarika/
    // is already the Roman-Urdu guide; "tariqa" (ق) spelling further
    // distinguishes it. URL is permanent once live.
    path: "/bijli-ka-bill-check-karne-ka-tariqa/",
    cover: "/guides/bijli-ka-bill-urdu.svg",
    source: { label: "PITC official bill portal", href: "https://bill.pitc.com.pk" },
    crumb: "بجلی کا بل چیک کرنے کا طریقہ",
    title: "بجلی کا بل چیک کرنے کا طریقہ | MyBillPak",
    description:
      "بجلی کا بل چیک کرنے کا طریقہ: 14 ہندسوں کے ریفرنس نمبر سے LESCO، MEPCO، IESCO اور تمام DISCOs کا بل مفت چیک کریں — رقم، آخری تاریخ اور یونٹ جانیں۔",
    heading: "بجلی کا بل چیک کرنے کا طریقہ",
    lang: "ur",
    intro:
      "بجلی کا بل چیک کرنا بہت آسان ہے: پرانے بل سے 14 ہندسوں کا ریفرنس نمبر لیں، اپنی کمپنی کا صفحہ کھولیں، 6 حرفوں کا سیکیورٹی کوڈ لکھیں، اور آپ کا اصل بل — رقم، آخری تاریخ اور یونٹ — فوراً اسکرین پر آ جائے گا۔ یہ مفت ہے، اس کے لیے کوئی اکاؤنٹ یا لاگ ان نہیں چاہیے، اور یہ تمام 11 کمپنیوں کے لیے کام کرتا ہے۔",
    published: "2026-12-08",
    modified: "2026-12-08",
    content: [
      { type: "heading", level: 2, text: "مختصر جواب", lang: "ur" },
      {
        type: "paragraph",
        lang: "ur",
        text: "آپ کو صرف ایک نمبر چاہیے: 14 ہندسوں کا ریفرنس نمبر، جو ہر پرانے بل کے اوپر لکھا ہوتا ہے اور کبھی نہیں بدلتا۔ MyBillPak پر اپنی بجلی کمپنی چنیں، ریفرنس نمبر لکھیں، سیکیورٹی کوڈ لکھیں، اور بل دیکھ لیں۔ کوئی ایپ ڈاؤن لوڈ کرنے کی ضرورت نہیں، کوئی پیسہ نہیں، اور کوئی لاگ ان نہیں۔",
      },
      { type: "heading", level: 2, text: "بل چیک کرنے کے لیے آپ کو کیا چاہیے", lang: "ur" },
      {
        type: "list",
        lang: "ur",
        items: [
          "14 ہندسوں کا ریفرنس نمبر — کسی پرانے بل سے، یا پرانی ادائیگی کی رسید سے۔",
          "اپنی بجلی کمپنی کا نام — بل کے اوپر کمپنی کا نام لکھا ہوتا ہے۔",
          "فون یا کمپیوٹر اور انٹرنیٹ — بل چیک کرنے کے لیے کوئی ایپ نہیں چاہیے۔",
          "اگر ریفرنس نمبر گم ہو گیا ہو تو شناختی کارڈ اور پتہ — نمبر واپس حاصل کرنے کے لیے۔",
        ],
      },
      {
        type: "paragraph",
        lang: "ur",
        text: "ریفرنس نمبر بل کے اوپر بائیں جانب Consumer Detail والے خانے میں Reference No کے نیچے لکھا ہوتا ہے، اور بل کے نیچے ادائیگی والے حصے میں بارکوڈ کے پاس بھی چھپا ہوتا ہے۔ یہ نمبر کنکشن کا ہوتا ہے، اس لیے کرایہ دار یا مالک بدلنے پر بھی نہیں بدلتا — پرانے کرایہ دار کا بل بھی کام آ جاتا ہے۔ اس کے نیچے لکھا 10 ہندسوں کا کنزیومر آئی ڈی بھی بل کھول دیتا ہے۔",
      },
      { type: "heading", level: 2, text: "بل چیک کرنے کے مراحل", lang: "ur" },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "اپنی بجلی کمپنی کا صفحہ کھولیں: بل کے اوپر کمپنی کا نام لکھا ہوتا ہے — LESCO لاہور کے لیے، MEPCO ملتان کے لیے، IESCO اسلام آباد اور راولپنڈی کے لیے، اور اسی طرح باقی۔",
          "14 ہندسوں کا ریفرنس نمبر لکھیں: صرف ہندسے لکھیں، کوئی اسپیس، ڈیش یا حرف نہیں۔ نمبر کے بعد لکھا ہوا R یا U نہ لکھیں۔",
          "6 حرفوں کا سیکیورٹی کوڈ لکھیں: اسکرین پر نظر آنے والا کوڈ ویسا ہی ٹائپ کریں جیسا نظر آ رہا ہے، پھر Check Bill دبائیں۔",
          "بل پڑھیں: واجب الادا رقم، آخری تاریخ، استعمال شدہ یونٹ اور بل کا مہینہ دیکھیں۔",
          "بل محفوظ کریں: Download PDF بٹن سے بل کی PDF ڈاؤن لوڈ کر لیں یا پرنٹ کر لیں۔",
          "ریفرنس نمبر محفوظ کر لیں: نمبر اپنے فون میں لکھ لیں تاکہ اگلے مہینے دوبارہ نہ ڈھونڈنا پڑے۔",
        ],
      },
      {
        type: "paragraph",
        lang: "ur",
        text: "بل سرکاری پورٹل bill.pitc.com.pk سے آتا ہے — وہی پورٹل جو بجلی کمپنیاں استعمال کرتی ہیں — اس لیے رقم اور آخری تاریخ اصل ہوتی ہے، اندازہ نہیں۔ MyBillPak کا چیکر پاکستان کے اندر سے بل لاتا ہے، اس لیے یہ بیرون ملک سے بھی چل جاتا ہے۔",
      },
      {
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/b/bc/Pylon_Sunset_-_geograph.org.uk_-_5667618.jpg",
        alt: "غروب آفتاب کے پس منظر میں بجلی کا ٹاور",
        caption: "غروب کے وقت بجلی کا ٹاور. Photo: Gordon Griffiths, CC BY-SA 2.0, via Wikimedia Commons.",
        width: 900,
        height: 675,
        variant: "wide",
      },
      { type: "heading", level: 2, text: "بل پر لکھی معلومات کا مطلب", lang: "ur" },
      {
        type: "list",
        lang: "ur",
        items: [
          "واجب الادا رقم — اس مہینے آپ کو کتنا ادا کرنا ہے۔",
          "آخری تاریخ — اس تاریخ تک بل ادا کر دیں۔ تاخیر پر سرچارج لگتا ہے: 3 دن کے اندر 5 فیصد، چوتھے دن سے 10 فیصد۔",
          "استعمال شدہ یونٹ — اس مہینے کتنی بجلی استعمال ہوئی۔ اگر پچھلے 6 مہینوں میں ہر مہینے 200 یونٹ یا اس سے کم استعمال ہوئے ہوں تو آپ پروٹیکٹڈ سلیب میں ہیں، جس کا ریٹ کم ہوتا ہے۔",
          "ریفرنس نمبر اور کنزیومر آئی ڈی — بل چیک کرنے کی دونوں چابیاں، دونوں بل کے اوپر والے خانے میں لکھی ہوتی ہیں۔",
          "FPA اور QTA — بل میں شامل چارجز، جن کی تفصیل ٹیکسوں والی گائیڈ میں دی گئی ہے۔",
        ],
      },
      {
        type: "paragraph",
        lang: "ur",
        text: "ٹی وی فیس جولائی 2025 سے ختم کر دی گئی ہے، اس لیے نئے بلوں میں یہ لائن نہیں ہوتی۔ اگر کسی پرانے بل میں ٹی وی فیس نظر آئے تو وہ اسی پرانے مہینے کی ہے۔",
      },
      { type: "heading", level: 2, text: "تمام 11 کمپنیوں کے بل", lang: "ur" },
      {
        type: "paragraph",
        lang: "ur",
        text: "پاکستان کی 11 بجلی کمپنیوں — LESCO، MEPCO، IESCO، FESCO، GEPCO، PESCO، HESCO، HAZECO، SEPCO، QESCO اور TESCO — کے بل اسی طریقے سے چیک ہوتے ہیں۔ LESCO لاہور، قصور، اوکاڑہ، شیخوپورہ اور ننکانہ صاحب کو بجلی دیتا ہے، MEPCO ملتان اور جنوبی پنجاب کو، اور IESCO اسلام آباد اور راولپنڈی کو۔ کراچی کے لیے LESCO نہیں — وہاں K-Electric ہے، جس کا بل 13 ہندسوں کے اکاؤنٹ نمبر سے چیک ہوتا ہے۔",
      },
      {
        type: "paragraph",
        lang: "ur",
        text: "اپنی کمپنی کا صفحہ نیچے دیے گئے لنکس سے کھولیں — ہر کمپنی کا اپنا صفحہ ہے، اور طریقہ سب کے لیے ایک جیسا ہے۔",
      },
      { type: "heading", level: 2, text: "اگر بل نہ ملے یا نمبر غلط ہو", lang: "ur" },
      {
        type: "list",
        lang: "ur",
        items: [
          "نمبر دوبارہ چیک کریں: 14 ہندسے پورے ہونے چاہییں، کوئی اسپیس یا ڈیش نہیں، اور آخر میں لکھا R یا U نہ لکھیں۔",
          "کمپنی درست چنیں: بل کے اوپر کمپنی کا نام دیکھیں — غلط کمپنی کا صفحہ آپ کا بل نہیں کھولے گا۔",
          "سیکیورٹی کوڈ غلط ہو تو گھبرائیں نہیں: غلط کوڈ پر نیا کوڈ آ جاتا ہے، اسے دوبارہ لکھیں۔",
          "راولپنڈی میں IESCO کا نمبر بدلا ہوا لگے تو: جولائی 2026 میں سمارٹ میٹر والے صارفین کے بیچ نمبر بدلے گئے تھے — 17 نیا بیچ نمبر ہے، ریفرنس نمبر اب بھی 14 ہندسوں کا ہے۔ نیا نمبر اپنے بل پر چھپے کنزیومر آئی ڈی سے یا IESCO کی ویب سائٹ سے حاصل کریں۔",
          "نمبر گم ہو گیا ہو تو پرانی رسید دیکھیں، یا شناختی کارڈ اور پتہ لے کر سب ڈویژن آفس جائیں، یا 118 پر کال کر کے پوچھیں۔",
        ],
      },
      { type: "heading", level: 2, text: "کیا CNIC سے بل چیک ہو سکتا ہے؟", lang: "ur" },
      {
        type: "paragraph",
        lang: "ur",
        text: "نہیں۔ سرکاری پورٹل پر بل صرف ریفرنس نمبر یا کنزیومر آئی ڈی سے کھلتا ہے — CNIC، نام، پتہ، میٹر نمبر یا موبائل نمبر سے بل چیک کرنے کا کوئی طریقہ نہیں ہے۔ جو ویب سائٹ یا ایپ CNIC سے بل چیک کرنے کا دعویٰ کرے، وہ غلط کہہ رہی ہے۔ نمبر واپس حاصل کرنے کا مکمل طریقہ CNIC والی گائیڈ میں دیا گیا ہے۔",
      },
      { type: "heading", level: 2, text: "بل ادا کرنے کے طریقے", lang: "ur" },
      {
        type: "paragraph",
        lang: "ur",
        text: "بل کسی بھی بینک کے کاؤنٹر پر چھپی ہوئی ڈپلیکیٹ کے ساتھ ادا کریں، یا جاز کیش، ایزی پیسہ یا اپنے بینک کی موبائل ایپ سے 14 ہندسوں کے ریفرنس نمبر سے ادا کریں۔ رسید اگلے بل تک سنبھال کر رکھیں — MyBillPak یہ تصدیق نہیں کر سکتا کہ بل ادا ہوا یا نہیں، اس لیے رسید یا 118 پر کال ہی ذریعہ ہے۔",
      },
      { type: "heading", level: 2, text: "شکایت درج کرانا", lang: "ur" },
      {
        type: "list",
        lang: "ur",
        items: [
          "بجلی کی ہیلپ لائن 118 پر کال کریں — ٹول فری، 24 گھنٹے، اور کال خود بخود آپ کی کمپنی تک پہنچ جاتی ہے۔ شکایت کا ریفرنس نمبر لکھ لیں۔",
          "آن لائن شکایت CCMS پر درج کرائیں: ccms.pitc.com.pk، یا ای میل کریں ccms@pitc.com.pk۔",
          "سب ڈویژن آفس جائیں: شناختی کارڈ، بل اور پتہ ساتھ لے جائیں — دفتر آپ کا اکاؤنٹ تلاش کر کے ڈپلیکیٹ بل بھی دے سکتا ہے۔",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        lang: "ur",
        text: "کسی کو پیسے نہ دیں جو CNIC سے بل چیک کرنے کا دعویٰ کرے، اور اپنا CNIC کسی اجنبی یا غیر سرکاری ایپ کو نہ دیں۔ ایسا کوئی سرکاری طریقہ موجود نہیں، اس لیے جو بھی اس کے پیسے مانگے وہ دھوکہ دے رہا ہے۔ MyBillPak بل چیک کرنے کے لیے کبھی CNIC، پاس ورڈ یا بینک کی تفصیلات نہیں مانگتا۔",
      },
      {
        type: "links",
        lang: "ur",
        items: [
          { label: "CNIC سے بل چیک کرنے کا طریقہ", href: "/guides/check-electricity-bill-by-cnic/" },
          { label: "ریفرنس نمبر اور کنزیومر آئی ڈی کہاں سے ملے گا", href: "/guides/find-reference-number-consumer-id/" },
          { label: "LESCO بل", href: "/lesco-bill/" },
          { label: "MEPCO بل", href: "/mepco-bill/" },
          { label: "IESCO بل", href: "/iesco-bill/" },
          { label: "FESCO بل", href: "/fesco-bill/" },
          { label: "GEPCO بل", href: "/gepco-bill/" },
          { label: "PESCO بل", href: "/pesco-bill/" },
          { label: "HESCO بل", href: "/hesco-bill/" },
          { label: "HAZECO بل", href: "/hazeco-bill/" },
          { label: "SEPCO بل", href: "/sepco-bill/" },
          { label: "QESCO بل", href: "/qesco-bill/" },
          { label: "TESCO بل", href: "/tesco-bill/" },
          { label: "بل ڈاؤن لوڈ کرنے کا طریقہ", href: "/guides/duplicate-electricity-bill-download/" },
          { label: "ہیلپ لائن نمبر", href: "/guides/utility-helplines-complaint-numbers/" },
          { label: "بل کے ٹیکس — FCA اور QTA", href: "/guides/electricity-bill-taxes-fca-qta-explained/" },
          { label: "انگریزی میں مکمل گائیڈ", href: "/guides/check-electricity-bill-online-pakistan/" },
        ],
      },
    ],
    howTo: {
      name: "بل چیک کرنے کے مراحل",
      steps: [
        "اپنی بجلی کمپنی کا صفحہ کھولیں: بل کے اوپر کمپنی کا نام لکھا ہوتا ہے — LESCO لاہور کے لیے، MEPCO ملتان کے لیے، IESCO اسلام آباد اور راولپنڈی کے لیے، اور اسی طرح باقی۔",
        "14 ہندسوں کا ریفرنس نمبر لکھیں: صرف ہندسے لکھیں، کوئی اسپیس، ڈیش یا حرف نہیں۔ نمبر کے بعد لکھا ہوا R یا U نہ لکھیں۔",
        "6 حرفوں کا سیکیورٹی کوڈ لکھیں: اسکرین پر نظر آنے والا کوڈ ویسا ہی ٹائپ کریں جیسا نظر آ رہا ہے، پھر Check Bill دبائیں۔",
        "بل پڑھیں: واجب الادا رقم، آخری تاریخ، استعمال شدہ یونٹ اور بل کا مہینہ دیکھیں۔",
        "بل محفوظ کریں: Download PDF بٹن سے بل کی PDF ڈاؤن لوڈ کر لیں یا پرنٹ کر لیں۔",
        "ریفرنس نمبر محفوظ کر لیں: نمبر اپنے فون میں لکھ لیں تاکہ اگلے مہینے دوبارہ نہ ڈھونڈنا پڑے۔",
      ],
    },
    faq: [
      {
        q: "بجلی کا بل آن لائن کیسے چیک کریں؟",
        a: "پرانے بل سے 14 ہندسوں کا ریفرنس نمبر لیں، MyBillPak پر اپنی کمپنی کا صفحہ کھولیں، نمبر اور 6 حرفوں کا سیکیورٹی کوڈ لکھیں — بل فوراً آ جائے گا۔ یہ مفت ہے اور اس کے لیے کوئی لاگ ان نہیں چاہیے۔",
      },
      {
        q: "ریفرنس نمبر کہاں لکھا ہوتا ہے؟",
        a: "بل کے اوپر بائیں جانب Consumer Detail والے خانے میں Reference No کے نیچے — 14 ہندسے۔ اس کے نیچے 10 ہندسوں کا کنزیومر آئی ڈی لکھا ہوتا ہے، اس سے بھی بل کھل جاتا ہے۔ یہ نمبر کبھی نہیں بدلتا۔",
      },
      {
        q: "کیا CNIC سے بجلی کا بل چیک ہو سکتا ہے؟",
        a: "نہیں۔ سرکاری پورٹل پر بل صرف ریفرنس نمبر یا کنزیومر آئی ڈی سے کھلتا ہے۔ CNIC، نام یا موبائل نمبر سے بل چیک کرنے کا کوئی طریقہ نہیں ہے۔",
      },
      {
        q: "سیکیورٹی کوڈ کیا ہے؟ اگر غلط لکھ دیا جائے تو کیا ہوگا؟",
        a: "چیکر پر 6 حرفوں کا کوڈ نظر آتا ہے، اسے ویسا ہی لکھنا ہوتا ہے۔ غلط کوڈ پر نیا کوڈ آ جاتا ہے، دوبارہ کوشش کریں۔ کوڈ کے بغیر بل نہیں کھلتا، اور اس کا کوئی متبادل طریقہ نہیں ہے۔",
      },
      {
        q: "ریفرنس نمبر گم ہو گیا ہو تو کیا کریں؟",
        a: "پرانی بینک، جاز کیش یا ایزی پیسہ کی رسید دیکھیں، یا شناختی کارڈ اور پتہ لے کر سب ڈویژن آفس جائیں، یا 118 پر کال کر کے پوچھیں۔",
      },
      {
        q: "بل ڈاؤن لوڈ یا پرنٹ کیسے کریں؟",
        a: "بل کھلنے کے بعد Download PDF بٹن دبائیں۔ یا براؤزر سے پرنٹ کریں: کمپیوٹر پر Ctrl+P دبائیں، فون پر Share پھر Print چنیں اور Save as PDF منتخب کریں۔",
      },
    ],
  },
];

export const routes: RouteRecord[] = GUIDES.map((def) => makeGuide(def, GUIDES));
