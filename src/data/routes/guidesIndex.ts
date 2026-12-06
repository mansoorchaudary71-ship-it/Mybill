/**
 * Guides index — /guides/ (content-only record: no `component`, so it
 * renders through the generic App.tsx fallback from `content` below).
 * Gives the guides' "Guides" breadcrumb and "Browse all bill guides"
 * links a real target instead of a dead /bill-guides/ URL.
 */

import type { RouteRecord } from "../../router/routes";
import { SITE_URL } from "../../router/router";

const GUIDES: Array<{ href: string; title: string; text: string }> = [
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
];

export const routes: RouteRecord[] = [
  {
    path: "/guides/",
    title: "Bill Guides 2026 — Read, Pay & Understand | MyBillPak",
    description:
      "Step-by-step guides to reading your bill: slabs, FCA/QTA taxes, reference numbers, detection bills, installments, CNIC recovery, and Suthra fees.",
    canonical: `${SITE_URL}/guides/`,
    ogTitle: "Bill Guides 2026 — Read, Pay & Understand | MyBillPak",
    ogDescription:
      "Step-by-step guides to reading your bill: slabs, FCA/QTA taxes, reference numbers, detection bills, installments, CNIC recovery, and Suthra fees.",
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
          "Step-by-step guides to reading your bill: slabs, FCA/QTA taxes, reference numbers, detection bills, installments, CNIC recovery, and Suthra fees.",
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
      { type: "heading", level: 2, text: "All bill guides" },
      ...GUIDES.map((g) => ({
        type: "cta" as const,
        title: g.title,
        text: g.text,
        label: "Read the guide",
        href: g.href,
      })),
      {
        type: "cta",
        title: "Electricity Bill & Slab Estimator",
        text: "Want a number first? Run the estimator with your monthly units to see the same tariff these guides explain.",
        label: "Estimate my bill",
        href: "/tools/electricity-bill-calculator/",
      },
    ],
    lookup: "informational",
  },
];
