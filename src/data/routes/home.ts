/**
 * Home route record. This file is the canonical home record — the
 * registry also carries a built-in fallback with the same title,
 * description and FAQs, used only if this file is ever absent (e.g. a
 * direct tsx run, where import.meta.glob does not exist).
 */

import { FAQS } from "../../components/GuidesView";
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
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
    kind: "home",
    breadcrumbs: [{ label: "Home" }],
    lookup: "working",
  },
];
