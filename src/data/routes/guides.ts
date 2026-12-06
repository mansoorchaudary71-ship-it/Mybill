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
 * (NEPRA uniform tariff S.R.O. 279(I)/2026, FPA 2.3673, QTA 0.5194,
 * GST 18%, duty defaults 0, PTV fee removed July 2025). The 200-vs-201
 * worked totals were computed by running calculateElectricityEstimate
 * (1 kW, FPA 2.3673, QTA 0.5194, duty 0, filer): 200 protected =
 * Rs 3,915; 201 unprotected = Rs 9,714; 200 unprotected = Rs 8,620.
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
            "text-2xl sm:text-3xl font-semibold tracking-[-0.01em] text-ink",
        },
        def.heading,
      ),
      createElement(
        "p",
        {
          className:
            "text-[15px] leading-relaxed text-ink-2 max-w-[68ch]",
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
            className: "font-medium text-oneui hover:underline",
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
          className: "text-2xl font-semibold tracking-[-0.01em] text-ink",
        },
        "Frequently asked questions",
      ),
      createElement(ContentBlocks, {
        blocks: [{ type: "faq", items: def.faq }],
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
      { type: "heading", level: 2, text: "The 200-vs-201 unit jump, worked out" },
      {
        type: "paragraph",
        text: "Assumptions for the worked example below: sanctioned load 1 kW, fuel price adjustment Rs 2.3673 per unit (November 2026 bills), quarterly tariff adjustment Rs 0.5194 per unit (September–November 2026 bills), no electricity duty, and a filer (so no income tax). The totals were computed with the same method as this site's bill estimator — energy, fixed charge, adjustments and surcharge first, then 18% GST on that subtotal.",
      },
      {
        type: "table",
        headers: ["Bill line", "200 units, protected", "201 units, unprotected", "200 units, unprotected"],
        rows: [
          ["Energy charge", "Rs 2,355", "Rs 6,653", "Rs 5,782"],
          ["Fixed charge (1 kW)", "Rs 300", "Rs 350", "Rs 300"],
          ["Fuel adjustment (FPA)", "Rs 473", "Rs 476", "Rs 473"],
          ["Quarterly adjustment (QTA)", "Rs 104", "Rs 104", "Rs 104"],
          ["FC surcharge", "Rs 86", "Rs 649", "Rs 646"],
          ["GST (18%)", "Rs 597", "Rs 1,482", "Rs 1,315"],
          ["Total bill", "Rs 3,915", "Rs 9,714", "Rs 8,620"],
          ["Effective rate per unit", "Rs 19.57", "Rs 48.33", "Rs 43.10"],
        ],
      },
      {
        type: "paragraph",
        text: "One extra unit — from 200 to 201 — raises the bill by Rs 5,799, from Rs 3,915 to Rs 9,714. The unit itself costs almost nothing; what changes is the whole month: every unit is repriced from Rs 13.01 to Rs 33.10, the FC surcharge jumps from Rs 0.43 to Rs 3.23 per unit, and GST is then charged on the much larger subtotal. Even without crossing 200, losing protected status is expensive: the same 200 units cost Rs 8,620 unprotected — Rs 4,705 more than the protected Rs 3,915.",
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
        a: "That month is billed at unprotected rates: every unit is charged at the 201–300 slab rate of Rs 33.10, the FC surcharge rises to Rs 3.23 per unit, and GST is charged on the higher total. On a 1 kW connection the bill jumps from about Rs 3,915 at 200 protected units to about Rs 9,714 at 201 units.",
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
    title: "Electricity Bill Taxes, FCA & QTA 2026 | MyBillPak",
    description:
      "Every line on your electricity bill explained: FPA/FCA, QTA, FC surcharge, fixed charge, 18% GST and income tax — plus the PTV fee, removed in July 2025.",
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
        text: "The FPA — also written FCA, fuel cost adjustment — is the gap between what power plants actually spent on fuel and the fuel cost already built into the tariff. NEPRA sets it every month, so it changes every month and can be positive or, rarely, negative. On November 2026 bills it is Rs 2.3673 per unit, for September 2026 consumption (NEPRA notification of 6 November 2026). Because it moves monthly, never copy last month's FPA into an estimate — read it off your own bill.",
      },
      { type: "heading", level: 2, text: "Quarterly Tariff Adjustment (QTA)" },
      {
        type: "paragraph",
        text: "The QTA is a quarterly adjustment that passes through costs the tariff did not cover in the previous quarter, such as capacity payments. It changes once a quarter rather than monthly. For September to November 2026 bills it is Rs 0.5194 per unit (S.R.O. 1501(I)/2026, 7 September 2026). Like the FPA, it is charged per unit on top of the energy charge.",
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
          ["Fuel adjustment (FPA)", "150 × 2.3673", "355"],
          ["Quarterly adjustment (QTA)", "150 × 0.5194", "78"],
          ["FC surcharge", "150 × 0.43", "65"],
          ["GST (18%)", "18% of 2,503", "451"],
          ["Total bill", "", "2,954"],
        ],
      },
      { type: "heading", level: 2, text: "Worked example 2: 300 units, unprotected, 2 kW" },
      {
        type: "table",
        headers: ["Bill line", "How it is worked out", "Rs"],
        rows: [
          ["Energy charge", "300 × 33.10", "9,930"],
          ["Fixed charge", "2 kW × 350", "700"],
          ["Fuel adjustment (FPA)", "300 × 2.3673", "710"],
          ["Quarterly adjustment (QTA)", "300 × 0.5194", "156"],
          ["FC surcharge", "300 × 3.23", "969"],
          ["GST (18%)", "18% of 12,465", "2,244"],
          ["Total bill", "", "14,709"],
        ],
      },
      {
        type: "paragraph",
        text: "Both examples use the November 2026 FPA and the September–November 2026 QTA, no electricity duty, and a filer (no income tax). Your own bill will differ when the FPA or QTA changes — that is expected, and it is why the estimator on this site lets you overwrite both rates from your bill.",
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
        q: "What is FCA / FPA on an electricity bill?",
        a: "The Fuel Price Adjustment (also called FCA, fuel cost adjustment) is the monthly gap between what power plants actually spent on fuel and the fuel cost already built into the tariff. NEPRA sets it every month. On November 2026 bills it is Rs 2.3673 per unit, for September 2026 consumption.",
      },
      {
        q: "What is QTA on an electricity bill?",
        a: "The Quarterly Tariff Adjustment passes through costs the tariff did not cover in the previous quarter. It changes once a quarter. For September to November 2026 bills it is Rs 0.5194 per unit (S.R.O. 1501(I)/2026, 7 September 2026).",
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
    title: "New Electricity Connection (ENC) Guide 2026 | MyBillPak",
    description:
      "Apply for a new electricity connection online on PITC's ENC portal: which portal for your DISCO, the documents, the demand notice and the timelines.",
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
      { type: "heading", level: 2, text: "How to apply, step by step" },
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
    faq: [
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
    title: "Utility Helplines & Complaint Numbers 2026 | MyBillPak",
    description:
      "Every utility complaint number in one place for 2026: electricity 118, all 11 DISCO lines, gas 1199, PTCL 1218, WASA 1334, NEPRA and the Wafaqi Mohtasib.",
    heading: "Utility Helplines & Complaint Numbers",
    intro:
      "One wrong number can waste an afternoon. This guide puts every utility complaint number in one place — electricity, gas, phone and internet, and water — with the direct line for each electricity company and the escalation route for when the company does not fix the problem. Every number below was checked against the company's own published listings or the regulator.",
    content: [
      { type: "heading", level: 2, text: "Start here: 118 for any electricity complaint" },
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
    faq: [
      {
        q: "What number do I call for any electricity complaint in Pakistan?",
        a: "Dial 118 — the universal, toll-free electricity helpline for all 11 distribution companies, available 24 hours a day. You can also complain by SMS to 8118 or online at ccms.pitc.com.pk. Always note the complaint reference number you are given.",
      },
      {
        q: "What do I do if 118 does not resolve my electricity complaint?",
        a: "Escalate to NEPRA, the regulator, on 051-2013200 or through the complaint system at nepra.org.pk (the NEPRA Asaan Approach app gives a tracking ID). If it is maladministration — delay, neglect or unfair treatment — you can also go to the Wafaqi Mohtasib on 1055 or mohtasib.gov.pk, free and within 3 months of the problem.",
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
    modified: "2026-12-03",
    source: { label: "PITC complaint system (CCMS)", href: "https://ccms.pitc.com.pk/complaint" },
    crumb: "Correct a Wrong Meter Reading",
    title: "Correct a Wrong Meter Reading 2026 | MyBillPak",
    description:
      "Your bill shows more units than your meter? How to prove a wrong reading in 2026, complain on 118, SMS 8118 or CCMS, and what to take to the SDO office.",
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
      { type: "heading", level: 2, text: "Import and export: the two readings on your bill" },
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
      { type: "heading", level: 2, text: "How to check your bill, step by step" },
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
          { label: "Electricity bill calculator", href: "/tools/electricity-bill-calculator/" },
        ],
      },
    ],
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
          { label: "Help Center", href: "/help-center/" },
        ],
      },
    ],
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
    modified: "2026-12-06",
    content: [
      { type: "heading", level: 2, text: "The short answer: no, not by CNIC" },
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
      { type: "heading", level: 2, text: "How to get your reference number back" },
      {
        type: "list",
        ordered: true,
        items: [
          "Any old bill is the best route. The reference number is printed at the top of every bill and never changes for a connection — even a bill from a previous tenant works.",
          "Check a past payment receipt. A bank, JazzCash or Easypaisa payment receipt, or a saved bill-payee entry in your wallet app, may show the number. This is reported by helper guides, not confirmed on any official or wallet page, so treat it as worth checking, not guaranteed.",
          "Visit the sub-division office or customer service centre with your CNIC and the address of the premises. Staff can find the account by CNIC, address or meter number and print a duplicate bill on the spot.",
          "Call the electricity helpline 118 with your CNIC and address and ask for the number. 118 is the official helpline — the PITC complaint portal lists it alongside SMS 8118 — but no official page confirms that agents will read a reference number back, so ask rather than assuming it.",
          "Do not try SMS 8118 for this. It needs the reference number itself — you text the reference number to 8118 — so it cannot help you recover it.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Your number never changes: the reference number belongs to the connection, so any old bill for the same premises works — even one from a previous tenant. Once you have it, save it in your phone so you never have to hunt for it again.",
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
    faq: [
      {
        q: "Can I check my electricity bill with my CNIC?",
        a: "No. The official PITC portal finds bills by the 14-digit reference number or the consumer ID printed on the bill, not by CNIC, name, address, meter number or phone number. There is no CNIC lookup anywhere in the system.",
      },
      {
        q: "What numbers does the bill portal accept?",
        a: "Two: the 14-digit reference number, or the consumer ID printed on the same bill, plus the security code. Use the number printed on your own bill — the consumer ID's length differs between companies.",
      },
      {
        q: "I lost all my old bills. How do I get my reference number?",
        a: "Check a past bank, JazzCash or Easypaisa payment receipt, or a saved bill-payee entry in your wallet app. Otherwise visit the sub-division office or customer service centre with your CNIC and the address — staff can find the account and print a duplicate bill. You can also call 118 with your CNIC and address and ask.",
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
];

export const routes: RouteRecord[] = GUIDES.map((def) => makeGuide(def, GUIDES));
