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
    title: "MyBill — Instant Electricity Bill Checker",
    description:
      "Check duplicate electricity bills for all 11 DISCOs across Pakistan. Free, no sign-up — your real bill, from the official portal, right here.",
    canonical: `${SITE_URL}/`,
    ogTitle: "MyBill — Instant Electricity Bill Checker",
    ogDescription:
      "Check duplicate electricity bills for all 11 DISCOs across Pakistan. Free, no sign-up — your real bill, from the official portal, right here.",
    jsonLd: [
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
