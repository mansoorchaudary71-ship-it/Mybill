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
  /** Per-portal og:image, site-relative (defaults to og-default.png). */
  ogImage?: string;
  /** Custom FAQ section heading (unique per portal). */
  faqHeading?: string;
  /**
   * Cluster sections for the unfiltered portal view (2026-12-13 hub
   * rewrite): cards are grouped under real cluster headings with a
   * short description, in this order. Categories not listed fall back
   * to HUB_CATEGORIES order with the category label as heading.
   */
  clusters?: Array<{
    /** One or more categories grouped under this heading. */
    categories: HubCategory[];
    heading: string;
    description: string;
    /**
     * 1–3 contextual in-prose links to anchor spoke pages, rendered
     * under the cluster description (2026-12-13 pilot pre-push fix).
     */
    anchorLinks?: Array<{
      before: string;
      label: string;
      href: string;
      after: string;
    }>;
  }>;
  /** Official sources for the hub page itself (visible Sources section). */
  sources?: Array<{ label: string; href: string }>;
}

export const HUB_PORTALS: HubPortalMeta[] = [
  {
    id: "pak",
    emblem: "/emblems/pakistan.svg",
    name: "Pakistan — Federal & Nationwide",
    short: "Pakistan",
    path: "/pak-portal/",
    title: "Pakistan Federal Government Services Portal | MyBillPak",
    description: "Federal services for all Pakistan: BISP 8171, Sehat Sahulat, FBR filer check, HEC attestation, PTA IMEI check and FPSC jobs — official portals only, free.",
    ogImage: "/og-portal-pak.png",
    sources: [
      { label: "Government of Pakistan \u2014 national portal (pakistan.gov.pk)", href: "https://pakistan.gov.pk" },
    ],
    faqHeading: "Questions about federal services on MyBillPak",
    lastUpdated: "2026-12-13",
    intro: [
      "Some government services belong to no single province. Income support, health cover, tax filer status, degree attestation and professional licences work the same way whether you live in Lahore, Karachi, Peshawar or Quetta, and this portal gathers those federal and nationwide services in one place. It carries 35 cards: 32 institution guides covering welfare, health, scholarships, jobs, tax, verification, everyday services and complaints, plus three nationwide internet and phone bill pages for PTCL, Nayatel and StormFiber. If a service is run by a provincial department instead — a land record, a board result, a driving licence — it lives on that province's portal, and the links at the foot of this page take you there.",
      "MyBillPak is an independent guide, not a government department, and it does not hold your record. Each card opens a short guide that explains, in plain words, what the official portal will ask for, the order to do things in, and the traps to avoid — then hands you over to the department's own website, where you enter your own details yourself. Nothing on this federal portal is checked inside MyBillPak: there is no federal electricity bill to fetch here, because distribution companies are provincial. Electricity bills that MyBillPak does fetch in-site, through the official PITC system, sit on the Punjab, Sindh, Khyber Pakhtunkhwa and Balochistan portals.",
      "Two honest limits are worth knowing before you start. The National Highways and Motorway Police publish no public online challan lookup, so that page explains what exists instead of offering a check that does not. RAAST likewise has no website login; it works inside your bank or wallet app, and its page says so plainly. Where a check does exist — BISP 8171 eligibility, the FBR active taxpayer list, a PTA DIRBS IMEI status, an EOBI pension record — the guide names the exact input needed, usually a CNIC, a registration number or the phone's IMEI, so you can keep it ready before you leave this site.",
      "To find a service quickly, type a word into the search box above the cards — \"filer\", \"IMEI\", \"attestation\" and \"pension\" all work — or tap a category tab to narrow the grid to welfare, verification, complaints and so on. Search and tabs only filter this portal's 35 cards; if nothing matches, the service is probably provincial, and the other four portals are one tap away.",
    ],
    clusters: [
      {
        categories: ["welfare", "health"],
        heading: "Federal cash support, health cover and pensions",
        description: "BISP 8171, Pakistan Bait-ul-Mal assistance, youth and housing loans sit alongside Sehat Sahulat eligibility and the EOBI pension check, because households usually ask about money and treatment together. Start here if the question is whether your family qualifies for support.",
      anchorLinks: [
        { before: "Start with the ", label: "BISP 8171 eligibility check", href: "/institution/bisp-8171-eligibility/", after: " if your household is not yet on Kafalat, compare the " },
        { before: "", label: "Sehat Sahulat eligibility guide", href: "/institution/sehat-sahulat-eligibility/", after: " for treatment cover, and use the " },
        { before: "", label: "EOBI pension record check", href: "/institution/eobi-pension-check/", after: " for a retired worker's pension. Homebuyers compare the " },
        { before: "", label: "Apna Ghar housing loan guide", href: "/institution/apna-ghar-housing-loan/", after: ", and young entrepreneurs the " },
        { before: "", label: "PM Youth Business Loan tiers and application", href: "/institution/pm-youth-business-loan/", after: ", households in hardship the " },
        { before: "", label: "Pakistan Bait-ul-Mal individual financial assistance", href: "/institution/pakistan-bait-ul-mal-assistance/", after: ", and borrowers who must avoid interest the " },
        { before: "", label: "Akhuwat interest-free loan branch guide", href: "/institution/akhuwat-interest-free-loan/", after: "." },
      ],
      },
      {
        categories: ["scholarships"],
        heading: "Scholarships, laptops and support for students",
        description: "HEC scholarships, the PM Laptop Scheme status check and Workers Welfare Fund scholarships for workers' children. Each guide separates applying from checking an existing application.",
      anchorLinks: [
        { before: "Students usually begin with the ", label: "PM Laptop Scheme status guide", href: "/institution/pm-laptop-scheme-status/", after: " or the " },
        { before: "", label: "HEC scholarships list", href: "/institution/hec-scholarships/", after: " for funded study options." },
      ],
      },
      {
        categories: ["jobs"],
        heading: "FPSC jobs and free skills courses",
        description: "Federal Public Service Commission applications and results, plus free course routes through NAVTTC and DigiSkills.pk for people building employable skills.",
      anchorLinks: [
        { before: "Advertisements and results sit in the ", label: "FPSC apply and result guide", href: "/institution/fpsc-apply-result/", after: ", while free training routes are in the " },
        { before: "", label: "DigiSkills free courses guide", href: "/institution/digiskills-free-courses/", after: "." },
      ],
      },
      {
        categories: ["tax"],
        heading: "Filer status, company search and federal tax",
        description: "The FBR active taxpayer list and IRIS route, and SECP company name search for anyone registering or checking a business name.",
      anchorLinks: [
        { before: "Check your name on the ", label: "FBR Active Taxpayer List", href: "/institution/fbr-atl-filer-check/", after: " before a property or vehicle transaction, and verify a company in the " },
        { before: "", label: "SECP company search guide", href: "/institution/secp-company-search/", after: "." },
      ],
      },
      {
        categories: ["verification"],
        heading: "Degree attestation and professional licence verification",
        description: "HEC degree attestation and the licence registers for engineers, doctors, nurses and advocates, for employers and patients checking a credential is genuine.",
      anchorLinks: [
        { before: "Graduates start with ", label: "HEC degree attestation", href: "/institution/hec-degree-attestation/", after: ", and patients can confirm a doctor through the " },
        { before: "", label: "PMDC doctor verification guide", href: "/institution/pmdc-doctor-verification/", after: "." },
      ],
      },
      {
        categories: ["services"],
        heading: "Everyday federal services — phones, payments, railways and post",
        description: "PTA DIRBS IMEI checks before buying a phone, RAAST instant payments, National Savings, prize bond draws, Pakistan Railways tickets, airports and Pakistan Post parcel tracking.",
      anchorLinks: [
        { before: "A second-hand phone should pass the ", label: "PTA DIRBS IMEI check", href: "/institution/pta-dirbs-imei-check/", after: " first, and parcels can be followed with " },
        { before: "", label: "Pakistan Post tracking", href: "/institution/pakistan-post-tracking/", after: "." },
      ],
      },
      {
        categories: ["complaints"],
        heading: "Complaints against federal departments and regulators",
        description: "The Pakistan Citizen Portal and Wafaqi Mohtasib for department complaints, NEPRA for electricity grievances and OGRA for gas, each with what it can and cannot take up.",
      anchorLinks: [
        { before: "Department complaints go through the ", label: "Pakistan Citizen Portal guide", href: "/institution/pakistan-citizen-portal/", after: ", and electricity grievances through the " },
        { before: "", label: "NEPRA electricity complaint route", href: "/institution/nepra-electricity-complaint/", after: "." },
      ],
      },
      {
        categories: ["transport", "utilities"],
        heading: "Motorway police and nationwide phone and internet bills",
        description: "What the National Highways and Motorway Police do and do not offer online, plus PTCL, Nayatel and StormFiber bill pages that open on each provider's own portal.",
      anchorLinks: [
        { before: "Drivers should read the ", label: "NHMP motorway police guide", href: "/institution/nhmp-motorway-police/", after: " before a long journey." },
      ],
      },
    ],
    faqs: [
      {
        q: "Is this Pakistan portal run by the federal government?",
        a: "No. MyBillPak is an independent information platform with no affiliation to any federal ministry or department. The guides here explain each service, and every check itself happens on the department's own official website.",
      },
      {
        q: "Which federal services can I complete without leaving MyBillPak?",
        a: "None of them. This portal is guidance plus handoff: you read what the official portal needs, then complete the check there. The only in-site checks on MyBillPak are provincial electricity bills fetched through the official PITC system, listed on the four provincial portals.",
      },
      {
        q: "I live in Punjab. Should I use this portal or the Punjab one?",
        a: "Use this portal for federal services such as BISP, FBR filer status, HEC attestation and FPSC jobs, wherever you live. Use the Punjab portal for provincial services such as PLRA land record, BISE results, DLIMS licence checks and Punjab welfare cards. Many households need both.",
      },
      {
        q: "Why is there no motorway challan check or RAAST login here?",
        a: "Because neither exists as a public web check. The Motorway Police have no public online challan lookup, and RAAST lives inside bank and wallet apps rather than on a website. Those pages explain the real route instead of pretending a portal exists.",
      },
      {
        q: "How do I know the official link is genuine and not a lookalike?",
        a: "Each institution page names the department and shows its exact official address, verified against the department's own site on 10 December 2026. Check the address in your browser before typing a CNIC, and never follow a forwarded link from a stranger.",
      },
      {
        q: "What does checking my own federal record cost?",
        a: "Checking your own record on an official portal is free. Never pay anyone who offers to check BISP, a licence or a result for you through Easypaisa or JazzCash, and never share a password or one-time code with a caller claiming to be from a department.",
      },
      {
        q: "The service I need is not among the 35 cards. Where else should I look?",
        a: "First try the search box with a different word, then check the provincial portal for where you live — land, boards, licences and most welfare cards are provincial. If it is a federal service we have not covered, the Pakistan Citizen Portal page explains how to reach the responsible department. ---",
      },
    ],
  },
  {
    id: "punjab",
    emblem: "/emblems/punjab.svg",
    name: "Punjab Government Services",
    short: "Punjab",
    path: "/punjab-portal/",
    title: "Punjab Government Services Portal — Bills, Land, Boards",
    description: "Punjab services in one place: LESCO, MEPCO and FESCO bills, PLRA Fard, Himmat and Rashan cards, BISE results, DLIMS licence and PPSC jobs — official links.",
    ogImage: "/og-portal-punjab.png",
    sources: [
      { label: "Government of Punjab \u2014 provincial portal (punjab.gov.pk)", href: "https://punjab.gov.pk" },
      { label: "Punjab Portal helplines list", href: "https://www.punjab.gov.pk/node/1890" },
    ],
    faqHeading: "Questions about Punjab services on MyBillPak",
    lastUpdated: "2026-12-13",
    intro: [
      "Punjab runs more of daily life than any other level of government: the land record behind a plot sale, the board result a family waits for, the welfare card that reaches a widow or a farmer, and the electricity bill on the kitchen table. This portal brings those provincial services together — 64 cards in all, made up of 50 institution guides and 14 bill and vehicle pages that were already on MyBillPak. Welfare is the largest group, from the Himmat Card for persons with disabilities and the Rehmat Card to the Kissan, Livestock and Rashan cards, Asaan Karobar finance, Apni Chhat and Apni Zameen housing, and the solar panel and green tractor schemes. Alongside them sit all nine BISE boards, PLRA land record and PULSE verification, e-Stamping, the five development authorities, DLIMS driving licences, PPSC jobs and Honhaar and PEEF scholarships.",
      "How a card works depends on the service. Five Punjab electricity bills — LESCO, MEPCO, FESCO, GEPCO and IESCO — are checked live inside MyBillPak through the official PITC system: enter the 14-digit reference number from your bill, type the security code the official portal shows, and the duplicate bill appears here. Everything else is an honest handoff. The guide page tells you what the official portal asks for, the steps in order and the warnings that matter, then sends you to the department's own website to finish. SNGPL gas, the five WASA water bills and the Suthra Punjab sanitation bill open on each provider's portal in the same way; MyBillPak never invents a bill or a record it cannot fetch.",
      "A few Punjab specifics deserve care. A Fard comes from PLRA — online through its portals or in person at an Arazi Record Center — and PULSE is the separate urban land verification and maps service, so the two pages are not interchangeable. Domicile certificates start at an e-Khidmat Markaz or through Maryam Ki Dastak doorstep services where rolled out; the domicile guide deliberately omits a fee because published sources disagree on the amount, and tells you to confirm it on the official portal. Development-authority pages check whether a housing scheme is approved or illegal in Lahore, Faisalabad, Rawalpindi, Multan and Gujranwala — always confirm the city, because scheme names repeat across Punjab.",
      "With 64 cards, search earns its keep: type \"Fard\", \"Himmat\", \"result\" or your DISCO's name to cut the grid down, or use the category tabs to browse welfare, boards, land or utilities on their own. Search only filters this portal, so a federal service such as BISP or FBR filer status will not appear here — it is on the Pakistan portal linked below.",
    ],
    introLink: {
      before: "For persons with disabilities, the ",
      label: "Himmat Card Punjab guide",
      href: "/institution/himmat-card-punjab/",
      after:
        " explains DPMIS registration, eligibility and the quarterly Rs 10,500 payment.",
    },
    clusters: [
      {
        categories: ["welfare"],
        heading: "Punjab welfare cards and cash support",
        description: "Himmat, Rehmat and Rashan cards, Punjab Bait-ul-Maal and Zakat assistance, Kissan and Livestock cards, housing and solar schemes, green tractors and Asaan Karobar finance. Check eligibility on the guide before registering anywhere.",
      anchorLinks: [
        { before: "Registered workers start with the ", label: "Maryam Nawaz Ration Card (Rashan) guide", href: "/institution/punjab-rashan-card/", after: ", families compare " },
        { before: "", label: "Punjab Bait-ul-Maal help", href: "/institution/punjab-bait-ul-maal/", after: " and the " },
        { before: "", label: "Himmat Card Punjab disability payment", href: "/institution/himmat-card-punjab/", after: ". Landless families read the " },
        { before: "", label: "Apni Zameen Apna Ghar free plot guide", href: "/institution/apni-zameen-apna-ghar/", after: ", businesses compare " },
        { before: "", label: "Asaan Karobar Card and Finance", href: "/institution/asaan-karobar-card-finance/", after: ", and livestock farmers the " },
        { before: "", label: "Punjab Livestock Card 8070 registration", href: "/institution/punjab-livestock-card/", after: ". Households check the " },
        { before: "", label: "CM Punjab Free Solar Panel Scheme eligibility", href: "/institution/punjab-solar-panel-scheme/", after: ", farmers the " },
        { before: "", label: "Punjab Green Tractor Scheme subsidy and balloting", href: "/institution/punjab-green-tractor-scheme/", after: ", widows and orphans the " },
        { before: "", label: "Rehmat Card Punjab phase 2 status", href: "/institution/rehmat-card-punjab/", after: ", and plot owners the " },
        { before: "", label: "Apni Chhat Apna Ghar housing loan", href: "/institution/apni-chhat-apna-ghar/", after: "." },
      ],
      },
      {
        categories: ["utilities"],
        heading: "Punjab electricity, gas, water and sanitation bills",
        description: "The five DISCO bills checked in-site, plus SNGPL gas, five WASA water bills and Suthra Punjab sanitation opening on provider portals. Keep your reference or consumer number from the paper bill ready.",
      anchorLinks: [
        { before: "Farmers and households also check the ", label: "Punjab Kissan Card guide", href: "/institution/punjab-kissan-card/", after: " alongside their utility bills." },
      ],
      },
      {
        categories: ["boards"],
        heading: "BISE results and technical board results in Punjab",
        description: "All nine BISE boards from Lahore to DG Khan, the Punjab Board of Technical Education for diplomas, and grade 5 and 8 results. Pick your own board; results are never interchangeable between boards.",
      anchorLinks: [
        { before: "Most students need the ", label: "BISE Lahore result check", href: "/institution/bise-lahore-result/", after: " or the " },
        { before: "", label: "BISE Faisalabad result guide", href: "/institution/bise-faisalabad-result/", after: " for their own board." },
      ],
      },
      {
        categories: ["land"],
        heading: "Land record, Fard, e-stamping and housing approvals",
        description: "PLRA online Fard, PULSE urban verification, Board of Revenue, e-Stamping challan 32-A, five development-authority scheme checks and eBiz building-plan approval.",
      anchorLinks: [
        { before: "Buyers begin with the ", label: "PLRA land record and Fard guide", href: "/institution/plra-land-record-fard/", after: ", then stamp documents through " },
        { before: "", label: "e-Stamp Paper Punjab", href: "/institution/e-stamp-paper-punjab/", after: "." },
      ],
      },
      {
        categories: ["transport"],
        heading: "Driving licence, vehicle verification and e-challan",
        description: "DLIMS licence verification, MTMIS vehicle verification, Punjab e-Challan and route permits, each opening on the official Punjab system.",
      anchorLinks: [
        { before: "New drivers start with the ", label: "DLIMS driving licence guide", href: "/institution/dlims-driving-licence/", after: " before applying, and commercial operators check the " },
        { before: "", label: "Punjab route permit application and renewal", href: "/institution/punjab-route-permit/", after: "." },
      ],
      },
      {
        categories: ["scholarships"],
        heading: "Scholarships and student support in Punjab",
        description: "Honhaar and PEEF scholarships and the PEF education voucher scheme, with application and status routes kept separate on each guide.",
      anchorLinks: [
        { before: "Merit students compare the ", label: "Honhaar Scholarship guide", href: "/institution/honhaar-scholarship/", after: " with " },
        { before: "", label: "PEEF scholarships", href: "/institution/peef-scholarship/", after: "." },
      ],
      },
      {
        categories: ["jobs"],
        heading: "PPSC jobs, school services and free courses",
        description: "Punjab Public Service Commission applications and merit lists, School Education Department services, and PSDF and TEVTA course and admission routes.",
      anchorLinks: [
        { before: "Applicants track advertisements in the ", label: "PPSC apply and merit list guide", href: "/institution/ppsc-apply-merit-list/", after: ", and learners compare " },
        { before: "", label: "PSDF free courses", href: "/institution/psdf-free-courses/", after: "." },
      ],
      },
      {
        categories: ["tax"],
        heading: "e-Pay Punjab and provincial sales tax",
        description: "Paying Punjab government charges through e-Pay Punjab and filing provincial sales tax with the Punjab Revenue Authority.",
      anchorLinks: [
        { before: "Businesses file through ", label: "PRA sales tax e-filing", href: "/institution/pra-sales-tax-efiling/", after: " and pay government charges via " },
        { before: "", label: "e-Pay Punjab", href: "/institution/epay-punjab/", after: "." },
      ],
      },
      {
        categories: ["health", "services", "complaints"],
        heading: "Health cover, domicile, doorstep services and complaints",
        description: "PESSI social security and the Punjab Healthcare Commission, domicile through e-Khidmat Markaz, Maryam Ki Dastak doorstep services, and food and irrigation complaint routes.",
      anchorLinks: [
        { before: "Residents often need the ", label: "e-Khidmat domicile guide", href: "/institution/e-khidmat-domicile/", after: " or a " },
        { before: "", label: "Punjab Food Authority complaint", href: "/institution/punjab-food-authority-complaint/", after: "." },
      ],
      },
    ],
    faqs: [
      {
        q: "Is MyBillPak part of the Punjab government?",
        a: "No. It is an independent platform, unaffiliated with the Government of Punjab or any of its departments. Guides here explain each service; applications and records stay on the department's own official website.",
      },
      {
        q: "Which Punjab bills show inside MyBillPak, and which open elsewhere?",
        a: "LESCO, MEPCO, FESCO, GEPCO and IESCO electricity bills are fetched in-site through the official PITC system using your 14-digit reference number and the portal's security code. SNGPL gas, WASA water and Suthra Punjab sanitation open on the provider's own portal.",
      },
      {
        q: "Where do I get a Fard for land in Punjab?",
        a: "From the Punjab Land Records Authority — through its Online Fard portal and website, or in person at an Arazi Record Center. The PLRA guide explains both routes; PULSE, listed beside it, is the separate urban land verification and maps service.",
      },
      {
        q: "My child sat exams under a Punjab board. Which result page do I open?",
        a: "The board named on the roll number slip. Punjab has nine BISE boards on this portal — Lahore, Rawalpindi, Multan, Faisalabad, Gujranwala, Bahawalpur, Sargodha, Sahiwal and DG Khan — plus PBTE for technical diplomas. A result only exists on its own board's system.",
      },
      {
        q: "How do I apply for a domicile certificate in Punjab?",
        a: "Start at an e-Khidmat Markaz, or through Maryam Ki Dastak doorstep services where the service has rolled out. The domicile guide lists the documents and tracking route; it omits the fee because published sources disagree, so confirm the current amount officially.",
      },
      {
        q: "Can I check whether a housing scheme is approved before buying a plot?",
        a: "Yes — the LDA, FDA, RDA, MDA and GDA pages each lead to that authority's approved and illegal scheme lists for Lahore, Faisalabad, Rawalpindi, Multan and Gujranwala. Match the city first, then the scheme name, before paying any booking amount.",
      },
      {
        q: "How were the official Punjab links on this portal checked?",
        a: "Every official address was verified on 10 December 2026 against the department's own site or independent guides that read the live site. Each guide names its department and shows the exact address; beware lookalike sites and forwarded links.",
      },
      {
        q: "Why does search here not find BISP or my FBR filer status?",
        a: "Because those are federal services, and this portal's search only filters its own 64 Punjab cards. BISP 8171, Sehat Sahulat, FBR and HEC services are on the Pakistan portal linked at the foot of the page. ---",
      },
    ],
  },
  {
    id: "sindh",
    emblem: "/emblems/sindh.svg",
    name: "Sindh Government Services",
    short: "Sindh",
    path: "/sindh-portal/",
    title: "Sindh Government Services Portal — Bills, Boards, TRACS",
    description: "Sindh services in one place: HESCO and SEPCO bills, K-Electric, Sindh Zameen land record, TRACS e-challan, BIEK and BSEK results and SPSC jobs — official.",
    ogImage: "/og-portal-sindh.png",
    sources: [
      { label: "Government of Sindh \u2014 provincial portal (sindh.gov.pk)", href: "https://sindh.gov.pk" },
    ],
    faqHeading: "Questions about Sindh services on MyBillPak",
    lastUpdated: "2026-12-13",
    intro: [
      "Sindh's services divide naturally between Karachi and the rest of the province, and this portal keeps both in view. Its 29 cards — 23 institution guides plus six bill and vehicle pages — cover welfare support such as Sindh Zakat Guzara Allowance, the Benazir Hari Card for agriculture, Sindh Peoples Housing for flood affectees, and the worker and youth cards; the Sindh Zameen land record and e-Stamping; SPSC jobs; and a board section where Karachi alone has two separate boards. Electricity, gas and water bills that Sindh households already check on MyBillPak sit in the same grid, so a HESCO bill, a TRACS challan and a BSEK result are each one search away.",
      "Two electricity bills are checked inside MyBillPak: HESCO and SEPCO, fetched live through the official PITC system with the 14-digit reference number from your bill and the security code the official portal displays. K-Electric is different — it runs its own duplicate-bill portal, so its card hands you over rather than fetching the bill here, and SSGC gas and KWSC Karachi water do the same. Every institution guide follows that handoff pattern: what the official portal will ask for, the steps in order, the warnings worth heeding, then a button to the department's own website where you enter your details yourself. MyBillPak does not run these services and never fabricates a record.",
      "Karachi drivers should note a change of system. Traffic challans are now checked on TRACS, the Traffic Regulation and Citation System run by Sindh Police, using CNIC, the mobile number registered to the vehicle and the vehicle number; TRACS replaced the old CTPL portal, so CTPL links still circulating in messages should not be used. Students face a similar fork: BIEK covers Intermediate and BSEK covers Matric in Karachi, while Hyderabad, Sukkur, Larkana and Mirpurkhas each have their own BISE, with technical and trade-testing boards beside them. Opening the wrong board's page is the commonest reason a result \"does not exist\".",
      "Use the search box for a single word — \"challan\", \"Zameen\", \"Hari\", \"result\" — or tap a category tab to browse welfare, boards, land, transport or bills alone. The tabs filter only these 29 Sindh cards; federal services such as BISP and FBR filer status live on the Pakistan portal, linked below with the other provinces.",
    ],
    clusters: [
      {
        categories: ["welfare"],
        heading: "Sindh welfare, zakat and housing support",
        description: "Guzara Allowance through Sindh Zakat, Benazir Hari Card, Sindh Peoples Housing status for flood affectees, and the worker welfare and youth cards.",
      anchorLinks: [
        { before: "Families compare the ", label: "Sindh Zakat Guzara Allowance", href: "/institution/sindh-zakat-guzara-allowance/", after: " with " },
        { before: "", label: "SPHF Sindh housing status", href: "/institution/sphf-sindh-housing-status/", after: "." },
      ],
      },
      {
        categories: ["utilities"],
        heading: "Sindh electricity, gas and Karachi water bills",
        description: "HESCO and SEPCO checked in-site; K-Electric, SSGC gas and KWSC water opening on each provider's portal. Note which company supplies your area before entering a reference number.",
      anchorLinks: [
        { before: "Karachi residents also use the ", label: "Sindh e-payments guide", href: "/institution/sindh-e-payments/", after: " for provincial charges." },
      ],
      },
      {
        categories: ["boards"],
        heading: "Karachi and Sindh board results — BIEK, BSEK and BISE",
        description: "BIEK for Karachi Intermediate, BSEK for Karachi Matric, BISE Hyderabad, Sukkur, Larkana and Mirpurkhas, plus technical and trade-testing boards.",
      anchorLinks: [
        { before: "Karachi students check the ", label: "BSEK Karachi matric result", href: "/institution/bsek-karachi-result/", after: " or the " },
        { before: "", label: "BIEK Karachi intermediate result", href: "/institution/biek-karachi-result/", after: "." },
      ],
      },
      {
        categories: ["land"],
        heading: "Sindh Zameen land record and e-stamping",
        description: "The Sindh Zameen platform under the Board of Revenue, e-Stamping challan 32-A, and the Karachi Development Authority complaint route.",
      anchorLinks: [
        { before: "Property buyers start with ", label: "Sindh Zameen land record", href: "/institution/sindh-zameen-land-record/", after: ", then verify stamp paper through " },
        { before: "", label: "e-Stamping Sindh", href: "/institution/e-stamping-sindh/", after: "." },
      ],
      },
      {
        categories: ["transport"],
        heading: "TRACS e-challan, driving licence and vehicle checks",
        description: "Sindh Police TRACS challan checks, DLS driving licence verification and Sindh vehicle verification, each on its official system.",
      anchorLinks: [
        { before: "Drivers check fines in the ", label: "Sindh e-challan guide", href: "/institution/sindh-e-challan/", after: " and licences via " },
        { before: "", label: "Sindh driving licence verification", href: "/institution/sindh-driving-licence-verification/", after: "." },
      ],
      },
      {
        categories: ["health"],
        heading: "SESSI social security and the Benazir Mazdoor Card",
        description: "Sindh Employees' Social Security Institution cover for registered workers and how the Benazir Mazdoor Card connects to it.",
      anchorLinks: [
        { before: "Registered workers start with the ", label: "SESSI Benazir Mazdoor Card guide", href: "/institution/sessi-benazir-mazdoor-card/", after: "." },
      ],
      },
      {
        categories: ["jobs", "scholarships"],
        heading: "SPSC jobs and Sindh Education Foundation scholarships",
        description: "Sindh Public Service Commission applications and results, and Sindh Education Foundation scholarship and school support.",
      anchorLinks: [
        { before: "Applicants follow ", label: "SPSC jobs advertisements", href: "/institution/spsc-jobs/", after: ", and students compare " },
        { before: "", label: "SEF Sindh scholarships", href: "/institution/sef-sindh-scholarship/", after: "." },
      ],
      },
      {
        categories: ["tax"],
        heading: "e-Pay Sindh and Sindh Revenue Board sales tax",
        description: "Paying Sindh government charges through e-Pay Sindh and filing provincial sales tax with the Sindh Revenue Board.",
      anchorLinks: [
        { before: "Businesses file through ", label: "SRB Sindh sales tax e-filing", href: "/institution/srb-sindh-sales-tax-efiling/", after: "." },
      ],
      },
    ],
    faqs: [
      {
        q: "Does the Government of Sindh run this portal?",
        a: "No. MyBillPak is independent and unaffiliated with the Government of Sindh or Sindh Police. It explains each service and links to the department's own official website, where the actual check or application happens.",
      },
      {
        q: "Which Sindh bills can I see without leaving MyBillPak?",
        a: "HESCO and SEPCO electricity bills, fetched through the official PITC system with your 14-digit reference number and the portal's security code. K-Electric, SSGC gas and KWSC water open on the provider's own portal from their cards.",
      },
      {
        q: "Where do I check a Karachi traffic challan now?",
        a: "On TRACS at tracs.sindhpolice.gov.pk, with your CNIC, the mobile number registered to the vehicle and the vehicle number. TRACS replaced the old CTPL portal — ignore CTPL links in forwarded messages.",
      },
      {
        q: "Is there one education board for Karachi?",
        a: "No, Karachi has two. BIEK handles Intermediate (11th and 12th) and BSEK handles Matric, and each has its own page here. Hyderabad, Sukkur, Larkana and Mirpurkhas have their own BISE boards, so always match the board on the roll number slip.",
      },
      {
        q: "Where is Sindh land record checked?",
        a: "On the Sindh Zameen platform of the Board of Revenue, Sindh. Its guide explains what the portal asks for and the in-person alternative; e-Stamping for stamp duty sits beside it under land and revenue.",
      },
      {
        q: "I work in a factory in Sindh. Which card covers my social security?",
        a: "Start with the SESSI page, which covers the Sindh Employees' Social Security Institution and the Benazir Mazdoor Card. The Sindh Worker Welfare Card is a separate welfare card and has its own guide under welfare support.",
      },
      {
        q: "How do I know a Sindh portal link here is the real one?",
        a: "Official addresses were verified on 10 December 2026 against the department's own site or guides that read the live site, and each guide shows the exact address. Check it in your browser before entering a CNIC, especially for challan and result pages that attract lookalikes. ---",
      },
    ],
  },
  {
    id: "kpk",
    emblem: "/emblems/khyber-pakhtunkhwa.svg",
    name: "Khyber Pakhtunkhwa Government Services",
    short: "Khyber Pakhtunkhwa",
    path: "/kpk-portal/",
    title: "Khyber Pakhtunkhwa Services Portal — Sehat, Boards, Bills",
    description: "KP services in one place: Sehat Card Plus, PESCO and TESCO bills, eFard land record, Zama KP app, BISE results, e-challan and KPPSC jobs — official links.",
    ogImage: "/og-portal-kpk.png",
    sources: [
      { label: "Government of Khyber Pakhtunkhwa \u2014 provincial portal (kp.gov.pk)", href: "https://kp.gov.pk" },
    ],
    faqHeading: "Questions about Khyber Pakhtunkhwa services",
    lastUpdated: "2026-12-13",
    intro: [
      "Khyber Pakhtunkhwa organises several services differently from the other provinces, and this portal is built around those differences. Its 29 cards — 26 institution guides and three bill pages — lead with Sehat Card Plus health cover and zakat and youth support, then the province's eight BISE boards, the eFard land record, vehicle and licence checks, KPPSC jobs and the Dastak citizen portal. Peshawar's water and sanitation bill and the divisional water companies have their own pages, because in KP water is a city-company service rather than a single provincial board.",
      "Electricity is the one check completed inside MyBillPak: PESCO and TESCO bills are fetched live through the official PITC system when you enter the 14-digit reference number from your bill and the security code the official portal shows. SNGPL gas opens on the gas company's portal, and every institution guide is a handoff of the same honest kind — the page explains what the official portal or app asks for and the order to do things in, then sends you there to enter your own details. MyBillPak runs none of these services, holds no KP government record, and will not pretend a check exists where the province offers none.",
      "Three KP specifics catch people out. Zama KP, the Excise and Taxation service for token tax, vehicle verification and property tax, is a mobile app with no website at all, so any site claiming to be Zama KP should not be trusted; its guide explains getting the genuine app. The eFard portal only finds land records linked to your own CNIC, which means a buyer cannot inspect someone else's land from home and must use the Service Delivery Centre route the guide describes. And Dastak KP is the province's citizen-services and complaints channel, distinct from Punjab's doorstep service of a similar name — the guide keeps the two apart.",
      "Search with a word such as \"Sehat\", \"eFard\", \"challan\" or your board's city to shorten the grid, or tap a category tab for boards, land, transport or bills. Filtering covers only these 29 KP cards; BISP, FBR and other federal services are on the Pakistan portal linked below.",
    ],
    clusters: [
      {
        categories: ["health", "welfare"],
        heading: "Sehat Card Plus, zakat and youth support in KP",
        description: "Sehat Card Plus eligibility first, with the Zakat Sahara Card widow search, Ehsaas Naujawan interest-free loans and KP-RETP youth grants beside it.",
      anchorLinks: [
        { before: "Families start with ", label: "KP Sehat Card Plus eligibility", href: "/institution/kp-sehat-card-plus-eligibility/", after: " for treatment cover, widows the " },
        { before: "", label: "KP Sahara Card widow search by CNIC", href: "/institution/kp-zakat-sahara-card-widow-search/", after: ", and young people the " },
        { before: "", label: "KP Ehsaas Naujawan interest-free loan", href: "/institution/kp-ehsaas-naujawan-loan/", after: "." },
      ],
      },
      {
        categories: ["utilities"],
        heading: "KP electricity, gas and water bills",
        description: "PESCO and TESCO checked in-site, SNGPL gas on the company portal, WSSP Peshawar water bills and the divisional WSSC companies for other cities.",
      anchorLinks: [
        { before: "Peshawar households also check the ", label: "WSSP Peshawar bill guide", href: "/institution/wssp-peshawar-bill/", after: "." },
      ],
      },
      {
        categories: ["boards"],
        heading: "KP board results — eight BISE boards and technical boards",
        description: "Peshawar, Abbottabad, Mardan, Swat, Bannu, Kohat, Malakand and DI Khan boards, plus the KP technical and trade-testing boards for diplomas and trades.",
      anchorLinks: [
        { before: "Students check the ", label: "BISE Peshawar result", href: "/institution/bise-peshawar-result/", after: " or their own district board guide." },
      ],
      },
      {
        categories: ["land"],
        heading: "eFard land record, e-stamping and Peshawar housing",
        description: "CNIC-linked eFard and Service Delivery Centres, KP e-Stamping and e-Registry, and Peshawar Development Authority housing schemes.",
      anchorLinks: [
        { before: "Owners begin with the ", label: "KP land record and eFard guide", href: "/institution/kp-land-record-efard/", after: ", then stamp through " },
        { before: "", label: "KP e-stamping and e-registry", href: "/institution/kp-e-stamping-eregistry/", after: "." },
      ],
      },
      {
        categories: ["transport"],
        heading: "Zama KP app, vehicle, licence and e-challan checks",
        description: "The app-only Zama KP excise service, KP vehicle verification and token tax, Peshawar Traffic Police e-challan and driving licence verification.",
      anchorLinks: [
        { before: "Drivers use the ", label: "Zama KP app guide", href: "/institution/zama-kp/", after: " and confirm licences via " },
        { before: "", label: "KP driving licence verification", href: "/institution/kp-driving-licence-verification/", after: "." },
      ],
      },
      {
        categories: ["jobs"],
        heading: "KPPSC jobs and commission results",
        description: "Khyber Pakhtunkhwa Public Service Commission applications, screening and results, with each stage on the commission's own system.",
      anchorLinks: [
        { before: "Applicants follow ", label: "KPPSC jobs advertisements and results", href: "/institution/kppsc-jobs/", after: "." },
      ],
      },
      {
        categories: ["tax"],
        heading: "KP Revenue Authority sales tax e-filing",
        description: "Provincial sales tax registration and e-filing through the Khyber Pakhtunkhwa Revenue Authority for KP businesses.",
      anchorLinks: [
        { before: "Businesses file through ", label: "KPRA sales tax e-filing", href: "/institution/kpra-sales-tax-efiling/", after: "." },
      ],
      },
      {
        categories: ["complaints"],
        heading: "Dastak KP citizen services and complaints",
        description: "Filing and tracking complaints and reaching citizen services through Dastak KP, the province's own channel.",
      anchorLinks: [
        { before: "Residents start with the ", label: "Dastak KP citizen portal guide", href: "/institution/dastak-kp-citizen-portal/", after: "." },
      ],
      },
    ],
    faqs: [
      {
        q: "Is this portal operated by the KP government?",
        a: "No. MyBillPak is an independent platform with no affiliation to the Government of Khyber Pakhtunkhwa. Guides explain each service, and the check itself is completed on the department's official website or app.",
      },
      {
        q: "Which KP bills are checked inside MyBillPak?",
        a: "PESCO and TESCO electricity bills, fetched through the official PITC system with your 14-digit reference number and the portal's security code. SNGPL gas and WSSP Peshawar water open on the provider's own portal.",
      },
      {
        q: "Can I open Zama KP in my browser?",
        a: "No. Zama KP is a mobile app from the Excise, Taxation and Narcotics Control Department for token tax, vehicle verification and property tax; there is no Zama KP website. Treat any site using that name with suspicion and follow the guide to the genuine app.",
      },
      {
        q: "Can eFard show me land I am thinking of buying?",
        a: "No. eFard only finds records linked to your own CNIC, so it cannot display another person's land. The land-record guide explains the eFard flow for your own record and the in-person Service Delivery Centre route for other cases.",
      },
      {
        q: "How many BISE boards does KP have on this portal?",
        a: "Eight: Peshawar, Abbottabad, Mardan, Swat, Bannu, Kohat, Malakand and DI Khan, with the KP Board of Technical Education and Trade Testing Board beside them for diplomas and trades. Use the board printed on the roll number slip.",
      },
      {
        q: "Where do I complain about a KP department or city service?",
        a: "Through Dastak KP, the province's citizen portal, whose guide covers filing and tracking. It is a different service from Punjab's Maryam Ki Dastak doorstep programme despite the similar name.",
      },
      {
        q: "How were the official KP links verified?",
        a: "Each official address was checked on 10 December 2026 against the department's own site or independent guides that read the live site, and every guide shows the exact address. For app-only services such as Zama KP, the guide says so instead of linking a website. ---",
      },
    ],
  },
  {
    id: "balochistan",
    emblem: "/emblems/balochistan.svg",
    name: "Balochistan Government Services",
    short: "Balochistan",
    path: "/balochistan-portal/",
    title: "Balochistan Government Services Portal — Health Card, BBISE",
    description: "Balochistan services in one place: Health Card, QESCO bill, Q-WASA water, BBISE Quetta result, land record guide, vehicle check and BPSC jobs — official.",
    ogImage: "/og-portal-balochistan.png",
    sources: [
      { label: "Government of Balochistan \u2014 provincial portal (balochistan.gov.pk)", href: "https://balochistan.gov.pk" },
    ],
    faqHeading: "Questions about Balochistan services on MyBillPak",
    lastUpdated: "2026-12-13",
    intro: [
      "Balochistan's portal is the smallest of the five, and it is deliberately honest about why. Its 20 cards — 18 institution guides and two bill pages — cover the Balochistan Health Card, social welfare and worker support, the Benazir Kissan Card, BBISE Quetta and technical board results, BPSC jobs and TEVTA courses, excise vehicle verification, Quetta driving licence checks, and the Q-WASA water bill. Where the province runs a genuine online service, the guide takes you to it; where it does not, the page explains the in-person route instead of dressing it up as a portal.",
      "One bill is checked inside MyBillPak: QESCO electricity, fetched live through the official PITC system with the 14-digit reference number from your bill and the security code the official portal displays. SSGC gas and Q-WASA Quetta water open on each provider's own portal, and every institution guide works as a handoff — what the official portal asks for, the steps in order, the warnings that matter, then a button to the department's website. MyBillPak is independent of the Government of Balochistan, holds none of its records, and never invents a lookup the province does not offer.",
      "Two limits shape this portal more than any other. There is no public online land-record search in Balochistan: a Fard is issued in person at an Arazi Record Centre with your CNIC and plot or owner identification, so the land page is a step-by-step guide to that visit, with e-Stamping and the Quetta and Gwadar development authorities beside it. Quetta likewise has no official online e-challan check, so there is no challan card here at all — keep the paper slip and pay at the counters it directs you to. Naming these gaps plainly is part of the service; a page promising either check online is not official.",
      "Because the grid is short, browsing by category tab — welfare, boards, land, transport, bills — is often fastest, but the search box still helps with words like \"Health Card\", \"BBISE\" or \"Q-WASA\". Search filters only these 20 Balochistan cards; federal services such as BISP and Sehat Sahulat's federal programme are on the Pakistan portal linked below.",
    ],
    clusters: [
      {
        categories: ["health", "welfare"],
        heading: "Balochistan Health Card and welfare support",
        description: "Health Card eligibility first, with Social Welfare KUMAK support, Workers Welfare Fund grants and the Benazir Kissan Card for farmers.",
      anchorLinks: [
        { before: "Families start with the ", label: "Balochistan Health Card guide", href: "/institution/balochistan-health-card/", after: ", and farmers the " },
        { before: "", label: "Benazir Kissan Card Balochistan registration", href: "/institution/benazir-kissan-card-balochistan/", after: "." },
      ],
      },
      {
        categories: ["utilities"],
        heading: "QESCO, SSGC and Q-WASA Quetta bills",
        description: "QESCO electricity checked in-site; SSGC gas and Q-WASA Quetta water on provider portals. Keep the reference or consumer number from your paper bill ready.",
      anchorLinks: [
        { before: "Quetta households also check the ", label: "Q-WASA Quetta bill guide", href: "/institution/qwasa-quetta-bill/", after: "." },
      ],
      },
      {
        categories: ["boards"],
        heading: "BBISE Quetta and technical board results",
        description: "Balochistan Board of Intermediate and Secondary Education results for Matric and Intermediate, and the Balochistan Board of Technical Education for diplomas.",
      anchorLinks: [
        { before: "Students check the ", label: "BBISE Quetta result", href: "/institution/bbise-quetta-result/", after: "." },
      ],
      },
      {
        categories: ["land"],
        heading: "Land record guide, e-stamping and development authorities",
        description: "The in-person Fard route at Arazi Record Centres, Balochistan e-Stamping, and Quetta and Gwadar development authority scheme information.",
      anchorLinks: [
        { before: "Buyers read the ", label: "Balochistan land record guide", href: "/institution/balochistan-land-record/", after: ", then stamp through " },
        { before: "", label: "Balochistan e-stamping", href: "/institution/balochistan-e-stamping/", after: "." },
      ],
      },
      {
        categories: ["transport"],
        heading: "Vehicle verification and Quetta driving licence checks",
        description: "Balochistan Excise vehicle verification and tax, and Quetta Traffic Police driving licence verification. There is no online Quetta e-challan check to list.",
      anchorLinks: [
        { before: "Buyers verify a vehicle with ", label: "Balochistan vehicle verification", href: "/institution/balochistan-vehicle-verification/", after: " before paying." },
      ],
      },
      {
        categories: ["jobs", "scholarships"],
        heading: "BPSC jobs, TEVTA courses and scholarships",
        description: "Balochistan Public Service Commission jobs, Balochistan TEVTA courses, Education Endowment Fund scholarships and Education Foundation schools.",
      anchorLinks: [
        { before: "Applicants follow ", label: "BPSC jobs advertisements", href: "/institution/bpsc-jobs/", after: ", and learners compare " },
        { before: "", label: "B-TEVTA Balochistan courses", href: "/institution/b-tevta-balochistan-courses/", after: "." },
      ],
      },
      {
        categories: ["tax"],
        heading: "Balochistan Revenue Authority sales tax",
        description: "Provincial sales tax registration and e-filing through the Balochistan Revenue Authority for businesses operating in the province.",
      anchorLinks: [
        { before: "Businesses file through ", label: "BRA Balochistan sales tax", href: "/institution/bra-balochistan-sales-tax/", after: "." },
      ],
      },
    ],
    faqs: [
      {
        q: "Is MyBillPak connected to the Government of Balochistan?",
        a: "No. It is an independent information platform, unaffiliated with the provincial government or any department. Each guide explains a service and links to the department's own official website for the actual check or application.",
      },
      {
        q: "Which Balochistan bill can I check inside MyBillPak?",
        a: "The QESCO electricity bill, fetched through the official PITC system with your 14-digit reference number and the portal's security code. SSGC gas and Q-WASA Quetta water open on the provider's own portal.",
      },
      {
        q: "Can I view my Balochistan land record or Fard online?",
        a: "No — Balochistan has no public online land search. A Fard is issued in person at an Arazi Record Centre with your CNIC and plot or owner identification. The land-record guide walks through that visit step by step.",
      },
      {
        q: "Where do I check a Quetta traffic challan online?",
        a: "Nowhere official: Quetta has no online e-challan check portal, which is why this portal carries no challan card. Keep the paper slip and pay at the challan counters as the slip directs; distrust any site offering a Quetta challan lookup.",
      },
      {
        q: "Which board publishes Matric and Inter results in Balochistan?",
        a: "BBISE Quetta, the Balochistan Board of Intermediate and Secondary Education. Technical diplomas belong to the Balochistan Board of Technical Education, listed beside it — match the board on the roll number slip.",
      },
      {
        q: "Why is this portal smaller than Punjab's?",
        a: "Because it lists only services that genuinely exist online or as a clear in-person process: 18 institution guides and two bill pages. Punjab runs more digitised provincial schemes, so its portal is larger; padding Balochistan's grid with invented portals would mislead users.",
      },
      {
        q: "How were the official Balochistan links checked?",
        a: "Official addresses were verified on 10 December 2026 against the department's own site or independent guides that read the live site, and each guide shows the exact address. Where no portal exists — land search and Quetta challans — the guide says so instead of linking anywhere. ---",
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

/** Visible Sources section + last-verified line appended to guides. */
function sourcesBlocks(inst: HubInstitution): ContentBlock[] {
  if (!inst.sources || inst.sources.length === 0) return [];
  const blocks: ContentBlock[] = [
    { type: "heading", level: 2, text: "Sources" },
    {
      type: "links",
      items: inst.sources.map((s) => ({ label: s.label, href: s.href })),
    },
  ];
  blocks.push({
    type: "paragraph",
    text:
      `${inst.lastUpdated ? `${inst.dateLabel ?? "Last updated"} ${formatIsoDate(inst.lastUpdated)}. ` : ""}` +
      "Check the official portal for the latest update.",
  });
  return blocks;
}

/** Article body for an institution page, as ContentBlocks. */
export function buildInstitutionBlocks(inst: HubInstitution): ContentBlock[] {
  // Long-form guide: the custom sections ARE the article (intro[0]
  // renders as the header lead in InstitutionPage).
  if (inst.sections) {
    const blocks = [...inst.sections];
    blocks.push(...sourcesBlocks(inst));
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
  blocks.push(...sourcesBlocks(inst));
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
    ogImage: portal.ogImage,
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
      ...(portal.lastUpdated
        ? [
            {
              "@context": "https://schema.org",
              "@type": "WebPage",
              name: portal.title,
              description: portal.description,
              url: `${SITE_URL}${portal.path}`,
              inLanguage: "en-PK",
              dateModified: portal.lastUpdated,
              isPartOf: {
                "@type": "WebSite",
                name: "MyBillPak",
                url: `${SITE_URL}/`,
              },
            },
          ]
        : []),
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
