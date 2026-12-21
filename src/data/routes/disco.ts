/**
 * The 11 PITC DISCO pages — full working lookup via DiscoPage.
 *
 * Every fact comes from src/utils/providers.ts (region, helpline,
 * smsCode, officialUrl, idHint) or from site copy that already exists
 * (HomeView guides, GuidesView FAQS, the LESCO proof page). Nothing is
 * invented: no rate, helpline, coverage area or portal URL appears here
 * that is not in one of those two sources.
 *
 * Each page carries 6 FAQs (7 where a GSC query needed one more).
 * The sets are built from the same verified
 * fact pool but each company mixes different angles (coverage, helpline,
 * lost bill, security code, late payment, SMS alerts, arrears, payment
 * status, duplicate-bill acceptance) so no two pages share a set.
 *
 * SEO overrides: a few pages need query wording the generated title /
 * description cannot carry (QESCO = "Quetta electricity", IESCO =
 * "Rawalpindi"). DISCO_SEO_OVERRIDES below holds them; everything else
 * keeps the generated title/description.
 */

import { createElement } from "react";
import { PROVIDERS, type ProviderInfo } from "../../utils/providers";
import type { ContentBlock, RouteRecord } from "../../router/routes";
import { SITE_URL } from "../../router/router";
import { DiscoPage } from "../../components/DiscoPage";
import { DISCO_UNIQUE } from "./discoUnique";

const ELECTRICITY_HUB = "/electricity-bills/";

/**
 * One verified Wikimedia Commons photo per DISCO — the company's home
 * city or signature landmark — keyed by provider id so each of the 11
 * pages shows a different image. Inserted into discoContent after the
 * coverage paragraph. Captions credit photographer and licence.
 */
const DISCO_PHOTOS: Record<string, ContentBlock> = {
  lesco: {
    type: "image",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/The_Mall_Road_Lahore_%2814470571497%29.jpg/960px-The_Mall_Road_Lahore_%2814470571497%29.jpg",
    variant: "wide",
    alt: "The Mall Road in Lahore, the city LESCO serves",
    caption: "The Mall Road, Lahore \u2014 LESCO's home city. Photo: Muhammad Imran Saeed, CC BY 2.0, via Wikimedia Commons.",
    width: 900,
    height: 675,
  },
  iesco: {
    type: "image",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Faisal_Mosque_in_Islamabad.jpg/960px-Faisal_Mosque_in_Islamabad.jpg",
    variant: "card",
    alt: "Faisal Mosque in Islamabad, in IESCO's service area",
    caption: "Faisal Mosque, Islamabad \u2014 IESCO serves the capital and Rawalpindi. Photo: Guilhem Vellut, CC BY 2.0, via Wikimedia Commons.",
    width: 900,
    height: 675,
  },
  mepco: {
    type: "image",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Clock_Tower_-_Ghanta_Ghar%2C_Multan_-_Multan_Pakistan.jpg/960px-Clock_Tower_-_Ghanta_Ghar%2C_Multan_-_Multan_Pakistan.jpg",
    variant: "inset",
    alt: "The Ghanta Ghar clock tower in Multan, MEPCO's home city",
    caption: "Ghanta Ghar, Multan \u2014 MEPCO's home city. Photo: Junaidahmadj, CC BY-SA 3.0, via Wikimedia Commons.",
    width: 900,
    height: 1024,
  },
  fesco: {
    type: "image",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Clock_Tower_Faisalabad_by_Usman_Nadeem.jpg/960px-Clock_Tower_Faisalabad_by_Usman_Nadeem.jpg",
    variant: "wide",
    alt: "The clock tower in Faisalabad, FESCO's home city",
    caption: "The Faisalabad clock tower \u2014 FESCO's home city. Photo: Usman Nadeem, CC BY-SA 4.0, via Wikimedia Commons.",
    width: 900,
    height: 632,
  },
  gepco: {
    type: "image",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Gujranwala_flyover.jpg/960px-Gujranwala_flyover.jpg",
    variant: "card",
    alt: "The Jinnah Interchange flyover lit up in the evening in Gujranwala",
    caption: "Jinnah Interchange, Gujranwala \u2014 GEPCO's home city. Photo: Faraz Ishfaq Shah, CC BY-SA 4.0, via Wikimedia Commons.",
    width: 900,
    height: 675,
  },
  pesco: {
    type: "image",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Old_Peshawar_City.jpg/960px-Old_Peshawar_City.jpg",
    variant: "wide",
    alt: "A street in the old city of Peshawar, PESCO's home city",
    caption: "The old city of Peshawar \u2014 PESCO's home city. Photo: Omer Wazir, CC BY-SA 2.0, via Wikimedia Commons.",
    width: 900,
    height: 675,
  },
  hesco: {
    type: "image",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Kacha_Qila_Hyderabad%2C_Sindh%2C_Pakistan%2C_built_by_Ghulam_Shah_Kalhoro_in_18th_Century.jpg/960px-Kacha_Qila_Hyderabad%2C_Sindh%2C_Pakistan%2C_built_by_Ghulam_Shah_Kalhoro_in_18th_Century.jpg",
    variant: "card",
    alt: "Kacha Qila fort in Hyderabad, Sindh, HESCO's home city",
    caption: "Kacha Qila, Hyderabad \u2014 HESCO's home city. Photo: SpeakingArch, CC BY-SA 4.0, via Wikimedia Commons.",
    width: 900,
    height: 675,
  },
  hazeco: {
    type: "image",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Abbottabad_View.JPG/960px-Abbottabad_View.JPG",
    variant: "wide",
    alt: "A view over Abbottabad from Shimla Hill, in HAZECO's Hazara service area",
    caption: "Abbottabad from Shimla Hill \u2014 the heart of HAZECO's Hazara area. Photo: Fraz.khalid1, CC0, via Wikimedia Commons.",
    width: 900,
    height: 675,
  },
  sepco: {
    type: "image",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Sukkur_Skyline_along_the_shores_of_the_River_Indus.jpg/960px-Sukkur_Skyline_along_the_shores_of_the_River_Indus.jpg",
    variant: "wide",
    alt: "The Sukkur skyline seen across the River Indus, SEPCO's home city",
    caption: "Sukkur across the Indus \u2014 SEPCO's home city. Photo: Nomi887, CC BY-SA 4.0, via Wikimedia Commons.",
    width: 900,
    height: 405,
  },
  qesco: {
    type: "image",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Valley_Quetta.jpg/960px-Valley_Quetta.jpg",
    variant: "card",
    alt: "The Quetta valley ringed by mountains, QESCO's home city",
    caption: "The Quetta valley \u2014 QESCO's home city. Photo: Dr mohsin, CC BY-SA 4.0, via Wikimedia Commons.",
    width: 900,
    height: 675,
  },
  tesco: {
    type: "image",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/KhyberPassPakistan.jpg/960px-KhyberPassPakistan.jpg",
    variant: "wide",
    alt: "The Khyber Pass climbing into the mountains in Khyber district, served by TESCO",
    caption: "The Khyber Pass \u2014 TESCO serves Khyber and the other tribal districts. Photo: James Mollison, CC BY-SA 2.5, via Wikimedia Commons.",
    width: 900,
    height: 675,
  },
};

function discoSiblings(selfId: string) {
  return PROVIDERS.filter((p) => p.id !== selfId).map((p) => ({
    label: `${p.name} Bill`,
    href: p.route,
  }));
}

/** The 4 steps under "How to check your {name} bill" — shared by the
 * visible ordered list in discoContent and the HowTo JSON-LD below, so
 * the schema always matches the visible steps verbatim. */
function discoCheckSteps(p: ProviderInfo): string[] {
  return [
    `Find your 14-digit reference number in the top-left box of any previous ${p.name} bill.`,
    "Enter the 14 digits in the checker above — no spaces, no dashes, no trailing R/U letter.",
    "Type the security code shown by the checker, exactly as it appears.",
    "Your real bill appears on this page, with the amount, due date and a Download PDF button.",
  ];
}

function discoJsonLd(p: ProviderInfo, faqs: Array<{ q: string; a: string }>) {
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
          name: "Electricity Bills",
          item: `${SITE_URL}${ELECTRICITY_HUB}`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: `${p.name} Bill`,
          item: `${SITE_URL}/${p.id}-bill/`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: `${p.name} Bill Checker — MyBillPak`,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web",
      offers: { "@type": "Offer", price: "0", priceCurrency: "PKR" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: `How to check your ${p.name} bill`,
      step: discoCheckSteps(p).map((text, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        text,
      })),
    },
  ];
}

const DISCLAIMERS: Record<string, string> = {
  "lesco": "MyBillPak is independent and is not run by LESCO, PITC or NEPRA. Your bill is issued by LESCO and fetched here from its official portal.",
  "iesco": "This helper site has no affiliation with IESCO, PITC, NEPRA or any government department. IESCO issues the bill; the checker only displays the official copy.",
  "mepco": "Not an official MEPCO service: MyBillPak is an independent guide, and every bill shown here comes from the company portal that MEPCO itself operates.",
  "fesco": "FESCO does not operate this website. MyBillPak is independent, unauthorised by FESCO or PITC, and simply retrieves your bill from the official source.",
  "gepco": "Independent of GEPCO, PITC and NEPRA, this page is a helper only. Billing decisions and records remain entirely with GEPCO.",
  "pesco": "MyBillPak is not part of PESCO or any government body. The duplicate you see is PESCO’s own bill, pulled from its official portal.",
  "hazeco": "This site is not affiliated with HAZECO, PITC or NEPRA. HAZECO issues your bill; the checker fetches the official copy for you.",
  "hesco": "An independent helper, not a HESCO service: MyBillPak has no endorsement from HESCO, PITC or NEPRA, and bills come from the official portal.",
  "sepco": "SEPCO does not run MyBillPak. This independent page only displays the bill SEPCO issued, retrieved from its official system.",
  "qesco": "Not affiliated with QESCO, PITC, NEPRA or the government — MyBillPak is independent, and your QESCO bill is fetched from the official portal.",
  "tesco": "MyBillPak is independent of TESCO and PITC. Your bill belongs to TESCO’s records; this page merely shows the official duplicate."
};

function discoContent(p: ProviderInfo): ContentBlock[] {
  const unique = DISCO_UNIQUE[p.id];
  if (!unique) throw new Error(`disco.ts: missing unique content for ${p.id}`);
  const blocks: ContentBlock[] = [
    { type: "paragraph", text: unique.intro },
  ];
  for (const section of unique.sections) {
    blocks.push({ type: "heading", level: 2, text: section.h });
    for (const para of section.paras) {
      blocks.push({ type: "paragraph", text: para });
    }
    if (section.list && section.list.length > 0) {
      blocks.push({ type: "list", ordered: true, items: section.list });
    }
  }
  blocks.push(
    { type: "heading", level: 2, text: "بل چیک کرنے کا طریقہ", lang: "ur" },
    { type: "list", ordered: true, lang: "ur", items: unique.urdu },
    {
      type: "callout",
      tone: "info",
      text: DISCLAIMERS[p.id] ?? `Independent helper site, not affiliated with ${p.name} or PITC.`,
    },
  );
  return blocks;
}

/* Per-company SEO overrides (GSC query wording the generated
 * title/description cannot carry). Title/description fall back to the
 * generated values when a field is absent here. */
const DISCO_SEO_OVERRIDES: Record<
  string,
  { title?: string; description?: string; heading?: string }
> = {
  qesco: {
    title: "Quetta Electricity Bill Check Online 2026 | MyBillPak",
    heading: "Quetta Electricity Bill (QESCO) — Check Duplicate Bill Online",
    description:
      "Check your Quetta electricity bill online — QESCO duplicate bill with the 14-digit reference no. Quetta and nearby areas, free, no sign-up.",
  },
  iesco: {
    description:
      "Check your IESCO bill online — 14-digit reference no. Islamabad, Rawalpindi and nearby areas, free, no sign-up; your real bill from the official portal.",
  },
};

function buildDiscoRecord(p: ProviderInfo): RouteRecord {
  const faqs = DISCO_UNIQUE[p.id]?.faqs;
  // First city of the verified service region, for the meta description.
  const area = p.region.split(",")[0];
  if (!faqs || faqs.length < 6) {
    throw new Error(`disco.ts: missing FAQs for ${p.id}`);
  }
  const override = DISCO_SEO_OVERRIDES[p.id] ?? {};
  const title =
    override.title ?? `${p.name} Bill Check Online 2026 | MyBillPak`;
  const description =
    override.description ??
    `Check your ${p.name} duplicate bill online — 14-digit reference no. ${area} and nearby areas, free, no sign-up; your real bill from the official portal.`;
  return {
    path: `/${p.id}-bill/`,
    title,
    description,
    heading: override.heading,
    canonical: `${SITE_URL}/${p.id}-bill/`,
    ogTitle: title,
    ogDescription: description,
    jsonLd: discoJsonLd(p, faqs),
    kind: "disco",
    component: (props) =>
      createElement(DiscoPage, { providerId: p.id, ...props }),
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Electricity Bills", href: ELECTRICITY_HUB },
      { label: `${p.name} Bill` },
    ],
    siblings: discoSiblings(p.id),
    content: discoContent(p),
    faq: faqs,
    lookup: "working",
    /** The Urdu bill guide below needs the Nastaliq fallback font. */
    usesUrdu: true,
  };
}

export const routes: RouteRecord[] = PROVIDERS.filter((p) =>
  [
    "lesco",
    "iesco",
    "mepco",
    "fesco",
    "gepco",
    "pesco",
    "hazeco",
    "hesco",
    "sepco",
    "qesco",
    "tesco",
  ].includes(p.id),
).map(buildDiscoRecord);
