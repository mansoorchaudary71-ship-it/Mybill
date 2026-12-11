/**
 * Guides index — /guides/ (content-only record: no `component`, so it
 * renders through the generic App.tsx fallback from `content` below).
 * Gives the guides' "Guides" breadcrumb and "Browse all bill guides"
 * links a real target instead of a dead /bill-guides/ URL.
 */

import type { RouteRecord } from "../../router/routes";
import { SITE_URL } from "../../router/router";

const GUIDES: Array<{ href: string; title: string; text: string; lang?: "ur" }> = [
  {
    href: "/guides/protected-vs-unprotected-electricity-slabs/",
    title: "Protected vs Unprotected Electricity Slabs",
    text: "The 200-unit rule, the 6-month test, and the 200-vs-201 unit bill jump — worked out from the Feb 2026 NEPRA tariff.",
  },
  {
    href: "/guides/electricity-bill-taxes-fca-qta-explained/",
    title: "Electricity Bill Taxes — FCA, QTA & More",
    text: "FPA, QTA, GST, duty and income tax — what each line on your bill means and how it is calculated.",
  },
  {
    href: "/guides/find-reference-number-consumer-id/",
    title: "Find Your Reference Number & Consumer ID",
    text: "Where the 14-digit reference number and 10-digit consumer ID sit on your bill, and the K-Electric 13-digit account number.",
  },
  {
    href: "/guides/wapda-peak-hours-schedule/",
    title: "WAPDA Peak Hours Schedule",
    text: "Seasonal Time-of-Use peak windows and how shifting usage off-peak lowers your bill.",
  },
  {
    href: "/guides/new-electricity-connection-enc-guide/",
    title: "New Electricity Connection (ENC) Guide",
    text: "How to apply for a new connection through the PITC ENC portal — documents, demand notice and timelines.",
  },
  {
    href: "/guides/utility-helplines-complaint-numbers/",
    title: "Utility Helplines & Complaint Numbers",
    text: "Every official helpline — 118, DISCO numbers, SNGPL 1199, PTCL 1218, WASA 1334 — plus NEPRA and Wafaqi Mohtasib escalation.",
  },
  {
    href: "/guides/correct-wrong-meter-reading-overbilling/",
    title: "Correct a Wrong Meter Reading or Overbilling",
    text: "Prove a wrong reading with a photo, complain on 118, SMS 8118 or CCMS, and what to take to the SDO office.",
  },
  {
    href: "/guides/net-metering-solar-import-export-readings/",
    title: "Net Metering & Solar Export Units on DISCO Bills",
    text: "How to read import and export readings: net billing for new connections, one-for-one netting for old agreements.",
  },
  {
    href: "/guides/check-electricity-bill-online-pakistan/",
    title: "How to Check Your Electricity Bill Online in Pakistan",
    text: "The 14-digit reference number, the security code, and the real bill from the official portal — free, for all 11 DISCOs.",
  },
  {
    href: "/guides/duplicate-electricity-bill-download/",
    title: "Duplicate Electricity Bill Download",
    text: "Download a duplicate bill for LESCO, MEPCO, IESCO and all 11 DISCOs — the real bill as a PDF, free.",
  },
  {
    href: "/guides/sngpl-ssgc-duplicate-gas-bill/",
    title: "SNGPL & SSGC Duplicate Gas Bill",
    text: "The 11-digit SNGPL consumer number and the 10-digit SSGC customer number, and the official portals to check them on.",
  },
  {
    href: "/guides/lesco-detection-bill/",
    title: "LESCO Detection Bill",
    text: "What a detection bill is, the October 2026 portal-only rule, how the units are worked out, and how to dispute it.",
  },
  {
    href: "/guides/electricity-bill-installment-plan/",
    title: "Electricity Bill Installment Plan",
    text: "Pay your bill in installments: the NEPRA rule, who qualifies, the LESCO procedure, the 14% markup and who must approve it.",
  },
  {
    href: "/guides/check-electricity-bill-by-cnic/",
    title: "Check Electricity Bill by CNIC",
    text: "You cannot check a bill by CNIC — the portal needs a reference number. How to recover your number, and the IESCO batch change.",
  },
  {
    href: "/guides/suthra-punjab-fee-rates/",
    title: "Suthra Punjab Fee Rates",
    text: "Sanitation fee rates by property size, how to pay by 20-digit PSID, where to confirm your amount, and helpline 1139.",
  },
  {
    href: "/guides/net-metering-apply-lesco/",
    title: "Apply for Net Metering (LESCO)",
    text: "The PITC net billing portal, the 5 kW rule, documents, NEPRA deadlines and what it costs — for new solar connections.",
  },
  {
    href: "/guides/electricity-meter-name-change/",
    title: "Electricity Meter Name Change",
    text: "Move a meter into a new owner's name: the NEPRA rule, the documents for buyers, heirs and companies, and the 10-day timeline.",
  },
  {
    href: "/guides/sngpl-gas-tariff-rates/",
    title: "SNGPL Gas Tariff Rates",
    text: "Protected and non-protected domestic gas slabs per MMBTU, fixed charges, meter rent, and a worked bill example.",
  },
  {
    href: "/guides/check-electricity-bill-from-abroad/",
    title: "Check Electricity Bill from Abroad",
    text: "Why the official portal blocks overseas users, how to check the bill anyway, and how to pay it from outside Pakistan.",
  },
  {
    href: "/guides/how-to-reduce-electricity-bill/",
    title: "How to Reduce Your Electricity Bill",
    text: "Protect your 200-unit status, cut the heaviest appliances, and shift load off-peak — with worked numbers from the 2026 tariff.",
  },
  {
    href: "/guides/winter-electricity-bill-tips/",
    title: "Winter Electricity Bill Tips",
    text: "Why winter bills rise, how heaters and geysers push you over 200 units, winter peak hours and how to keep the bill down.",
  },
  {
    href: "/guides/bijli-ka-bill-check-karne-ka-tarika/",
    title: "Bijli Ka Bill Check Karne Ka Tarika",
    text: "Roman Urdu mein: 14-digit reference number se LESCO, MEPCO, IESCO aur tamam DISCOs ka bill check karne ka tarika.",
  },
  {
    href: "/bijli-ka-bill-check-karne-ka-tariqa/",
    title: "بجلی کا بل چیک کرنے کا طریقہ",
    text: "اردو میں: 14 ہندسوں کے ریفرنس نمبر سے LESCO، MEPCO، IESCO اور تمام DISCOs کا بل چیک کرنے کا مکمل طریقہ۔",
    lang: "ur",
  },
];

export const routes: RouteRecord[] = [
  {
    path: "/guides/",
    title: "Bill Guides 2026 — Read, Pay & Understand | MyBillPak",
    description:
      "Step-by-step guides to reading your bill: slabs, FCA/QTA taxes, reference numbers, detection bills, installments, CNIC recovery and more.",
    canonical: `${SITE_URL}/guides/`,
    ogTitle: "Bill Guides 2026 — Read, Pay & Understand | MyBillPak",
    ogDescription:
      "Step-by-step guides to reading your bill: slabs, FCA/QTA taxes, reference numbers, detection bills, installments, CNIC recovery and more.",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Bill Guides",
            item: `${SITE_URL}/guides/`,
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Bill Guides",
        description:
          "Step-by-step guides to reading your bill: slabs, FCA/QTA taxes, reference numbers, detection bills, installments, CNIC recovery and more.",
        hasPart: GUIDES.map((g) => ({
          "@type": "WebPage",
          "@id": `${SITE_URL}${g.href}`,
          name: g.title,
        })),
      },
    ],
    kind: "guide",
    heading: "Bill Guides",
    breadcrumbs: [{ label: "Home", href: "/" }, { label: "Bill Guides" }],
    content: [
      {
        type: "paragraph",
        text: "Everything about your Pakistani utility bill, explained in plain words — what each line means, which slab you are on, where your reference number sits, and who to call when something is wrong. Start with the guide you need, or work through them in order.",
      },
      {
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Hydro_power_station_-_outdoor_transformers_%2828923908062%29.jpg/960px-Hydro_power_station_-_outdoor_transformers_%2828923908062%29.jpg",
        alt: "Outdoor transformers at a hydroelectric power station",
        caption: "Outdoor transformers at a hydro power station. Photo: Community Archives, Public domain, via Wikimedia Commons.",
        width: 900,
        height: 561,
        variant: "wide",
      },
      { type: "heading", level: 2, text: "All bill guides" },
      ...GUIDES.map((g) => ({
        type: "cta" as const,
        title: g.title,
        text: g.text,
        label: "Read the guide",
        href: g.href,
        lang: g.lang,
      })),
      {
        type: "cta",
        title: "Electricity Bill & Slab Estimator",
        text: "Want a number first? Run the estimator with your monthly units to see the same tariff these guides explain.",
        label: "Estimate my bill",
        href: "/tools/electricity-bill-calculator/",
      },
      {
        type: "links",
        items: [
          { label: "Check a bill on the official PITC portal", href: "https://bill.pitc.com.pk" },
        ],
      },
    ],
    lookup: "informational",
  },
];
