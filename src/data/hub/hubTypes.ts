/**
 * MyBillPak Government & Citizen Services Hub — shared types + builders.
 *
 * VERIFY-FIRST (user rule, 2026-12-10): every fact in the data files that
 * import this module traces to the Phase 1 verification files:
 *   - ~/workspace/mybill-delivery/hub-verify-pak-punjab-2026-12-10.md
 *   - ~/workspace/mybill-delivery/hub-verify-sindh-kpk-balochistan-2026-12-10.md
 * Nothing unverified is staged. Anything the verification files did not
 * confirm is omitted from the data (see the per-file OMITTED notes) and
 * listed in the build report — never papered over with invented detail.
 *
 * BUNDLE NOTE: this module (and the components it references) is only
 * ever reached through dynamic import() — the hub data files are loaded
 * on demand by `ensureHubRoutes` (src/router/routes.ts) and, in the SSR
 * bundle only, by src/data/hub/hubSsr.ts. Nothing here is statically
 * imported by App/HomeView, so none of it lands in the client main
 * chunk. The only hub code in the main chunk is the tiny loader in
 * routes.ts + the App/main.tsx wiring.
 *
 * VISUAL LANGUAGE (user override, 2026-12-10 22:15 PKT): the hub reuses
 * the EXISTING MyBillPak UI — HeroShowcase banner language (white ->
 * sky -> teal gradient, pill badges, bold display type) and the tokens
 * already in src/index.css. No new fonts, no new look. The fonts in
 * this repo (Plus Jakarta Sans / Inter / JetBrains Mono, all self-hosted
 * and tracked in remote HEAD) are the hub's fonts too.
 */

import type { ContentBlock, RouteRecord } from "../../router/routes";
import { SITE_URL } from "../../router/router";
import { InstitutionPage } from "../../components/hub/InstitutionPage";
import { PortalPage } from "../../components/hub/PortalPage";

/* ------------------------------------------------------------------ */
/* Portals + categories                                                */
/* ------------------------------------------------------------------ */

export type HubPortalId = "pak" | "punjab" | "sindh" | "kpk" | "balochistan";

export interface HubPortalMeta {
  id: HubPortalId;
  /** Portal name, e.g. "Pakistan — Federal & Nationwide". */
  name: string;
  /** Short label for cards/tabs, e.g. "Pakistan". */
  short: string;
  /** Portal route path. */
  path: string;
  /**
   * Original state/provincial emblem image (verified SVG in
   * public/emblems/, Wikimedia Commons originals — see
   * ~/workspace/mybill-delivery/hub-v2-emblems-reference-2026-12-10.md).
   * Referenced at /emblems/<name>.svg — never hotlinked, never
   * recoloured or cropped. Shown on a white/light badge only (the art
   * is dark green and vanishes on a dark-green chip).
   */
  emblem: string;
  /** <title> (unique, under ~60 chars). */
  title: string;
  /** meta description (unique, under ~160 chars). */
  description: string;
  /** Portal intro paragraphs (verified facts only). */
  intro: string[];
  /** Verified real-world photo (Wikimedia Commons, credited in the
   *  caption) shown between intro[0] and intro[1]. Same shape as
   *  HubInstitution.photo. Omit where no verified free image exists. */
  photo?: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
    variant?: "wide" | "card" | "inset";
    /** Insert after this many intro paragraphs (default 1). */
    after?: number;
  };
  /** Portal FAQs (only questions the verified facts can answer). */
  faqs: Array<{ q: string; a: string }>;
  /**
   * One contextual sentence with an internal link, rendered after the
   * intro paragraphs (e.g. a backlink to a rewritten institution page).
   */
  introLink?: { before: string; label: string; href: string; after: string };
  /**
   * Honest last-content-change date (YYYY-MM-DD) for the sitemap
   * <lastmod>. Set only when the portal page itself changed.
   */
  lastUpdated?: string;
}

export const HUB_PORTALS: HubPortalMeta[] = [
  {
    id: "pak",
    emblem: "/emblems/pakistan.svg",
    name: "Pakistan — Federal & Nationwide",
    short: "Pakistan",
    path: "/pak-portal/",
    title: "Pakistan Government Services Portal — MyBillPak",
    description:
      "Federal and nationwide government services in one place: FBR filer check, PTA IMEI check, BISP 8171, HEC attestation and more — official portals only.",
    intro: [
      "This portal lists the federal and nationwide government services that people in Pakistan use most — tax and filer checks, professional licence verification, jobs and results, welfare eligibility and complaint portals. Every entry links to the service's own official website.",
      "MyBillPak does not run any of these services and does not fetch your record for you. Each institution page explains what the official portal asks for, how to use it step by step, and what to watch out for — then sends you to the official portal to do the check yourself.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Blue_Hour_at_Pakistan_Monument.jpg/960px-Blue_Hour_at_Pakistan_Monument.jpg",
      alt: "The Pakistan Monument in Islamabad at blue hour",
      caption:
        "The Pakistan Monument, Islamabad \u2014 seat of the federal services on this portal. Photo: Muhammad Ashar, Wikimedia Commons, CC BY-SA 4.0.",
      width: 900,
      height: 600,
      variant: "wide",
    },
    faqs: [
      {
        q: "Is MyBillPak a government website?",
        a: "No. MyBillPak is an independent information and utility platform. It is not affiliated with any federal or provincial government department. Every link on this portal goes to the relevant department's own official website.",
      },
      {
        q: "Can I check my record directly on MyBillPak?",
        a: "No — except for the 11 electricity DISCO bills, which MyBillPak fetches in-site through the official PITC portal. Every service on this portal is an official-portal handoff: the institution page explains the steps, and you complete the check on the department's own website.",
      },
      {
        q: "Why do some pages say the online check is not available?",
        a: "Because no public online check exists for that service. For example, the National Highways & Motorway Police has no public online challan lookup, and RAAST has no login portal — it lives inside your bank or wallet app. Those pages say so plainly instead of pretending a check exists.",
      },
      {
        q: "How do I know a link is the real official portal?",
        a: "Every official URL on this portal was verified on 10 December 2026 against the department's own site or multiple independent guides that read the live site. The institution page names the department and shows the exact address. Never trust a forwarded link or a lookalike site — type the address or use the link here.",
      },
      {
        q: "What should I never pay for on these portals?",
        a: "Checking your own record on an official government portal is free. Never pay anyone who offers to check a result, a licence or a bill for you by Easypaisa or JazzCash, and never share your CNIC, password or OTP with a stranger claiming to be from a department.",
      },
    ],
  },
  {
    id: "punjab",
    emblem: "/emblems/punjab.svg",
    name: "Punjab Government Services",
    short: "Punjab",
    path: "/punjab-portal/",
    title: "Punjab Government Services Portal — MyBillPak",
    description:
      "Punjab government services in one place: PLRA land record and Fard, e-Stamping, LESCO and other DISCO bills, DLIMS licence, Dastak, PPSC and BISE results.",
    intro: [
      "This portal lists Punjab's government services — land record and Fard through PLRA, e-Stamping, development-authority scheme lists, driving licences, domicile and Dastak doorstep services, PPSC jobs and all nine BISE result boards — alongside the electricity, gas, water and sanitation bills Punjab already checks on MyBillPak.",
      "MyBillPak does not run any of these services. Each institution page explains what the official portal asks for and how to use it, then sends you to the official portal. The five Punjab DISCO bills (LESCO, MEPCO, FESCO, GEPCO, IESCO) are the exception: those are checked live on this site through the official PITC system.",
    ],
    introLink: {
      before: "For persons with disabilities, the ",
      label: "Himmat Card Punjab guide",
      href: "/institution/himmat-card-punjab/",
      after:
        " explains DPMIS registration, eligibility and the quarterly Rs 10,500 payment.",
    },
    lastUpdated: "2026-12-13",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Shalimar_Gardens_%40_Lahore_%2815438278928%29.jpg/960px-Shalimar_Gardens_%40_Lahore_%2815438278928%29.jpg",
      alt: "Shalimar Gardens in Lahore, Punjab",
      caption:
        "Shalimar Gardens, Lahore \u2014 capital of Punjab. Photo: Guilhem Vellut, Wikimedia Commons, CC BY 2.0.",
      width: 900,
      height: 675,
      variant: "wide",
    },
    faqs: [
      {
        q: "Is MyBillPak a government website?",
        a: "No. MyBillPak is an independent information and utility platform. It is not affiliated with any federal or provincial government department. Every link on this portal goes to the relevant department's own official website.",
      },
      {
        q: "Which Punjab bills can I check directly on MyBillPak?",
        a: "The five Punjab DISCO electricity bills — LESCO, MEPCO, FESCO, GEPCO and IESCO — are checked live on this site with your 14-digit reference number and the official portal's security code. Gas (SNGPL), water (WASA) and every other service on this portal open on the provider's own official portal.",
      },
      {
        q: "Where do I check my land record (Fard) in Punjab?",
        a: "On the Punjab Land Records Authority portals — the Online Fard portal and the PLRA website — or in person at an Arazi Record Center. The PLRA page on this portal explains both routes and what each one needs.",
      },
      {
        q: "I need a domicile certificate. Where do I start?",
        a: "At an e-Khidmat Markaz, or through the Dastak portal where the service has rolled out. The domicile page on this portal explains the documents and how to track an application. The fee is not listed here because published sources disagree on the amount — check the official portal for the current fee.",
      },
      {
        q: "How do I know a link is the real official portal?",
        a: "Every official URL on this portal was verified on 10 December 2026 against the department's own site or multiple independent guides that read the live site. The institution page names the department and shows the exact address. Never trust a forwarded link or a lookalike site.",
      },
    ],
  },
  {
    id: "sindh",
    emblem: "/emblems/sindh.svg",
    name: "Sindh Government Services",
    short: "Sindh",
    path: "/sindh-portal/",
    title: "Sindh Government Services Portal — MyBillPak",
    description:
      "Sindh government services in one place: Sindh Zameen land record, e-Stamping, TRACS e-challan, driving licence, SPSC jobs and BISE results.",
    intro: [
      "This portal lists Sindh's government services — the Sindh Zameen land record, e-Stamping, vehicle verification and token tax, the TRACS e-challan system, driving licence verification, e-Pay Sindh payments, SPSC jobs and the five BISE result boards — alongside the K-Electric, HESCO, SEPCO, SSGC and KWSC bills Sindh already checks on MyBillPak.",
      "MyBillPak does not run any of these services. Each institution page explains what the official portal asks for and how to use it, then sends you to the official portal. HESCO and SEPCO electricity bills are the exception: those are checked live on this site through the official PITC system.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Mazar-e-Quaid_Karachi.jpg/960px-Mazar-e-Quaid_Karachi.jpg",
      alt: "Mazar-e-Quaid in Karachi, Sindh",
      caption:
        "Mazar-e-Quaid, Karachi \u2014 capital of Sindh. Photo: Furqanlw, Wikimedia Commons, CC BY-SA 4.0.",
      width: 900,
      height: 506,
      variant: "wide",
    },
    faqs: [
      {
        q: "Is MyBillPak a government website?",
        a: "No. MyBillPak is an independent information and utility platform. It is not affiliated with any federal or provincial government department. Every link on this portal goes to the relevant department's own official website.",
      },
      {
        q: "Which Sindh bills can I check directly on MyBillPak?",
        a: "The HESCO and SEPCO electricity bills are checked live on this site with your 14-digit reference number and the official portal's security code. K-Electric, SSGC gas and KWSC water open on the provider's own official portal from their pages.",
      },
      {
        q: "Where do I check a Karachi traffic challan?",
        a: "On TRACS — the Traffic Regulation & Citation System at tracs.sindhpolice.gov.pk — with your CNIC, the mobile number registered to the vehicle and the vehicle number. TRACS replaced the old CTPL portal in October 2025; do not use CTPL links.",
      },
      {
        q: "Is there one BISE for Karachi?",
        a: "No — Karachi has two boards. The Board of Intermediate Education Karachi (BIEK) covers Intermediate (11th and 12th), and the Board of Secondary Education Karachi (BSEK) covers Matric. This portal has a separate page for each.",
      },
      {
        q: "How do I know a link is the real official portal?",
        a: "Every official URL on this portal was verified on 10 December 2026 against the department's own site or multiple independent guides that read the live site. The institution page names the department and shows the exact address. Never trust a forwarded link or a lookalike site.",
      },
    ],
  },
  {
    id: "kpk",
    emblem: "/emblems/khyber-pakhtunkhwa.svg",
    name: "Khyber Pakhtunkhwa Government Services",
    short: "Khyber Pakhtunkhwa",
    path: "/kpk-portal/",
    title: "Khyber Pakhtunkhwa Government Services — MyBillPak",
    description:
      "Khyber Pakhtunkhwa government services in one place: eFard land record, Zama KP tax app, e-challan, driving licence, KPPSC jobs and BISE results.",
    intro: [
      "This portal lists Khyber Pakhtunkhwa's government services — the eFard land record, the Zama KP excise tax app, vehicle verification and token tax, the Peshawar Traffic Police e-challan and licence checks, KPPSC jobs and all eight BISE result boards — alongside the PESCO, TESCO and SNGPL bills the province already checks on MyBillPak.",
      "MyBillPak does not run any of these services. Each institution page explains what the official portal or app asks for and how to use it, then sends you there. PESCO and TESCO electricity bills are the exception: those are checked live on this site through the official PITC system.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Mohabbat_Khan_Mosque.jpg/960px-Mohabbat_Khan_Mosque.jpg",
      alt: "Mohabbat Khan Mosque in Peshawar, Khyber Pakhtunkhwa",
      caption:
        "Mohabbat Khan Mosque, Peshawar \u2014 capital of Khyber Pakhtunkhwa. Photo: Abdul Samad khan sherwani, Wikimedia Commons, CC BY-SA 4.0.",
      width: 900,
      height: 675,
      variant: "wide",
    },
    faqs: [
      {
        q: "Is MyBillPak a government website?",
        a: "No. MyBillPak is an independent information and utility platform. It is not affiliated with any federal or provincial government department. Every link on this portal goes to the relevant department's own official website or app.",
      },
      {
        q: "Which KP bills can I check directly on MyBillPak?",
        a: "The PESCO and TESCO electricity bills are checked live on this site with your 14-digit reference number and the official portal's security code. SNGPL gas and WSSP Peshawar water open on the provider's own official portal from their pages.",
      },
      {
        q: "Is Zama KP a website I can open in my browser?",
        a: "No. Zama KP is a mobile app from the Excise, Taxation & Narcotics Control Department for token tax, vehicle verification and property tax. There is no Zama KP website. The Zama KP page on this portal explains how to get and use the app.",
      },
      {
        q: "Can I check someone else's land on the eFard portal?",
        a: "No. eFard finds records linked to your own CNIC only — a buyer cannot check someone else's land from home. The land-record page explains the eFard flow and the in-person route through a Service Delivery Centre.",
      },
      {
        q: "How do I know a link is the real official portal?",
        a: "Every official URL on this portal was verified on 10 December 2026 against the department's own site or multiple independent guides that read the live site. The institution page names the department and shows the exact address. Never trust a forwarded link or a lookalike site.",
      },
    ],
  },
  {
    id: "balochistan",
    emblem: "/emblems/balochistan.svg",
    name: "Balochistan Government Services",
    short: "Balochistan",
    path: "/balochistan-portal/",
    title: "Balochistan Government Services Portal — MyBillPak",
    description:
      "Balochistan government services in one place: Q-WASA water bills, land record guide, excise vehicle verification, driving licence, BPSC and BBISE results.",
    intro: [
      "This portal lists Balochistan's government services — the Q-WASA water bill, the land-record guide, excise vehicle verification and token tax, the Quetta Traffic Police driving licence check, BPSC jobs and the BBISE result board — alongside the QESCO electricity and SSGC gas bills the province already checks on MyBillPak.",
      "MyBillPak does not run any of these services. Each institution page explains what the official portal asks for and how to use it, then sends you to the official portal. The QESCO electricity bill is the exception: it is checked live on this site through the official PITC system. Two honest limits apply in Balochistan: there is no public online land-record search, and Quetta has no online e-challan check — the relevant pages say so plainly.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Quetta_Railway_Station.jpg/960px-Quetta_Railway_Station.jpg",
      alt: "Quetta Railway Station in Balochistan",
      caption:
        "Quetta Railway Station \u2014 Quetta is the capital of Balochistan. Photo: M.irfan44, Wikimedia Commons, CC BY-SA 4.0.",
      width: 900,
      height: 547,
      variant: "wide",
    },
    faqs: [
      {
        q: "Is MyBillPak a government website?",
        a: "No. MyBillPak is an independent information and utility platform. It is not affiliated with any federal or provincial government department. Every link on this portal goes to the relevant department's own official website.",
      },
      {
        q: "Which Balochistan bills can I check directly on MyBillPak?",
        a: "The QESCO electricity bill is checked live on this site with your 14-digit reference number and the official portal's security code. SSGC gas and Q-WASA water open on the provider's own official portal from their pages.",
      },
      {
        q: "Can I check my Balochistan land record (Fard) online?",
        a: "No — there is no public online land search in Balochistan. A Fard is issued in person at an Arazi Record Centre with your CNIC and plot or owner identification. The land-record page on this portal explains the in-person process step by step.",
      },
      {
        q: "Can I check a Quetta traffic challan online?",
        a: "No — Quetta has no official online e-challan check portal. Keep the paper slip and pay at the challan counters as the slip directs. This portal has no challan-check page for Quetta, because no such portal exists.",
      },
      {
        q: "How do I know a link is the real official portal?",
        a: "Every official URL on this portal was verified on 10 December 2026 against the department's own site or multiple independent guides that read the live site. The institution page names the department and shows the exact address. Never trust a forwarded link or a lookalike site.",
      },
    ],
  },
];

export function getPortalMeta(id: HubPortalId): HubPortalMeta {
  return HUB_PORTALS.find((p) => p.id === id) as HubPortalMeta;
}

/* ------------------------------------------------------------------ */
/* Categories (the filter tabs + on-page badge)                        */
/* ------------------------------------------------------------------ */

/**
 * One category per topical cluster (2026-12-13 taxonomy fix). The
 * label is the short, plain badge shown on the institution page, the
 * portal card and the search result — it must say what the service
 * actually is (a welfare card is "Welfare & Cash Support", never
 * "Municipal & Citizen Portals"; a BISE result is "Board Results",
 * never "Jobs"). `short` is the filter-tab wording.
 */
export type HubCategory =
  | "utilities"
  | "welfare"
  | "health"
  | "boards"
  | "scholarships"
  | "jobs"
  | "land"
  | "transport"
  | "tax"
  | "services"
  | "complaints"
  | "verification";

/** In-content schematic diagram ids (inline SVG, src/data/hub/diagrams.ts).
 * One per institution page at most, only where it helps the user find the
 * input the official portal asks for. All diagrams are schematic only,
 * with fictitious numbers, captioned as samples — never a real document.
 *
 * v2.1 (2026-12-11): every document TYPE has its own layout — bills,
 * receipts, roll slips, challans, cards, forms and certificates no
 * longer share one template. Within a type, per-board / per-authority /
 * per-scheme variants differ in the verified details (board name, form
 * number, fee, key inputs). Retired v2 ids: bill-reference, challan-psid,
 * health-card (no real card number exists — the verified check is CNIC
 * by SMS), land-fard, licence-card, tax-form, loan-form,
 * scholarship-form, roll-number-slip. */
export type DiagramId =
  | "bill-electric"
  | "bill-gas"
  | "bill-water"
  | "parcel-receipt"
  | "roll-bbte-quetta"
  | "roll-bbise-quetta"
  | "roll-kpbte"
  | "roll-kpttb"
  | "roll-pbte"
  | "roll-pec"
  | "roll-sbte-karachi"
  | "roll-sindh-ttb"
  | "roll-bise-peshawar"
  | "roll-bise-abbottabad"
  | "roll-bise-mardan"
  | "roll-bise-swat"
  | "roll-bise-bannu"
  | "roll-bise-kohat"
  | "roll-bise-malakand"
  | "roll-bise-dikhan"
  | "roll-bise-lahore"
  | "roll-bise-rawalpindi"
  | "roll-bise-multan"
  | "roll-bise-faisalabad"
  | "roll-bise-gujranwala"
  | "roll-bise-bahawalpur"
  | "roll-bise-sargodha"
  | "roll-bise-sahiwal"
  | "roll-bise-dgkhan"
  | "roll-biek-karachi"
  | "roll-bsek-karachi"
  | "roll-bise-hyderabad"
  | "roll-bise-sukkur"
  | "roll-bise-larkana"
  | "roll-bise-mirpurkhas"
  | "challan-traffic-kp"
  | "challan-traffic-sindh"
  | "challan-32a-punjab"
  | "challan-32a-sindh"
  | "challan-32a-balochistan"
  | "challan-32a-kp"
  | "psid-fpsc"
  | "psid-kppsc"
  | "psid-spsc"
  | "psid-ppsc"
  | "psid-bpsc"
  | "psid-epay-punjab"
  | "psid-epay-sindh"
  | "cnic-card"
  | "eobi-card"
  | "fard-punjab"
  | "fard-kp"
  | "fard-sindh"
  | "fard-balochistan"
  | "fard-pulse"
  | "licence-punjab"
  | "licence-kp"
  | "licence-sindh"
  | "licence-quetta"
  | "licence-food"
  | "tax-fbr-atl"
  | "tax-bst03"
  | "tax-kst03"
  | "tax-pra"
  | "tax-sst03"
  | "loan-housing"
  | "loan-business-pmyb"
  | "loan-business-ehsaas"
  | "loan-akhuwat"
  | "loan-asaan-karobar"
  | "loan-apni-chhat"
  | "scholarship-beef"
  | "scholarship-hec"
  | "scholarship-wwf"
  | "scholarship-honhaar"
  | "scholarship-peef"
  | "scholarship-sef"
  | "imei-phone"
  | "prize-bond"
  | "domicile-receipt"
  | "vehicle-reg-balochistan"
  | "vehicle-reg-kp"
  | "degree-certificate"
  | "tracking-receipt"
  | "himmat-flow";

export const HUB_CATEGORIES: Array<{
  id: HubCategory | "all";
  label: string;
  short: string;
}> = [
  { id: "all", label: "All Institutions", short: "All" },
  { id: "utilities", label: "Utility Bills", short: "Utility Bills" },
  { id: "welfare", label: "Welfare & Cash Support", short: "Welfare" },
  { id: "health", label: "Health & Insurance", short: "Health" },
  { id: "boards", label: "Board Results", short: "Boards" },
  { id: "scholarships", label: "Scholarships & Students", short: "Scholarships" },
  { id: "jobs", label: "Jobs & Courses", short: "Jobs & Courses" },
  { id: "land", label: "Land & Revenue", short: "Land & Revenue" },
  { id: "transport", label: "Transport & Vehicle", short: "Transport" },
  { id: "tax", label: "Tax, Business & Payments", short: "Tax & Business" },
  { id: "services", label: "ID & Everyday Services", short: "Everyday Services" },
  { id: "complaints", label: "Complaints & Helplines", short: "Complaints" },
  { id: "verification", label: "Professional Verification", short: "Verification" },
];

export function categoryLabel(id: HubCategory): string {
  return HUB_CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

/* ------------------------------------------------------------------ */
/* Institution data                                                    */
/* ------------------------------------------------------------------ */

/**
 * One card on a portal page. Already-live pages (the 28 existing bill /
 * vehicle pages) are cards only — their pages are NOT rebuilt; the card
 * links to the existing route.
 */
export interface HubCard {
  /** Display name, e.g. "PTA DIRBS — IMEI Check". */
  name: string;
  /** Short name for compact cards, e.g. "PTA DIRBS". */
  shortName: string;
  /** Owning department / company. */
  dept: string;
  category: HubCategory;
  /** "A" = Instant Check (the 10 verified DISCO pages only). "B" = Official Portal. */
  mode: "A" | "B";
  /** Internal route path (trailing slash). */
  path: string;
  /** One-line verified blurb for the card. */
  blurb: string;
  /** Search keywords (name, acronym, task words). */
  keywords: string;
  /** True when this card's page is newly built by the hub (vs already live). */
  isNew?: boolean;
}

/** A new institution page: a HubCard plus the verified page content. */
export interface HubInstitution extends HubCard {
  /** URL slug (no slashes), e.g. "pta-dirbs-imei-check". */
  slug: string;
  portal: HubPortalId;
  /** Official portal URL (verified 10 Dec 2026). Omitted only for
   * app-only services, which have no website (Zama KP). */
  officialUrl?: string;
  /** Short official host label for the CTA, e.g. "dirbs.pta.gov.pk". */
  officialLabel?: string;
  /**
   * Internal CTA instead of an external portal link — for guide pages
   * whose useful next step is another page on this site (e.g. the WSSC
   * hub page routes to the WSSP Peshawar bill page). When set, the
   * external CTA is not rendered.
   */
  ctaInternal?: { label: string; href: string };
  /** App-only service (no website) — Zama KP. */
  isAppOnly?: boolean;
  /** Guide-only page: no online lookup exists (Balochistan land, WSSC hub). */
  isGuideOnly?: boolean;
  /** Information-only page: no check portal exists (NHMP, RAAST, BoR Punjab). */
  isInfoOnly?: boolean;
  /**
   * Index-verified only: the official address is confirmed by indexed
   * official pages / recent guides; the direct fetch failed from the
   * research network (NOT proof of absence). Flagged on the page; a
   * live-browser re-check is recommended before push.
   */
  indexVerified?: boolean;
  /** <title> (unique, under ~60 chars). */
  title: string;
  /** meta description (unique, under ~160 chars). */
  description: string;
  /** Verified overview paragraphs (2–4). */
  intro: string[];
  /** Verified real-world photo (Wikimedia Commons, credited in the
   *  caption) shown between the intro sections. Omit where no
   *  verified free image exists — never fill with an unverified one. */
  photo?: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
    variant?: "wide" | "card" | "inset";
    /** Insert after this many intro paragraphs (default 1). */
    after?: number;
  };
  /** Verified how-to steps, English. Empty when no steps exist. */
  stepsEn: string[];
  /** Same steps in Roman Urdu. Empty when no steps exist. */
  stepsUr: string[];
  /** Verified required inputs / documents checklist. */
  inputs: string[];
  /** Verified warnings / caveats (scams, limits, conflicts). */
  warnings: string[];
  /** Verified helpline, e.g. "0800-55055". */
  helpline?: string;
  /** FAQs — only questions the verified facts can answer. */
  faqs: Array<{ q: string; a: string }>;
  /** Related institution slugs in the same portal (internal links). */
  related: string[];
  /** In-content schematic diagram (inline SVG from diagrams.ts), shown
   * where it helps the user find the input the portal asks for. */
  diagram?: DiagramId;
  /* ---- Opt-in long-form guide extensions (2026-12-13, Himmat Card).
   * Every field is optional and backward-compatible: pages that set
   * none of them render exactly as before. ---- */
  /** Custom H1 (defaults to `name`). */
  h1?: string;
  /** Quick-facts box shown between the header and the CTA. */
  quickFacts?: Array<{ label: string; value: string }>;
  /**
   * Custom article body. When set, it replaces the generated
   * intro/inputs/steps/warnings blocks (intro[0] still renders as the
   * header lead paragraph) — for full guides whose structure the
   * template cannot express.
   */
  sections?: ContentBlock[];
  /** Blocks rendered after the FAQ section (e.g. related programmes). */
  afterFaq?: ContentBlock[];
  /** Official sources line rendered at the end of the article. */
  sources?: Array<{ label: string; href: string }>;
  /**
   * Real last-edit date (YYYY-MM-DD): drives the WebPage JSON-LD
   * dateModified, the visible "Last updated" line (with `sources`)
   * and the sitemap <lastmod>. Honest dates only.
   */
  lastUpdated?: string;
  /** Visible date wording; defaults to "Last updated". */
  dateLabel?: "Last updated" | "Last verified";
  /**
   * Opt-in GovernmentService JSON-LD. Set only where the provider,
   * service type and served area are verified from official sources.
   */
  governmentService?: {
    serviceType: string;
    areaServed: string;
    providerUrl?: string;
  };
  /** Hide the category badge (e.g. "Welfare & Cash Support"). */
  hideCategoryBadge?: boolean;
  /** Custom CTA button label (drops the generic CTA heading). */
  ctaLabel?: string;
  /** Custom note under the CTA button. */
  ctaNote?: string;
  /** Hide the raw official URL printed under the CTA button. */
  hideCtaUrl?: boolean;
  /** Per-page og:image, site-relative (defaults to og-default.png). */
  ogImage?: string;
  /** Page shows Urdu script (Nastaliq) content. */
  usesUrdu?: boolean;
  /** Custom FAQ section heading. */
  faqHeading?: string;
  /**
   * One contextual sentence with an internal link, rendered right
   * after the intro paragraphs (backlink to a related guide).
   */
  introLink?: { before: string; label: string; href: string; after: string };
  /** Verification evidence: file + row, e.g. "hub-verify-pak-punjab-2026-12-10.md, PAK table, PTA DIRBS row". */
  evidence: string;
}

/** What a route record carries for a hub page (read by the components). */
export type HubData =
  | { kind: "institution"; institution: HubInstitution }
  | { kind: "portal"; portal: HubPortalMeta; cards: HubCard[] };

/** The independent-directory disclaimer, shown in the footer and on
 * every institution (handoff) page. */
export const HUB_DISCLAIMER =
  "MyBillPak is an independent information & utility platform. It is not affiliated with any federal or provincial government department, and it does not act on behalf of any department. Official portals open on the department's own website — always check the address before entering personal information.";

/* ------------------------------------------------------------------ */
/* Content + JSON-LD builders                                          */
/* ------------------------------------------------------------------ */

/** "13 December 2026" from an ISO date, for the visible sources line. */
function formatIsoDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  return `${d} ${months[m - 1]} ${y}`;
}

/** Sources + last-updated line appended to long-form guides. */
function sourcesBlock(inst: HubInstitution): ContentBlock | null {
  if (!inst.sources || inst.sources.length === 0) return null;
  const segments: Array<{ text: string } | { label: string; href: string }> =
    [{ text: "Sources: " }];
  inst.sources.forEach((s, i) => {
    if (i > 0) segments.push({ text: ", " });
    segments.push({ label: s.label, href: s.href });
  });
  segments.push({
    text:
      `.${inst.lastUpdated ? ` ${inst.dateLabel ?? "Last updated"} ${formatIsoDate(inst.lastUpdated)}.` : ""}` +
      " Check the official portal for the latest update.",
  });
  return { type: "richParagraph", segments };
}

/** Article body for an institution page, as ContentBlocks. */
export function buildInstitutionBlocks(inst: HubInstitution): ContentBlock[] {
  // Long-form guide: the custom sections ARE the article (intro[0]
  // renders as the header lead in InstitutionPage).
  if (inst.sections) {
    const blocks = [...inst.sections];
    const src = sourcesBlock(inst);
    if (src) blocks.push(src);
    return blocks;
  }
  const blocks: ContentBlock[] = [];
  inst.intro.forEach((p, i) => {
    blocks.push({ type: "paragraph", text: p });
    if (inst.photo && i + 1 === (inst.photo.after ?? 1)) {
      blocks.push({
        type: "image",
        src: inst.photo.src,
        alt: inst.photo.alt,
        caption: inst.photo.caption,
        width: inst.photo.width,
        height: inst.photo.height,
        variant: inst.photo.variant,
      });
    }
  });
  if (inst.photo && inst.intro.length === 0) {
    blocks.push({
      type: "image",
      src: inst.photo.src,
      alt: inst.photo.alt,
      caption: inst.photo.caption,
      width: inst.photo.width,
      height: inst.photo.height,
      variant: inst.photo.variant,
    });
  }
  if (inst.introLink) {
    blocks.push({
      type: "richParagraph",
      segments: [
        { text: inst.introLink.before },
        { label: inst.introLink.label, href: inst.introLink.href },
        { text: inst.introLink.after },
      ],
    });
  }
  if (inst.indexVerified) {
    blocks.push({
      type: "callout",
      tone: "info",
      text: "Verification note: this portal's address is confirmed by the department's own indexed pages and by recent guides that read the live site. Our research network could not open the portal directly, so the address is published as verified-by-index — please check it opens for you on the official portal.",
    });
  }
  if (inst.isInfoOnly) {
    blocks.push({
      type: "callout",
      tone: "info",
      text: "This is an information page only. There is no public online check portal for this service — the page explains what exists, what does not, and where to go instead.",
    });
  }
  if (inst.isGuideOnly) {
    blocks.push({
      type: "callout",
      tone: "info",
      text: "This is a guide page. There is no public online lookup for this service — the page explains the in-person or alternative route step by step.",
    });
  }
  if (inst.isAppOnly) {
    blocks.push({
      type: "callout",
      tone: "info",
      text: "This service has no website. It is a mobile app — the page explains how to get the app and use it. Do not trust any website claiming to be this service.",
    });
  }
  if (inst.inputs.length > 0) {
    blocks.push({ type: "heading", level: 2, text: "What you need" });
    blocks.push({ type: "list", items: inst.inputs });
  }
  if (inst.stepsEn.length > 0) {
    blocks.push({
      type: "heading",
      level: 2,
      text: `How to use the official ${inst.shortName} portal`,
    });
    blocks.push({ type: "list", ordered: true, items: inst.stepsEn });
  }
  if (inst.stepsUr.length > 0) {
    blocks.push({
      type: "heading",
      level: 2,
      text: "Tariqa — Roman Urdu mein",
    });
    blocks.push({ type: "list", ordered: true, items: inst.stepsUr });
  }
  for (const w of inst.warnings) {
    blocks.push({ type: "callout", tone: "warning", text: w });
  }
  if (inst.helpline) {
    blocks.push({
      type: "paragraph",
      text: `Helpline: ${inst.helpline}. Helplines are published by the department — never share passwords or OTPs with anyone who calls you claiming to be from the department.`,
    });
  }
  const src = sourcesBlock(inst);
  if (src) blocks.push(src);
  return blocks;
}

/** BreadcrumbList + HowTo (where steps exist) + FAQPage JSON-LD. */
export function buildInstitutionJsonLd(
  inst: HubInstitution,
  portal: HubPortalMeta,
): Array<Record<string, unknown>> {
  const out: Array<Record<string, unknown>> = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: portal.name,
          item: `${SITE_URL}${portal.path}`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: inst.name,
          item: `${SITE_URL}${inst.path}`,
        },
      ],
    },
  ];
  if (inst.lastUpdated) {
    out.push({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: inst.title,
      description: inst.description,
      url: `${SITE_URL}${inst.path}`,
      inLanguage: "en-PK",
      dateModified: inst.lastUpdated,
      isPartOf: { "@type": "WebSite", name: "MyBillPak", url: `${SITE_URL}/` },
    });
  }
  if (inst.governmentService) {
    out.push({
      "@context": "https://schema.org",
      "@type": "GovernmentService",
      name: inst.name,
      serviceType: inst.governmentService.serviceType,
      areaServed: inst.governmentService.areaServed,
      provider: {
        "@type": "GovernmentOrganization",
        name: inst.dept,
        ...(inst.governmentService.providerUrl
          ? { url: inst.governmentService.providerUrl }
          : {}),
      },
      ...(inst.officialUrl ? { url: inst.officialUrl } : {}),
    });
  }
  if (inst.stepsEn.length > 0) {
    out.push({
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: `How to use the official ${inst.shortName} portal`,
      step: inst.stepsEn.map((text, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        text,
      })),
    });
  }
  if (inst.faqs.length > 0) {
    out.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: inst.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }
  return out;
}

/**
 * Full RouteRecord for one institution page. `cardsByPath` resolves the
 * `related` slugs to sibling pills (same portal, internal links).
 */
export function buildInstitutionRecord(
  inst: HubInstitution,
  portal: HubPortalMeta,
  cardsByPath: Map<string, HubCard>,
): RouteRecord {
  const siblings = inst.related
    .map(
      (slug) =>
        // New hub pages live under /institution/<slug>/; already-live
        // pages keep their own path (/<slug>/), e.g. the Sindh vehicle
        // verification page. Try the hub path first, then the live path.
        cardsByPath.get(`/institution/${slug}/`) ??
        cardsByPath.get(`/${slug}/`),
    )
    .filter((c): c is HubCard => Boolean(c))
    .map((c) => ({ label: c.shortName, href: c.path }));
  return {
    path: inst.path,
    title: inst.title,
    description: inst.description,
    canonical: `${SITE_URL}${inst.path}`,
    ogTitle: inst.title,
    ogDescription: inst.description,
    ogImage: inst.ogImage,
    lastmod: inst.lastUpdated,
    usesUrdu: inst.usesUrdu,
    jsonLd: buildInstitutionJsonLd(inst, portal),
    kind: "hub",
    component: InstitutionPage,
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: portal.short, href: portal.path },
      { label: inst.shortName },
    ],
    siblings: siblings.length > 0 ? siblings : undefined,
    siblingHeading: `More ${portal.short} services`,
    heading: inst.h1 ?? inst.name,
    content: buildInstitutionBlocks(inst),
    faq: inst.faqs,
    lookup: "informational",
    hubData: { kind: "institution", institution: inst },
  };
}

/** Full RouteRecord for one portal (pillar) page. */
export function buildPortalRecord(
  portal: HubPortalMeta,
  cards: HubCard[],
): RouteRecord {
  return {
    path: portal.path,
    title: portal.title,
    description: portal.description,
    canonical: `${SITE_URL}${portal.path}`,
    ogTitle: portal.title,
    ogDescription: portal.description,
    lastmod: portal.lastUpdated,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: portal.name,
            item: `${SITE_URL}${portal.path}`,
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: portal.name,
        itemListElement: cards.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.name,
          url: `${SITE_URL}${c.path}`,
        })),
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: portal.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
    kind: "hub",
    component: PortalPage,
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: portal.name },
    ],
    siblings: HUB_PORTALS.filter((p) => p.id !== portal.id).map((p) => ({
      label: `${p.short} Portal`,
      href: p.path,
    })),
    siblingHeading: "Other government portals",
    heading: portal.name,
    lookup: "informational",
    hubData: { kind: "portal", portal, cards },
  };
}
