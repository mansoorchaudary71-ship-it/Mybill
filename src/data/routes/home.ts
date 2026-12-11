/**
 * Home route record. This file is the canonical home record — the
 * registry also carries a built-in fallback with the same title,
 * description and FAQs, used only if this file is ever absent (e.g. a
 * direct tsx run, where import.meta.glob does not exist).
 */

import { FAQS } from "../homeFaqs";
import type { RouteRecord } from "../../router/routes";
import { SITE_URL } from "../../router/router";

export const routes: RouteRecord[] = [
  {
    path: "/",
    title: "MyBillPak — Check Duplicate Electricity Bills 2026",
    description:
      "Check duplicate electricity bills for all 11 DISCOs across Pakistan in 2026. Free, no sign-up — your real bill from the official portal, right here.",
    canonical: `${SITE_URL}/`,
    ogTitle: "MyBillPak — Check Duplicate Electricity Bills 2026",
    ogDescription:
      "Check duplicate electricity bills for all 11 DISCOs across Pakistan in 2026. Free, no sign-up — your real bill from the official portal, right here.",
    /** The home page is the only route that shows Urdu text (the tagline). */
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
    content: [
      { type: "heading", level: 2, text: "Check bills for homes across Pakistan" },
      {
        type: "paragraph",
        text: "From Karachi to Khyber, the 11 electricity distribution companies are checked live on this site from the official PITC portal, and gas, water, internet, sanitation and vehicle checks open on each authority's own portal. One reference number, one security code typed by you, and the real bill — free, with no sign-up.",
      },
      {
        type: "image",
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Karachi_Skyline_2025.jpg/960px-Karachi_Skyline_2025.jpg",
        variant: "wide",
        alt: "The Clifton skyline of Karachi, Pakistan",
        caption: "Karachi's Clifton skyline. MyBillPak checks bills for homes across Pakistan. Photo: Ktownboy103, CC0, via Wikimedia Commons.",
        width: 900,
        height: 342,
      },
      {
        type: "links",
        items: [
          { label: "Electricity bills in Pakistan", href: "/electricity-bills/" },
          { label: "Water bills", href: "/water-bills/" },
          { label: "Internet bills", href: "/internet-bills/" },
          { label: "Vehicle & challan checks", href: "/vehicle-challan/" },
        ],
      },
    ],
    lookup: "working",
  },
];
