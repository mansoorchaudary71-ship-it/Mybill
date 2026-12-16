/**
 * The 5 pillar hubs — informational overviews that link to the working
 * DISCO pages, the home-page tools, and the official company sites.
 * lookup is 'informational' on all four: only the 11 electricity DISCO
 * pages perform a live lookup.
 *
 * Why HubPage lives in this file: App.tsx only renders a route when it
 * has a `component`, so a content-only record would 404. The component
 * is written with React.createElement (no JSX) so this file stays `.ts`
 * as specified. It renders the H1 from the last breadcrumb, a card grid
 * of links (HUB_LINKS below), the route's content blocks, and its FAQs.
 *
 * Facts: electricity rates come from src/utils/calculator.ts (NEPRA
 * S.R.O. 279(I)/2026, 12 Feb 2026; FPA/QTA constants interpolated so the
 * copy can never drift from the estimator). Gas rates are the OGRA
 * domestic tariff, notification OGRA-10-3(8)/2024 (29 Jun 2025, effective
 * 1 Jul 2025), unchanged for FY2026-27 — confirmed against four
 * independent sources on 2026-12-02. Helplines 1199 (SNGPL/SSGC), 1218
 * (PTCL), 1441 (Nayatel), 1334 (Punjab WASAs + KWSC), 1139 (Suthra
 * Punjab) and 0800-55055 (PTA) were verified by web search on 2026-12-02.
 * No guide/tool route is linked until it exists in the repo — the
 * estimator, tracker and Help Center guides live on the home page today,
 * so hub cards point at "/" with that note. (Updated 2026-12-02: the
 * Wave 2C/2D tool and guide routes have since landed, and the hub cards
 * now link to them directly.)
 */

import { createElement, type ReactElement } from "react";
import { PROVIDERS } from "../../utils/providers";
import {
  CURRENT_FPA_RATE,
  CURRENT_QTA_RATE,
  TARIFF_SOURCE,
} from "../../utils/calculator";
import type { ContentBlock, RouteRecord } from "../../router/routes";
import { SITE_URL, toHref, useRouteLocation } from "../../router/router";
import { getRoute } from "../../router/routes";
import { ContentBlocks } from "../../components/ContentBlocks";
import { TelecomCompanies } from "../../components/TelecomCompanies";

const HUBS = [
  { path: "/electricity-bills/", label: "Electricity Bills" },
  { path: "/gas-bills/", label: "Gas Bills" },
  { path: "/water-bills/", label: "Water Bills" },
  { path: "/internet-bills/", label: "Internet Bills" },
  { path: "/suthra-punjab/", label: "Suthra Punjab" },
  { path: "/vehicle-challan/", label: "Vehicle & Challan Checks" },
];

function hubSiblings(selfPath: string) {
  return HUBS.filter((h) => h.path !== selfPath).map((h) => ({
    label: h.label,
    href: h.path,
  }));
}

/**
 * Optional HowTo schema (5th argument): steps must match a visible
 * ordered list on the hub page, transcribed verbatim — the same rule
 * as GuideDef.howTo / InfoSpec.howTo.
 */
function hubJsonLd(
  path: string,
  name: string,
  description: string,
  faqs: Array<{ q: string; a: string }>,
  howTo?: { name: string; steps: string[] },
) {
  return [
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
        {
          "@type": "ListItem",
          position: 2,
          name,
          item: `${SITE_URL}${path}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `${name} — MyBillPak`,
      description,
    },
    ...(howTo
      ? [
          {
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: howTo.name,
            step: howTo.steps.map((text, i) => ({
              "@type": "HowToStep",
              position: i + 1,
              text,
            })),
          },
        ]
      : []),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
}

/* ------------------------------------------------------------------ */
/* Link cards rendered above the content on each hub.                  */
/* ------------------------------------------------------------------ */

interface HubLink {
  label: string;
  note: string;
  href: string;
  external?: boolean;
}

const HUB_LINKS: Record<string, HubLink[]> = {
  "/electricity-bills/": [
    ...PROVIDERS.filter((p) =>
      [
        "iesco",
        "lesco",
        "mepco",
        "fesco",
        "gepco",
        "pesco",
        "hesco",
        "hazeco",
        "sepco",
        "qesco",
        "tesco",
      ].includes(p.id),
    ).map((p) => ({
      label: `${p.name} Bill`,
      note: p.region,
      href: `/${p.id}-bill/`,
    })),
    {
      label: "Electricity bill calculator",
      note: "Estimate your bill from the Feb 2026 NEPRA tariff.",
      href: "/tools/electricity-bill-calculator/",
    },
    {
      label: "Meter reading tracker",
      note: "Project your month's usage from weekly readings.",
      href: "/tools/meter-reading-tracker/",
    },
    {
      label: "Protected vs unprotected slabs",
      note: "Why a 201-unit bill costs so much more than 199 units.",
      href: "/guides/protected-vs-unprotected-electricity-slabs/",
    },
    {
      label: "Electricity bill taxes explained",
      note: "FCA, QTA, GST and the other lines on your bill.",
      href: "/guides/electricity-bill-taxes-fca-qta-explained/",
    },
    {
      label: "Find your reference number",
      note: "Where the 14-digit number sits on every DISCO bill.",
      href: "/guides/find-reference-number-consumer-id/",
    },
  ],
  "/gas-bills/": [
    {
      label: "SNGPL bill",
      note: "How to check, tariff and helpline 1199.",
      href: "/sngpl-bill/",
    },
    {
      label: "SSGC bill",
      note: "How to check, tariff and helpline 1199.",
      href: "/ssgc-bill/",
    },
    {
      label: "OGRA — tariff notifications",
      note: "The regulator that notifies gas sale prices.",
      href: "https://ogra.org.pk",
      external: true,
    },
  ],
  "/water-bills/": [
    {
      label: "WASA Lahore bill",
      note: "Check, account number and helpline 1334.",
      href: "/wasa-lahore-bill/",
    },
    {
      label: "WASA Rawalpindi bill",
      note: "Check, account number and helpline 1334.",
      href: "/wasa-rawalpindi-bill/",
    },
    {
      label: "WASA Faisalabad bill",
      note: "Check, account number and helpline 1334.",
      href: "/wasa-faisalabad-bill/",
    },
    {
      label: "WASA Multan bill",
      note: "Check, account number and helpline 1334.",
      href: "/wasa-multan-bill/",
    },
    {
      label: "WASA Gujranwala bill",
      note: "Check, account number and helpline 1334.",
      href: "/wasa-gujranwala-bill/",
    },
    {
      label: "KWSC Karachi bill",
      note: "Check, consumer number and helpline 1334.",
      href: "/kwsc-karachi-bill/",
    },
    {
      label: "Suthra Punjab",
      note: "Sanitation complaints on 1139 — not a water bill.",
      href: "/suthra-punjab-bill/",
    },
  ],
  "/internet-bills/": [
    { label: "Jazz bill", note: "Postpaid bill check and helpline 111.", href: "/jazz-bill/" },
    { label: "Ufone bill", note: "Postpaid bill check and helpline 333.", href: "/ufone-bill/" },
    { label: "Telenor bill", note: "Postpaid bill check and helpline 345.", href: "/telenor-bill/" },
    { label: "Zong bill", note: "Postpaid bill check and helpline 310.", href: "/zong-bill/" },
    { label: "PTCL bill", note: "How to check and helpline 1218.", href: "/ptcl-bill/" },
    { label: "Nayatel bill", note: "How to check and helpline 1441.", href: "/nayatel-bill/" },
    { label: "StormFiber bill", note: "How to check on the official portal.", href: "/stormfiber-bill/" },
    { label: "Transworld bill", note: "How to check and helpline 1837.", href: "/transworld-bill/" },
    { label: "WorldCall bill", note: "How to check and helpline 111-111-965.", href: "/worldcall-bill/" },
  ],
  "/suthra-punjab/": [
    {
      label: "Suthra Punjab bill",
      note: "Check with your 20-digit PSID on the official portal.",
      href: "/suthra-punjab-bill/",
    },
    {
      label: "Electricity bill calculator",
      note: "Estimate your bill from the Feb 2026 NEPRA tariff.",
      href: "/tools/electricity-bill-calculator/",
    },
    {
      label: "Utility helplines & complaint numbers",
      note: "Suthra Punjab 1139, electricity 118, gas 1199 and more.",
      href: "/guides/utility-helplines-complaint-numbers/",
    },
    {
      label: "Help Center — all helplines",
      note: "Every utility helpline, SMS code and complaint portal.",
      href: "/help-center/",
    },
    {
      label: "Suthra Punjab fee rates",
      note: "Sanitation fee by property size — houses, shops and plots.",
      href: "/guides/suthra-punjab-fee-rates/",
    },
  ],
  "/vehicle-challan/": [
    {
      label: "Punjab e-Challan",
      note: "Check by plate number and CNIC on the PSCA portal.",
      href: "/punjab-e-challan/",
    },
    {
      label: "Islamabad e-Challan",
      note: "Check by vehicle number or CNIC on the ITP portal.",
      href: "/islamabad-e-challan/",
    },
    {
      label: "Punjab Vehicle Verification",
      note: "MTMIS record by registration number and date — or SMS 8785.",
      href: "/punjab-vehicle-verification/",
    },
    {
      label: "Sindh Vehicle Verification",
      note: "Excise Sindh record by registration number, all Sindh plates.",
      href: "/sindh-vehicle-verification/",
    },
  ],
};

const LINK_HEADINGS: Record<string, string> = {
  "/electricity-bills/": "Check a DISCO bill — tools and guides",
  "/gas-bills/": "SNGPL & SSGC bill pages",
  "/water-bills/": "Water bill pages by city",
  "/internet-bills/": "Telecommunications Companies",
  "/suthra-punjab/": "Suthra Punjab — bill check, tools and help",
  "/vehicle-challan/": "Vehicle and e-challan checks",
};

function HubPage(): ReactElement {
  const { path } = useRouteLocation();
  const route = getRoute(path);
  if (!route) {
    return createElement(
      "p",
      { className: "text-[15px] text-ink-2" },
      "Page not found.",
    );
  }
  const h1 =
    route.breadcrumbs[route.breadcrumbs.length - 1]?.label ?? "Bills";
  const links = HUB_LINKS[route.path] ?? [];
  const content = route.content ?? [];
  const faq = route.faq ?? [];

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
        h1,
      ),
    ),
    links.length > 0 &&
      createElement(
        "section",
        { className: "space-y-3", "aria-label": "Where to check" },
        createElement(
          "h2",
          { className: "text-lg font-semibold text-ink" },
          LINK_HEADINGS[route.path] ?? "Where to check",
        ),
        route.path === "/internet-bills/"
          ? createElement(TelecomCompanies)
          : createElement(
          "div",
          { className: "grid gap-3 sm:grid-cols-2" },
          links.map((l) =>
            createElement(
              "a",
              {
                key: l.href + l.label,
                href: l.external ? l.href : toHref(l.href),
                ...(l.external
                  ? { target: "_blank", rel: "noreferrer" }
                  : {}),
                className:
                  "block rounded-2xl border border-slate-200/80 dark:border-line bg-surface shadow-oneui p-5 transition-colors hover:border-oneui",
              },
              createElement(
                "span",
                { className: "block text-sm font-medium text-ink" },
                l.label,
              ),
              createElement(
                "span",
                { className: "mt-1 block text-sm text-ink-2" },
                l.note,
              ),
            ),
          ),
        ),
      ),
    content.length > 0 &&
      createElement(
        "section",
        {
          className:
            "bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-6 sm:p-8",
        },
        createElement(ContentBlocks, { blocks: content }),
      ),
    faq.length > 0 &&
      createElement(
        "section",
        { className: "space-y-4" },
        createElement(
          "h2",
          {
            className:
              "text-2xl font-semibold tracking-[-0.01em] text-ink",
          },
          "Frequently asked questions",
        ),
        createElement(ContentBlocks, {
          blocks: [{ type: "faq", items: faq }],
        }),
      ),
  );
}

/* ------------------------------------------------------------------ */
/* Electricity hub                                                     */
/* ------------------------------------------------------------------ */

const electricityContent: ContentBlock[] = [
  {
    type: "paragraph",
    text: "Electricity bills in Pakistan come from 11 distribution companies (DISCOs), one per region. MyBillPak checks all 11 live from the official PITC portal — free, no sign-up, with your 14-digit reference number. Pick your company above to check a bill, or read on for how the tariff works.",
  },
  { type: "heading", level: 2, text: "The 11 electricity companies" },
  {
    type: "table",
    headers: ["Company", "Areas served", "Helpline"],
    rows: PROVIDERS.filter((p) =>
      [
        "iesco",
        "lesco",
        "mepco",
        "fesco",
        "gepco",
        "pesco",
        "hesco",
        "hazeco",
        "sepco",
        "qesco",
        "tesco",
      ].includes(p.id),
    ).map((p) => [p.name, p.region, p.helpline]),
  },
  {
    type: "heading",
    level: 2,
    text: "How electricity bills and tariffs work in Pakistan",
  },
  {
    type: "paragraph",
    text: `Domestic bills follow the NEPRA uniform tariff (${TARIFF_SOURCE}). There are three kinds of consumer. Lifeline homes using up to 100 units a month pay the cheapest rates and no taxes. Protected homes — those that used 200 units or fewer in each of the last 6 months — pay the protected rates below. Everyone else is unprotected: every unit in the month is charged at the rate of the slab the month's total falls into, so crossing a slab boundary raises the rate on all units, not just the extra ones.`,
  },
  {
    type: "table",
    headers: [
      "Category",
      "Units in a month",
      "Energy rate (Rs/unit)",
      "Fixed charge (Rs/kW)",
    ],
    rows: [
      ["Lifeline", "Up to 50", "3.95", "—"],
      ["Lifeline", "51 – 100", "7.74", "—"],
      ["Protected", "1 – 100", "10.54", "200"],
      ["Protected", "101 – 200", "13.01", "300"],
      ["Unprotected", "1 – 100", "22.44", "275"],
      ["Unprotected", "101 – 200", "28.91", "300"],
      ["Unprotected", "201 – 300", "33.10", "350"],
      ["Unprotected", "301 – 400", "36.46", "400"],
      ["Unprotected", "401 – 500", "38.95", "500"],
      ["Unprotected", "501 – 600", "40.22", "675"],
      ["Unprotected", "601 – 700", "41.85", "675"],
      ["Unprotected", "Above 700", "47.20", "675"],
    ],
  },
  {
    type: "paragraph",
    text: `On top of the energy charge, bills carry a Fuel Price Adjustment of Rs ${CURRENT_FPA_RATE} per unit (on November 2026 bills) and a Quarterly Tariff Adjustment of Rs ${CURRENT_QTA_RATE} per unit (September–November 2026 bills) — both change regularly, so always read them from your own bill. GST is 18% on the energy, fixed, FPA, QTA and surcharge lines. The FC/DSS surcharge is Rs 0.43 per unit for protected consumers and Rs 3.23 for unprotected. There is no TV fee and no electricity duty on most Punjab bills since July 2025. The bill estimator on the home page uses exactly these figures.`,
  },
    {
    type: "image",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Transmission_Lines_at_Sunset.jpg/960px-Transmission_Lines_at_Sunset.jpg",
    variant: "wide",
    alt: "High-voltage transmission lines on lattice towers at sunset",
    caption: "Transmission lines carry power to the 11 DISCOs that bill your home. Photo: Kkiefuik, CC BY 4.0, via Wikimedia Commons.",
    width: 900,
    height: 600,
  },
  { type: "heading", level: 2, text: "Free tools on this site" },
  {
    type: "paragraph",
    text: "The site carries an electricity bill calculator (units, consumer type and sanctioned load in, estimated bill out), a meter reading tracker that projects your month's usage from weekly readings, and a saved-bills view where saved bills keep their due dates. The guides linked above explain protected vs unprotected slabs, the tax lines on your bill, and where the reference number sits.",
  },
  {
    type: "links",
    items: [
      { label: "LESCO detection bill — extra units explained", href: "/guides/lesco-detection-bill/" },
      { label: "Pay your electricity bill in installments", href: "/guides/electricity-bill-installment-plan/" },
      { label: "Check your electricity bill from abroad", href: "/guides/check-electricity-bill-from-abroad/" },
      { label: "How to reduce your electricity bill", href: "/guides/how-to-reduce-electricity-bill/" },
      { label: "Bill check karne ka tarika (Roman Urdu)", href: "/guides/bijli-ka-bill-check-karne-ka-tarika/" },
      { label: "Apply for net metering with LESCO", href: "/guides/net-metering-apply-lesco/" },
      { label: "Check a bill on the official PITC portal", href: "https://bill.pitc.com.pk" },
    ],
  },
  {
    type: "callout",
    tone: "info",
    text: "MyBillPak is an independent helper site. It is not affiliated with, authorised or endorsed by any electricity company, PITC, NEPRA or any government body. All bills are issued by your electricity company and checked here from its official portal.",
  },
  {
    type: "cta",
    title: "Check your electricity bill",
    text: "Pick your company above, or open the checker on the home page.",
    label: "Open the bill checker",
    href: "/",
  },
];

const electricityFaqs = [
  {
    q: "Which company supplies my electricity?",
    a: "Look at the header of any previous bill — it names the company (IESCO, LESCO, MEPCO and so on). The table above maps each company to its districts, so your city tells you too.",
  },
  {
    q: "Can I check any DISCO bill on MyBillPak?",
    a: "Yes. All 11 electricity companies are checked live from the official PITC portal, free and with no sign-up. Pick your company from the cards above and enter your 14-digit reference number.",
  },
  {
    q: "What is the 14-digit reference number?",
    a: "It is the Reference No. printed in the top-left summary box of every electricity bill. Enter all 14 digits without spaces, dashes or the trailing R/U letter.",
  },
  {
    q: "Why did my bill jump when I crossed 200 units?",
    a: "Protected status is lost for any month over 200 units, so the whole month is billed at unprotected rates — and unprotected billing charges every unit at the rate of the slab the month's total falls into. A 199-unit bill and a 201-unit bill can cost nearly double.",
  },
  {
    q: "What is FPA on my bill?",
    a: "Fuel Price Adjustment — a monthly per-unit charge (or credit) that follows fuel costs. It is the main reason two months with the same units cost differently. On November 2026 bills it was Rs 2.3673 per unit; it changes every month, so read it from your own bill.",
  },
  {
    q: "How do I pay my electricity bill online?",
    a: "At banks and through JazzCash and Easypaisa, using the reference number on the bill. The duplicate bill you download from MyBillPak shows the Reference Number, Consumer ID and both payable amounts, and is accepted at banks and through JazzCash and Easypaisa.",
  },
];

/* ------------------------------------------------------------------ */
/* Gas hub                                                             */
/* ------------------------------------------------------------------ */

const gasContent: ContentBlock[] = [
  {
    type: "paragraph",
    text: "Gas bills in Pakistan come from two companies: SNGPL in the north and SSGC in the south. MyBillPak does not check gas bills live — this page is an overview of who serves you, the current OGRA tariff, and where to check and pay. Gas lookup may be added later; electricity lookup is the only live check on this site today.",
  },
  { type: "heading", level: 2, text: "SNGPL and SSGC — who serves you" },
  {
    type: "table",
    headers: ["Company", "Areas", "Helpline"],
    rows: [
      ["SNGPL", "Punjab, Khyber Pakhtunkhwa, Islamabad", "1199"],
      ["SSGC", "Sindh, Balochistan", "1199 / 021-99021000"],
    ],
  },
  {
    type: "heading",
    level: 2,
    text: "Domestic gas tariff (OGRA, in force 2026–27)",
  },
  {
    type: "paragraph",
    text: "OGRA notified the domestic gas sale prices in notification OGRA-10-3(8)/2024, dated 29 June 2025 and effective 1 July 2025. The government kept consumer prices unchanged for FY2026-27, so these are the rates on your bill today. A protected consumer is a home whose average use over the four winter months (November to February) is 0.9 hm³ or less.",
  },
  {
    type: "table",
    headers: [
      "Monthly use",
      "Protected (Rs/MMBTU)",
      "Non-protected (Rs/MMBTU)",
    ],
    rows: [
      ["Up to 0.25 hm³", "200", "500"],
      ["Up to 0.5 hm³", "250", "—"],
      ["Up to 0.6 hm³", "300", "850"],
      ["Up to 0.9 hm³", "350", "—"],
      ["Up to 1 hm³", "—", "1,250"],
      ["Up to 1.5 hm³", "—", "1,450"],
      ["Up to 2 hm³", "—", "1,900"],
      ["Up to 3 hm³", "—", "3,300"],
      ["Up to 4 hm³", "—", "3,800"],
      ["Above 4 hm³", "—", "4,200"],
    ],
  },
  {
    type: "paragraph",
    text: "Fixed charges are Rs 600 a month for protected consumers and Rs 1,500 a month for non-protected consumers using up to 1.5 hm³, rising to Rs 3,000 above 1.5 hm³. Meter rent is Rs 40 a month. GST applies on top, as on your bill.",
  },
  { type: "heading", level: 2, text: "Worked example: a 1 hm³ non-protected home" },
  {
    type: "paragraph",
    text: "Take a non-protected home that used 100 cubic metres (1 hm³) in the month. The energy works out to about 3.34 MMBTU, charged across two slabs — the first 0.6 hm³ at Rs 850 per MMBTU and the remaining 0.4 hm³ at Rs 1,250 — a gas charge of about Rs 3,377. Add the Rs 1,500 fixed charge and Rs 40 meter rent: about Rs 4,917 before GST, or about Rs 5,802 once 18% GST is added. The full step-by-step, including how the cubic metres turn into MMBTU, is in the SNGPL tariff guide.",
  },
  { type: "heading", level: 2, text: "Are you protected? Work out your winter average" },
  {
    type: "paragraph",
    text: "A protected consumer is a home whose average use over the four winter months — November, December, January and February — is 0.9 hm³ or less. Add the four months' use from your bills and divide by four: if the average is 0.9 hm³ or less, you get the cheaper protected slabs (Rs 200–350 per MMBTU and a Rs 600 fixed charge); above it, you pay non-protected rates. Winter is when it matters most — heating pushes use up, and the winter average is what decides protected status.",
  },
    {
    type: "image",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Gas_pipeline_bridge_Dolne_Zelenice.jpg/960px-Gas_pipeline_bridge_Dolne_Zelenice.jpg",
    variant: "card",
    alt: "A gas pipeline carried across a river on a bridge",
    caption: "Gas reaches homes through pipelines \u2014 SNGPL in the north, SSGC in the south. Photo: Szombat78, CC0, via Wikimedia Commons.",
    width: 900,
    height: 675,
  },
  { type: "heading", level: 2, text: "Gas safety" },
  {
    type: "callout",
    tone: "warning",
    text: "If you smell gas, do not switch anything on or off and do not use a phone inside the room. Get everyone out, let fresh air in, and call 1199 from outside, well away from the smell. If there is a fire or someone feels unwell, call Rescue 1122.",
  },
  {
    type: "callout",
    tone: "info",
    text: "MyBillPak is an independent helper site. It is not affiliated with, authorised or endorsed by SNGPL, SSGC, OGRA or any government body. Gas bills are issued by your gas company and checked on its own website.",
  },
  {
    type: "links",
    items: [
      { label: "SNGPL gas tariff rates — full guide", href: "/guides/sngpl-gas-tariff-rates/" },
      { label: "Utility helplines & complaint numbers", href: "/guides/utility-helplines-complaint-numbers/" },
      { label: "SNGPL bill", href: "/sngpl-bill/" },
    ],
  },
  {
    type: "cta",
    title: "Check your gas bill on the official site",
    text: "SNGPL customers use the SNGPL website; SSGC customers use the SSGC website.",
    label: "sngpl.com.pk",
    href: "https://sngpl.com.pk",
  },
];

const gasFaqs = [
  {
    q: "Can MyBillPak check my SNGPL or SSGC gas bill?",
    a: "No — not yet. MyBillPak's live lookup covers the 11 electricity companies only. Check a gas bill on the SNGPL or SSGC website, or pay it from your bank app, JazzCash or Easypaisa using the consumer number on the bill.",
  },
  {
    q: "What is the gas helpline number?",
    a: "1199 for both SNGPL and SSGC — it is the gas emergency and complaint line. SSGC also lists 021-99021000 for its Karachi head office.",
  },
  {
    q: "What are the current domestic gas rates?",
    a: "Protected homes pay Rs 200 to Rs 350 per MMBTU across four slabs, plus a Rs 600 monthly fixed charge. Non-protected homes pay Rs 500 to Rs 4,200 per MMBTU across eight slabs, plus Rs 1,500 (or Rs 3,000 above 1.5 hm³). These are the OGRA rates effective 1 July 2025, unchanged for FY2026-27.",
  },
  {
    q: "How much is a 1 hm³ gas bill?",
    a: "For a non-protected home, about Rs 5,802 including 18% GST: a gas charge of about Rs 3,377 across the two slabs, plus the Rs 1,500 fixed charge and Rs 40 meter rent. A protected home pays less — the protected slabs are Rs 200 to Rs 350 per MMBTU with a Rs 600 fixed charge.",
  },
  {
    q: "What is a protected gas consumer?",
    a: "A domestic consumer whose average use over the four winter months — November, December, January and February — is 0.9 hm³ or less (90 m³ a month, 360 m³ in total). Protected homes get the cheaper slabs.",
  },
  {
    q: "What should I do if I smell gas at home?",
    a: "Treat it as an emergency. Do not switch lights or appliances on or off, do not light anything, and do not use a phone in the room. Get everyone outside and call 1199 from a safe distance. If there is a fire or someone feels unwell, call Rescue 1122.",
  },
  {
    q: "What is my SNGPL consumer number?",
    a: "It is the 11-digit consumer number printed on your SNGPL bill. You need it for the online complaint form and for most bill checks and payments. SSGC bills use a customer number instead — both are printed on the bill itself.",
  },
];

/* ------------------------------------------------------------------ */
/* Water hub                                                           */
/* ------------------------------------------------------------------ */

const waterContent: ContentBlock[] = [
  {
    type: "paragraph",
    text: "Water bills in Pakistan come from city agencies, not one national company. MyBillPak does not check water bills live — this page is an overview of who supplies water in each city, the helplines, and where to check your bill. Electricity lookup is the only live check on this site today.",
  },
  { type: "heading", level: 2, text: "Who supplies water in your city" },
  {
    type: "table",
    headers: ["Agency", "Cities", "Helpline"],
    rows: [
      ["WASA Lahore", "Lahore", "1334"],
      ["WASA Rawalpindi", "Rawalpindi", "1334"],
      ["WASA Faisalabad", "Faisalabad", "1334"],
      ["WASA Multan", "Multan", "1334"],
      ["WASA Gujranwala", "Gujranwala", "1334"],
      ["KWSC", "Karachi", "1334"],
      ["Suthra Punjab", "Punjab (sanitation)", "1139"],
    ],
  },
  { type: "heading", level: 2, text: "How to check your water bill in Pakistan" },
  {
    type: "paragraph",
    text: "For Lahore, use the WASA Lahore bill search at cms.wasalhr.pk/DuplicateBill/searchBill and enter the 8-digit account number from any old bill. For the other Punjab WASAs, open the WASA Punjab portal (wasa.punjab.gov.pk), go to Billing and then Duplicate Bills, and enter the account number from any old bill. For Karachi, open the KWSC website (kwsc.gos.pk) and enter your 12-character consumer number, which starts with a letter. If you have lost every old bill, call 1334 with your home address and CNIC ready, or visit your nearest WASA customer centre with your property papers and CNIC.",
  },
  {
    type: "heading",
    level: 2,
    text: "Suthra Punjab is not a water bill",
  },
  {
    type: "paragraph",
    text: "Suthra Punjab (helpline 1139) handles solid waste and sanitation complaints across Punjab — missed rubbish collection, for example. It does not issue water bills and cannot help with a water bill. Water supply, sewerage and drainage complaints go to WASA on 1334.",
  },
  { type: "heading", level: 2, text: "Water bill pages by city — which page is yours" },
  {
    type: "paragraph",
    text: "Each agency has its own page here. WASA Lahore covers its 8-digit account number and duplicate-bill search; WASA Rawalpindi, WASA Faisalabad, WASA Multan and WASA Gujranwala use the WASA Punjab portal with the account number from an old bill. KWSC Karachi covers the 12-character consumer number starting with a letter. Use the page for the property's city — a Lahore number will not open on Karachi's portal.",
  },
  {
    type: "image",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Water_Tank_Dhab_Kalan.jpg/960px-Water_Tank_Dhab_Kalan.jpg",
    variant: "wide",
    alt: "A raised water storage tank against the sky",
    caption: "City water agencies store and supply water locally \u2014 there is no national water bill. Photo: White.pearl7, CC BY-SA 4.0, via Wikimedia Commons.",
    width: 900,
    height: 465,
  },
  { type: "heading", level: 2, text: "Account number, consumer number, or no number at all" },
  {
    type: "paragraph",
    text: "Punjab WASA bills carry an account number (8 digits in Lahore); KWSC Karachi bills carry a 12-character consumer number beginning with a letter. Lost every bill? Neither portal recovers the number online — call 1334 with address and CNIC ready, or visit the nearest WASA customer centre with property papers and CNIC. Sanitation is separate: Suthra Punjab on 1139; water and sewerage stay with WASA/KWSC on 1334.",
  },
  {
    type: "links",
    items: [
      { label: "WASA Lahore bill", href: "/wasa-lahore-bill/" },
      { label: "WASA Rawalpindi bill", href: "/wasa-rawalpindi-bill/" },
      { label: "WASA Faisalabad bill", href: "/wasa-faisalabad-bill/" },
      { label: "WASA Multan bill", href: "/wasa-multan-bill/" },
      { label: "WASA Gujranwala bill", href: "/wasa-gujranwala-bill/" },
      { label: "KWSC Karachi bill", href: "/kwsc-karachi-bill/" },
      { label: "Suthra Punjab", href: "/suthra-punjab/" },
    ],
  },
  {
    type: "callout",
    tone: "info",
    text: "MyBillPak is an independent helper site. It is not affiliated with, authorised or endorsed by any WASA, KWSC, Suthra Punjab or any government body. Water bills are issued by your city's water agency and checked on its own portal.",
  },
  {
    type: "cta",
    title: "Check your water bill on the official portal",
    text: "Lahore customers use the WASA Lahore bill search; Karachi customers use the KWSC website.",
    label: "cms.wasalhr.pk",
    href: "https://cms.wasalhr.pk/DuplicateBill/searchBill",
  },
];

const waterFaqs = [
  {
    q: "How to check water bills online?",
    a: "Open your city's official portal: the WASA Lahore bill search at cms.wasalhr.pk/DuplicateBill/searchBill with the 8-digit account number from any old bill, the WASA Punjab portal for the other Punjab WASAs, or kwsc.gos.pk for Karachi with your 12-character consumer number. MyBillPak does not check water bills live.",
  },
  {
    q: "What if I can't pay my water bill?",
    a: "Call WASA on 1334 with your home address and CNIC ready, or visit your nearest WASA customer centre with your property papers and CNIC, and ask about your account. MyBillPak cannot arrange payment plans or extensions — only WASA can advise on your bill.",
  },
  {
    q: "Can MyBillPak check my WASA water bill?",
    a: "No — not yet. MyBillPak's live lookup covers the 11 electricity companies only. Check a water bill on your city's official portal: the WASA Lahore bill search at cms.wasalhr.pk/DuplicateBill/searchBill for Lahore, the WASA Punjab portal for the other Punjab WASAs, or kwsc.gos.pk for Karachi.",
  },
  {
    q: "What is the WASA helpline number?",
    a: "1334. It is the complaint helpline for the Punjab WASAs (Lahore, Rawalpindi, Faisalabad, Multan and Gujranwala) and KWSC Karachi lists it too. WASA Lahore also takes complaints on WhatsApp at 0334-1334470.",
  },
  {
    q: "How do I check my WASA Lahore bill online?",
    a: "Open the WASA Lahore bill search at cms.wasalhr.pk/DuplicateBill/searchBill and enter the 8-digit account number from any old bill. You can also pay from your bank app or wallet — Lahore bills carry a Raast QR code you can scan to pay without typing anything.",
  },
  {
    q: "How do I check my Karachi water bill?",
    a: "Open the KWSC website (kwsc.gos.pk) and enter your consumer number. It is 12 characters long and starts with a letter. KWSC was formerly called KWSB — the consumer number, bill history and website are the same, only the name changed.",
  },
  {
    q: "What is Suthra Punjab's 1139 number for?",
    a: "Sanitation and solid waste complaints in Punjab, such as missed rubbish collection. It is not a water billing line — water supply, sewerage and drainage go to WASA on 1334.",
  },
  {
    q: "I lost my water bill — how do I find my account number?",
    a: "Call 1334 with your home address and CNIC ready, or visit your nearest WASA customer centre with your property papers and CNIC. The number cannot be recovered online without an old bill.",
  },
];

/* ------------------------------------------------------------------ */
/* Internet hub                                                        */
/* ------------------------------------------------------------------ */

const internetContent: ContentBlock[] = [
  {
    type: "paragraph",
    text: "Home internet in Pakistan comes mainly from PTCL (nationwide, including Flash Fiber) and fibre providers such as Nayatel. MyBillPak does not check internet bills live — this page is an overview of the main providers, their helplines, and what to do when your connection is down. Electricity lookup is the only live check on this site today.",
  },
  { type: "heading", level: 2, text: "PTCL and Nayatel" },
  {
    type: "table",
    headers: ["Provider", "Coverage", "Helpline"],
    rows: [
      ["PTCL / Flash Fiber", "Nationwide — the widest reach", "1218"],
      ["Nayatel", "Islamabad, Rawalpindi, Faisalabad, selected Lahore areas", "1441"],
    ],
  },
  { type: "heading", level: 2, text: "If your internet is down" },
  {
    type: "list",
    ordered: true,
    items: [
      "Check whether mobile data still works on your phone — if it does, the fault is with your home line, not the whole network.",
      "Look at the lights on your router and restart it once.",
      "Ask neighbours on the same company whether they are offline too — if they are, it is a street or area fault.",
      "Call your provider: PTCL on 1218, Nayatel on 1441 (press 1 for technical support). Note the complaint number they give you.",
      "If the fault drags on, escalate to the Pakistan Telecommunication Authority (PTA) on 0800-55055 or at complaint.pta.gov.pk, with your complaint number and dates.",
    ],
  },
  { type: "heading", level: 2, text: "How to check your internet bill" },
  {
    type: "list",
    items: [
      "PTCL: open DBill at dbill.ptcl.net.pk with your phone number (without the area code) and your 10-digit Account ID for a printable duplicate bill — or use Bill Inquiry on ptcl.com.pk for the amount due.",
      "Nayatel: sign in to the Customer Portal with your User ID and NTL number.",
      "StormFiber: sign in at my.stormfiber.com with your registered mobile number to view invoices.",
    ],
  },
  { type: "heading", level: 2, text: "Paying your internet bill" },
  {
    type: "paragraph",
    text: "Pay through your provider's app or website, your bank's bill payment, or JazzCash and Easypaisa, using the account or customer number on the bill. Keep the payment receipt and any complaint number until the next bill confirms the payment.",
  },
  { type: "heading", level: 2, text: "Internet bill pages by provider" },
  {
    type: "paragraph",
    text: "Each provider page prepares the exact ID its portal asks for: PTCL bill — phone number without area code plus the 10-digit Account ID for DBill; Nayatel bill — User ID and NTL number for the Customer Portal; StormFiber bill — registered mobile number at my.stormfiber.com. Complaints: PTCL 1218, Nayatel 1441, PTA 0800-55055 if a provider does not resolve it.",
  },
  {
    type: "image",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/ELECOM_WRC-300FEBK_WPS_WiFi_router_2.jpg/960px-ELECOM_WRC-300FEBK_WPS_WiFi_router_2.jpg",
    variant: "inset",
    alt: "A home Wi-Fi router with its antennas up",
    caption: "Your router is the first thing to check when the internet drops. Photo: Syced, CC0, via Wikimedia Commons.",
    width: 900,
    height: 675,
  },
  { type: "heading", level: 2, text: "Bill problem or connection problem?" },
  {
    type: "paragraph",
    text: "Separate billing from connection problems. A wrong amount or unregistered payment needs the account number and your receipt. No sync, a red LOS light or slow speeds start with the router restart and neighbour check above, and need a complaint number from technical support — keep it, with dates, for a PTA escalation if 48 hours pass unfixed.",
  },
  {
    type: "links",
    items: [
      { label: "PTCL bill", href: "/ptcl-bill/" },
      { label: "Nayatel bill", href: "/nayatel-bill/" },
      { label: "StormFiber bill", href: "/stormfiber-bill/" },
      { label: "Utility helplines & complaint numbers", href: "/guides/utility-helplines-complaint-numbers/" },
    ],
  },
  {
    type: "callout",
    tone: "info",
    text: "MyBillPak is an independent helper site. It is not affiliated with, authorised or endorsed by PTCL, Nayatel, PTA or any government body. Internet bills are issued by your provider and checked on its own app or website.",
  },
  {
    type: "links",
    items: [
      { label: "PTCL bill", href: "/ptcl-bill/" },
      { label: "Nayatel bill", href: "/nayatel-bill/" },
      { label: "StormFiber bill", href: "/stormfiber-bill/" },
      { label: "Utility helplines & complaint numbers", href: "/guides/utility-helplines-complaint-numbers/" },
    ],
  },
  {
    type: "cta",
    title: "Check your internet bill on the official site",
    text: "PTCL customers use the PTCL website and app; Nayatel customers use the My Nayatel app.",
    label: "ptcl.com.pk",
    href: "https://ptcl.com.pk",
  },
];

const internetFaqs = [
  {
    q: "Can MyBillPak check my PTCL or Nayatel bill?",
    a: "No — not yet. MyBillPak's live lookup covers the 11 electricity companies only. Check an internet bill on your provider's app or website, or pay it from your bank app, JazzCash or Easypaisa.",
  },
  {
    q: "What is the PTCL helpline?",
    a: "1218, 24 hours. PTCL also takes complaints on WhatsApp at 0331 2181218 — send “Hi” and follow the menu — and by email at care@ptcl.net.pk.",
  },
  {
    q: "What is the Nayatel helpline?",
    a: "1441, then press 1 for technical support, which runs 24 hours. Nayatel also takes queries on WhatsApp at +92 51 111 11 44 44 and by SMS on 8116, and faults can be reported in the My Nayatel app.",
  },
  {
    q: "How do I check my Nayatel bill?",
    a: "Sign in to the Nayatel Customer Portal with your User ID and NTL number. For help with the portal or the bill, call the helpline on 1441 and press 1 for technical support.",
  },
  {
    q: "My internet is down — what do I check first?",
    a: "Three things: whether mobile data still works on your phone, what the lights on your router show, and whether neighbours on the same company are also offline. Those checks tell you whether the fault is yours, your street's or the whole network — then call your provider with that information.",
  },
  {
    q: "How do I escalate an unresolved internet complaint?",
    a: "Complain to your provider first and keep the complaint number and dates. If 48 hours pass with no resolution, take the ticket to the Pakistan Telecommunication Authority (PTA) at complaint.pta.gov.pk, through the PTA CMS app, or on the toll-free helpline 0800-55055.",
  },
  {
    q: "How do I pay my internet bill?",
    a: "Through your provider's app or website, your bank's bill payment, or JazzCash and Easypaisa, using the account or customer number printed on the bill. Keep the receipt until the next bill confirms the payment.",
  },
];

/* ------------------------------------------------------------------ */
/* Civic & Municipal Services hub — Suthra Punjab                     */
/*                                                                     */
/* Facts come ONLY from the verified /suthra-punjab-bill/ info page:  */
/* province-wide Punjab sanitation programme since 1 July 2025,      */
/* 20-digit PSID, portal suthra.punjab.gov.pk/bill-check.php,         */
/* helpline 1139 (toll-free), urban residential fee table from the    */
/* Punjab notification of 21 Sep 2026, 10% surcharge after due date, */
/* ePay Punjab / wallet payment, no cash to field staff. No district  */
/* list is claimed — the programme covers Punjab province-wide.       */
/* ------------------------------------------------------------------ */

const civicContent: ContentBlock[] = [
  {
    type: "paragraph",
    text: "Suthra Punjab is the Punjab government's province-wide sanitation programme — door-to-door waste collection, street sweeping, drain cleaning and waste disposal. Since 1 July 2025, property owners in Punjab pay a monthly sanitation fee (also called the cleanliness fee) for this service. The fee is billed separately from electricity, gas and water: it is not added to any of those bills. MyBillPak does not fetch Suthra Punjab bills — check them on the official Suthra Punjab portal with the 20-digit PSID from your bill.",
  },
  { type: "heading", level: 2, text: "What Suthra Punjab covers" },
  {
    type: "list",
    items: [
      "Door-to-door waste collection from homes and shops.",
      "Street sweeping and cleaning of public places.",
      "Drain cleaning and waste disposal across Punjab.",
    ],
  },
  {
    type: "paragraph",
    text: "The programme covers Punjab province-wide. It is a sanitation service, not a water service: water supply, sewerage and drainage complaints go to your city's WASA on 1334, while missed rubbish collection and other sanitation complaints go to Suthra Punjab on 1139.",
  },
  { type: "heading", level: 2, text: "How to check your Suthra Punjab bill" },
  {
    type: "list",
    ordered: true,
    items: [
      "Keep your printed Suthra Punjab bill (or a clear photo of it) in front of you and find the 20-digit PSID — the Payment Slip ID, printed in a field labelled PSID, Payment Slip ID or consumer reference.",
      "Open the official Bill Check page at suthra.punjab.gov.pk/bill-check.php.",
      "Enter the 20-digit PSID exactly as printed — all 20 digits — and submit.",
      "The portal shows the billing month, the amount due, the due date and your service category (residential or commercial, and the property size). A 10% surcharge applies after the due date.",
    ],
  },
  {
    type: "paragraph",
    text: "You do not need your CNIC, mobile number or consumer number to check the bill — the PSID is the only thing the bill check asks for. Never enter your PSID on any unofficial website.",
  },
  { type: "heading", level: 2, text: "Monthly sanitation fee (urban residential)" },
  {
    type: "paragraph",
    text: "The fee depends on property size and category. The urban residential rates below are from the Government of Punjab (Local Government and Community Development Department) notification of 21 September 2026, effective 1 July 2026. Rural rates are lower, and commercial rates depend on the type and scale of the business. Fee rates can be revised — your printed bill is always the final word on what you owe.",
  },
  {
    type: "table",
    headers: ["Urban residential property", "Monthly fee"],
    rows: [
      ["Up to 5 marla", "Rs 300"],
      ["Above 5 to 10 marla", "Rs 500"],
      ["Above 10 to 20 marla (1 kanal)", "Rs 1,000"],
      ["Above 20 to 40 marla (2 kanal)", "Rs 2,000"],
      ["Above 40 marla (2+ kanal)", "Rs 5,000"],
    ],
  },
  { type: "heading", level: 2, text: "Which slab is my house in?" },
  {
    type: "paragraph",
    text: "The slab is set by the property size on your bill, and the boundary sizes sit in the lower slab: a 5-marla house pays Rs 300, a 10-marla house Rs 500, a 20-marla house Rs 1,000 and a 40-marla house Rs 2,000 — the higher rate starts only above the boundary. If the size on your bill looks wrong, that is what to question on 1139, because the size decides the fee.",
  },
  { type: "heading", level: 2, text: "How to pay a Suthra Punjab bill" },
  {
    type: "paragraph",
    text: "Pay through the ePay Punjab app or web portal (Local Government and Community Development section, then Suthra Punjab Sanitation Fee) using the 20-digit PSID, or through JazzCash, Easypaisa or another wallet under Government Payments. There are no transaction charges through ePay Punjab — you pay only the amount on the bill. Never pay cash to field staff — all Suthra Punjab bills are paid digitally through ePay Punjab.",
  },
    {
    type: "image",
    src: "https://upload.wikimedia.org/wikipedia/commons/5/57/Town_janitor.jpg",
    variant: "inset",
    alt: "A sanitation worker sweeping a street",
    caption: "Suthra Punjab covers door-to-door waste collection and street sweeping. Photo: Rangbaz, CC BY-SA 4.0, via Wikimedia Commons.",
    width: 640,
    height: 960,
  },
  { type: "heading", level: 2, text: "Helpline 1139" },
  {
    type: "paragraph",
    text: "Call the citizen helpline on 1139 (toll-free) for billing help — including a PSID that is not accepted, a missing bill, or a wrong amount. You can also scan the QR code printed on your bill, which opens the official bill-verification page.",
  },
  {
    type: "callout",
    tone: "info",
    text: "MyBillPak is an independent helper site. It is not affiliated with, authorised or endorsed by Suthra Punjab, the Punjab government or any government body. Sanitation bills are issued by the Suthra Punjab programme and checked on its own portal.",
  },
  {
    type: "links",
    items: [
      { label: "Suthra Punjab fee rates by property size", href: "/guides/suthra-punjab-fee-rates/" },
      { label: "Suthra Punjab bill check", href: "/suthra-punjab-bill/" },
      { label: "Utility helplines & complaint numbers", href: "/guides/utility-helplines-complaint-numbers/" },
      { label: "Check your Suthra Punjab bill on the official portal", href: "https://suthra.punjab.gov.pk/bill-check.php" },
    ],
  },
  {
    type: "cta",
    title: "Check your Suthra Punjab bill",
    text: "Use your 20-digit PSID on the official portal — these bills are checked there, not on MyBillPak.",
    label: "Open the Suthra Punjab bill check",
    href: "/suthra-punjab-bill/",
  },
];

const civicFaqs = [
  {
    q: "What is Suthra Punjab?",
    a: "The Punjab government's province-wide sanitation programme — door-to-door waste collection, street sweeping, drain cleaning and waste disposal. Since 1 July 2025, property owners in Punjab pay a monthly sanitation fee for this service.",
  },
  {
    q: "Can I check a Suthra Punjab bill on MyBillPak?",
    a: "No. MyBillPak's live lookup covers the 11 PITC electricity companies only. Check your sanitation bill on suthra.punjab.gov.pk/bill-check.php with your 20-digit PSID.",
  },
  {
    q: "What is the PSID on a Suthra Punjab bill?",
    a: "The PSID (Payment Slip ID) is a 20-digit number printed on your sanitation bill, in a field labelled PSID, Payment Slip ID or consumer reference. It is the only thing the official bill check asks for.",
  },
  {
    q: "How much is the Suthra Punjab fee for my house?",
    a: "For urban homes: Rs 300 a month up to 5 marla, Rs 500 above 5 to 10 marla, Rs 1,000 above 10 to 20 marla, Rs 2,000 above 20 to 40 marla, and Rs 5,000 above 40 marla. Rural rates are lower. Your printed bill is the final word — rates can be revised.",
  },
  {
    q: "Do I pay the Suthra fee every month?",
    a: "Yes — it is a monthly fee, charged since 1 July 2025 for door-to-door waste collection, street sweeping, drain cleaning and waste disposal. A 10% surcharge applies after the due date, so pay before the date printed on the bill.",
  },
  {
    q: "How do I pay my Suthra Punjab bill?",
    a: "Through the ePay Punjab app or web portal using the 20-digit PSID, or through JazzCash, Easypaisa or another wallet under Government Payments. Never pay cash to field staff — manual cash collection is prohibited.",
  },
  {
    q: "What is the Suthra Punjab helpline?",
    a: "1139, toll-free. Call it for billing help — a PSID that is not accepted, a missing bill, or a wrong amount — or for sanitation complaints such as missed rubbish collection.",
  },
];

/* ------------------------------------------------------------------ */
/* Records                                                             */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* Vehicle & challan hub                                               */
/* ------------------------------------------------------------------ */

/**
 * Vehicle & Challan Checks (Dec 2026). Four handoff checks — Punjab
 * and Islamabad e-challan, Punjab MTMIS and Sindh vehicle
 * verification. All four portals are captcha/session-gated, so no
 * record is fetched here: each page prepares the visitor's details
 * and opens the official portal. Fraud note: genuine PSCA challan SMS
 * come only from 9915 and never include a payment link (PSCA advisory
 * Sep 2026); 8119 is K-Electric's SMS, not an e-challan code.
 */
const vehicleContent: ContentBlock[] = [
  {
    type: "paragraph",
    text: "Traffic challans and vehicle records in Pakistan live on four official portals — one per authority. MyBillPak does not fetch them: every portal asks for a security code, so each page below checks your details, copies them, and opens the official portal, where you paste them and complete the check. Free, no sign-up.",
  },
  { type: "heading", level: 2, text: "Which check do I need?" },
  {
    type: "table",
    headers: ["Check", "Who runs it", "What you need"],
    rows: [
      [
        "Punjab e-Challan",
        "Punjab Safe Cities Authority (PSCA)",
        "Plate number + CNIC or chassis number",
      ],
      [
        "Islamabad e-Challan",
        "Islamabad Traffic Police (ITP)",
        "Plate number or CNIC",
      ],
      [
        "Punjab Vehicle Verification",
        "Excise Department (MTMIS)",
        "Registration number + registration date",
      ],
      [
        "Sindh Vehicle Verification",
        "Excise Department, Sindh",
        "Registration number + vehicle category",
      ],
    ],
  },
  {
    type: "heading",
    level: 2,
    text: "Before you buy a used vehicle",
  },
  {

    type: "paragraph",

    text: "A clean portal record is only the start. Work through this checklist before you pay:",

  },

  {

    type: "list",

    ordered: true,

    items: [

      "Check the MTMIS or Excise record — owner, chassis, engine and token tax paid up to.",

      "Match the chassis number stamped on the body and the engine number on the block against the registration book.",

      "Check for unpaid e-challans — in Punjab they block the ownership transfer.",

      "In Sindh, run the CPLC stolen-vehicle check on 1102 with the registration, engine and chassis numbers — and remember the plate may stay with the seller, so trust the chassis number.",

      "Deal only with the registered owner, or someone with a valid transfer letter in the owner's name.",

    ],

  },

  {

    type: "heading",

    level: 2,

    text: "Unpaid challans follow the vehicle",

  },

  {

    type: "paragraph",

    text: "A challan never expires — it stays on the vehicle record until it is paid. In Punjab, unpaid challans block the ownership transfer and the token tax renewal, and the vehicle can be flagged at police checkpoints. Check for pending challans before you buy, and clear your own challans before you sell.",

  },
  { type: "heading", level: 2, text: "The four checks, page by page" },
  {
    type: "paragraph",
    text: "Each check has its own page. Punjab e-Challan prepares plate and CNIC for the Punjab Safe Cities Authority portal; Islamabad e-Challan for Islamabad Traffic Police — Rawalpindi belongs on the Punjab page. Punjab Vehicle Verification covers MTMIS and the SMS check on 8785; Sindh Vehicle Verification covers Excise Sindh. The issuing province decides which portal holds the record.",
  },
  {
    type: "image",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Traffic_Towards_Lahore_-_panoramio.jpg/960px-Traffic_Towards_Lahore_-_panoramio.jpg",
    variant: "wide",
    alt: "Traffic on the road towards Lahore",
    caption: "Traffic towards Lahore. Challans and vehicle records live on the official portals linked above. Photo: Sunni Person, CC BY-SA 3.0, via Wikimedia Commons.",
    width: 900,
    height: 600,
  },
  {
    type: "links",
    items: [
      { label: "Punjab e-Challan", href: "/punjab-e-challan/" },
      { label: "Islamabad e-Challan", href: "/islamabad-e-challan/" },
      { label: "Punjab Vehicle Verification", href: "/punjab-vehicle-verification/" },
      { label: "Sindh Vehicle Verification", href: "/sindh-vehicle-verification/" },
    ],
  },
  {
    type: "callout",
    tone: "warning",
    text: "Genuine PSCA challan messages come only from 9915 and never include a payment link. A challan SMS from any other number, or with a link asking you to pay, is fake — pay only through the official portal, e-Pay Punjab, your bank, JazzCash or Easypaisa. MyBillPak never asks for your password or OTP.",
  },
  {
    type: "callout",
    tone: "info",
    text: "MyBillPak is an independent helper site. It is not affiliated with, authorised or endorsed by the Punjab Safe Cities Authority, Islamabad Traffic Police, or any Excise department. All challans and vehicle records are issued by those authorities and checked on their own portals.",
  },
  {
    type: "cta",
    title: "Check a Punjab e-challan",
    text: "Plate number and CNIC ready? The PSCA portal takes two minutes.",
    label: "Check Punjab e-Challan",
    href: "/punjab-e-challan/",
  },
  {
    type: "links",
    items: [
      { label: "Punjab e-Challan portal (PSCA)", href: "https://echallan.psca.gop.pk" },
    ],
  },
];

const vehicleFaqs = [
  {
    q: "Can MyBillPak show my challan or vehicle record directly?",
    a: "No. All four portals — PSCA, Islamabad Traffic Police, MTMIS and Excise Sindh — ask for a security code, so another website cannot read them. Each page on this site checks your details, copies them, and opens the official portal, where you paste them and complete the check.",
  },
  {
    q: "Which portal is for my vehicle?",
    a: "Punjab plates use the PSCA portal for challans and MTMIS for the vehicle record. Islamabad plates use the Islamabad Traffic Police portal. Sindh plates use the Excise Sindh portal. Rawalpindi is in Punjab, so its challans are on the PSCA portal, not Islamabad's.",
  },
  {
    q: "Can I check a vehicle by SMS?",
    a: "In Punjab, yes: text the registration number to 8785 and the owner, chassis, engine and token tax details come back by reply. Sindh and the two e-challan portals have no SMS check.",
  },
  {
    q: "What should I check before buying a used car?",
    a: "The MTMIS or Excise record, the chassis and engine numbers stamped on the car itself against the registration book, and the token tax paid up to. In Sindh, also run the CPLC stolen-vehicle check on 1102 with the registration, engine and chassis numbers.",
  },
  {
    q: "I got a challan SMS with a payment link. Is it real?",
    a: "No. Genuine PSCA messages come only from 9915 and never include a payment link. Pay only through the official portal, e-Pay Punjab, your bank, JazzCash or Easypaisa — never from a link in a text message.",
  },
  {
    q: "Can I check a challan with my CNIC alone?",
    a: "Punjab needs the plate number plus the owner's CNIC or chassis number. Islamabad accepts the plate number or the CNIC. MTMIS needs the plate number and the registration date. Sindh accepts the plate number or the owner's CNIC.",
  },
  {
    q: "Is there an SMS check for challans or vehicles?",
    a: "For a Punjab vehicle record, text the registration number to 8785. There is no SMS check for challans, and Sindh has no SMS check — and 9915 is only the number genuine PSCA messages come from, not a number you text.",
  },
];

function buildHubRecord(
  path: string,
  title: string,
  description: string,
  label: string,
  content: ContentBlock[],
  faqs: Array<{ q: string; a: string }>,
  howTo?: { name: string; steps: string[] },
): RouteRecord {
  return {
    path,
    title,
    description,
    canonical: `${SITE_URL}${path}`,
    ogTitle: title,
    ogDescription: description,
    jsonLd: hubJsonLd(path, label, description, faqs, howTo),
    kind: "hub",
    component: HubPage,
    breadcrumbs: [{ label: "Home", href: "/" }, { label }],
    siblings: hubSiblings(path),
    content,
    faq: faqs,
    lookup: "informational",
  };
}

export const routes: RouteRecord[] = [
  buildHubRecord(
    "/electricity-bills/",
    "Electricity Bills in Pakistan 2026 | MyBillPak",
    "Check electricity bills for all 11 DISCOs — IESCO, LESCO, MEPCO, FESCO, GEPCO and more — free, no sign-up. Plus the Feb 2026 NEPRA tariff and slab guide.",
    "Electricity Bills in Pakistan",
    electricityContent,
    electricityFaqs,
  ),
  buildHubRecord(
    "/gas-bills/",
    "Gas Bill Check Online 2026 — SNGPL & SSGC | MyBillPak",
    "Gas bill check online 2026: SNGPL and SSGC — who serves your area, the OGRA domestic tariff for 2026–27, helpline 1199, and where to check and pay.",
    "Gas Bills — SNGPL & SSGC",
    gasContent,
    gasFaqs,
  ),
  buildHubRecord(
    "/water-bills/",
    "Water Bills in Pakistan 2026 — WASA & KWSC | MyBillPak",
    "WASA and KWSC water bills explained for 2026: which agency serves your city, helpline 1334, how to check your bill on the official portal, and how to pay.",
    "Water Bills in Pakistan",
    waterContent,
    waterFaqs,
  ),
  buildHubRecord(
    "/internet-bills/",
    "Internet Bill Check Online 2026 | MyBillPak",
    "Internet bill check online: PTCL and Nayatel — coverage, helplines 1218 and 1441, what to check when your internet is down, and how to escalate to PTA.",
    "Internet Bills",
    internetContent,
    internetFaqs,
    {
      name: "If your internet is down",
      steps: [
        "Check whether mobile data still works on your phone — if it does, the fault is with your home line, not the whole network.",
        "Look at the lights on your router and restart it once.",
        "Ask neighbours on the same company whether they are offline too — if they are, it is a street or area fault.",
        "Call your provider: PTCL on 1218, Nayatel on 1441 (press 1 for technical support). Note the complaint number they give you.",
        "If the fault drags on, escalate to the Pakistan Telecommunication Authority (PTA) on 0800-55055 or at complaint.pta.gov.pk, with your complaint number and dates.",
      ],
    },
  ),
  buildHubRecord(
    "/suthra-punjab/",
    "Suthra Punjab Bill Check Online — Sanitation Fee 2026",
    "Suthra Punjab bill check online: the sanitation fee by property size, checking with the 20-digit PSID, the fee challan, helpline 1139 and payment.",
    "Suthra Punjab",
    civicContent,
    civicFaqs,
    {
      name: "How to check your Suthra Punjab bill",
      steps: [
        "Keep your printed Suthra Punjab bill (or a clear photo of it) in front of you and find the 20-digit PSID — the Payment Slip ID, printed in a field labelled PSID, Payment Slip ID or consumer reference.",
        "Open the official Bill Check page at suthra.punjab.gov.pk/bill-check.php.",
        "Enter the 20-digit PSID exactly as printed — all 20 digits — and submit.",
        "The portal shows the billing month, the amount due, the due date and your service category (residential or commercial, and the property size). A 10% surcharge applies after the due date.",
      ],
    },
  ),
  buildHubRecord(
    "/vehicle-challan/",
    "Vehicle & Challan Checks in Pakistan 2026 | MyBillPak",
    "Vehicle and e-challan checks in Pakistan: Punjab and Islamabad e-challan, Punjab MTMIS and Sindh vehicle verification on the official portals, free.",
    "Vehicle & Challan Checks",
    vehicleContent,
    vehicleFaqs,
    {
      name: "Before you buy a used vehicle",
      steps: [
        "Check the MTMIS or Excise record — owner, chassis, engine and token tax paid up to.",
        "Match the chassis number stamped on the body and the engine number on the block against the registration book.",
        "Check for unpaid e-challans — in Punjab they block the ownership transfer.",
        "In Sindh, run the CPLC stolen-vehicle check on 1102 with the registration, engine and chassis numbers — and remember the plate may stay with the seller, so trust the chassis number.",
        "Deal only with the registered owner, or someone with a valid transfer letter in the owner's name.",
      ],
    },
  ),
];
