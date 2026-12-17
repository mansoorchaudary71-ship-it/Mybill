/**
 * Hub data — Punjab portal.
 *
 * Source: ~/workspace/mybill-delivery/hub-verify-pak-punjab-2026-12-10.md
 * (Punjab table, 42 institutions; verified 10 Dec 2026). Every URL,
 * step, input, fee, helpline and warning below comes from that file's
 * rows. Omitted per the verify-first rule: the LWMC standalone bill
 * portal (no verified URL — covered by Suthra Punjab), Punjab Route
 * Permit deep links (reported 19 Nov 2026, never opened — only
 * transport.punjab.gov.pk is linked), BISE Multan/Sargodha result
 * subdomains (cited two ways — main domains only), the domicile fee
 * figure (Rs 200 vs Rs 550 — conflicting), the Kissan Card helpline
 * (0800-17000 vs 0800-15000 — conflicting), the Kissan Card season-max
 * loan figure (Rs 150,000 vs Rs 375,000 — conflicting), and Punjab flat
 * abiana rates (reported June 2026, unverified).
 */

import type { RouteRecord } from "../../router/routes";
import {
  buildInstitutionRecord,
  buildPortalRecord,
  getPortalMeta,
  type HubCard,
  type HubInstitution,
} from "./hubTypes";
import { V2_INSTITUTIONS } from "./hub-punjab-v2";

const EVIDENCE = "hub-verify-pak-punjab-2026-12-10.md, Punjab table";

const INSTITUTIONS: HubInstitution[] = [
  {
    slug: "plra-land-record-fard",
    diagram: "fard-punjab",
    path: "/institution/plra-land-record-fard/",
    portal: "punjab",
    name: "PLRA — Land Record & Online Fard",
    shortName: "PLRA Land Record",
    dept: "Punjab Land Records Authority",
    category: "land",
    mode: "B",
    officialUrl: "https://www.punjab-zameen.gov.pk",
    officialLabel: "punjab-zameen.gov.pk",
    isNew: true,
    blurb:
      "Get a PLRA fard in Punjab for record or for sale — online through Punjab Zameen, at an Arazi Record Centre, or through an authorised Arazi Moawin.",
    title: "PLRA Online Fard Punjab — Record & Sale Fard Guide",
    description:
      "Get a PLRA online fard in Punjab for record or sale: Arazi Record Centre, Punjab Zameen app, fee, mutation tracking and complaint route explained step by step.",
    h1: "PLRA Online Fard Punjab — Fard for Record, Fard for Sale & Mutation",
    ctaLabel: "Get your fard on PLRA Punjab Zameen",
    ctaNote:
      "You are leaving MyBillPak and opening the Punjab Land Records Authority's own official website in a new tab.",
    hideCtaUrl: true,
    ogImage: "/og-land-revenue.png",
    lastUpdated: "2026-12-13",
    dateLabel: "Last updated",
    faqHeading: "PLRA fard questions, answered",
    quickFacts: [
      { label: "Issuing authority", value: "Punjab Land Records Authority (PLRA)" },
      { label: "Official website", value: "punjab-zameen.gov.pk" },
      { label: "Ways to get a fard", value: "Online, Arazi Record Centre, Arazi Moawin" },
      { label: "Government fee", value: "Rs 50 per khatoni, max Rs 150 per khewat, plus PLRA service charges" },
      { label: "Helpline", value: "042-111-22-22-77" },
    ],
    intro: [
      "A fard is Punjab's official land-record extract: it shows a piece of land's area, location and recorded ownership, and the Punjab Land Records Authority (PLRA) issues it for property sales, court cases, loans and ownership verification. PLRA offers three routes — online through its Punjab Zameen service, in person at an Arazi Record Centre after biometric verification, or through an authorised Arazi Moawin centre — and the right route depends first on whether you need the fard only for your own record or for an actual sale.",
    ],
    sections: [
      { type: "heading", level: 2, text: "PLRA online fard for record vs fard for sale" },
      {
        type: "paragraph",
        text: "PLRA itself separates the fee by purpose — Information Fard or Sale Fard — and that distinction should drive your choice before anything else. An information fard answers a checking question: whose name stands against this khewat or khasra, and what share does the record show? A sale fard supports a transaction, so identity checks matter more and an in-person, biometric route is the safer expectation.",
      },
      {
        type: "table",
        headers: ["", "Fard for record (information)", "Fard for sale"],
        rows: [
          ["Purpose", "Check or keep proof of the recorded ownership", "Support a sale or transfer of the property"],
          ["Usual route", "PLRA online service or Punjab Zameen app, after logging in and verifying ownership details", "Arazi Record Centre (or authorised Arazi Moawin), with biometric verification"],
          ["Who should apply", "The recorded owner, verifying their own details digitally", "The owner in person, or a representative holding a Power of Attorney verified by the Sub-Registrar"],
          ["Before you rely on it", "Confirm the mauza, khewat and khasra match your documents", "Confirm the purpose stated to PLRA is sale, and ask whether a Green Property Certificate is also required for your transaction"],
        ],
      },
      {
        type: "paragraph",
        text: "Never treat a dealer's screenshot or an old printout as current proof: records change with every mutation, so work from a freshly issued fard in the seller's name and read the share and remarks yourself.",
      },
      { type: "heading", level: 2, text: "Three ways to get a fard: online, Arazi Record Centre, Arazi Moawin" },
      {
        type: "list",
        ordered: true,
        items: [
          "Online: open punjab-zameen.gov.pk and use the Fard Online service, or use the Punjab Zameen app, which PLRA says lets you manage land records, verify ownership, apply for a fard and track mutation status from your phone. Log in and verify your ownership details digitally, then follow the payment and download steps the service shows.",
          "Arazi Record Centre (ARC): visit your nearest ARC — or a Dahi Markaz Mall — with your original CNIC and property details. PLRA issues the printed fard after biometric verification, so the person whose record it is should normally attend.",
          "Arazi Moawin: PLRA has authorised Arazi Moawin franchise centres across all tehsils in Punjab for fard issuance and mutation processing. Find yours through the locator on the PLRA website, which lists each centre's address, contact number and working hours, and confirm the centre is authorised before handing over documents or money.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Only use the official punjab-zameen.gov.pk domain, the Punjab Zameen app, an Arazi Record Centre, or an Arazi Moawin you have confirmed on PLRA's locator. A fard offered through a personal WhatsApp number or an unofficial website is not a PLRA document, however official it looks.",
      },
      { type: "heading", level: 2, text: "Documents and fard fee in Punjab" },
      {
        type: "paragraph",
        text: "Keep your original CNIC and property details ready — khewat, khasra or registry reference. A representative needs a Power of Attorney (Mukhtarnama Aam) verified by the Sub-Registrar. One wrong mauza selection hides an otherwise correct khasra number, so copy district, tehsil and mauza exactly as recorded.",
      },
      {
        type: "paragraph",
        text: "On cost, PLRA's published guidance is that the fee depends on the purpose and is normally Rs 50 per khatoni up to a maximum of Rs 150 per khewat, plus PLRA service charges. Service charges are fixed by PLRA and displayed at franchise locations, and the online service shows its amount before you pay — check that displayed total rather than trusting a figure quoted by an agent or an old guide, because schedules are revised.",
      },
      { type: "heading", level: 2, text: "Fard verification: check the document before you trust it" },
      {
        type: "list",
        items: [
          "Match the basics yourself: owner name, father's or husband's name where shown, mauza, khewat and khasra numbers, area and share — against the registry or previous fard you already hold.",
          "If the issued fard carries a QR code, scan it and confirm it opens an official punjab-zameen.gov.pk page showing the same record; a code that opens any other website proves nothing.",
          "Keep the payment receipt and any transaction reference with the fard, so the issuance can be traced if a bank, court or buyer questions it.",
          "If a seller will not let you obtain or verify a fresh fard, treat that refusal as information in itself and pause the deal.",
        ],
      },
      {
        type: "paragraph",
        text: "PLRA also issues a Green Property Certificate verifying ownership and legal status. Transaction requirements have been changing, so ask your Arazi Record Centre whether your sale or loan needs it as well as, or instead of, a sale fard.",
      },
      { type: "heading", level: 2, text: "Mutation (intiqal): processing and status" },
      {
        type: "paragraph",
        text: "A mutation updates the record after a sale, inheritance, gift or other transfer. Arazi Moawin centres can process transfer mutations and the Punjab Zameen app tracks status, but attestation may still need a government office. Afterwards, obtain a fresh fard showing the new owner and check name and share line by line.",
      },
      {
        type: "paragraph",
        text: "If no mutation shows where you expect one, re-check the district, tehsil, mauza and khewat searched, then ask that tehsil's Arazi Record Centre, taking your registry documents. Never pay anyone promising to 'enter' a mutation outside these channels.",
      },
      { type: "heading", level: 2, text: "Land record correction and complaint route" },
      {
        type: "paragraph",
        text: "A CNIC spelling difference, missing heir or wrong share is a record-correction matter, and PLRA states correction may require a government office visit. Take your CNIC and supporting documents — registry, previous fard or inheritance papers — to the Arazi Record Centre.",
      },
      {
        type: "paragraph",
        text: "For service problems, use the helpline 042-111-22-22-77, PLRA's online complaint portal, or the nearest Arazi Record Center. Online complaints cover land records, disputes and service issues, are logged for monitoring, and can be tracked — keep your complaint reference.",
      },
      { type: "heading", level: 2, text: "PLRA vs Board of Revenue vs PULSE — which one do you need?" },
      {
        type: "table",
        headers: ["Body", "What it is for", "Go there when"],
        rows: [
          ["PLRA (this page)", "The citizen land-record service: fard issuance, mutation processing, Arazi Record Centres and Arazi Moawin franchises", "You need a fard, a mutation processed or tracked, or a record corrected"],
          ["Board of Revenue Punjab", "The province's highest revenue authority and revenue judicial forum; PLRA sits within its family of organisations", "Your matter is revenue administration, a revenue-court appeal, or departmental oversight — not a fard counter"],
          ["PULSE", "The Punjab Urban Land Systems Enhancement project, implemented by the Board of Revenue and PLRA, publishing digitised cadastral maps and record archives", "You want to see the mapped parcel or digitised archive for urban land before buying"],
        ],
      },
      {
        type: "richParagraph",
        segments: [
          { text: "In short: fard and mutation work starts with PLRA. For the department behind it, see our " },
          { label: "Board of Revenue Punjab guide", href: "/institution/board-of-revenue-punjab/" },
          { text: "; for parcel maps and digitised archives, see " },
          { label: "PULSE land verification and maps", href: "/institution/pulse-land-verification/" },
          { text: ". Land in another province follows that province's system — for example " },
          { label: "Sindh Zameen land record", href: "/institution/sindh-zameen-land-record/" },
          { text: " or the " },
          { label: "KP land record and eFard", href: "/institution/kp-land-record-efard/" },
          { text: "." },
        ],
      },
      { type: "heading", level: 2, text: "Roman Urdu guide: fard kaisay hasil karein" },
      {
        type: "list",
        items: [
          "Fard sirf record check karne ke liye chahiye to PLRA ki website punjab-zameen.gov.pk par Fard Online service ya Punjab Zameen app istemal karein, jahan login kar ke apni malkiat ki tafseel verify karni hoti hai.",
          "Zameen bechni hai to sale fard ke liye qareebi Arazi Record Centre jayein; asal CNIC aur khewat, khasra ya registry ki tafseel saath rakhein, kyun ke biometric verification hoti hai.",
          "Kisi aur ko apni jagah bhejna hai to Sub-Registrar se verified Mukhtarnama Aam zaroor dein, warna fard issue nahi hoga.",
          "Fee aam tor par Rs 50 fi khatoni, zyada se zyada Rs 150 fi khewat hai, is ke ilawa PLRA service charges lagte hain — payment se pehle screen ya centre par likhi hui kul raqam khud check karein.",
          "Koi shakhs WhatsApp par fard bhejne ya ghair-rasmi website se fard dilwane ka dawa kare to us par bharosa na karein; shak ho to helpline 042-111-22-22-77 par call karein.",
        ],
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "Related Punjab land services" },
      {
        type: "richParagraph",
        segments: [
          { text: "Once the fard is settled, a Punjab property transaction usually also needs stamp duty paid through " },
          { label: "e-Stamping Punjab and Challan 32-A", href: "/institution/e-stamp-paper-punjab/" },
          { text: ". For the full list of provincial services, return to the " },
          { label: "Punjab portal hub", href: "/punjab-portal/" },
          { text: "." },
        ],
      },
      {
        type: "links",
        items: [
          { label: "PULSE Punjab land verification and maps", href: "/institution/pulse-land-verification/" },
          { label: "Board of Revenue Punjab — departments and routing", href: "/institution/board-of-revenue-punjab/" },
          { label: "Sindh Zameen land record search", href: "/institution/sindh-zameen-land-record/" },
          { label: "KP land record and eFard", href: "/institution/kp-land-record-efard/" },
        ],
      },
    ],
    sources: [
      { label: "PLRA — What is Fard and How to Obtain It", href: "https://punjab-zameen.gov.pk/fardInfo" },
      { label: "PLRA — Find Authorized Arazi Moawin", href: "https://punjab-zameen.gov.pk/findAraziMoawinInfo" },
      { label: "PLRA — Punjab Zameen App", href: "https://punjab-zameen.gov.pk/mobileApps" },
      { label: "PLRA — Lodge Your Complaint", href: "https://punjab-zameen.gov.pk/complaints" },
      { label: "PLRA — Green Property Certificate", href: "https://punjab-zameen.gov.pk/greenCertificateInfo" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    helpline: "042-111-22-22-77",
    faqs: [
      {
        q: "How do I get a PLRA fard online in Punjab?",
        a: "Use the Fard Online service at punjab-zameen.gov.pk or the Punjab Zameen app: log in, verify your ownership details digitally, and follow the payment and download steps shown. The app also lets you verify ownership and track mutation status.",
      },
      {
        q: "What is the difference between a fard for record and a fard for sale?",
        a: "An information fard is for checking or keeping proof of the recorded ownership. A sale fard supports an actual sale or transfer, where identity checks matter more — expect the in-person biometric route at an Arazi Record Centre, and confirm the purpose is recorded as sale.",
      },
      {
        q: "What documents do I need for a fard?",
        a: "Your original CNIC and property details — khewat, khasra or registry reference. If someone applies on your behalf, they need a Power of Attorney (Mukhtarnama Aam) verified by the Sub-Registrar.",
      },
      {
        q: "How much does a fard cost in Punjab?",
        a: "PLRA's guidance: normally Rs 50 per khatoni up to a maximum of Rs 150 per khewat, plus PLRA service charges, with the total depending on the purpose. Check the amount displayed by the online service or centre before paying, as service-charge schedules are revised.",
      },
      {
        q: "Where is my nearest Arazi Record Centre or Arazi Moawin?",
        a: "PLRA's website lists Arazi Record Centers and locates authorised Arazi Moawin centres by tehsil, with address and hours — or call 042-111-22-22-77.",
      },
      {
        q: "How can I verify that a fard is genuine?",
        a: "Check the owner name, mauza, khewat and khasra, area and share against your own documents. If the fard carries a QR code, scan it and confirm it opens an official punjab-zameen.gov.pk page with the same record. Keep the payment receipt and transaction reference with the fard.",
      },
      {
        q: "How do I check my mutation (intiqal) status?",
        a: "The Punjab Zameen app lets you track mutation status. Arazi Moawin centres can process transfer mutations, though attestation may still need a government office. The final proof is a fresh fard showing the new owner after attestation.",
      },
      {
        q: "My name or share is wrong in the land record. What should I do?",
        a: "Record correction may require a government office visit. Take your CNIC and supporting documents — registry, previous fard or inheritance papers — to the Arazi Record Centre for the tehsil where the land sits and ask for the correction route.",
      },
      {
        q: "What is the Green Property Certificate, and do I need one?",
        a: "PLRA describes it as an official certificate verifying a property's ownership and legal status. Requirements for transactions have been changing, so ask the Arazi Record Centre handling your case whether your sale or loan needs it alongside or instead of a sale fard.",
      },
      {
        q: "How do I complain about a PLRA service or a franchise centre?",
        a: "Call the helpline 042-111-22-22-77, use the online complaint portal at punjab-zameen.gov.pk, or visit the nearest Arazi Record Center. Online complaints are logged and can be tracked; keep your complaint reference.",
      },
    ],
    related: [
      "pulse-land-verification",
      "board-of-revenue-punjab",
      "e-stamp-paper-punjab",
    ],
    keywords:
      "PLRA online fard Punjab land record fard for sale information fard Arazi Record Centre Arazi Moawin Punjab Zameen mutation intiqal khewat khasra",
    evidence:
      "mybill-pilot-2026-12-13/content/plra-land-record-fard.facts.md — verified 2026-12-13 against punjab-zameen.gov.pk official pages (crawled copies where noted)",
    governmentService: {
      serviceType: "Land record fard issuance and mutation processing",
      areaServed: "Punjab, Pakistan",
      providerUrl: "https://www.punjab-zameen.gov.pk",
    },
  },
  {
    slug: "pulse-land-verification",
    diagram: "fard-pulse",
    path: "/institution/pulse-land-verification/",
    portal: "punjab",
    name: "PULSE — Land Verification & Maps",
    shortName: "PULSE Punjab",
    dept: "Punjab Urban Land Systems Enhancement (PLRA / Board of Revenue)",
    category: "land",
    mode: "B",
    officialUrl: "https://pulse.gop.pk",
    officialLabel: "pulse.gop.pk",
    isNew: true,
    blurb: "PULSE Punjab land verification: search RoD registry archives, view GIS parcel and khasra maps, and understand PULSE vs PLRA Fard before buying urban land.",
    title: "PULSE Punjab Land Verification, Maps & RoD Records",
    description: "PULSE Punjab land verification: search RoD registry archives, view GIS parcel and khasra maps, and understand PULSE vs PLRA Fard before buying urban land.",
    h1: "PULSE Punjab Land Verification — Parcel Maps, RoD Registry Records and Ownership Checks",
    ctaLabel: "Visit the official PULSE project site",
    ctaNote: "Leaving MyBillPak opens the official PULSE Punjab website, where registry archives and land-information services are provided by the project.",
    hideCtaUrl: true,
    ogImage: "/og-land-revenue.png",
    lastUpdated: "2026-12-15",
    dateLabel: "Last updated",
    faqHeading: "PULSE Punjab FAQs — RoD records, parcel maps and PLRA Fard difference",
    quickFacts: [
      { label: "Full name", value: "Punjab Urban Land Systems Enhancement (PULSE)" },
      { label: "Official site", value: "pulse.gop.pk" },
      { label: "Registry archives", value: "rod.pulse.gop.pk (RoD)" },
      { label: "Digital maps", value: "lis.pulse.gop.pk" },
      { label: "Implemented by", value: "Board of Revenue Punjab with World Bank collaboration" },
      { label: "Focus", value: "Urban land records, GIS parcel maps and unified land information" },
    ],
    intro: [
      "PULSE Punjab land verification helps a buyer answer two questions that paper files often leave unclear: what does the registered deed history say, and where exactly is the parcel on the map? PULSE — the Punjab Urban Land Systems Enhancement project — is digitising urban land records, registry archives and GIS parcel maps for Punjab, with its project site at pulse.gop.pk, deed archives through RoD, and digital maps through its Land Information System. This guide explains how to use each part, how PULSE differs from a PLRA Fard, and how to verify ownership before buying urban land.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What PULSE is — urban land digitisation, not a new registry office" },
      {
        type: "paragraph",
        text: "The official project brief describes PULSE as a Government of Punjab, Board of Revenue project implemented in collaboration with the World Bank, aimed at improved land records and identification of land for development, including housing. Its components cover digital land records and cadastral maps, land for housing, and integrated land and geospatial information systems. The PULSE website describes the same direction in citizen terms: a unified land information system throughout Punjab, GIS mapping of parcels linked to provincial land records, improved urban land-record access, and improved property registries. It lists work such as incorporating existing urban records into the land-record system, digitising deeds and remaining mauzas, systematic registration of urban, peri-urban and rural properties, digital cadastral maps, a public land inventory, and integrating development authorities and cooperative housing societies into one land-management picture. PULSE is therefore the digitisation layer over Punjab's land records — it does not replace the seller, the sub-registrar, PLRA or the development authority that approved a scheme.",
      },
      { type: "heading", level: 2, text: "RoD registry archives — searching old deeds and registries" },
      {
        type: "paragraph",
        text: "The Record of Deeds, or RoD, side of PULSE is for registry history. The PULSE home page offers access to the record of deeds and registries of land and properties, and the RoD portal at rod.pulse.gop.pk opens with an account sign-in and registration option in Urdu, plus a record-search entry. Expect to create an account and follow the portal's own verification steps before searching; never share your password or any one-time code with a dealer or agent offering to search for you. Search with the strongest identifiers you have — registry details, names, city and tehsil information from the seller's documents — and change one field at a time if a search returns nothing, because guessing several fields at once is the usual reason an archive search fails. A downloaded registry copy helps you trace the chain of ownership, but read it against the original documents and confirm anything unclear with the relevant record office. Check the official portal for the latest figure for any fee or service condition before paying for a record.",
      },
      { type: "heading", level: 2, text: "GIS parcel and khasra maps — seeing the land, not just reading numbers" },
      {
        type: "paragraph",
        text: "The map side of PULSE lives in its Land Information System at lis.pulse.gop.pk. The official map interface lets you narrow by division, district, tehsil and mauza, filter by society type — including cooperatives, private schemes, PHATA and development authorities such as LDA, MDA, FDA, RDA and GDA — and search societies by name. That structure matters for buyers: a plot number in a brochure means little until the parcel is located in the right mauza and society, with boundaries that match the layout being sold. Use the map to sanity-check location, neighbouring parcels and whether the plot sits where the seller claims, then compare it with the scheme's approved layout from the development authority. A digital map is a verification aid, not a possession guarantee; encroachment, overlapping claims and on-ground differences still need a site visit and authority confirmation.",
      },
      { type: "heading", level: 2, text: "PULSE vs PLRA Fard — which record answers which question" },
      {
        type: "paragraph",
        text: "Confusing PULSE with PLRA causes buyers to stop one check too early. PLRA, the Punjab Land Records Authority, is the record authority behind the Fard and mutation system for computerised land records; a Fard speaks to the recorded ownership and share position in that system. PULSE focuses on digitising urban records, archiving registered deeds, building GIS parcel maps and linking urban and housing-society records into a unified system. In practice, use them together: the Fard for the current recorded position where it applies, RoD archives for the deed history behind a property, PULSE maps for parcel location, and the development authority list for whether the housing scheme itself is approved. If the records disagree — different names, areas or parcel positions — treat the disagreement as the finding and resolve it with the record offices before paying, rather than choosing the document that suits the deal.",
      },
      { type: "heading", level: 2, text: "Verify ownership before buying urban land in Punjab" },
      {
        type: "paragraph",
        text: "A sensible pre-purchase routine runs in layers. First, confirm the housing scheme is approved by its development authority — MDA for Multan, FDA for Faisalabad, LDA for Lahore and so on. Second, trace the deed chain in the RoD archives and match every transfer to the seller. Third, locate the parcel on the PULSE map and compare mauza, society and boundaries with the approved layout. Fourth, obtain the PLRA record or Fard where applicable and check names and shares. Finally, confirm dues, transfer requirements and any NOC with the society or authority, and visit the plot. Roman Urdu mein: sirf registry ya sirf naqsha kaafi nahi, dono ko Fard aur scheme ki manzoori se mila kar dekhein. Keep dated copies of each check with your purchase file so a later dispute starts from evidence, not memory.",
      },
      { type: "heading", level: 2, text: "Limits, corrections and complaints" },
      {
        type: "paragraph",
        text: "Digitisation is progressive: coverage grows mauza by mauza and society by society, so a parcel or deed that does not appear yet is not automatically fake, and one that appears is not automatically dispute-free. Project figures for scanned deeds, mapped societies and parcels are updated as work proceeds, so check the official portal for the latest figure rather than quoting an old total. If you find an error in a record or map, use PULSE's official contact channels — its website lists phone numbers including a complaints number — and keep your account details, parcel identifiers and screenshots ready. Do not pay unofficial sites that promise PULSE records, faster corrections or ownership certificates; the official domains are pulse.gop.pk and its rod and lis subdomains. For related services, see the PLRA Fard page, the Board of Revenue Punjab page, or the Punjab portal hub.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official sources listed in the SEO spec, read on 15 December 2026. MyBillPak is an independent information site, not a government department; record coverage and portal steps change, so confirm the latest position on the official portal before acting.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "Related guides on MyBillPak" },
      {
        type: "paragraph",
        text: "Compare these related guides before you apply:",
      },
      {
        type: "links",
        items: [
          { label: "Punjab portal hub", href: "/punjab-portal/" },
          { label: "PLRA land record (Fard)", href: "/institution/plra-land-record-fard/" },
          { label: "Board of Revenue Punjab", href: "/institution/board-of-revenue-punjab/" },
          { label: "MDA Multan approval check", href: "/institution/mda-approval-check/" },
          { label: "FDA Faisalabad approval check", href: "/institution/fda-approval-check/" },
          { label: "eBiz Punjab building plan", href: "/institution/ebiz-punjab-building-plan/" },
        ],
      },
    ],
    sources: [
      { label: "PULSE home", href: "https://pulse.gop.pk" },
      { label: "RoD sign-in", href: "https://rod.pulse.gop.pk/" },
      { label: "PULSE Land Information System maps", href: "https://lis.pulse.gop.pk/" },
      { label: "PULSE project brief, Punjab P&D", href: "https://pnd.punjab.gov.pk/system/files/Pulse%20brief%2010072024.pdf" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    helpline: "+92 42 37882072",
    faqs: [
      { q: "What is PULSE in Punjab?", a: "The Punjab Urban Land Systems Enhancement project, digitising urban land records, registry archives and GIS parcel maps under the Board of Revenue with World Bank collaboration." },
      { q: "What is the official PULSE website?", a: "pulse.gop.pk, with RoD registry archives at rod.pulse.gop.pk and digital maps at lis.pulse.gop.pk." },
      { q: "How do I search RoD registry records?", a: "Open rod.pulse.gop.pk, sign in or register through the portal's own steps, and search with the strongest registry and property details from the documents." },
      { q: "How do I view a parcel or khasra map on PULSE?", a: "Use lis.pulse.gop.pk and narrow by division, district, tehsil, mauza and society type, or search the society by name." },
      { q: "What is the difference between PULSE and PLRA Fard?", a: "PLRA's Fard reflects the computerised ownership record; PULSE digitises urban records, deed archives and parcel maps — buyers should use both where they apply." },
      { q: "Does PULSE prove a plot is safe to buy?", a: "No single check proves that; combine scheme approval, deed chain, parcel map, PLRA record, dues clearance and a site visit." },
      { q: "Do I need an account for RoD?", a: "The RoD portal opens with sign-in and registration, so expect an account and never share your password or codes with an agent." },
      { q: "What if my parcel does not appear on the map?", a: "Coverage is progressive; absence is not proof a plot is fake, but verify through the record office and development authority before paying." },
      { q: "What is the PULSE complaints number?", a: "The PULSE website lists +92 42 37882072 for complaints, alongside its other official numbers." },
      { q: "Which authorities does PULSE integrate?", a: "Its brief and map filters include development authorities such as LDA, MDA, FDA, RDA and GDA, plus cooperatives and PHATA." },
    ],
    related: ["plra-land-record-fard", "board-of-revenue-punjab", "mda-approval-check", "fda-approval-check"],
    keywords: "pulse.gop.pk, rod pulse registry download, pulse parcel map punjab, khasra map online punjab, pulse vs plra fard, urban land record punjab, pulse punjab land verification",
    evidence: "Content pack + facts 2026-12-15: mybill-batch-2026-12-15/content/pulse-land-verification.md, facts/pulse-land-verification.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
  },
  {
    slug: "board-of-revenue-punjab",
    path: "/institution/board-of-revenue-punjab/",
    portal: "punjab",
    name: "Board of Revenue Punjab",
    shortName: "Board of Revenue Punjab",
    dept: "Board of Revenue, Punjab",
    category: "land",
    mode: "B",
    officialUrl: "https://bor.punjab.gov.pk",
    officialLabel: "bor.punjab.gov.pk",
    isNew: true,
    blurb: "What the Board of Revenue Punjab does, how districts and tehsils fit, revenue court appeals, and where PLRA fard and PULSE checks actually belong for Punjab.",
    title: "Board of Revenue Punjab — Role, Districts & Appeals",
    description: "What the Board of Revenue Punjab does, how districts and tehsils fit, revenue court appeals, and where PLRA fard and PULSE checks actually belong for Punjab.",
    h1: "Board of Revenue Punjab — Revenue Administration, Districts and Appeals",
    ctaLabel: "Visit the official Board of Revenue website",
    ctaNote: "Leaving MyBillPak opens the official Board of Revenue Punjab website, where board members and revenue information are published by the Board itself.",
    hideCtaUrl: true,
    ogImage: "/og-land-revenue.png",
    lastUpdated: "2026-12-16",
    dateLabel: "Last updated",
    faqHeading: "Board of Revenue Punjab FAQs — role, districts, fard and appeals",
    quickFacts: [
      { label: "Authority", value: "Board of Revenue, Punjab (BoR)" },
      { label: "Head", value: "Senior Member Board of Revenue (SMBR)" },
      { label: "Official site", value: "bor.punjab.gov.pk" },
      { label: "Member portfolios", value: "IT, Consolidation, Taxes, Colonies, Judicial" },
      { label: "Fard / land record", value: "PLRA — not the BoR counter" },
      { label: "Parcel & registry check", value: "PULSE" },
    ],
    intro: [
      "The Board of Revenue Punjab is the province's top revenue administration body — the department that sets direction for land revenue, state land, colonies, taxes and revenue courts across Punjab. It is not the counter where you collect a fard. Most people searching for the Board of Revenue actually need one of three things: understanding who decides a revenue matter, finding the right district or tehsil office, or working out where an appeal lies. This guide explains that structure and sends everyday land-record work to PLRA and PULSE, where it belongs.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What the Board of Revenue Punjab actually does" },
      {
        type: "paragraph",
        text: "The Board's official website presents it as a board headed by a Senior Member, with members holding defined portfolios. The portfolios visible on bor.punjab.gov.pk include IT, Consolidation, Taxes, Colonies and a series of Judicial members. That spread tells you the Board's real work: policy and supervision for revenue administration, consolidation of holdings, revenue taxes, management of state and colony land, digitisation of records, and hearing revenue cases at the highest departmental level. It supervises the field revenue administration rather than replacing it. A mutation entry, a demarcation, a fard or a routine correction is handled in the district and tehsil machinery or through PLRA service points; the Board's role is direction, oversight and appellate or revisional decision-making. Fees, rates and timelines for any of these matters change by notification, so check the official portal for the latest figure before relying on a number quoted to you.",
      },
      { type: "heading", level: 2, text: "Districts, tehsils and the field revenue staff" },
      {
        type: "paragraph",
        text: "Punjab's revenue administration runs through divisions, districts and tehsils. In general terms, the commissioner oversees a division, the deputy commissioner heads district administration, assistant commissioners look after tehsils or sub-divisions, and tehsildars, naib tehsildars, revenue officers, kanungos and patwaris form the field revenue staff who maintain records and report on the ground. Knowing this chain matters because most revenue problems start locally: a wrong entry, a disputed possession report, a pending mutation or a demarcation request is first taken up where the land sits, not in Lahore. When you visit an office, carry the exact mouza, khewat, khatooni and khasra details if you have them, plus your CNIC and the documents behind your claim, and ask for a written diary or reference number. Office locations, jurisdictions and officer postings change, so check the official portal for the latest figure and confirm the competent office for your mouza before travelling.",
      },
      { type: "heading", level: 2, text: "Fard and land record belong to PLRA, not the Board counter" },
      {
        type: "paragraph",
        text: "The single most common confusion is treating the Board of Revenue as the fard office. Computerised land record in Punjab is served through the Punjab Land Records Authority, PLRA, and its arazi record centres and related service points. If you need a fard for a sale, a loan, a court case or your own verification, start with the PLRA land record guide linked below rather than queuing at the Board. The distinction is not a technicality: PLRA holds the computerised record interface, while the Board supervises the wider revenue system within which that record sits. If the computerised record itself is wrong, the correction route depends on the kind of error and usually runs through the revenue field staff and competent revenue officer for the area. Roman Urdu mein: fard ke liye PLRA jayein, Board of Revenue policy aur appeal ka idara hai, roz-marra ka record counter nahi.",
      },
      { type: "heading", level: 2, text: "e-Stamping, registry and where PULSE fits" },
      {
        type: "paragraph",
        text: "Property transactions bring in a second set of counters. Stamp duty and e-stamp paper, registry of deeds, and parcel-level verification each have their own channel, and the Board's taxes and stamps oversight sits above that machinery rather than replacing the sub-registrar or the e-stamping system. For a buyer, the practical sequence is to verify the parcel and ownership position, confirm stamp and registration requirements, and only then complete the deed. PULSE is the Punjab land verification route linked from this page for parcel and registry-related checks, while the e-Stamp paper guide explains the stamp side. Duty rates, valuation tables and fee schedules are revised from time to time, so check the official portal for the latest figure on the day you transact, and never pay stamp or registration money to a private intermediary without an official challan or receipt in your own name.",
      },
      { type: "heading", level: 2, text: "Revenue courts and the appeal hierarchy" },
      {
        type: "paragraph",
        text: "Revenue disputes — mutation objections, partition, correction of entries, possession-related revenue proceedings and similar matters — are heard through revenue courts and officers at successive levels, with the Board's Judicial members at the top of the departmental hierarchy. The exact forum and limitation period depend on the order you are challenging and the law under which it was passed, so the safe approach is to obtain a certified copy of the impugned order, note its date and the officer who passed it, and take advice on the correct appellate or revisional forum before time runs. Do not assume every grievance goes straight to the Senior Member; filing in the wrong forum wastes the limitation period. Keep a complete paper trail: applications, diary numbers, hearing dates and orders. Where a matter involves title or civil rights beyond revenue entries, a civil court may be the proper forum instead, which is another reason to get the forum question answered first.",
      },
      { type: "heading", level: 2, text: "Board of Revenue vs PLRA vs PULSE — choosing the right door" },
      {
        type: "paragraph",
        text: "Three names, three jobs. The Board of Revenue is the policy, supervision and top appellate authority for Punjab's revenue administration, headed by the Senior Member with members for taxes, colonies, consolidation, IT and judicial work. PLRA is the service authority for computerised land record — fard and record access through its centres. PULSE is the verification route for parcel and registry-related checking before a transaction. Development authorities such as LDA in Lahore and RDA in Rawalpindi are separate again: they approve housing schemes and building activity in their cities and do not decide revenue record. Matching your problem to the right door saves weeks. A fard problem sent to the Board, or a scheme-approval question sent to a tehsildar, simply travels back. Use the Punjab portal hub linked below to reach the sibling guides for each of these services.",
      },
      { type: "heading", level: 2, text: "Complaints, contact and staying safe" },
      {
        type: "paragraph",
        text: "No helpline number was verified on the official Board of Revenue page read for this guide, so take contact details only from bor.punjab.gov.pk and check the official portal for the latest figure or contact route. For a district-level grievance, start with the competent district or tehsil office in writing and keep the diary number; escalate through the division and then the Board with that record attached, rather than sending an undated complaint with no reference. Never pay anyone who promises to get a mutation, correction or appeal decided for a private fee, and verify any officer's identity and any challan through official channels. If a website or message asks for payment to download a fard or check a record, treat it as suspect until you have reached the service through the official portal yourself.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official source listed in the SEO spec, read on 16 December 2026. MyBillPak is an independent information site, not a government department; offices, officers and rates change, so confirm the latest position on the official portal before acting.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "Related guides on MyBillPak" },
      {
        type: "paragraph",
        text: "Compare these related guides before you apply:",
      },
      {
        type: "links",
        items: [
          { label: "Punjab portal hub", href: "/punjab-portal/" },
          { label: "PLRA land record (Fard)", href: "/institution/plra-land-record-fard/" },
          { label: "PULSE land verification", href: "/institution/pulse-land-verification/" },
          { label: "e-Stamp paper Punjab", href: "/institution/e-stamp-paper-punjab/" },
          { label: "LDA Lahore approval check", href: "/institution/lda-approval-check/" },
          { label: "RDA Rawalpindi approval check", href: "/institution/rda-approval-check/" },
        ],
      },
    ],
    sources: [
      { label: "Board of Revenue home", href: "https://bor.punjab.gov.pk" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "What does the Board of Revenue Punjab do?", a: "It heads Punjab's revenue administration — policy, supervision, taxes, colonies, consolidation, digitisation and top-level revenue cases — through a Senior Member and portfolio members." },
      { q: "Can I get a fard from the Board of Revenue?", a: "No — computerised land record and fard are PLRA services; use the PLRA guide linked on this page." },
      { q: "Who heads the Board of Revenue Punjab?", a: "The Senior Member Board of Revenue, with members for portfolios including IT, Consolidation, Taxes, Colonies and Judicial work." },
      { q: "What is the difference between BoR, PLRA and PULSE?", a: "BoR supervises and hears top revenue matters, PLRA serves computerised land record, and PULSE is the parcel and registry verification route." },
      { q: "Where does a revenue appeal go?", a: "Through the revenue hierarchy for the order challenged, up to the Board's Judicial members; the correct forum depends on the order and law involved." },
      { q: "Who handles mutation and demarcation locally?", a: "The district and tehsil revenue machinery — deputy commissioner, assistant commissioner, tehsildar and field staff for the mouza concerned." },
      { q: "Is the Board of Revenue the same as LDA or RDA?", a: "No — LDA and RDA approve housing schemes in Lahore and Rawalpindi; the Board deals with land revenue administration across Punjab." },
      { q: "What is the Board of Revenue Punjab helpline?", a: "No helpline was verified on the official page read today; take contact details only from bor.punjab.gov.pk." },
      { q: "Where do I check stamp duty before registry?", a: "Through the official e-stamping channel; check the official portal for the latest figure on the day you transact." },
      { q: "How do I complain about a revenue office?", a: "In writing to the competent district or tehsil office first, keep the diary number, then escalate through the division to the Board with that record." },
    ],
    related: ["plra-land-record-fard", "pulse-land-verification", "e-stamp-paper-punjab", "lda-approval-check"],
    keywords: "bor punjab, senior member board of revenue, punjab revenue department, board of revenue appeal, plra vs board of revenue, board of revenue punjab",
    evidence: "Content pack + facts 2026-12-16: mybill-batch-2026-12-16/content/board-of-revenue-punjab.md, facts/board-of-revenue-punjab.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
  },
  {
    slug: "e-stamp-paper-punjab",
    diagram: "challan-32a-punjab",
    path: "/institution/e-stamp-paper-punjab/",
    portal: "punjab",
    name: "e-Stamping Punjab — Challan 32-A",
    shortName: "e-Stamp Punjab",
    dept: "Punjab Land Records Authority / Board of Revenue (built by PITB, with Bank of Punjab)",
    category: "land",
    mode: "B",
    officialUrl: "https://es.punjab-zameen.gov.pk",
    officialLabel: "es.punjab-zameen.gov.pk",
    isNew: true,
    blurb: "Generate Punjab e-stamp Challan 32-A on the PLRA portal, pay stamp duty, and verify the stamp number and QR code before you sign any deed or agreement.",
    title: "e-Stamp Punjab: Challan 32-A, Pay & Verify Stamp",
    description: "Generate Punjab e-stamp Challan 32-A on the PLRA portal, pay stamp duty, and verify the stamp number and QR code before you sign any deed or agreement.",
    h1: "e-Stamp Paper Punjab — Generate Challan 32-A, Pay Stamp Duty and Verify",
    ctaLabel: "Visit the official PLRA e-Stamping portal",
    ctaNote: "The button leaves MyBillPak for the official PLRA e-Stamping portal, where you generate, pay for and verify the stamp yourself.",
    hideCtaUrl: true,
    ogImage: "/og-land-revenue.png",
    lastUpdated: "2026-12-15",
    dateLabel: "Last updated",
    faqHeading: "e-Stamp Punjab FAQs — Challan 32-A, payment and verification",
    quickFacts: [
      { label: "Authority", value: "Punjab Land Records Authority (PLRA) with Bank of Punjab" },
      { label: "Portal", value: "es.punjab-zameen.gov.pk" },
      { label: "Form", value: "Challan Form 32-A" },
      { label: "Account", value: "No account required, per PLRA" },
      { label: "Stamp carries", value: "Unique stamp number, QR code, name and CNIC, amount, transaction type" },
      { label: "Duty", value: "Calculated by the system — check the official portal for the latest figure" },
    ],
    intro: [
      "An e-stamp paper in Punjab is how stamp duty is paid without hunting for a stamp vendor — the search many people phrase as the e stamp vendor portal Punjab: you generate Challan 32-A online, pay the duty it shows, and receive an e-stamp carrying its own unique stamp number and QR code. The system is run by the Punjab Land Records Authority (PLRA) in collaboration with the Bank of Punjab, and PLRA describes it as replacing traditional paper stamp papers with digitally generated, secure and verifiable e-stamps. This guide walks through generating the challan, paying it, verifying a stamp someone hands you, and the fake-stamp checks that protect a property deal.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What e-Stamping Punjab is — and who runs it" },
      {
        type: "paragraph",
        text: "Stamp duty is the government charge on legal documents such as sale deeds and agreements, and in Punjab that charge is collected electronically. PLRA's e-Stamping information page states that PLRA, in collaboration with the Bank of Punjab, operates the e-Stamping system, and that e-stamping is the electronic system introduced by the Government of Punjab for generating and paying stamp duties online without manual stamp papers. Two stamp types exist: Judicial, for court matters, and Non-Judicial, for property and business deeds — picking the wrong type at the start is a common reason a challan has to be done again. Because the stamp is generated from a database record rather than printed stock, every issued stamp can be checked back against that record, which is the whole point of the reform: a paper that cannot be verified should not be trusted, however official it looks.",
      },
      { type: "heading", level: 2, text: "How to generate Challan 32-A online" },
      {
        type: "paragraph",
        text: "PLRA states that no account is required — anyone can generate, print and pay a Challan 32-A directly online. Start at the official e-Stamp portal linked from PLRA, choose Generate Challan 32-A, accept the disclaimer, and fill in the required information step by step. Challan 32-A is the online payment form generated through the portal for paying stamp duty, Capital Value Tax (CVT), registration fees and other related charges, and the system automatically calculates the stamp duty, CVT and other charges based on the property type and location. Once the details are entered, the system generates the challan with a reference number, the amount due and the applicant details, which can be printed or saved digitally. Enter party names, CNICs and property details exactly as they will appear in the deed, because the issued stamp repeats the applicant's name and CNIC, the paid amount and the transaction type — a spelling mismatch here follows the document. Roman Urdu mein: challan banate waqt naam aur CNIC bilkul waisay likhein jaisay registry mein aayenge, warna stamp par ghalti reh jayegi.",
      },
      { type: "heading", level: 2, text: "Paying the challan and getting your e-stamp" },
      {
        type: "paragraph",
        text: "Generation and payment are two separate steps: the challan tells you what is due, and the stamp exists only once that amount is paid through an official channel. PLRA's guidance points citizens to the official portal or a Bank of Punjab e-Stamp counter, and the issued e-stamp paper includes the unique stamp number, QR code, applicant name and CNIC, paid amount and transaction type. Keep the challan reference number and payment proof together until the stamp is in your hand and verified. On price, be careful with figures quoted in blogs and forwarded messages: duty depends on the document, property type and location, and rates are revised by law, so check the official portal for the latest figure — the amount the system calculates on your own challan is the figure that matters, not a rate someone quoted last year. If the calculated amount looks wrong, stop before paying and re-check the deed type, values and location you entered, because correcting a paid stamp is far harder than correcting an unpaid challan.",
      },
      { type: "heading", level: 2, text: "How to verify an e-stamp before you sign" },
      {
        type: "paragraph",
        text: "Verification is the step that makes e-stamping safer than the old paper, and it costs you only a minute. PLRA states the e-stamp carries a QR code for verification alongside its unique stamp number, so scan the code or check the stamp number through the official portal's verification route before you sign, pay a token, or accept a deed written on someone else's stamp. Match what comes back against the paper in front of you: the parties' names and CNICs, the amount, and the transaction type should all agree, and the stamp should not already have been used for another document. A seller or agent who discourages verification, or who offers a stamp at a discount below the duty the portal calculates, is giving you the clearest possible warning. Roman Urdu mein: dastakhat se pehle stamp ka number aur QR code lazmi check karein — jo verify na ho, us par bharosa na karein.",
      },
      { type: "heading", level: 2, text: "Fake stamp warning signs" },
      {
        type: "paragraph",
        text: "Fake and recycled stamp papers were a real fraud route under the old system, and e-stamping only defeats them if buyers actually verify. Treat these as red flags: a stamp with no QR code or no unique stamp number; details on the paper that do not match the portal record; a stamp already shown as used; pressure to complete the deal quickly without checking; and any offer to arrange stamp duty \"at a lower rate\" through a middleman. The genuine system calculates duty itself from the property type and location, so nobody can legitimately sell you the same duty cheaper. Type the portal address yourself rather than following a link sent by a seller, because a look-alike verification page can show a fake \"genuine\" result. If a stamp fails verification, do not proceed with the transaction on it — generate a fresh challan through the official route instead.",
      },
      { type: "heading", level: 2, text: "Refunds, mistakes and unused stamps" },
      {
        type: "paragraph",
        text: "Mistakes happen: a deal falls through after duty is paid, a name is misspelt, or the wrong deed type was selected. What you must not do is reuse, alter or resell the stamp, or write a different transaction on it — the stamp record names the parties, amount and transaction type, so a repurposed stamp will not match its own record when checked. Refund and correction rules, including any time limits and deductions, were not confirmed on an official page read for this guide, so check the official portal for the latest figure and procedure before assuming money can be recovered, and keep your challan, payment proof and CNIC ready for whatever application the portal or bank counter asks for. The cheapest protection remains checking every field before payment, while the challan can still be abandoned and regenerated.",
      },
      { type: "heading", level: 2, text: "Punjab e-stamp is not KP, Sindh or Balochistan e-stamping" },
      {
        type: "paragraph",
        text: "Each province runs its own e-stamping system, and a stamp from one province does not pay duty in another. Punjab's system is PLRA's, reached through the Punjab portal; Khyber Pakhtunkhwa, Sindh and Balochistan each operate separate portals under their own revenue authorities, with their own challan and verification routes. If your property or deed is in Punjab, generate and verify through Punjab's system even if a seller offers a stamp bought elsewhere; if the property sits in another province, use that province's page from the links below instead. The same care applies to land records: the stamp proves duty was paid, while ownership is proved from the land record, so pair this check with the PLRA Fard before completing a Punjab purchase.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official source listed in the SEO spec, read on 15 December 2026. MyBillPak is an independent information site, not a government department; stamp duty rates and procedures change, so confirm the latest position on the official portal before acting.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "Related guides on MyBillPak" },
      {
        type: "paragraph",
        text: "Compare these related guides before you apply:",
      },
      {
        type: "links",
        items: [
          { label: "PLRA land record (Fard)", href: "/institution/plra-land-record-fard/" },
          { label: "KP e-Stamping & e-Registry", href: "/institution/kp-e-stamping-eregistry/" },
          { label: "e-Stamping Sindh", href: "/institution/e-stamping-sindh/" },
          { label: "Balochistan e-Stamping", href: "/institution/balochistan-e-stamping/" },
          { label: "PULSE land verification", href: "/institution/pulse-land-verification/" },
          { label: "Punjab portal hub", href: "/punjab-portal/" },
        ],
      },
    ],
    sources: [
      { label: "PLRA e-Stamping information", href: "https://www.punjab-zameen.gov.pk/estampInfo" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "How do I get an e-stamp paper in Punjab?", a: "Generate Challan 32-A on the official PLRA e-Stamping portal, pay the duty it calculates through an official channel, and the e-stamp is issued with a unique stamp number and QR code." },
      { q: "What is Challan 32-A?", a: "It is the online payment form generated through the e-Stamping portal for paying stamp duty, CVT, registration fees and related charges." },
      { q: "Do I need an account to generate a challan?", a: "No — PLRA states no account is required and anyone can generate, print and pay a Challan 32-A directly online." },
      { q: "How do I verify an e-stamp in Punjab?", a: "Scan its QR code or check its unique stamp number through the official portal, and match the names, CNICs, amount and transaction type against the paper." },
      { q: "What is the e-stamp paper price in Punjab?", a: "It depends on the document, property type and location; the system calculates it on your challan, so check the official portal for the latest figure." },
      { q: "What is the difference between Judicial and Non-Judicial stamps?", a: "Judicial is for court matters; Non-Judicial is for property and business deeds." },
      { q: "Who runs e-Stamping Punjab?", a: "The Punjab Land Records Authority (PLRA), in collaboration with the Bank of Punjab." },
      { q: "How can I spot a fake e-stamp?", a: "No QR code or stamp number, details that do not match the portal record, a stamp already used, or duty offered below the portal-calculated amount are all warning signs." },
      { q: "Can I get a refund for an unused e-stamp?", a: "Refund rules were not confirmed on an official page read today; check the official portal for the latest procedure and keep your challan and payment proof." },
      { q: "Can I use a KP or Sindh e-stamp for a Punjab deed?", a: "No — each province runs its own e-stamping system, so Punjab duty must be paid and verified through Punjab's PLRA system." },
    ],
    related: ["plra-land-record-fard", "kp-e-stamping-eregistry", "e-stamping-sindh", "balochistan-e-stamping"],
    keywords: "e-stamping punjab, challan 32-a online, e stamp verify punjab, stamp paper online punjab, plra e-stamp, e stamp paper price punjab, e stamp paper punjab challan 32-a",
    evidence: "Content pack + facts 2026-12-15: mybill-batch-2026-12-15/content/e-stamp-paper-punjab.md, facts/e-stamp-paper-punjab.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
  },
  {
    slug: "lda-approval-check",
    path: "/institution/lda-approval-check/",
    portal: "punjab",
    name: "LDA — Approved & Illegal Schemes Check",
    shortName: "LDA Approval Check",
    dept: "Lahore Development Authority",
    category: "land",
    mode: "B",
    officialUrl: "https://lda.gop.pk",
    officialLabel: "lda.gop.pk",
    isNew: true,
    blurb: "Check LDA Lahore approved and illegal housing schemes before buying a plot: verify scheme status, building approval, transfer and complaint routes in Lahore.",
    title: "LDA Lahore Approved & Illegal Schemes Check",
    description: "Check LDA Lahore approved and illegal housing schemes before buying a plot: verify scheme status, building approval, transfer and complaint routes in Lahore.",
    h1: "LDA Lahore Approved and Illegal Housing Schemes — Check Before You Buy",
    ctaLabel: "Visit the official LDA website",
    ctaNote: "Leaving MyBillPak opens the official Lahore Development Authority website, where illegal-scheme lists and application-status services are published by LDA itself.",
    hideCtaUrl: true,
    ogImage: "/og-land-revenue.png",
    lastUpdated: "2026-12-16",
    dateLabel: "Last updated",
    faqHeading: "LDA Lahore scheme check FAQs — approved, illegal, building and transfer",
    quickFacts: [
      { label: "Authority", value: "Lahore Development Authority (LDA)" },
      { label: "City", value: "Lahore — not Faisalabad, Multan or Rawalpindi" },
      { label: "Official site", value: "lda.gop.pk" },
      { label: "Wings", value: "Urban Development and TEPA" },
      { label: "Published list", value: "Schemes declared illegal by LDA" },
      { label: "Application tracking", value: "One Window application status" },
    ],
    intro: [
      "Before paying a token for any private plot in Lahore, run the LDA approval check. LDA here is the Lahore Development Authority, the body that plans, guides and regulates the growth of Lahore. LDA publishes a list of schemes it has declared illegal on lda.gop.pk, and that list — read together with proof of approval for the exact scheme, phase and mouza you are buying in — is the difference between a regulated plot and an expensive promise. This guide shows how to check status, building approval and transfer before money moves.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What LDA is and what it regulates in Lahore" },
      {
        type: "paragraph",
        text: "LDA's official about page says the authority plans, guides and regulates Lahore's growth so citizens, investors and visitors experience a safe, equitable and sustainable city, and that it promotes orderly urban growth and quality of life. It works through two specialised wings: Urban Development, covering master planning, housing schemes and urban renewal for metropolitan Lahore, and TEPA, the traffic engineering and transport planning side. Its stated focus areas include quality and low-cost housing, rehabilitation of under-developed areas, efficient complaint redressal through a One Window Cell, potable water and modern sanitation, and integrated traffic management. For a plot buyer, the housing-scheme and building-control side is what matters: LDA approval is the authority's confirmation that a scheme's layout and development sit inside Lahore's planned growth, rather than outside it.",
      },
      { type: "heading", level: 2, text: "How to check a Lahore scheme on lda.gop.pk" },
      {
        type: "paragraph",
        text: "Start from documents, not the brochure: the scheme name exactly as written, the mouza, the road, the phase or block, and the plot number. Then search LDA's published illegal-schemes list on lda.gop.pk for that name. LDA's list names schemes declared illegal, with location and status shown against each entry, so a match on name plus location is a stop signal — do not pay and verify directly with LDA. Absence from the illegal list is not by itself proof of approval. Ask the developer or seller for the approval letter or NOC with its number and date, and verify it with LDA, matching phase, block and mouza, because one phase of a project can hold a different status from another and a similar name elsewhere in Lahore is a different scheme. Save a dated copy of what you relied on. Scheme counts change as LDA updates its lists, so check the official portal for the latest figure rather than trusting a total in an advertisement.",
      },
      { type: "heading", level: 2, text: "Illegal, under process and approved — reading status honestly" },
      {
        type: "paragraph",
        text: "Only approved status should be relied on when buying. A scheme LDA has declared illegal is not made legal by boundary walls, a site office, sold plots, a resale market or a dealer's assurance that approval is coming. Wording such as approval applied, NOC in process, LDA area or file submitted describes an unfinished process, not an approval, and paying at that stage transfers the developer's risk to you. If you booked while a scheme was under process, re-check its status before each major instalment and keep every receipt. Where a seller claims approval, the proof is a verifiable approval document for that scheme and phase, confirmed with LDA — not a photocopied letter for a different phase, an approval from another city's authority, or a screenshot forwarded on WhatsApp. Roman Urdu mein: illegal list mein naam aa jaye to ruk jayein, aur under process ko approved samajh kar paisay na dein.",
      },
      { type: "heading", level: 2, text: "Verify the plot — allotment, transfer, dues and land record" },
      {
        type: "paragraph",
        text: "Scheme approval does not prove an individual plot is clean. Ask for the allotment record, the chain of transfers leading to your seller, and the tenure documents for the plot, and confirm development charges and other dues are cleared or clearly assigned before transfer. Names, CNIC details, mouza, phase and plot number should agree across the booking form, allotment letter, receipts and transfer papers; a mismatch is a reason to pause, not a clerical detail to fix after payment. LDA's home page offers One Window application status tracking for submitted applications including property approvals, verification and NOCs, which is the official channel for following an application you have actually filed. Confirm every fee and dues amount in writing and check the official portal for the latest figure before paying. Pair the LDA check with the land-record side through PLRA and parcel checks on PULSE, so scheme status, deed history and recorded ownership all tell the same story.",
      },
      { type: "heading", level: 2, text: "Building approval in Lahore" },
      {
        type: "paragraph",
        text: "An approved scheme plot still needs the applicable building approval before construction, and the permitted use — residential, commercial or otherwise — must match your plan. Confirm current building-plan requirements with LDA before designing, hiring a contractor or paying for a built property whose approvals you have not seen. Ask a seller of a constructed house for its approved plan and completion position, and verify anything unclear with LDA in writing. Utilities deserve the same scepticism as approvals: water and sanitation are among LDA's stated focus areas, but services in an illegal or under-process scheme cannot be assumed from a developer's promise. Visit the site, see what is actually connected, ask residents how services reached them, and verify the position before you commit. A cheap plot without lawful building approval or services can cost more than an approved plot bought slowly.",
      },
      { type: "heading", level: 2, text: "LDA is Lahore — not FDA, MDA, RDA or GDA" },
      {
        type: "paragraph",
        text: "Initials cause real filing mistakes across Punjab. LDA is Lahore; FDA is Faisalabad, MDA is Multan, RDA is Rawalpindi and GDA is Gujranwala, while KDA belongs to Karachi in Sindh. An approval from another city's authority does not approve a Lahore scheme, and a same-named society approved elsewhere proves nothing about the Lahore project in front of you. Match the authority to the plot's city first, then read that authority's status information. Buyers comparing Punjab cities can repeat this same routine on the FDA, MDA and RDA pages linked below, and use the Punjab portal hub for the wider set of land and revenue services.",
      },
      { type: "heading", level: 2, text: "Complaints and where to go" },
      {
        type: "paragraph",
        text: "If a scheme's advertised status conflicts with LDA's published information, stop further payments, preserve advertisements, booking forms and receipts, and put your case to LDA through its official website channels with the scheme name, mouza and documents. LDA lists efficient complaint redressal through its One Window Cell among its goals, and its site tracks One Window applications, so keep reference numbers for everything you file. No helpline number was verified on an official LDA page read for this guide, so take contact details only from lda.gop.pk and check the official portal for the latest figure or contact route; do not trust helpline numbers in forwarded messages. For deed history and parcel maps use PULSE, for the recorded land position use PLRA, and browse the Punjab portal hub for related services.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official sources listed in the SEO spec, read on 16 December 2026. MyBillPak is an independent information site, not a government department; scheme status changes, so confirm the latest position on the official portal before acting.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "Related guides on MyBillPak" },
      {
        type: "paragraph",
        text: "Compare these related guides before you apply:",
      },
      {
        type: "links",
        items: [
          { label: "Punjab portal hub", href: "/punjab-portal/" },
          { label: "FDA Faisalabad approval check", href: "/institution/fda-approval-check/" },
          { label: "RDA Rawalpindi approval check", href: "/institution/rda-approval-check/" },
          { label: "MDA Multan approval check", href: "/institution/mda-approval-check/" },
          { label: "PULSE land verification", href: "/institution/pulse-land-verification/" },
          { label: "PLRA land record (Fard)", href: "/institution/plra-land-record-fard/" },
        ],
      },
    ],
    sources: [
      { label: "LDA home", href: "https://lda.gop.pk" },
      { label: "About LDA", href: "https://lda.gop.pk/about-us" },
      { label: "LDA illegal schemes", href: "https://lda.gop.pk/illegal-schemes?page=1&q=Haven%20Farms" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "How do I check if a Lahore scheme is LDA-approved?", a: "Search the exact scheme name and mouza on LDA's illegal-schemes list at lda.gop.pk and verify the developer's approval letter or NOC with LDA before paying." },
      { q: "What does LDA mean here?", a: "Lahore Development Authority, the body that plans and regulates Lahore's growth through its Urban Development and TEPA wings." },
      { q: "My scheme is not on the illegal list — is it approved?", a: "Not necessarily; absence from the illegal list is not proof of approval, so verify the approval document for that phase with LDA." },
      { q: "Is under process the same as approved?", a: "No — approval applied or NOC in process means approval is incomplete; only approved status should be relied on when buying." },
      { q: "Can phases of one project have different statuses?", a: "Yes — match phase, block and mouza, not just the project name." },
      { q: "What plot documents should I verify?", a: "Allotment record, transfer chain to your seller, tenure documents, dues position and any transfer clearance." },
      { q: "Do I need building approval in an approved scheme?", a: "Yes — confirm building-plan approval and permitted use with LDA before construction." },
      { q: "What is the LDA Lahore helpline?", a: "No helpline was verified on an official LDA page read today; take contact details only from lda.gop.pk." },
      { q: "Is LDA the same as FDA or RDA?", a: "No — LDA is Lahore, FDA is Faisalabad and RDA is Rawalpindi; each list covers only its own city." },
      { q: "Are LDA scheme lists fixed?", a: "No — LDA updates its lists, so check the official portal for the latest figure and status on the day you pay." },
    ],
    related: ["fda-approval-check", "rda-approval-check", "mda-approval-check", "pulse-land-verification"],
    keywords: "lda illegal schemes list, lda lahore scheme approval check, is this society lda approved, lda building approval, lda plot transfer, lda approved housing schemes lahore",
    evidence: "Content pack + facts 2026-12-16: mybill-batch-2026-12-16/content/lda-approval-check.md, facts/lda-approval-check.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
  },
  {
    slug: "fda-approval-check",
    path: "/institution/fda-approval-check/",
    portal: "punjab",
    name: "FDA — Approved & Illegal Schemes Check",
    shortName: "FDA Approval Check",
    dept: "Faisalabad Development Authority",
    category: "land",
    mode: "B",
    officialUrl: "https://fda.gov.pk",
    officialLabel: "fda.gov.pk",
    isNew: true,
    blurb: "Check FDA Faisalabad approved, under-process and illegal housing schemes before buying: verify scheme, lease, transfer, building plan and complaint routes.",
    title: "FDA Faisalabad Approved & Illegal Schemes Check",
    description: "Check FDA Faisalabad approved, under-process and illegal housing schemes before buying: verify scheme, lease, transfer, building plan and complaint routes.",
    h1: "FDA Faisalabad Approved and Illegal Housing Schemes — Check Before You Buy",
    ctaLabel: "Visit the official FDA website",
    ctaNote: "Leaving MyBillPak opens the official Faisalabad Development Authority website, where scheme status information is published by FDA itself.",
    hideCtaUrl: true,
    ogImage: "/og-land-revenue.png",
    lastUpdated: "2026-12-15",
    dateLabel: "Last updated",
    faqHeading: "FDA Faisalabad scheme check FAQs — approved, under-process and illegal lists",
    quickFacts: [
      { label: "Authority", value: "Faisalabad Development Authority (FDA), Punjab" },
      { label: "City", value: "Faisalabad — not food or drug regulation" },
      { label: "Official site", value: "fda.gov.pk" },
      { label: "Legal basis", value: "Punjab Development of Cities Act 1976" },
      { label: "Office", value: "Railway Station square, Mall Road and Circular Road" },
      { label: "Functions", value: "Planning, development, building control and regulation" },
    ],
    intro: [
      "Checking the FDA approved list should come before any token, booking or instalment for a private plot in Faisalabad. Here FDA means the Faisalabad Development Authority — Punjab's development authority for the city — not a food or drug regulator. FDA publishes scheme-status information on fda.gov.pk, including naming illegal schemes, and this guide explains how to check approved, under-process and illegal status, then verify lease, transfer, dues and building-plan position before buying.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What FDA is and what it regulates" },
      {
        type: "paragraph",
        text: "FDA's official about page says the authority was constituted under the Punjab Development of Cities Act 1976 as successor to the Lyallpur Improvement Trust, is responsible for undertaking and monitoring planned development in Faisalabad, and acts as the regulatory authority overseeing construction of houses, commercial developments and residential areas. Its listed main functions include planning and development, maintaining water supply, sewerage and drainage systems, maintaining building controls and building regulations, and establishing new agencies, with an Urban Development Wing and a Traffic Engineering and Transport Planning Agency. Its office sits at Railway Station square at the intersection of Mall Road and Circular Road. That mandate is why FDA's scheme status matters: it is the body whose approval separates a planned, regulated housing scheme from an unapproved layout selling plots on promises.",
      },
      { type: "heading", level: 2, text: "How to check a Faisalabad scheme on fda.gov.pk" },
      {
        type: "paragraph",
        text: "Start from the seller's documents, not the brochure: society name exactly as written, chak number, road, phase or block, and plot number. Then check that full identity against FDA's scheme-status information on fda.gov.pk. FDA's home page itself carries a running list naming schemes as illegal, which shows how seriously the authority treats status disclosure — if your scheme's name appears there, stop and verify directly with FDA before any payment. Match phase and chak number as carefully as the name, because one phase of a project can hold a different status from another, and a similar name in a different chak is a different scheme. Save a dated copy of the status you relied on. Scheme counts in each category change as FDA updates its register, so check the official portal for the latest figure rather than trusting a total quoted in an advertisement or old article.",
      },
      { type: "heading", level: 2, text: "Approved, under process and illegal — the only safe reading" },
      {
        type: "paragraph",
        text: "Approved is the only status a buyer should rely on. Under process means the scheme has not completed approval: a file may be moving, conditions may be outstanding, and the layout or status can still change, so paying as if approval were guaranteed transfers the developer's risk to you. Illegal means FDA does not recognise the scheme as approved, regardless of boundary walls, a site office, sold plots or a resale market. Marketing language such as \"approval applied\", \"NOC in process\" or \"FDA area\" is not approval. Ask the developer for the approval letter with its number and date and verify it with FDA, and re-check status on the day you pay each major instalment if you booked while a scheme was under process. Roman Urdu mein: under process ka matlab manzoor shuda nahi hota, paisay dene se pehle FDA ki list mein approved hona lazmi dekhein.",
      },
      { type: "heading", level: 2, text: "Verify the plot — lease, transfer, mutation and dues" },
      {
        type: "paragraph",
        text: "Scheme approval does not prove an individual plot is clean. Ask for the plot's allotment record, the chain of transfers leading to your seller, and whether the plot is held under a lease or another tenure, with the lease or ownership documents to match. Confirm development charges and any other dues are cleared or clearly assigned before transfer, and ask what NOC or clearance the transfer requires. Names, CNIC details, chak number and plot number should agree across the booking form, allotment letter, receipts and transfer papers; a mismatch is a reason to pause, not a clerical detail to fix after payment. Confirm every fee and dues amount in writing and check the official portal for the latest figure before paying. Pair the FDA check with the land-record side through PLRA and the parcel and registry checks on PULSE, so scheme status, deed history and recorded ownership all tell the same story.",
      },
      { type: "heading", level: 2, text: "Building plan approval and utilities" },
      {
        type: "paragraph",
        text: "FDA's functions include building controls and building regulations, so a plot in an approved scheme still needs the applicable building-plan approval before construction, and the permitted use — residential, commercial or otherwise — must match your plan. Confirm current building-plan requirements with FDA before designing or paying a contractor, and check whether a built property you are buying has the approvals it claims. Utilities deserve the same scepticism: water, sewerage and drainage are part of FDA's listed functions, and services in illegal or under-process schemes cannot be assumed from a developer's promise. Visit the site, see what is actually connected, ask residents how services reached them, and verify the position with FDA in writing if anything is unclear. A cheap plot without lawful services or building approval can cost more than an approved plot bought slowly.",
      },
      { type: "heading", level: 2, text: "FDA is Faisalabad — not LDA, MDA, RDA or a food authority" },
      {
        type: "paragraph",
        text: "Initials cause real filing mistakes. FDA here is Faisalabad in Punjab; LDA is Lahore, MDA is Multan, RDA is Rawalpindi, GDA is Gujranwala and KDA is Karachi in Sindh. An approval from another city's authority does not approve a Faisalabad scheme, and a same-named society approved elsewhere proves nothing about the Faisalabad project. FDA also has nothing to do with food or drug regulation despite sharing initials with bodies elsewhere. Match the authority to the plot's city first, then read that authority's status information. Buyers comparing Punjab cities can repeat this routine on the MDA, LDA and RDA pages linked below.",
      },
      { type: "heading", level: 2, text: "Complaints and where to go" },
      {
        type: "paragraph",
        text: "If a scheme's advertised status conflicts with FDA's information, stop further payments, preserve advertisements, booking forms and receipts, and put your case to FDA through its official website channels or its Mall Road office with the society name, chak number and documents. Record dates and reference numbers for every interaction. No helpline number was verified on an official FDA page read for this guide, so take contact details only from fda.gov.pk and check the official portal for the latest figure or contact route; do not trust helpline numbers in forwarded messages. For deed history and parcel maps use PULSE, for the recorded land position use PLRA, and browse the Punjab portal hub for related services.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official sources listed in the SEO spec, read on 15 December 2026. MyBillPak is an independent information site, not a government department; scheme status changes, so confirm the latest position on the official portal before acting.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "Related guides on MyBillPak" },
      {
        type: "paragraph",
        text: "Compare these related guides before you apply:",
      },
      {
        type: "links",
        items: [
          { label: "Punjab portal hub", href: "/punjab-portal/" },
          { label: "MDA Multan approval check", href: "/institution/mda-approval-check/" },
          { label: "LDA Lahore approval check", href: "/institution/lda-approval-check/" },
          { label: "RDA Rawalpindi approval check", href: "/institution/rda-approval-check/" },
          { label: "PULSE land verification", href: "/institution/pulse-land-verification/" },
          { label: "PLRA land record (Fard)", href: "/institution/plra-land-record-fard/" },
        ],
      },
    ],
    sources: [
      { label: "FDA home", href: "https://fda.gov.pk" },
      { label: "About FDA", href: "https://fda.gov.pk/about-fda" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "How do I check if a Faisalabad scheme is FDA-approved?", a: "Check the exact society name, chak number and phase against FDA's scheme-status information on fda.gov.pk, and verify any approval letter with FDA before paying." },
      { q: "What does FDA mean here?", a: "Faisalabad Development Authority, Punjab's development authority for Faisalabad — not a food or drug regulator." },
      { q: "Is under process the same as approved?", a: "No — under process means approval is incomplete; only approved status should be relied on when buying." },
      { q: "What if my scheme is named illegal by FDA?", a: "Stop and verify directly with FDA before any payment; marketing, walls or resales do not make an illegal scheme approved." },
      { q: "Can phases of one project have different statuses?", a: "Yes — match phase, block and chak number, not just the project name." },
      { q: "What plot documents should I verify?", a: "Allotment record, transfer chain to your seller, lease or ownership documents, dues position and any transfer NOC." },
      { q: "Do I need building-plan approval in an approved scheme?", a: "Yes — FDA maintains building controls, so confirm plan approval and permitted use before construction." },
      { q: "What is the FDA Faisalabad helpline?", a: "No helpline was verified on an official FDA page read today; take contact details only from fda.gov.pk." },
      { q: "Is FDA the same as LDA or MDA?", a: "No — FDA is Faisalabad, LDA is Lahore and MDA is Multan; each list covers only its own city." },
      { q: "Are FDA scheme counts fixed?", a: "No — the register is updated, so check the official portal for the latest figure and status on the day you pay." },
    ],
    related: ["mda-approval-check", "lda-approval-check", "rda-approval-check", "pulse-land-verification"],
    keywords: "fda illegal schemes faisalabad, fda approved societies list, faisalabad housing society approval check, fda under process schemes, fda plot verification, fda faisalabad approved housing schemes",
    evidence: "Content pack + facts 2026-12-15: mybill-batch-2026-12-15/content/fda-approval-check.md, facts/fda-approval-check.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
  },
  {
    slug: "rda-approval-check",
    path: "/institution/rda-approval-check/",
    portal: "punjab",
    name: "RDA — Approved & Illegal Schemes Check",
    shortName: "RDA Approval Check",
    dept: "Rawalpindi Development Authority",
    category: "land",
    mode: "B",
    officialUrl: "https://rda.gop.pk",
    officialLabel: "rda.gop.pk",
    isNew: true,
    blurb: "Check RDA Rawalpindi approved and illegal housing schemes before buying: verify approval, allotment, balloting, possession, transfer, dues and NOC safely.",
    title: "RDA Rawalpindi Approved & Illegal Schemes Check",
    description: "Check RDA Rawalpindi approved and illegal housing schemes before buying: verify approval, allotment, balloting, possession, transfer, dues and NOC safely.",
    h1: "RDA Rawalpindi Approved and Illegal Housing Schemes — Check Before You Buy",
    ctaLabel: "Visit the official RDA website",
    ctaNote: "Leaving MyBillPak opens the official Rawalpindi Development Authority website, where approved and illegal housing scheme information is published by RDA itself.",
    hideCtaUrl: true,
    ogImage: "/og-land-revenue.png",
    lastUpdated: "2026-12-16",
    dateLabel: "Last updated",
    faqHeading: "RDA Rawalpindi scheme check FAQs — approved, illegal, transfer and NOC",
    quickFacts: [
      { label: "Authority", value: "Rawalpindi Development Authority (RDA), Punjab" },
      { label: "City", value: "Rawalpindi — not Islamabad or Lahore" },
      { label: "Official site", value: "rda.gop.pk" },
      { label: "Approval terms", value: "Layout plan (LOP) and final NOC" },
      { label: "Check both lists", value: "Approved and illegal schemes" },
      { label: "Plot proof", value: "Allotment, transfer chain and dues clearance" },
    ],
    intro: [
      "Rawalpindi's plot market runs on approval claims, so run the RDA approval check before any token, booking or instalment. RDA is the Rawalpindi Development Authority, Punjab's development authority for Rawalpindi, and its website at rda.gop.pk is where approved and illegal housing scheme information belongs. A scheme's real status is found there and in its approval documents — layout plan approval, final NOC, the area covered and the phase concerned — not in a dealer's file or a forwarded screenshot. This guide explains how to check status, allotment, balloting, possession, transfer and dues in the right order.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What RDA is and what it regulates in Rawalpindi" },
      {
        type: "paragraph",
        text: "RDA is the development authority for Rawalpindi district's urban growth: it approves private housing schemes, oversees layout planning and building activity in its jurisdiction, and acts against schemes marketed without approval. Its approval language matters. A layout plan approval, often shortened to LOP, approves the scheme's layout over a stated area; a final NOC is a further, stronger stage; and remarks can record conditions still pending, such as transfer or mortgage deed formalities. Two schemes can both appear in approval discussions yet stand at very different stages, and an extension or a later phase can be unapproved while the original phase is approved. That is why the unit of checking is never just the society name — it is the society, the mouza, the phase or block, and the area your plot falls in. Approval fees and timelines change, so check the official portal for the latest figure.",
      },
      { type: "heading", level: 2, text: "How to check a Rawalpindi scheme on rda.gop.pk" },
      {
        type: "paragraph",
        text: "Start from the seller's documents: society name exactly as written, mouza, road, phase or block, and plot number. Then check that identity against RDA's approved and illegal housing scheme information on rda.gop.pk — both sides, because a phase or block can be treated separately from the main scheme. Read the status wording, not just the presence of the name: note whether RDA records a layout plan approval or a final NOC, over what area, and with what pending conditions, and ask the developer to explain any caveat in writing. Note that RDA's official site returned no readable text to our checker on the day this guide was prepared, so if the lists do not load for you either, verify in person with RDA before paying and check the official portal for the latest figure. Save a dated copy of the entry you relied on, and treat screenshots circulated on social media as unproven until you have seen the same entry on the official site yourself.",
      },
      { type: "heading", level: 2, text: "Illegal, unapproved and under process — reading status honestly" },
      {
        type: "paragraph",
        text: "Only an approval that covers your phase and plot area should be relied on. A scheme RDA treats as illegal or unapproved is not made legal by boundary walls, a site office, sold plots, a resale market or heavy advertising; Rawalpindi has widely marketed projects whose approval position has been publicly disputed, which is exactly why the official list check comes first. Wording such as file submitted, under scrutiny, under process or approval applied describes an unfinished process, not an approval, and paying at that stage transfers the developer's risk to you. Show-cause notices and warnings about unauthorised marketing are also stop signals until RDA's position is clear. If you booked while a scheme was under process, re-check its status before each major instalment and keep every receipt. Roman Urdu mein: sirf naam approved list mein hona kafi nahi, phase, mouza aur NOC ki stage lazmi parhein.",
      },
      { type: "heading", level: 2, text: "Allotment, balloting, possession and transfer" },
      {
        type: "paragraph",
        text: "Scheme approval does not prove your plot. For a fresh booking, ask how allotment and balloting work for that scheme, what document proves your allotment, and when possession is offered against what development state — and get the answers in the booking documents, not verbally. For a resale plot, ask for the allotment record, the chain of transfers leading to your seller, and whether the plot is clear of dues, and confirm what NOC or clearance the transfer requires. Names, CNIC details, mouza, phase and plot number should agree across the booking form, allotment letter, receipts and transfer papers; a mismatch is a reason to pause, not a clerical detail to fix after payment. Confirm every fee, development charge and dues amount in writing and check the official portal for the latest figure before paying. Pair the RDA check with the land-record side through PLRA and parcel checks on PULSE, so scheme status, deed history and recorded ownership all tell the same story.",
      },
      { type: "heading", level: 2, text: "Building approval and utilities" },
      {
        type: "paragraph",
        text: "A plot in an approved Rawalpindi scheme still needs the applicable building approval before construction, and the permitted use — residential, commercial or otherwise — must match your plan. Confirm current building-plan requirements with RDA before designing, hiring a contractor or buying a built property whose approvals you have not seen. Utilities deserve the same scepticism: water, sewerage, roads and power in illegal or under-process schemes cannot be assumed from a developer's promise, and possession offered without services is possession of a problem. Visit the site, see what is actually built and connected, ask residents how services reached them, and verify anything unclear with RDA in writing. A cheap plot without lawful building approval or services can cost more than an approved plot bought slowly.",
      },
      { type: "heading", level: 2, text: "RDA is Rawalpindi — not CDA Islamabad or LDA Lahore" },
      {
        type: "paragraph",
        text: "The twin cities cause a specific confusion. RDA covers Rawalpindi in Punjab; Islamabad's development authority is CDA, a separate federal body, and an approval or no-objection connected with Islamabad does not approve a Rawalpindi scheme. LDA belongs to Lahore, FDA to Faisalabad and MDA to Multan, and none of their approvals travels to Rawalpindi. Societies near the Islamabad boundary are marketed with capital-city language, so match the authority to the plot's actual district and mouza first, then read that authority's lists. Buyers comparing Punjab cities can repeat this routine on the LDA, FDA and MDA pages linked below, and use the Punjab portal hub for wider land and revenue services.",
      },
      { type: "heading", level: 2, text: "Complaints and where to go" },
      {
        type: "paragraph",
        text: "If a scheme's advertised status conflicts with RDA's information, stop further payments, preserve advertisements, booking forms and receipts, and put your case to RDA through its official website channels or its Rawalpindi office with the society name, mouza and documents. Record dates and reference numbers for every interaction. No helpline number was verified on an official RDA page read for this guide — the official site returned no readable text to our checker today — so take contact details only from rda.gop.pk or the RDA office itself and check the official portal for the latest figure or contact route; do not trust numbers in forwarded messages. For deed history and parcel maps use PULSE, for the recorded land position use PLRA, and browse the Punjab portal hub for related services.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official source listed in the SEO spec, checked on 16 December 2026. MyBillPak is an independent information site, not a government department; scheme status changes, so confirm the latest position on the official portal before acting.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "Related guides on MyBillPak" },
      {
        type: "paragraph",
        text: "Compare these related guides before you apply:",
      },
      {
        type: "links",
        items: [
          { label: "Punjab portal hub", href: "/punjab-portal/" },
          { label: "LDA Lahore approval check", href: "/institution/lda-approval-check/" },
          { label: "FDA Faisalabad approval check", href: "/institution/fda-approval-check/" },
          { label: "MDA Multan approval check", href: "/institution/mda-approval-check/" },
          { label: "PULSE land verification", href: "/institution/pulse-land-verification/" },
          { label: "PLRA land record (Fard)", href: "/institution/plra-land-record-fard/" },
        ],
      },
    ],
    sources: [
      { label: "RDA home", href: "https://rda.gop.pk" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "How do I check if a Rawalpindi scheme is RDA-approved?", a: "Check the exact society name, mouza and phase against RDA's approved and illegal scheme information on rda.gop.pk, and verify the approval documents with RDA before paying." },
      { q: "What does RDA mean here?", a: "Rawalpindi Development Authority, Punjab's development authority for Rawalpindi — not CDA Islamabad or LDA Lahore." },
      { q: "What is the difference between LOP approval and final NOC?", a: "Layout plan approval approves the scheme layout over a stated area; a final NOC is a further stage, and pending conditions in RDA's remarks still matter." },
      { q: "Is under process the same as approved?", a: "No — file submitted, under scrutiny or under process means approval is incomplete; only approval covering your phase should be relied on." },
      { q: "Can phases of one project have different statuses?", a: "Yes — an extension or later phase can be unapproved while the original is approved, so match phase, block and mouza." },
      { q: "What should I verify for allotment and possession?", a: "The allotment document, balloting basis, possession conditions and development state, all recorded in your booking documents." },
      { q: "What plot documents should I verify on resale?", a: "Allotment record, transfer chain to your seller, dues position and any transfer NOC or clearance." },
      { q: "What is the RDA Rawalpindi helpline?", a: "No helpline was verified on an official RDA page read today; take contact details only from rda.gop.pk or the RDA office." },
      { q: "Does a CDA approval cover a Rawalpindi plot?", a: "No — CDA is Islamabad and RDA is Rawalpindi; match the authority to the plot's district first." },
      { q: "Are RDA scheme lists fixed?", a: "No — RDA updates its lists, so check the official portal for the latest figure and status on the day you pay." },
    ],
    related: ["lda-approval-check", "fda-approval-check", "mda-approval-check", "pulse-land-verification"],
    keywords: "rda illegal housing societies, rawalpindi housing society approval check, is this society rda approved, rda plot transfer, rda noc check, rda approved housing schemes rawalpindi",
    evidence: "Content pack + facts 2026-12-16: mybill-batch-2026-12-16/content/rda-approval-check.md, facts/rda-approval-check.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
  },
  {
    slug: "mda-approval-check",
    path: "/institution/mda-approval-check/",
    portal: "punjab",
    name: "MDA — Approved & Illegal Schemes Check",
    shortName: "MDA Approval Check",
    dept: "Multan Development Authority",
    category: "land",
    mode: "B",
    officialUrl: "https://mda.punjab.gov.pk/private-housing-and-land-sub-division",
    officialLabel: "mda.punjab.gov.pk/private-housing-and-land-sub-division",
    isNew: true,
    blurb: "Check MDA Multan approved, illegal and under-approval housing schemes before buying a plot: how to read the lists, verify allotment, dues and NOC status.",
    title: "MDA Multan Approved & Illegal Schemes Check",
    description: "Check MDA Multan approved, illegal and under-approval housing schemes before buying a plot: how to read the lists, verify allotment, dues and NOC status.",
    h1: "MDA Multan Approved and Illegal Housing Schemes — Check Before You Buy",
    ctaLabel: "Visit the official MDA Private Housing page",
    ctaNote: "Leaving MyBillPak opens the official Multan Development Authority website, where its private housing and land sub-division lists are published.",
    hideCtaUrl: true,
    ogImage: "/og-land-revenue.png",
    lastUpdated: "2026-12-15",
    dateLabel: "Last updated",
    faqHeading: "MDA Multan scheme check FAQs — approved, illegal and under-approval lists",
    quickFacts: [
      { label: "Authority", value: "Multan Development Authority (MDA), Punjab" },
      { label: "City", value: "Multan" },
      { label: "Official site", value: "mda.punjab.gov.pk" },
      { label: "Lists published", value: "Approved, illegal, preliminary, technically approved and provisionally approved" },
      { label: "Check needs", value: "Society name, mouza and location from seller documents" },
      { label: "Safe status", value: "Approved only — under-approval is not approval" },
    ],
    intro: [
      "An MDA Multan approved housing schemes check is the first step before paying a token for any private plot in Multan. The Multan Development Authority publishes private housing and land sub-division lists on mda.punjab.gov.pk covering approved schemes, illegal schemes and schemes still moving through approval stages. This guide explains how to read those lists, why under-approval must never be sold to you as approval, and what else to verify — allotment, dues, NOC and the land record — before a Multan purchase becomes your problem.",
    ],
    sections: [
      { type: "heading", level: 2, text: "The MDA lists you must read — all of them, not one" },
      {
        type: "paragraph",
        text: "MDA's Private Housing / Land Sub Division page lists five categories: approved private housing schemes and land sub-divisions, illegal private housing schemes and land sub-divisions, preliminary planning permission or under-process schemes, technically approved schemes, and provisionally approved schemes. That structure is the lesson. A seller who shows you only one list, or a screenshot of one entry, has not proved approval; the same or a similar society name can sit in different categories for a different phase, extension, mouza or road. Read every list for the exact name on your booking form, then match the mouza and location, not just the marketing name. Counts of schemes in each category change as lists are revised, so check the official portal for the latest figure instead of relying on a number in an old post or brochure.",
      },
      { type: "heading", level: 2, text: "How to check a Multan scheme step by step" },
      {
        type: "paragraph",
        text: "Start with the seller's own documents: society name exactly as written, mouza, road or location, phase or block, and plot number. Open the MDA Private Housing page and work through the approved list first, looking for that full identity. Then read the illegal list and the under-approval categories for the same name, because finding a name only in an under-process or provisional list changes the decision completely. If the lists are scanned documents, read them slowly and compare spelling letter by letter; a near-match is not a match. Save a dated copy or screenshot of the entry you relied on with your plot papers. Roman Urdu mein: sirf society ka naam na dekhein, mouza aur road bhi milayein, warna aik hi naam ki doosri scheme aap ko dhoka de sakti hai. If you cannot find the scheme anywhere, that absence is not approval — ask MDA directly before paying.",
      },
      { type: "heading", level: 2, text: "Approved, provisionally approved and illegal — what each means for a buyer" },
      {
        type: "paragraph",
        text: "Only the approved list should be treated as approval for a purchase decision. Preliminary planning permission, technical approval and provisional approval describe stages inside a process; they show a file is moving, not that it has finished, and a scheme can stall, change layout or fail later conditions. Illegal means MDA does not recognise the scheme as approved, whatever the site office, boundary wall or resale market suggests. Development work on the ground, a glossy brochure, or plots already sold to neighbours do not convert an illegal or under-approval scheme into an approved one. Ask the developer for the approval or NOC letter with its number and date, and verify that letter with MDA rather than accepting a photocopy at face value. Check the official portal for the latest figure and status on the day you pay, because a status you checked months earlier may have moved in either direction.",
      },
      { type: "heading", level: 2, text: "Verify before buying — allotment, balloting, transfer and dues" },
      {
        type: "paragraph",
        text: "Scheme approval is only the first layer. For an individual plot, ask who the recorded allottee is, how the plot was allotted or balloted, and whether every transfer since then is documented in an unbroken chain leading to your seller. Confirm there are no outstanding development charges or other dues attached to the plot, and who is responsible for clearing them before transfer. Ask whether an NOC or clearance is needed for the transfer and obtain it through the proper channel rather than through the dealer's assurance. Keep the booking form, allotment letter, payment receipts and transfer documents together, and make sure names, CNIC details and plot numbers agree across every page. Any fee, dues amount or transfer charge should be confirmed with MDA or the society in writing — check the official portal for the latest figure rather than paying a round number quoted verbally.",
      },
      { type: "heading", level: 2, text: "Building approval and services in Multan schemes" },
      {
        type: "paragraph",
        text: "A plot in an approved scheme still needs its own building approval before construction, and building rules, setbacks and commercialisation conditions are separate from scheme approval. Before designing a house or shop, confirm the current building-plan route and requirements with MDA and check whether your plot's category allows the use you intend. Services are the other practical test: roads, water, sewerage, electricity and gas depend on the scheme completing its obligations, which is far less certain in illegal or under-approval schemes. Visit the site, look at what is actually built and connected rather than what the map promises, and ask existing residents how services reached them. If a seller promises utilities in a scheme MDA lists as illegal, treat that promise as a warning sign and verify the position with MDA in writing before committing savings.",
      },
      { type: "heading", level: 2, text: "MDA is Multan — not Lahore, Faisalabad or Karachi" },
      {
        type: "paragraph",
        text: "Punjab has several development authorities with similar initials, and each list covers only its own city. MDA is Multan; LDA covers Lahore, FDA covers Faisalabad, RDA covers Rawalpindi and GDA covers Gujranwala, while KDA is Karachi in Sindh. An approval letter from another authority does not approve a Multan scheme, and a society name approved in one city proves nothing about a same-named project in Multan. Match the authority to the plot's location first, then read that authority's lists. Buyers comparing cities can repeat the same routine on the FDA, LDA and GDA pages linked below, and every Punjab buyer should pair the scheme check with the land-record side through PLRA and PULSE.",
      },
      { type: "heading", level: 2, text: "Complaints and where to go if a scheme misleads you" },
      {
        type: "paragraph",
        text: "If a scheme's advertised status does not match MDA's lists, stop further payments until you have clarity, keep every receipt and advertisement, and put your question to MDA through its official website channels or office with the society name, mouza and your documents. Write down dates, names and reference numbers for each visit. No helpline number was verified on an official MDA page read for this guide, so take contact details only from mda.punjab.gov.pk and check the official portal for the latest figure or contact route. For the land record behind a plot, use the PLRA Fard page; for parcel maps and registry archives, use PULSE; and browse the Punjab portal hub for related services.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official sources listed in the SEO spec, read on 15 December 2026. MyBillPak is an independent information site, not a government department; scheme lists change, so confirm the latest status on the official portal before acting.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "Related guides on MyBillPak" },
      {
        type: "paragraph",
        text: "Compare these related guides before you apply:",
      },
      {
        type: "links",
        items: [
          { label: "Punjab portal hub", href: "/punjab-portal/" },
          { label: "FDA Faisalabad approval check", href: "/institution/fda-approval-check/" },
          { label: "LDA Lahore approval check", href: "/institution/lda-approval-check/" },
          { label: "GDA Gujranwala approval check", href: "/institution/gda-approval-check/" },
          { label: "PULSE land verification", href: "/institution/pulse-land-verification/" },
          { label: "PLRA land record (Fard)", href: "/institution/plra-land-record-fard/" },
        ],
      },
    ],
    sources: [
      { label: "MDA home", href: "https://mda.punjab.gov.pk" },
      { label: "MDA Private Housing / Land Sub Division", href: "https://mda.punjab.gov.pk/private-housing-and-land-sub-division" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "How do I check if a Multan housing scheme is MDA-approved?", a: "Open MDA's Private Housing / Land Sub Division page on mda.punjab.gov.pk and read the approved, illegal and under-approval lists for the exact society name, mouza and location." },
      { q: "What lists does MDA publish?", a: "Approved, illegal, preliminary planning permission or under-process, technically approved, and provisionally approved private housing schemes and land sub-divisions." },
      { q: "Is provisionally approved the same as approved?", a: "No — provisional, technical and preliminary stages are steps inside the approval process; only the approved list should be treated as approval when buying." },
      { q: "What if my society is not on any MDA list?", a: "Absence is not approval; ask MDA directly and do not pay until the status is confirmed in writing." },
      { q: "Can the same society name appear in two categories?", a: "Yes, phases, extensions or same-named schemes in different mouzas can carry different statuses, so match mouza and road as well as name." },
      { q: "What documents should I verify for a plot?", a: "Allotment or balloting record, the full transfer chain to your seller, dues position, and any NOC needed for transfer." },
      { q: "Do I need building approval in an approved scheme?", a: "Yes — scheme approval and building-plan approval are separate; confirm current requirements with MDA before construction." },
      { q: "What is the MDA Multan helpline?", a: "No helpline was verified on an official MDA page read today; take contact details only from mda.punjab.gov.pk." },
      { q: "Is MDA the same as LDA or FDA?", a: "No — MDA is Multan, LDA is Lahore and FDA is Faisalabad; each authority's list covers only its own city." },
      { q: "Are MDA scheme counts fixed?", a: "No — lists are revised, so check the official portal for the latest figure and status on the day you pay." },
    ],
    related: ["fda-approval-check", "lda-approval-check", "gda-approval-check", "pulse-land-verification"],
    keywords: "mda illegal schemes multan, mda approved schemes list, multan housing society approval check, mda under approval schemes, mda multan plot verification, mda multan approved housing schemes",
    evidence: "Content pack + facts 2026-12-15: mybill-batch-2026-12-15/content/mda-approval-check.md, facts/mda-approval-check.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
  },
  {
    slug: "gda-approval-check",
    path: "/institution/gda-approval-check/",
    portal: "punjab",
    name: "GDA — Approved & Illegal Schemes Check",
    shortName: "GDA Approval Check",
    dept: "Gujranwala Development Authority",
    category: "land",
    mode: "B",
    officialUrl: "https://gda.punjab.gov.pk/approved-private-housing-scheme",
    officialLabel: "gda.punjab.gov.pk/approved-private-housing-scheme",
    isNew: true,
    blurb: "GDA Gujranwala approved and illegal housing schemes check: verify layout plan, mouza and illegal extensions before buying, plus transfer, NOC and approval.",
    title: "GDA Gujranwala: Approved & Illegal Schemes Check",
    description: "GDA Gujranwala approved and illegal housing schemes check: verify layout plan, mouza and illegal extensions before buying, plus transfer, NOC and approval.",
    h1: "GDA Gujranwala Approved and Illegal Housing Schemes — Check Before Buying",
    ctaLabel: "Visit the official GDA Gujranwala approved schemes list",
    ctaNote: "Leaving MyBillPak takes you to the Gujranwala Development Authority's own list, where the live entry for a scheme replaces any summary on this page.",
    hideCtaUrl: true,
    ogImage: "/og-land-revenue.png",
    lastUpdated: "2026-12-15",
    dateLabel: "Last updated",
    faqHeading: "GDA Gujranwala FAQs — approved schemes, illegal extensions and NOC",
    quickFacts: [
      { label: "Authority", value: "Gujranwala Development Authority (GDA), Punjab" },
      { label: "Official site", value: "gda.punjab.gov.pk" },
      { label: "Approved list shows", value: "Scheme, developer, approved LOP area, location, status, sanction letter and LOP files" },
      { label: "Watch for", value: "Entries marked with an illegal extension beside an approved area" },
      { label: "Town Planning basis shown", value: "Punjab Development of Cities Act 1976 and Private Housing Schemes Rules" },
      { label: "Estate Management", value: "Plot allotment, transfer, sale agreements and loan NOCs" },
    ],
    intro: [
      "Before paying for a plot in Gujranwala or Wazirabad, run the GDA approval check: find the scheme on the Gujranwala Development Authority's own approved list, then read the whole entry — not just the name. This GDA is Punjab's Gujranwala Development Authority at gda.punjab.gov.pk, not the Gwadar Development Authority in Balochistan, which shares the initials and nothing else. The approved private housing schemes list read for this page gives, for each scheme, the developer, the approved layout-plan area in kanal, the mouza and road, the approving status, and files for the sanction letter and layout plan. That detail is the point. A familiar society name with the wrong mouza, a larger marketed area than the approved layout, or an illegal-extension warning beside the entry is a different purchase from the one the brochure describes.",
    ],
    sections: [
      { type: "heading", level: 2, text: "How to check a scheme on the approved list" },
      {
        type: "paragraph",
        text: "Start with the exact name as the seller writes it on the booking form, including phase and extension wording, and search the official approved list for it. Then match four things against your papers: the developer name, the mouza and road, the approved LOP area, and the status line showing who approved it. Entries on the list read today show approvals by bodies such as the former TMA or District Council as well as GDA itself, so an older sanction is not automatically a problem — but it must be the sanction for this scheme, this land and this layout. Open the sanction letter and LOP files linked in the entry where available and compare the plot's block or phase with the approved plan. If the seller cannot point to the entry, or the entry describes different land, treat the scheme as unverified and pause. Roman Urdu mein: sirf society ka naam na dekhein, mouza, road aur approved area apni file se milayein.",
      },
      { type: "heading", level: 2, text: "Approved name, illegal extension: the trap inside the list" },
      {
        type: "paragraph",
        text: "The most important entries on the approved list are the ones carrying a warning in their own title. Several well-known Gujranwala schemes appear with \"& Illegal Extension\" attached to the approved name, meaning part of what is marketed under that brand sits outside the approved layout. Buying a plot in the approved portion and buying one in the extension are legally different acts, even if the gate, the brochure and the dealer are the same. Ask which side of the approved LOP boundary the specific plot falls on, and ask for that answer against the layout plan, not verbally. Extensions can face bans on sale and purchase, refusal of transfer or building approval, and demolition or regularisation uncertainty that no discount compensates for. The same caution applies to phases: approval of Phase-I does not approve a later phase sold under the same name. Match the phase, the area and the boundary every time.",
      },
      { type: "heading", level: 2, text: "Illegal and unlisted schemes: absence is also an answer" },
      {
        type: "paragraph",
        text: "A scheme that does not appear on the approved list has not passed the check, whatever the reason given. It may be on an illegal or unauthorised list, still under process, approved by another body for different land, or simply marketed ahead of any approval. Total counts of approved and illegal schemes were not confirmed on an official page read today, so this guide prints no totals — check the official portal for the latest figure and the current lists before deciding. Practically: search the approved list, ask GDA's Town Planning side about the scheme's status in writing where the amount is significant, and refuse to let a booking deadline substitute for an answer. Land sub-divisions cut from farmland with no layout approval are a recurring pattern in Punjab's cities; a boundary wall, a gate and a payment plan do not convert one into an approved scheme.",
      },
      { type: "heading", level: 2, text: "Wazirabad schemes and the GDA boundary question" },
      {
        type: "paragraph",
        text: "Wazirabad buyers meet the same lists: the approved list read today includes, for example, a Taj Garden entry located on Sialkot Road, Wazirabad, with its approved area and approving body shown. Use that as the model for every Wazirabad enquiry — find the entry, match the mouza and road, and confirm the plot sits inside the approved area. Administrative boundaries and authority jurisdictions change over time, so if a seller claims a scheme now falls under a different authority, ask which authority approved the layout and verify with that authority directly. The name on the gate does not settle jurisdiction; the sanction letter does. Where two schemes share a name in different places, the mouza and road in the official entry are what separate the approved one from its namesake.",
      },
      { type: "heading", level: 2, text: "Building approval, transfer and NOC after purchase" },
      {
        type: "paragraph",
        text: "Scheme approval is the first gate, not the last. GDA's Town Planning Directorate describes its work under the Punjab Development of Cities Act 1976, the Punjab Private Housing Schemes and Land Sub-Division Rules and GDA Building and Zoning Regulations, including building and land-use control in Model Town Gujranwala. Its Estate Management side lists allotment of residential plots, sale of plots through open auction, allowing transfer of plots, executing sale agreements, extending construction periods and issuing NOCs for house-building loans from banks. For a buyer this means three separate confirmations: the scheme's layout is approved, the specific plot can be transferred into your name through the society and authority process, and a building plan for that plot can be approved when you build. Fees and timelines for each were not confirmed on an official page read today, so check the official portal for the latest figure before budgeting.",
      },
      { type: "heading", level: 2, text: "The land-record check that sits beside GDA approval" },
      {
        type: "paragraph",
        text: "GDA approval answers the planning question; it does not prove the seller owns the land. Pair the scheme check with Punjab's land record: obtain the fard through PLRA channels for the underlying land where applicable, confirm the society's ownership or development rights over the approved area, and make sure the plot number, block and size on your allotment or booking documents match the approved layout. Stamp duty on the eventual deed goes through Punjab e-stamping, and building-plan approval in Punjab may involve the provincial eBiz route depending on the case — each with its own official portal. Keeping these checks in sequence prevents the common failure where a buyer verifies one layer, assumes the rest, and discovers at transfer that the plot file, the layout and the record tell three different stories.",
      },
      { type: "heading", level: 2, text: "Not Gwadar's GDA, and not Lahore's LDA" },
      {
        type: "paragraph",
        text: "Two disambiguations save real money. First, GDA Gujranwala in Punjab is not GDA Gwadar in Balochistan: different province, different law, different website — gda.punjab.gov.pk here, gda.gov.pk there — and an approval from one means nothing in the other city. Second, within Punjab each development authority keeps its own lists: LDA for Lahore, MDA for Multan, FDA for Faisalabad and GDA for Gujranwala and the Wazirabad schemes on its lists. A Lahore approval does not cover a Gujranwala scheme with the same brand name, and brands do repeat across cities. Always check the list of the authority where the land physically sits, match the mouza and approved area, and only then discuss price. If a dealer quotes another city's approval as proof, that is the moment to slow down.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official sources listed in the SEO spec, read on 15 December 2026. MyBillPak is an independent information site, not a government department; scheme status changes, so confirm the latest position on the official portal before acting.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "Related guides on MyBillPak" },
      {
        type: "paragraph",
        text: "Compare these related guides before you apply:",
      },
      {
        type: "links",
        items: [
          { label: "Punjab portal hub", href: "/punjab-portal/" },
          { label: "LDA approval check", href: "/institution/lda-approval-check/" },
          { label: "MDA approval check", href: "/institution/mda-approval-check/" },
          { label: "FDA approval check", href: "/institution/fda-approval-check/" },
          { label: "PLRA land record (Fard)", href: "/institution/plra-land-record-fard/" },
          { label: "GDA Gwadar (different authority)", href: "/institution/gda-gwadar/" },
        ],
      },
    ],
    sources: [
      { label: "GDA Gujranwala home and directorates", href: "https://gda.punjab.gov.pk" },
      { label: "GDA approved private housing schemes", href: "https://gda.punjab.gov.pk/approved-private-housing-scheme" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "How do I check if a Gujranwala housing scheme is GDA-approved?", a: "Search the exact scheme name on GDA's approved private housing schemes list and match the developer, mouza, road, approved LOP area and status against your papers." },
      { q: "What does \"& Illegal Extension\" beside a scheme name mean?", a: "Part of what is marketed under that name sits outside the approved layout; confirm your specific plot is inside the approved boundary before paying." },
      { q: "How many approved and illegal schemes does GDA list?", a: "Totals were not confirmed on an official page read today; check the official portal for the latest figure and current lists." },
      { q: "Does GDA cover Wazirabad schemes?", a: "Wazirabad schemes appear on the approved list read today, with mouza, road and approving body shown; verify your scheme's entry and jurisdiction directly with GDA." },
      { q: "Is GDA Gujranwala the same as GDA Gwadar?", a: "No — Gujranwala's authority is in Punjab at gda.punjab.gov.pk; Gwadar's is in Balochistan at gda.gov.pk, and approvals do not transfer between them." },
      { q: "A scheme is not on the approved list — can I still buy?", a: "Treat it as unverified: it may be illegal, under process or approved for different land, so get GDA's position in writing before paying." },
      { q: "Who handles plot transfer and loan NOCs at GDA?", a: "The Estate Management side lists plot allotment, transfers, sale agreements, construction-period extensions and NOCs for house-building loans." },
      { q: "Does scheme approval guarantee my building plan?", a: "No — building approval is a separate step under GDA's building and zoning regulations, and fees should be confirmed on the official portal." },
      { q: "What else should I check besides GDA approval?", a: "The land record through PLRA, the society's rights over the approved area, and that your plot matches the approved layout plan." },
      { q: "Where do I check a Lahore scheme instead?", a: "On LDA's lists — each Punjab authority covers its own city, and a brand approved in one city is not approved in another." },
    ],
    related: ["lda-approval-check", "mda-approval-check", "fda-approval-check", "plra-land-record-fard"],
    keywords: "gda approved schemes gujranwala, gda illegal housing schemes, gujranwala development authority, housing society approval check gujranwala, wazirabad housing scheme approval, gda noc transfer, gda gujranwala approved housing schemes list",
    evidence: "Content pack + facts 2026-12-15: mybill-batch-2026-12-15/content/gda-approval-check.md, facts/gda-approval-check.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
  },
  {
    slug: "ebiz-punjab-building-plan",
    path: "/institution/ebiz-punjab-building-plan/",
    portal: "punjab",
    name: "eBiz Punjab — Building Plan Approval",
    shortName: "eBiz Punjab",
    dept: "eBiz Punjab (Punjab Portal; Industries / PBIT / PITB)",
    category: "land",
    mode: "B",
    officialUrl: "https://ebiz.punjab.gov.pk",
    officialLabel: "ebiz.punjab.gov.pk",
    isNew: true,
    blurb: "eBiz Punjab building plan approval: apply online for construction approval, documents to prepare, processing time, validity and citizen vs staff portal warning.",
    title: "eBiz Punjab Building Plan Approval Online Guide",
    description: "eBiz Punjab building plan approval: apply online for construction approval, documents to prepare, processing time, validity and citizen vs staff portal warning.",
    h1: "eBiz Punjab Building Plan Approval — Apply Online for Construction Approval",
    ctaLabel: "Visit eBiz Punjab official portal",
    ctaNote: "Leaving MyBillPak takes you to the official eBiz Punjab portal where citizens file applications; MyBillPak does not approve building plans.",
    hideCtaUrl: true,
    ogImage: "/og-land-revenue.png",
    lastUpdated: "2026-12-15",
    dateLabel: "Last updated",
    faqHeading: "eBiz Punjab building plan FAQs — documents, time and portal warning",
    quickFacts: [
      { label: "Portal", value: "eBiz Punjab — ebiz.punjab.gov.pk" },
      { label: "Service", value: "Building plan / construction approval online" },
      { label: "Who applies", value: "Citizens and businesses on the citizen portal" },
      { label: "Staff side", value: "crm-ebiz.punjab.gov.pk is for approving officers, not applicants" },
      { label: "Processing", value: "Individual constructions listed at 30 working days (LG&CD BFC page)" },
      { label: "Helpline", value: "1284 (Punjab Portal helpline directory)" },
    ],
    intro: [
      "eBiz Punjab building plan approval is how a citizen in Punjab applies online to get a house or building map — the naqsha — approved before construction. eBiz Punjab is the Government of Punjab's single online platform for business and regulatory services, and building construction approval sits inside it alongside registrations, licences and NOCs. This guide explains which portal address citizens use, what to prepare before applying, how long approval is listed to take, and where the approving authority still decides your case.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What eBiz Punjab is — one window, many authorities" },
      {
        type: "paragraph",
        text: "The Government of Punjab describes the eBiz Portal as a digital initiative to facilitate businesses, entrepreneurs, investors and citizens through a single online platform, simplifying business registration, licensing, permits, approvals and other regulatory processes while reducing paperwork and physical visits. Through it, applicants can access services, submit applications, upload documents, monitor progress and obtain information. The crucial point for building plans is that eBiz is the front door, not the approving authority itself. Your application travels to the competent authority for your plot — a development authority, municipal corporation, municipal committee or district council, depending on location — and that authority scrutinises the plan against building bye-laws. A smooth upload does not guarantee approval; a compliant plan on clear title does.",
      },
      { type: "heading", level: 2, text: "Citizen portal vs staff CRM — the address mistake" },
      {
        type: "paragraph",
        text: "Citizens apply at ebiz.punjab.gov.pk. The similar-looking crm-ebiz.punjab.gov.pk address is the staff side where approving officers — including building inspectors who examine and approve maps — work on submitted cases. Applicants who land on the CRM side cannot file there and often conclude the system is broken, while officers cannot accept a citizen application through their staff login. Roman Urdu mein: darkhwast hamesha ebiz.punjab.gov.pk se dein; crm wala pata afsaron ke liye hai, shehriyon ke liye nahi. Bookmark the citizen portal, and be wary of look-alike sites charging a fee to \"submit\" your plan; the official portal and the Punjab helpline directory are the safe references.",
      },
      { type: "heading", level: 2, text: "Before you apply — title, plan and identity" },
      {
        type: "paragraph",
        text: "Most delays are document delays, so prepare before opening the application. Expect to need your CNIC and contact details for the account, ownership or title documents for the plot, and the building plan drawings prepared to the authority's requirements. Where title paper is a Fard, the PLRA land record is the related service, and a clean, current record in the applicant's name prevents the commonest objection. The exact document checklist, drawing requirements and any site-boundary file format must be confirmed inside the live application — check the official portal for the latest figure and checklist, because requirements differ for residential, commercial and multi-storey buildings, and structural safety certification is treated more strictly as buildings rise. Engaging a qualified architect or engineer early is cheaper than redrawing after objections.",
      },
      { type: "heading", level: 2, text: "How the online application runs" },
      {
        type: "paragraph",
        text: "On the citizen portal you create an account, choose the building construction or building plan approval service, enter plot and applicant details, upload documents and drawings, pay any challan the system generates, and submit. The application then moves to the competent authority, whose staff examine title, land use, setbacks, height and bye-law compliance, and raise observations if something is missing or non-compliant. Monitor the application status on the portal and respond to observations promptly with corrected drawings or documents; the clock that matters runs on a complete, objection-free file. Keep your application or reference number safe — every helpline call, complaint and status check will ask for it.",
      },
      { type: "heading", level: 2, text: "Processing time and validity" },
      {
        type: "paragraph",
        text: "Punjab's Local Government and Community Development Department lists individual constructions — residential, commercial and industrial — at 30 working days in its Business Facilitation Center processing table, with completion certificates also at 30 working days. Treat that as the listed processing time for a complete case, not a promise for an incomplete one: objections, unpaid challans and title disputes stop the clock in practice. Approval validity — how long you have to start or complete construction under an approved plan — was not confirmed on an official page read today, so check the official portal for the latest figure and read the validity printed on your own approval letter. Building beyond the approved plan, or after validity lapses, invites notices and compounding proceedings.",
      },
      { type: "heading", level: 2, text: "Fees, challans and facilitators" },
      {
        type: "paragraph",
        text: "Government fees for scrutiny and approval are charged through official challans generated in the process; no fee figure is printed here because none was confirmed on an official page read today — check the official portal for the latest figure for your plot size and building type. Pay only against a system-generated challan through authorised channels, and keep the paid challan with your approval file. If you use a facilitator or consultant to prepare drawings and uploads, agree the scope in writing and keep your portal login credentials to yourself; the application, objections and approval belong to you, and you should be able to log in and see them at any time.",
      },
      { type: "heading", level: 2, text: "After approval — build what was approved" },
      {
        type: "paragraph",
        text: "Approval is permission to build the submitted plan, not a general licence to build anything on the plot. Deviations in covered area, height, setbacks or land use can lead to stop-work notices, sealing or demolition proceedings, and they surface again when you seek a completion certificate, utility connections or a future sale. If the design must change, seek a revised approval through the proper channel before building the change. Keep the approved drawings, approval letter, challans and completion documents together; buyers, banks and authorities will all ask for this file years later.",
      },
      { type: "heading", level: 2, text: "Complaints and where to go" },
      {
        type: "paragraph",
        text: "For portal difficulties — login problems, upload errors, payment issues or stalled status — the Punjab Portal helpline directory lists eBiz Punjab on 1284. Lahore's district page also gives complaint and departmental contact numbers for eBiz support. For the merits of your case, the competent approving authority for your plot remains the decision-maker, so quote your application number and respond to observations inside the system rather than only visiting offices. For related steps, see the LDA approval check for Lahore, PLRA Fard for title record, and e-Stamp Paper Punjab for stamp duty on deeds.",
      },
      {
        type: "paragraph",
        text: "A practical tip from the approval counter's side of the desk: most observations are not about architecture but about mismatch — the name on the title document differs from the applicant, the plot dimensions in the drawing differ from the record, or the proposed use conflicts with the area's land use. Reconciling name, dimensions and use on paper before submission removes the commonest reasons a file comes back, and it costs nothing but an hour with your documents spread on a table.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from official Punjab pages read on 15 December 2026. MyBillPak is an independent information site, not the Government of Punjab; checklists, fees and validity change, so confirm the latest position on the official portal before acting.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "Related guides on MyBillPak" },
      {
        type: "paragraph",
        text: "Compare these related guides before you apply:",
      },
      {
        type: "links",
        items: [
          { label: "LDA approval check", href: "/institution/lda-approval-check/" },
          { label: "PLRA land record (Fard)", href: "/institution/plra-land-record-fard/" },
          { label: "e-Stamp Paper Punjab", href: "/institution/e-stamp-paper-punjab/" },
          { label: "KP e-Stamping & e-Registry", href: "/institution/kp-e-stamping-eregistry/" },
          { label: "Balochistan e-Stamping", href: "/institution/balochistan-e-stamping/" },
          { label: "Punjab portal hub", href: "/punjab-portal/" },
        ],
      },
    ],
    sources: [
      { label: "Punjab Portal helplines (eBiz Punjab 1284)", href: "https://www.punjab.gov.pk/node/1890" },
      { label: "Lahore district eBiz page", href: "https://lahore.punjab.gov.pk/node/7325" },
      { label: "LG&CD Business Facilitation Center processing times", href: "https://lgcd.punjab.gov.pk/node/805" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    helpline: "1284",
    faqs: [
      { q: "Where do I apply for building plan approval in Punjab?", a: "On the citizen portal, eBiz Punjab at ebiz.punjab.gov.pk, choosing the building construction or building plan approval service." },
      { q: "What is crm-ebiz.punjab.gov.pk?", a: "The staff side used by approving officers; citizens cannot file applications there and should use ebiz.punjab.gov.pk." },
      { q: "Who actually approves my plan?", a: "The competent authority for your plot — development authority or local government — scrutinises the plan; eBiz is the online front door." },
      { q: "What documents should I prepare?", a: "CNIC and contact details, title or ownership documents, and building plan drawings; confirm the exact checklist inside the live application." },
      { q: "How long does approval take?", a: "LG&CD lists individual constructions at 30 working days; objections or incomplete documents extend real time." },
      { q: "How long is approval valid?", a: "Not confirmed on an official page read today; check the official portal and the validity on your approval letter." },
      { q: "What fee will I pay?", a: "No figure was confirmed today; fees are charged through system-generated challans — check the official portal for the latest figure." },
      { q: "Can a representative or facilitator apply for me?", a: "Help with preparation is common, but keep your login credentials and application number yourself and verify every submission." },
      { q: "What happens if I build differently from the approved plan?", a: "Deviations can bring notices and proceedings; seek revised approval before building a change." },
      { q: "What is the eBiz Punjab helpline?", a: "1284, as listed in the Punjab Portal helpline directory." },
    ],
    related: ["lda-approval-check", "plra-land-record-fard", "e-stamp-paper-punjab", "kp-e-stamping-eregistry"],
    keywords: "ebiz punjab, building plan approval punjab online, naqsha approval punjab, ebiz building construction, map approval punjab online, ebiz punjab building plan approval",
    evidence: "Content pack + facts 2026-12-15: mybill-batch-2026-12-15/content/ebiz-punjab-building-plan.md, facts/ebiz-punjab-building-plan.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
  },
];

INSTITUTIONS.push(
  {
    slug: "epay-punjab",
    diagram: "psid-epay-punjab",
    path: "/institution/epay-punjab/",
    portal: "punjab",
    name: "e-Pay Punjab — Government Payments",
    shortName: "e-Pay Punjab",
    dept: "PITB + Punjab Finance Department",
    category: "tax",
    mode: "B",
    officialUrl: "https://epay.punjab.gov.pk",
    officialLabel: "epay.punjab.gov.pk",
    isNew: true,
    blurb: "Generate an e-Pay Punjab PSID and pay token tax, traffic challan, property tax and fees by bank, ATM or wallet, then verify your receipt and payment status.",
    title: "e-Pay Punjab PSID Challan: Pay Taxes & Fees Online",
    description: "Generate an e-Pay Punjab PSID and pay token tax, traffic challan, property tax and fees by bank, ATM or wallet, then verify your receipt and payment status.",
    h1: "e-Pay Punjab — Generate a PSID Challan and Pay Punjab Taxes Online",
    ctaLabel: "Open the official e-Pay Punjab website",
    ctaNote: "Leaving MyBillPak opens e-Pay Punjab, the Government of Punjab payment platform where the PSID challan is generated.",
    hideCtaUrl: true,
    ogImage: "/og-tax-business.png",
    lastUpdated: "2026-12-16",
    dateLabel: "Last updated",
    faqHeading: "e-Pay Punjab FAQs — PSID, challan payment, receipt and failed payment",
    quickFacts: [
      { label: "Platform", value: "e-Pay Punjab (ePay Punjab)" },
      { label: "Owners", value: "Punjab Finance Department and PITB" },
      { label: "Payment reference", value: "17-digit PSID" },
      { label: "Popular services", value: "Token tax, traffic challan, property tax" },
      { label: "Pay via", value: "ATM, internet/mobile banking, wallets, OTC" },
      { label: "Network", value: "Linked to SBP and banks via 1-Link" },
    ],
    intro: [
      "An e-Pay Punjab PSID challan is the reference that lets you pay a Punjab government tax or fee through your own bank, ATM or mobile wallet instead of queuing with cash. e-Pay Punjab describes itself as the first government payment aggregator, a collective effort of the Punjab Finance Department and the Punjab Information Technology Board (PITB), linked to the State Bank of Pakistan and banks via the 1-Link network. This guide explains generating the 17-digit PSID, paying it, verifying the receipt, and what to do when a payment fails.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What you can pay on e-Pay Punjab" },
      {
        type: "paragraph",
        text: "The official site lists popular services including token tax paid by motor vehicle owners to the Excise and Taxation Department, traffic challan fines, property tax on urban property, driving licence, vehicle transfer fee and eChallan. Treat that list as examples, not a promise that every Punjab fee is live today: services are added department by department, and the exact levy available for your vehicle, property or licence is what the portal shows after you enter the correct identifier. e-Pay is a payment aggregator for business-to-government and person-to-government payments; it does not decide your tax liability. The department record — Excise for a vehicle, the relevant authority for a challan or property — decides the amount due. If the amount looks wrong, fix the department record first, because paying a wrong PSID cleanly still pays the wrong liability. Check the official portal for the latest figure and service list before generating a challan.",
      },
      { type: "heading", level: 2, text: "Generate the PSID — the four official steps" },
      {
        type: "paragraph",
        text: "e-Pay Punjab's own sequence is simple: download the app from the Apple App Store or Google Play Store if you want the mobile route, select a service and get registered for levy services, generate the PSID after generating a challan, then make the payment. The PSID — Payment System Identifier — is a 17-digit unique number tied to that challan. Generating it moves no money and does not mark anything paid; it only creates the reference your bank or wallet will use. Before generating, read back the identifier you entered — vehicle registration, property detail or challan reference — and the name and amount the system returns. A single wrong digit can attach the challan to another record. Save or screenshot the challan with the full PSID and amount, and note any validity shown on it; if it expires unpaid, generate a fresh challan rather than paying a stale reference. Check the official portal for the latest figure if the amount differs from your notice.",
      },
      { type: "heading", level: 2, text: "Pay the PSID by bank, ATM or wallet" },
      {
        type: "paragraph",
        text: "The official site says you pay taxes with the 17-digit PSID at any ATM, through internet or mobile banking, through telco network agents, mobile wallets, or over the counter. In a bank or wallet app, look for bill payment or government payments, enter the PSID exactly, and confirm the returned details — service, payer or vehicle detail and amount — match your challan before confirming. Do not edit the amount to a round figure or pay part of a challan unless the service itself allows it; the PSID identifies one exact liability. Pay from an account you control so the debit record is yours if a dispute arises. Roman Urdu mein: PSID generate karna payment nahi hai, asal payment bank ya wallet se PSID par raqam bhejne se hoti hai. Keep the channel's confirmation, transaction reference and SMS or email receipt until the department record shows the payment.",
      },
      { type: "heading", level: 2, text: "Receipt, verification and the department record" },
      {
        type: "paragraph",
        text: "A successful bank debit is proof you paid the PSID; the department record is proof the liability is cleared. Keep both. Save the e-Pay challan, the payment confirmation with its transaction reference, and any receipt the app or email provides, then verify the underlying record — for a vehicle, the Excise record should eventually reflect the paid position; for a challan or property tax, re-check that service's status. Reconciliation is not always instant, so a record that still shows unpaid minutes after payment is not by itself proof of failure. Wait, re-check, and only then escalate with the PSID, amount, date, channel and transaction reference. No helpline number was verified on the official e-Pay page read for this guide, so take support contact details only from epay.punjab.gov.pk itself. Check the official portal for the latest figure if a balance remains after a confirmed payment.",
      },
      { type: "heading", level: 2, text: "Failed, duplicate or wrong payment — refund route" },
      {
        type: "paragraph",
        text: "The official site lists \"What should I do if my payment fails?\" among its questions, which tells you failure handling exists, but the answer text was not readable on the page read today, so do not rely on a refund timeline quoted elsewhere. First establish which failure you have: debit with no confirmation, confirmation but department record unchanged, duplicate debit for one PSID, or payment against a wrong PSID. For a debit without confirmation, ask your bank or wallet for the transaction status using its reference before paying again — paying twice to fix one unclear debit creates a refund problem. For a confirmed payment not reflected, raise it through the support route on the official site and the concerned department with PSID and receipt. Refund or adjustment, where allowed, is decided by the department and payment channel, not by MyBillPak. Check the official portal for the latest figure and current support route, and never pay an agent who promises to reverse a PSID payment for a fee.",
      },
      { type: "heading", level: 2, text: "e-Pay Punjab vs e-Pay Sindh and department portals" },
      {
        type: "paragraph",
        text: "Province matters. e-Pay Punjab pays Punjab government levies; a Sindh vehicle, Sindh property or Sindh department fee belongs to Sindh's own payment channels, and a Punjab PSID will not settle it. The same caution applies inside Punjab: e-Pay collects the money, but the department owns the record — Excise for token tax and transfer, traffic authorities for challans, the property-tax authority for urban property. If you are disputing the liability itself — wrong owner, sold vehicle, already-paid challan — resolve it with that department; e-Pay cannot cancel another department's demand. Conversely, if the liability is correct and only the payment is stuck, the PSID, channel reference and receipt are your evidence. Browse the Punjab portal hub for related Punjab services and the Sindh e-payments page if your liability is in Sindh. One practical habit prevents most disputes: never pay a PSID sent to you by a third party without generating or verifying it yourself against the department record, because the PSID faithfully pays whatever liability it was created for, right or wrong.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official source listed in the SEO spec, read on 16 December 2026. MyBillPak is an independent information site, not a government department; services, amounts and support routes change, so confirm the latest position on the official portal before acting.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "Related guides on MyBillPak" },
      {
        type: "paragraph",
        text: "Compare these related guides before you apply:",
      },
      {
        type: "links",
        items: [
          { label: "Punjab portal hub", href: "/punjab-portal/" },
          { label: "Sindh e-payments", href: "/institution/sindh-e-payments/" },
          { label: "PRA Punjab sales tax e-filing", href: "/institution/pra-sales-tax-efiling/" },
          { label: "SRB Sindh sales tax e-filing", href: "/institution/srb-sindh-sales-tax-efiling/" },
          { label: "SECP company search", href: "/institution/secp-company-search/" },
          { label: "FBR ATL filer check", href: "/institution/fbr-atl-filer-check/" },
        ],
      },
    ],
    sources: [
      { label: "e-Pay Punjab official site", href: "https://epay.punjab.gov.pk/public-eabiana-details" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "What is a PSID on e-Pay Punjab?", a: "A 17-digit Payment System Identifier generated with your challan, used to pay that exact liability through bank, ATM or wallet." },
      { q: "Does generating a PSID mean I have paid?", a: "No — generation only creates the reference; payment happens when you pay the PSID through a payment channel." },
      { q: "What can I pay through e-Pay Punjab?", a: "Popular listed services include token tax, traffic challan, property tax, driving licence, vehicle transfer and eChallan." },
      { q: "Where can I pay the PSID?", a: "At an ATM, through internet or mobile banking, telco agents, mobile wallets or over the counter, per the official site." },
      { q: "Who runs e-Pay Punjab?", a: "It is a collective effort of the Punjab Finance Department and PITB, linked to SBP and banks via 1-Link." },
      { q: "How do I verify my payment?", a: "Keep the challan and channel confirmation, then re-check the concerned department record until it reflects the payment." },
      { q: "What if my payment fails but money is debited?", a: "Get the transaction status from your bank or wallet first; do not pay again until the first debit is resolved." },
      { q: "Can I get a refund for a duplicate payment?", a: "Refund or adjustment is decided by the department and channel; raise it with PSID and receipts through official support." },
      { q: "Is e-Pay Punjab the same as e-Pay Sindh?", a: "No — each pays its own province's levies; a Punjab PSID does not settle a Sindh liability." },
      { q: "What is the e-Pay Punjab helpline?", a: "No helpline was verified on the official page read today; take contact details only from epay.punjab.gov.pk." },
    ],
    related: ["sindh-e-payments", "pra-sales-tax-efiling", "srb-sindh-sales-tax-efiling", "secp-company-search"],
    keywords: "epay punjab token tax, epay punjab traffic challan pay, epay punjab property tax, generate psid punjab, epay punjab receipt verify, epay punjab psid challan",
    evidence: "Content pack + facts 2026-12-16: mybill-batch-2026-12-16/content/epay-punjab.md, facts/epay-punjab.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
  },
  {
  slug: "dlims-driving-licence",
    diagram: "licence-punjab",
  path: "/institution/dlims-driving-licence/",
  portal: "punjab",
  name: "DLIMS Punjab — Driving Licence Verification",
  shortName: "DLIMS Punjab",
  dept: "Punjab Traffic Police / PITB (Driving License Information Management System)",
  category: "transport",
  mode: "B",
  officialUrl: "https://dlims.punjab.gov.pk/verify",
  officialLabel: "dlims.punjab.gov.pk",
  isNew: true,
  blurb: "Verify a Punjab driving licence by CNIC and licence number on DLIMS, download the e-Licence, and apply or renew through Dastak.",
  title: "DLIMS Punjab Licence Verification & e-Licence | MyBillPak",
  description: "Verify a Punjab driving licence on DLIMS by CNIC and licence number, download your e-Licence, and renew or apply through Dastak — fees and steps explained.",
  h1: "DLIMS Punjab Driving Licence Verification, e-Licence & Renewal",
  ctaLabel: "Verify your licence on DLIMS",
  ctaNote: "You are leaving MyBillPak and opening the Punjab government's own DLIMS portal in a new tab. Verification is free — never pay anyone for a licence check.",
  hideCtaUrl: true,
  ogImage: "/og-transport-vehicle.png",
  lastUpdated: "2026-12-13",
  dateLabel: "Last updated",
  faqHeading: "DLIMS Punjab licence questions, answered",
  quickFacts: [
    {
      label: "Verify a licence",
      value: "dlims.punjab.gov.pk/verify — CNIC + licence number, free"
    },
    {
      label: "e-Licence",
      value: "dlims.punjab.gov.pk/elicense — CNIC + date of birth"
    },
    {
      label: "Apply / renew / duplicate",
      value: "Through Dastak, Punjab's one-window platform"
    },
    {
      label: "Learner permit",
      value: "Fee shown on the portal when you apply; valid 6 months"
    },
    {
      label: "Car licence fee",
      value: "Rs 1,350 per year + Rs 480 courier (test fee extra)"
    },
    {
      label: "Helpline",
      value: "042-99202892 · info@dlims.punjab.gov.pk"
    }
  ],
  intro: [
    "DLIMS — the Driving License Information Management System — is Punjab's official driving licence record, run for the Punjab Traffic Police and now integrated with Dastak, the Punjab government's one-window service platform. On DLIMS you can verify that a Punjab licence is genuine and current, download a digital e-Licence, and track a card; new applications, renewals and duplicates are filed through Dastak. This guide explains each task, the current fees, and what to do when a record does not appear."
  ],
  sections: [
    {
      type: "heading",
      level: 2,
      text: "Verify a Punjab driving licence by CNIC and licence number"
    },
    {
      type: "paragraph",
      text: "Verification confirms that a Punjab licence exists in the official record, which categories it covers, and whether it is still valid. The check is free and needs no account — but it needs both numbers, so a holder who will not share them cannot be checked."
    },
    {
      type: "list",
      items: [
        "Open the verification page at dlims.punjab.gov.pk/verify.",
        "Choose the licence type first — Regular, International or Juvenile. Each type is stored separately, and picking the wrong one is the commonest reason a genuine licence returns no record.",
        "Enter the holder's 13-digit CNIC without dashes (or passport number where the record was created against a passport), then the licence number printed on the card.",
        "Answer the simple arithmetic captcha and press Verify License.",
        "Read the result against the physical card: name, categories, issue and expiry dates should all match."
      ],
      ordered: true
    },
    {
      type: "paragraph",
      text: "Common mistakes: dashes in the CNIC, the wrong licence-type tab, and searching DLIMS for another province's licence. With only a CNIC, use Track or e-Licence below — verification needs the licence number."
    },
    {
      type: "richParagraph",
      segments: [
        {
          text: "A licence check confirms the driver, not the vehicle. For the vehicle itself, use the "
        },
        {
          label: "Punjab vehicle verification",
          href: "/punjab-vehicle-verification/"
        },
        {
          text: " page, and for unpaid traffic fines see "
        },
        {
          label: "Punjab e-challan check",
          href: "/punjab-e-challan/"
        },
        {
          text: "."
        }
      ]
    },
    {
      type: "heading",
      level: 2,
      text: "Learner, regular and international licence process"
    },
    {
      type: "paragraph",
      text: "Every Punjab licence starts with a learner permit. Apply through Dastak under DLIMS Services: create an account and complete the form as the portal asks — keep your CNIC and a face photo ready in case uploads are requested — then pay the PSID slip the system generates. The learner fee is shown on the portal when you apply; check the official portal for the current amount per category. Once paid, the permit can be printed and is valid for six months."
    },
    {
      type: "paragraph",
      text: "You cannot sit the test until the learner permit is at least 42 days old, and must test before it expires. Take the original CNIC, the learner permit and a medical certificate if you are over 50. The test has two parts at a licensing centre: a computer road-sign test, then the practical road test. Passing both moves you to the regular licence fee; the card is dispatched by courier and can be tracked on DLIMS by CNIC."
    },
    {
      type: "paragraph",
      text: "An international licence is issued against a valid Punjab regular licence, charged per year at the same category rate plus courier. Apply through Dastak and check its document list before paying — never buy an \"international licence\" from a private website."
    },
    {
      type: "heading",
      level: 2,
      text: "Licence renewal, duplicate and category addition"
    },
    {
      type: "paragraph",
      text: "Renewals and duplicates are filed through Dastak: account, form, PSID payment, approval in the system, then courier dispatch. Keep your CNIC and existing licence details ready, and follow the document list the portal shows."
    },
    {
      type: "list",
      items: [
        "Renewal: the fee is the yearly category fee plus Rs 480 courier. Renewing late adds a fine that grows with the delay — for a car licence, Rs 675 at 1–3 months late, Rs 1,350 at 3 months to a year, and Rs 3,375 at the one-year stage.",
        "Duplicate: for a lost or damaged card, the duplicate fee is small — Rs 100 for motorcycle, Rs 150 for car/jeep — plus the Rs 480 courier charge.",
        "Renewing without the original card: ask the licensing centre whether a duplicate fee applies on top of the renewal fee — find the old card first if you can.",
        "Adding a category (for example, adding car to a motorcycle licence): treat it as a fresh test for the added category — learner permit for that category, the 42-day wait, then sign and road tests. Where categories are combined, the fee of the highest category applies rather than both fees added together."
      ]
    },
    {
      type: "callout",
      tone: "warning",
      text: "An expired licence is not a valid licence. If your renewal is already late, the fine is cheaper this month than next — and driving on an expired licence can mean a challan on top of the renewal fine."
    },
    {
      type: "heading",
      level: 2,
      text: "E-licence download and fee challan (PSID)"
    },
    {
      type: "paragraph",
      text: "The e-Licence is a digital copy of the same DLIMS record — not a separate licence. Open dlims.punjab.gov.pk/elicense, choose the type, enter your CNIC and date of birth exactly as recorded, answer the captcha and generate the copy. It is fast proof while a card is in the courier, but carry the physical card too where you can."
    },
    {
      type: "paragraph",
      text: "Fees are paid against a PSID (Payment Slip ID) generated after you submit the form — pay via ATM, online or mobile banking, or e-Pay, and keep the confirmation. The published DLIMS fee structure (official fee page, checked 13 December 2026; learner fee is shown on the portal when you apply) is:"
    },
    {
      type: "table",
      headers: [
        "Item",
        "Motorcycle",
        "Car / Jeep"
      ],
      rows: [
        [
          "Learner permit (per category)",
          "Shown on portal",
          "Shown on portal"
        ],
        [
          "Test fee",
          "Rs 50",
          "Rs 150"
        ],
        [
          "Regular licence fee (1 year)",
          "Rs 450",
          "Rs 1,350"
        ],
        [
          "Renewal (1 year, on time)",
          "Rs 450",
          "Rs 1,350"
        ],
        [
          "Duplicate licence",
          "Rs 100",
          "Rs 150"
        ],
        [
          "Courier (added to card services)",
          "Rs 480",
          "Rs 480"
        ]
      ]
    },
    {
      type: "richParagraph",
      segments: [
        {
          text: "Fees are set by government notification and can change, so the amount on your PSID is the final word — if it differs from this table, pay the PSID amount and query the difference on the helpline. For other Punjab government payments, see the "
        },
        {
          label: "e-Pay Punjab PSID guide",
          href: "/institution/epay-punjab/"
        },
        {
          text: "."
        }
      ]
    },
    {
      type: "heading",
      level: 2,
      text: "Licence record correction and when verification fails"
    },
    {
      type: "paragraph",
      text: "If verification returns nothing, first re-check the licence-type tab, retype the CNIC without dashes, confirm the licence number digit by digit, and make sure the licence was issued in Punjab. A very recent renewal may need time to reflect — track it by CNIC."
    },
    {
      type: "list",
      items: [
        "Name or date-of-birth mismatch: the licence record follows your CNIC. Correct the CNIC through NADRA first, then ask DLIMS to align the licence record — a centre cannot fix a name that disagrees with NADRA.",
        "Wrong category, expiry date or spelling on the card: contact DLIMS on 042-99202892 or info@dlims.punjab.gov.pk with your CNIC and licence number, or visit your district driving licence centre with the original CNIC and card.",
        "Card never arrived: track it by CNIC on DLIMS; if tracking shows dispatch but nothing arrived, raise it on the helpline with the tracking result rather than applying for a duplicate you may not need.",
        "Someone offers a licence without a test, or a check for a fee: it is a fraud. A licence that does not verify on DLIMS is worthless at a checkpoint, however real the plastic card looks."
      ]
    },
    {
      type: "heading",
      level: 2,
      text: "DLIMS vs Sindh and KP licence verification"
    },
    {
      type: "paragraph",
      text: "Pakistan has no single national licence database. DLIMS holds Punjab licences only; Sindh uses Sindh Police's DLS system and KP its traffic police system. A genuine Sindh or KP licence returns no DLIMS record — always check on the issuing province's system."
    },
    {
      type: "links",
      items: [
        {
          label: "Sindh driving licence verification (DLS)",
          href: "/institution/sindh-driving-licence-verification/"
        },
        {
          label: "KP driving licence verification",
          href: "/institution/kp-driving-licence-verification/"
        },
        {
          label: "Quetta driving licence verification",
          href: "/institution/quetta-driving-licence-verification/"
        }
      ]
    },
    {
      type: "heading",
      level: 2,
      text: "Roman Urdu mein mukhtasar rehnumai"
    },
    {
      type: "paragraph",
      text: "Punjab ka driving licence check karna bilkul muft hai. dlims.punjab.gov.pk/verify kholein, pehle licence ki qisam (Regular, International ya Juvenile) muntakhib karein, phir baghair dash ke 13 hindson wala CNIC aur card par likha licence number darj karein, captcha ka jawab dein aur Verify dabayein. Ghalat qisam chunna sab se aam ghalti hai. e-Licence ke liye CNIC aur tareekh-e-paidaish chahiye. Naya licence, renewal aur duplicate ab Dastak se hota hai: learner permit ki fee apply karte waqt portal par nazar aati hai — maujooda raqam official portal par check karein, 6 maah valid rehta hai, aur test 42 din ke baad hota hai. Kisi agent ko paisay na dein — jo licence DLIMS par verify na ho, woh check post par nahi chalta. Madad ke liye helpline 042-99202892 hai."
    }
  ],
  afterFaq: [
    {
      type: "heading",
      level: 2,
      text: "More Punjab transport and citizen services"
    },
    {
      type: "richParagraph",
      segments: [
        {
          text: "Browse every Punjab service on the "
        },
        {
          label: "Punjab Portal hub",
          href: "/punjab-portal/"
        },
        {
          text: ", including Dastak doorstep services:"
        }
      ]
    },
    {
      type: "links",
      items: [
        {
          label: "Maryam Ki Dastak — Punjab doorstep services",
          href: "/institution/maryam-ki-dastak/"
        }
      ]
    }
  ],
  sources: [
    {
      label: "DLIMS Punjab portal",
      href: "https://dlims.punjab.gov.pk/"
    },
    {
      label: "DLIMS official fee structure",
      href: "https://dlims.punjab.gov.pk/fee_structure"
    },
    {
      label: "DLIMS licence verification",
      href: "https://dlims.punjab.gov.pk/verify"
    },
    {
      label: "Punjab Police — DLIMS",
      href: "https://punjabpolice.gov.pk/dlims"
    },
    {
      label: "Punjab Police FAQs (learner permit and 42-day rule)",
      href: "https://punjabpolice.gov.pk/faqs"
    }
  ],
  stepsEn: [],
  stepsUr: [],
  inputs: [],
  warnings: [],
  helpline: "042-99202892",
  faqs: [
    {
      q: "How do I verify a Punjab driving licence online?",
      a: "Open dlims.punjab.gov.pk/verify, choose Regular, International or Juvenile, enter the holder's CNIC without dashes and the licence number from the card, answer the captcha and press Verify License. The check is free and needs no account."
    },
    {
      q: "Can I verify a licence with CNIC only, without the licence number?",
      a: "Not on the verify page — it needs both numbers. With CNIC alone you can track an application, and with CNIC plus date of birth you can generate the e-Licence, which shows the licence details."
    },
    {
      q: "Where do I apply for a new licence or renewal now — DLIMS or Dastak?",
      a: "Applications, renewals and duplicates are filed through Dastak, Punjab's one-window platform, which DLIMS is now integrated with. DLIMS itself remains the place to verify a licence, download the e-Licence and track a card."
    },
    {
      q: "How much is a learner permit in Punjab?",
      a: "The fee is shown on the portal when you apply through Dastak — check the official portal for the current amount per category. The permit is valid for six months and the driving test can be taken after 42 days."
    },
    {
      q: "What does a one-year car licence cost in Punjab?",
      a: "The DLIMS fee structure lists a Rs 150 test fee, Rs 1,350 licence fee for one year and Rs 480 courier. Confirm the final amount on your PSID before paying, as fees change by notification."
    },
    {
      q: "How do I download my e-Licence?",
      a: "Open dlims.punjab.gov.pk/elicense, choose the licence type, enter your CNIC and date of birth exactly as recorded, answer the captcha and generate the digital copy to save or print."
    },
    {
      q: "My licence is genuine but DLIMS shows no record. Why?",
      a: "Usually the wrong licence-type tab, dashes in the CNIC, a mistyped licence number, or a licence issued in another province — DLIMS holds Punjab records only. Sindh and KP licences are checked on their own systems."
    },
    {
      q: "What is the fine for renewing a car licence late?",
      a: "On the published DLIMS structure: Rs 675 if 1–3 months late, Rs 1,350 at 3 months to a year, and Rs 3,375 at the one-year stage, on top of the renewal fee and courier."
    },
    {
      q: "I lost my licence card. What should I do?",
      a: "Apply for a duplicate through Dastak. The duplicate fee is Rs 100 for motorcycle and Rs 150 for car/jeep, plus Rs 480 courier. Meanwhile, generate your e-Licence from DLIMS as digital proof of the record."
    },
    {
      q: "What is the DLIMS helpline?",
      a: "042-99202892, or email info@dlims.punjab.gov.pk. For emergencies the portal lists 15. Never pay anyone who offers a licence without a test or a paid verification."
    }
  ],
  related: [
    "maryam-ki-dastak",
    "epay-punjab",
    "punjab-route-permit"
  ],
  keywords: "DLIMS Punjab driving licence verification verify CNIC e-Licence learner renewal duplicate Dastak fee",
  evidence: "Pilot rewrite 2026-12-13; verified against dlims.punjab.gov.pk (crawled official portal, 2026-12-13) and Punjab Police DLIMS/FAQ pages; fee table from published DLIMS fee structure corroborated by multiple guides reading it Sep–Dec 2026 — see dlims-driving-licence.facts.md"
},
  {
    slug: "punjab-route-permit",
    path: "/institution/punjab-route-permit/",
    portal: "punjab",
    name: "Punjab Route Permit — Transport Department",
    shortName: "Punjab Route Permit",
    dept: "Transport & Mass Transit Department, Punjab (DRTA / Provincial Transport Authority)",
    category: "transport",
    mode: "B",
    officialUrl: "https://pdtg-transport.punjab.gov.pk/route-permit",
    officialLabel: "pdtg-transport.punjab.gov.pk",
    isNew: true,
    blurb:
      "Punjab route permit explained: who needs one, DRTA or PTA, documents, fitness certificate, online application, renewal fee Rs 650 and the Rs 300 late fee.",
    title: "Punjab Route Permit: Apply & Renew | MyBillPak",
    description:
      "Punjab route permit explained: who needs one, DRTA or PTA, documents, fitness certificate, online application, renewal fee Rs 650 and the Rs 300 late fee.",
    h1: "Punjab Route Permit for Buses, Taxis and Goods Vehicles",
    ctaLabel: "Apply for a route permit online (Punjab transport portal)",
    ctaNote:
      "You are leaving MyBillPak for the Punjab transport department's online route-permit portal. Confirm your DRTA or PTA office and current fee there before paying anything.",
    hideCtaUrl: true,
    ogImage: "/og-transport-vehicle.png",
    lastUpdated: "2026-12-13",
    dateLabel: "Last updated",
    faqHeading: "Punjab route permit questions operators ask",
    quickFacts: [
      { label: "Authority", value: "Transport & Mass Transit Department, Punjab — Provincial Transport Authority (PTA) and District Regional Transport Authorities (DRTA)" },
      { label: "Legal basis", value: "Section 44, Motor Vehicles Ordinance 1965" },
      { label: "Validity", value: "stage carriage 1 year · contract carriage 1 year · goods carrier 3 years" },
      { label: "Renewal", value: "apply one month before expiry; fee Rs 650; late fee Rs 300 per month or part" },
      { label: "Air-conditioned vehicles", value: "PTA Lahore · Others: DRTA office in the region" },
      { label: "Fitness", value: "VICS station in your district · UAN 042-111-678-711" },
    ],
    intro: [
      "A bus, a taxi, a rickshaw or a goods truck in Punjab carries two separate permissions: the driver's licence, which belongs to a person, and the route permit, which belongs to the vehicle's work. Without the second, the first does not save you at a checkpoint. This page explains which permit your vehicle needs, whether the district authority or Lahore issues it, the documents and fitness test behind it, and the renewal discipline that keeps the late fee away.",
    ],
    sections: [
      { type: "heading", level: 2, text: "Why the permit exists at all" },
      {
        type: "paragraph",
        text: "Section 44 of the Motor Vehicles Ordinance 1965 is blunt: no transport vehicle shall be used or driven without a permit issued by the Provincial or District Regional Transport Authority. The Transport Department's own FAQ puts it the same way — a route permit is necessary for every public service and goods vehicle under the Ordinance and the rules framed under it. The permit is what ties a specific vehicle to a category of work and, for stage carriages, to routes; it is also the lever the province uses to keep unfit or uninsured commercial vehicles off the road, because renewal forces the fitness and insurance questions to be asked again.",
      },
      {
        type: "svgFigure",
        svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 306\" width=\"360\" height=\"306\"><rect x=\"30\" y=\"8\" width=\"300\" height=\"56\" rx=\"14\" fill=\"#e0f2fe\" stroke=\"#0369a1\" stroke-width=\"1.5\"/><text x=\"180\" y=\"41\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#0c4a6e\">Stage carriage: 1 year</text><path d=\"M180 66 v16 m-6 -6 l6 7 l6 -7\" stroke=\"#0369a1\" stroke-width=\"2\" fill=\"none\"/><rect x=\"30\" y=\"86\" width=\"300\" height=\"56\" rx=\"14\" fill=\"#e0f2fe\" stroke=\"#0369a1\" stroke-width=\"1.5\"/><text x=\"180\" y=\"119\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#0c4a6e\">Contract carriage: 1 year</text><path d=\"M180 144 v16 m-6 -6 l6 7 l6 -7\" stroke=\"#0369a1\" stroke-width=\"2\" fill=\"none\"/><rect x=\"30\" y=\"164\" width=\"300\" height=\"56\" rx=\"14\" fill=\"#e0f2fe\" stroke=\"#0369a1\" stroke-width=\"1.5\"/><text x=\"180\" y=\"197\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#0c4a6e\">Goods carrier: 3 years</text><path d=\"M180 222 v16 m-6 -6 l6 7 l6 -7\" stroke=\"#0369a1\" stroke-width=\"2\" fill=\"none\"/><rect x=\"30\" y=\"242\" width=\"300\" height=\"56\" rx=\"14\" fill=\"#e0f2fe\" stroke=\"#0369a1\" stroke-width=\"1.5\"/><text x=\"180\" y=\"275\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#0c4a6e\">Renew 1 month before expiry</text></svg>",
        alt: "Route permit validity: stage carriage one year, contract carriage one year, goods carrier three years, with renewal applied for one month before expiry.",
        caption: "Punjab route permit validity by vehicle family — and the one-month renewal rule.",
        width: 360,
        height: 306,
      },
      { type: "heading", level: 2, text: "The three permit families and how long each lasts" },
      {
        type: "paragraph",
        text: "Punjab sorts route permits into three kinds. Stage carriage permits cover buses and wagons plying intercity and urban routes, and are granted for one year, renewable on expiry. Contract carriage permits cover motor cab taxis, rickshaws and motorcycle rickshaws, also for one year. Public and private carrier permits cover goods vehicles and run for three years before renewal. That difference in lifespan matters for budgeting and for diary-keeping: a goods operator renews a third as often as a bus operator, but faces a larger accumulated problem if the vehicle, its fitness or its paperwork has drifted in the meantime. Ride-hailing and app-based work has been pulled into the same permit framework by recent provincial amendment reporting; if you drive for an app, check the official portal for the latest position for your vehicle class rather than assuming a private-car registration is enough.",
      },
      { type: "heading", level: 2, text: "DRTA or PTA: picking the right office" },
      {
        type: "paragraph",
        text: "The department's rule is simple to state and often got wrong in practice. If your vehicle is air-conditioned, the route permit comes from the Punjab Provincial Transport Authority in Lahore. Every other vehicle applies to the District Regional Transport Authority office within its region. Filing at the wrong counter does not create a shortcut; it creates a file that travels. Online filing, described below, has softened this geography for the application itself, but the issuing authority behind your permit remains the same, and so does the office you will deal with when something needs correcting.",
      },
      { type: "heading", level: 2, text: "Documents the department asks for" },
      {
        type: "paragraph",
        text: "The Transport Department's published list is consistent across its pages: the prescribed application form, an affidavit, a copy of your CNIC, proof of ownership in the form of the registration book, proof that token tax is paid, proof of a valid fitness certificate, third-party risk insurance, and the route permit fee fixed by the government from time to time. Intercity stage carriage permits additionally require a passenger guarantee. Read that list as a chain, not a menu: an expired fitness certificate or unpaid token tax does not merely add a fine, it blocks the permit, because each document is evidence that a separate legal duty has been met. Assemble the chain in order — fitness, insurance, token tax — before starting the application, and the application itself becomes the easy part.",
      },
      { type: "heading", level: 2, text: "The fitness certificate behind the permit" },
      {
        type: "paragraph",
        text: "Under Section 39 of the Motor Vehicles Ordinance 1965 and the Motor Vehicle Rules 1969, public service vehicles registered and operating in Punjab — heavy duty, light duty and rickshaws — must hold a vehicle fitness certificate. Testing happens at the VICS station in your district; appointments are booked through the VICS customer service UAN 042-111-678-711 or the VICS website, and the district DRTA secretary's office can also point you right. For the inspection, bring the original registration book and vehicle documents, the driver's CNIC and licence, and the inspection fee; the vehicle should arrive unloaded, without fluid leaks or loose hanging parts, and long vehicles should detach cargo trailers. A vehicle that fails must be repaired and re-tested before any certificate issues — there is no conditional pass to carry into a permit application. Fitness fee and validity figures are published in the department's linked schedule rather than on the FAQ page itself, so check the official portal for the latest figure before budgeting.",
      },
      { type: "heading", level: 2, text: "Applying online, and what changed in late 2026" },
      {
        type: "paragraph",
        text: "Punjab has moved route permit applications online through its digital transport governance portal at pdtg-transport.punjab.gov.pk/route-permit, launched under the provincial Transport Vision 2030 and reported in November 2026. The flow is account-based: create an account or sign in, enter personal and vehicle details, upload the supporting documents and submit. Reporting on the launch describes online fee payment through generated challans or PSIDs, application tracking, and a downloadable digital permit carrying a QR code for verification. Treat the portal as the front door and the DRTA or PTA as the authority behind it: if the portal rejects a document or your vehicle class is unusual, the issuing office is still where the argument is settled. Category-wise permit fees beyond the renewal charge sit in a government fee notification the department links rather than prints, so check the official portal for the latest figure for your exact vehicle and route class before paying anyone.",
      },
      { type: "heading", level: 2, text: "Renewal: the one-month rule and the late fee" },
      {
        type: "paragraph",
        text: "Renewal is where operators most often pay for forgetfulness. The department's procedure page instructs owners to apply for renewal one month before the permit expires, with a fee of Rs 650 paid through any National Bank of Pakistan branch, over the counter through the GoPb Biller, or through alternative delivery channels of all banks. Miss the expiry and a late fee of Rs 300 per month, or part of a month, starts accumulating — so a permit renewed three months late carries Rs 900 of late fee on top of the renewal charge, for no benefit whatsoever. Put the expiry date in the same diary system you use for fitness and insurance, set the reminder a month out, and treat the three dates as one compliance cluster.",
      },
      { type: "heading", level: 2, text: "Transfer, duplicate and a permit that does not match the vehicle" },
      {
        type: "paragraph",
        text: "Vehicles change hands more often than permits are thought about. A permit issued against a vehicle and owner does not silently follow a sale; the new owner should have the record transferred through the issuing authority, and a lost permit should be replaced as a duplicate through the same office rather than photocopied and hoped over. Exact transfer and duplicate fees sit in the government fee schedule, so check the official portal for the latest figure and get a challan in the correct head instead of paying cash at a counter. The dangerous mismatch is subtler: a permit whose vehicle details, category or route no longer match how the vehicle actually works. That gap is what roadside enforcement looks for, and correcting it at the DRTA is cheaper than defending it.",
      },
      { type: "heading", level: 2, text: "Route permit, registration and licence: three papers, three jobs" },
      {
        type: "paragraph",
        text: "Registration proves the vehicle exists in the province's record and who owns it. The driving licence proves a person may drive a category of vehicle. The route permit authorises the vehicle to be used as transport — carrying passengers or goods for hire, on the terms the permit states. Holding any two without the third still leaves the operation unlawful, which is why a fully registered, well-driven taxi can still be impounded over a lapsed permit. When buying a commercial vehicle, verify all three separately; sellers naturally showcase whichever paper is in order.",
      },
      {
        type: "paragraph",
        text: "Watch for lookalike portals and agents selling \"guaranteed\" permits without fitness: type the portal address yourself, pay only against a challan or PSID generated in your application, and scan your issued permit's QR code once to confirm where it leads.",
      },
      { type: "heading", level: 2, text: "Roman Urdu mein mukhtasar rehnumai" },
      {
        type: "paragraph",
        text: "Punjab mein bus, taxi, rickshaw ya goods vehicle chalane ke liye route permit lazmi hai. Air-conditioned gaari ka permit Lahore se PTA deta hai, baqi gaariyon ka permit mutaliqa zila ki DRTA se milta hai. Darkhwast ke liye CNIC, registration book, token tax ki raseed, fitness certificate aur third-party insurance chahiye. Renewal expiry se aik maah pehle karwayein; fee Rs 650 hai aur dair par har maah Rs 300 late fee lagti hai. Ab darkhwast online bhi di ja sakti hai.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "More Punjab transport services" },
      {
        type: "richParagraph",
        segments: [
          { text: "Browse the " },
          { label: "Punjab portal hub", href: "/punjab-portal/" },
          { text: " for the full list of services, or compare these related guides:" },
        ],
      },
      {
        type: "links",
        items: [
          { label: "DLIMS Punjab driving licence", href: "/institution/dlims-driving-licence/" },
          { label: "e-Pay Punjab", href: "/institution/epay-punjab/" },
          { label: "Motorway Police (NHMP)", href: "/institution/nhmp-motorway-police/" },
          { label: "Maryam Ki Dastak", href: "/institution/maryam-ki-dastak/" },
        ],
      },
    ],
    sources: [
      { label: "Punjab Transport Department — route permit", href: "https://transport.punjab.gov.pk/node/55" },
      { label: "Punjab Transport Department — frequently asked questions", href: "https://transport.punjab.gov.pk/index.php/node/17" },
      { label: "Punjab Transport Department — route permit procedure", href: "https://transport.punjab.gov.pk/node/56" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    helpline: "042-111-678-711",
    faqs: [
      { q: "Who needs a route permit in Punjab?", a: "Every public service and goods vehicle, under Section 44 of the Motor Vehicles Ordinance 1965 — buses, wagons, taxis, rickshaws and goods carriers." },
      { q: "How long is a Punjab route permit valid?", a: "Stage carriage and contract carriage permits run one year; goods carrier permits run three years. All are renewable on expiry." },
      { q: "Where do I apply — DRTA or PTA?", a: "Air-conditioned vehicles go to the Provincial Transport Authority in Lahore; all others apply to the District Regional Transport Authority in their region, or online through the Punjab transport portal." },
      { q: "What documents are required?", a: "Application form, affidavit, CNIC copy, registration book, proof of token tax paid, valid fitness certificate, third-party risk insurance and the prescribed fee; intercity stage carriages also need a passenger guarantee." },
      { q: "What is the route permit renewal fee?", a: "Rs 650, payable at National Bank branches, over the counter through the GoPb Biller, or through banks' alternative delivery channels." },
      { q: "What is the late fee for renewal?", a: "Rs 300 per month or part of a month after expiry. Apply one month before expiry to avoid it entirely." },
      { q: "Where do I get the fitness certificate?", a: "At the VICS station in your district; book through UAN 042-111-678-711 or the VICS website. A failed vehicle must be repaired and re-tested." },
      { q: "Can I apply for a route permit online?", a: "Yes — Punjab's digital transport portal at pdtg-transport.punjab.gov.pk/route-permit accepts account-based applications with document upload, online payment and tracking, per the November 2026 launch." },
      { q: "What does a new permit cost for my vehicle class?", a: "Category fees sit in the government fee notification linked by the department. Check the official portal for the latest figure for your vehicle and route class." },
      { q: "Is a route permit the same as vehicle registration?", a: "No. Registration records ownership; the permit authorises commercial use. A commercial vehicle needs registration, a licensed driver and a valid permit together." },
      { q: "My permit is lost or the vehicle is sold. What then?", a: "Apply to the issuing DRTA or PTA for a duplicate or transfer rather than running on a photocopy; check the official portal for the latest fee figure." },
    ],
    related: ["epay-punjab", "dlims-driving-licence", "maryam-ki-dastak"],
    keywords: "Punjab route permit transport DRTA commercial vehicle",
    evidence: `${EVIDENCE}, Punjab Transport Dept / Route Permit row | Content pack + facts 2026-12-13: mybill-batch-2026-12-13/content/punjab-route-permit.md, facts/punjab-route-permit.facts.md (check-portal items worded as such; Last updated, not Last verified).`,
  },
  {
    slug: "e-khidmat-domicile",
    diagram: "domicile-receipt",
    path: "/institution/e-khidmat-domicile/",
    portal: "punjab",
    name: "e-Khidmat Markaz — Domicile Certificate",
    shortName: "e-Khidmat Domicile",
    dept: "e-Khidmat Markaz (PITB / District Administration)",
    category: "services",
    mode: "B",
    officialUrl: "https://ekhidmat.punjab.gov.pk",
    officialLabel: "ekhidmat.punjab.gov.pk",
    isNew: true,
    blurb: "Apply for a Punjab domicile through e-Khidmat: where to apply, documents to prepare, fee and delivery checks, tracking and common mistakes to avoid now.",
    title: "e-Khidmat Domicile Punjab: Apply, Documents and Fee",
    description: "Apply for a Punjab domicile through e-Khidmat: where to apply, documents to prepare, fee and delivery checks, tracking and common mistakes to avoid now.",
    h1: "e-Khidmat Domicile Punjab — How to Apply and What to Prepare",
    ctaLabel: "Start on the official e-Khidmat portal",
    ctaNote: "Leaving MyBillPak opens the Punjab e-Khidmat portal, where the current domicile service details and application route are published.",
    hideCtaUrl: true,
    ogImage: "/og-default.png",
    lastUpdated: "2026-12-17",
    dateLabel: "Last updated",
    faqHeading: "e-Khidmat domicile FAQs — applying in Punjab, documents, fee and tracking",
    quickFacts: [
      { label: "Service", value: "Punjab domicile certificate" },
      { label: "Official portal", value: "ekhidmat.punjab.gov.pk" },
      { label: "Fee", value: "Check the official portal" },
      { label: "Documents", value: "Check the official portal" },
      { label: "Delivery time", value: "Check the official portal" },
      { label: "Keep", value: "Application receipt and tracking detail" },
    ],
    intro: [
      "For a Punjab domicile through e-Khidmat, start at the official portal ekhidmat.punjab.gov.pk and read the current domicile service details there before you apply or pay. The portal was blocked by a firewall when read today, so this guide does not print a fee, document list or delivery time as fact. It explains how to prepare, what to confirm on the official service page, and how to avoid the mistakes that delay domicile applications.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What a domicile certificate is for" },
      {
        type: "paragraph",
        text: "A domicile certificate is the district-level residence document people are asked for in admissions, government jobs and other processes where provincial or district origin matters. The exact purpose in your case is set by the institution asking for it, so read that institution's requirement first: which district, whose domicile, and by what date it must be produced.",
      },
      {
        type: "paragraph",
        text: "That first check saves wasted effort. A student may need a domicile in a parent's district, an applicant may need their own, and a married applicant's case may be treated differently from a single applicant's. Check the official portal for the latest guidance on whose domicile applies in your situation, and do not assume a relative's certificate will be accepted in place of yours.",
      },
      {
        type: "paragraph",
        text: "Keep the deadline in view from the start. If an admission or job closing date is near, tell the receiving institution early if your certificate is still in process, and keep every receipt as proof that you applied in time.",
      },
      { type: "heading", level: 2, text: "Where and how to apply through e-Khidmat" },
      {
        type: "paragraph",
        text: "Begin on ekhidmat.punjab.gov.pk and open the domicile service information published there. Read the whole service detail before starting: eligibility, documents, fee, payment method, processing or delivery time, and how the certificate is handed over. Those details can change and can differ by route, so the live official page is the version to follow.",
      },
      {
        type: "paragraph",
        text: "Roman Urdu mein: fee aur documents pehle official portal par confirm karein, phir apply karein. Apply only through the route the official portal directs you to, whether that is an online application, a facilitation centre visit, or another Punjab government channel named there. Do not use a private website that promises a domicile for a higher fee; it cannot issue an official certificate.",
      },
      {
        type: "paragraph",
        text: "When you apply, enter names, parentage, address and district exactly as they appear in your identity and family documents. A spelling difference that looks small to you can look like a different person to a verifying office. Review the form slowly before submitting, and keep a copy of everything you submit.",
      },
      { type: "heading", level: 2, text: "Documents to prepare — and what to confirm" },
      {
        type: "paragraph",
        text: "Prepare your identity and family record documents, proof connected with your residence in the district, and photographs if the service page asks for them. The exact list was not readable on the official portal today, so check the official portal for the latest document list and take originals plus copies if you are directed to visit in person.",
      },
      {
        type: "paragraph",
        text: "Make clean, readable copies. Blurred scans, cropped corners and old photographs are a common cause of queries in certificate applications generally. If a document has an old address or a different spelling of a name, be ready to explain it with supporting record rather than hoping it will be ignored.",
      },
      {
        type: "paragraph",
        text: "For a minor or student applicant, also keep the parent or guardian documents the service page specifies. For a change, duplicate or correction case, expect the requirements to differ from a first-time application and confirm them separately on the official portal before paying any fee.",
      },
      { type: "heading", level: 2, text: "Fee, payment, tracking and delivery" },
      {
        type: "paragraph",
        text: "No domicile fee is printed on this page because no fee was confirmed on an official page read today. Check the official portal for the latest figure, the payment method it directs, and whether any affidavit, stamp or service charge is included or separate. Pay only the amount shown through the official route, and keep the payment receipt.",
      },
      {
        type: "paragraph",
        text: "After applying, keep the application or tracking detail safe and use the tracking method the official portal or your receipt directs. Note the date you applied and the delivery time stated at application, so you can follow up with facts rather than memory.",
      },
      {
        type: "paragraph",
        text: "If delivery is by collection, take the receipt and identity document specified. If it is by courier or another method, make sure the address and mobile number you gave are correct and reachable. Check the certificate on receipt: name, parentage, district and dates should be correct before you submit it anywhere.",
      },
      { type: "heading", level: 2, text: "Mistakes, troubleshooting and limitations" },
      {
        type: "paragraph",
        text: "The commonest delay is applying for the wrong district or in the wrong person's name. The second is a document mismatch: name spellings, addresses or family details that do not agree across documents. Resolve those before applying where you can, because correction after issue is usually slower than care before submission.",
      },
      {
        type: "paragraph",
        text: "If the e-Khidmat portal will not load, as it did not today, retry later from the official address and do not substitute a lookalike site. If you are directed to a centre, confirm its location and timings from official Punjab sources before travelling, and carry the documents and copies the service page lists.",
      },
      {
        type: "paragraph",
        text: "This guide cannot issue a domicile, confirm your eligibility, or quote today's fee and delivery time. Those are decided under the current Punjab service rules shown on the official portal and by the issuing office for your district.",
      },
      { type: "heading", level: 2, text: "After you receive the domicile" },
      {
        type: "paragraph",
        text: "Check every detail on the certificate as soon as you receive it. If anything is wrong, raise it immediately through the official route with your receipt, rather than submitting a faulty certificate and hoping the receiving institution will not notice.",
      },
      {
        type: "paragraph",
        text: "Keep a scanned copy and a photocopy with your admission or job file, and keep the original safe. Institutions often ask to see the original and keep a copy; handing over your only original without a record creates a new problem.",
      },
      {
        type: "paragraph",
        text: "No e-Khidmat helpline number was verified on an official page read today, so none is printed here. Use contact details taken only from ekhidmat.punjab.gov.pk or other official Punjab government pages, and browse the Punjab portal hub for related services such as ePay Punjab and land record.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official source listed in the SEO spec, read on 17 December 2026; the portal returned a firewall block today, so fee, documents and timings are left to the live service page. MyBillPak is an independent information site, not a government department; confirm the latest position on the official portal before acting.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "Related guides on MyBillPak" },
      {
        type: "paragraph",
        text: "Compare these related guides before you apply:",
      },
      {
        type: "links",
        items: [
          { label: "Punjab portal hub", href: "/punjab-portal/" },
          { label: "Board of Revenue Punjab", href: "/institution/board-of-revenue-punjab/" },
          { label: "ePay Punjab", href: "/institution/epay-punjab/" },
          { label: "PLRA land record fard", href: "/institution/plra-land-record-fard/" },
          { label: "e-Stamp paper Punjab", href: "/institution/e-stamp-paper-punjab/" },
          { label: "Maryam Ki Dastak", href: "/institution/maryam-ki-dastak/" },
        ],
      },
    ],
    sources: [
      { label: "e-Khidmat Punjab portal", href: "https://ekhidmat.punjab.gov.pk" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "Where do I apply for a Punjab domicile through e-Khidmat?", a: "Start at ekhidmat.punjab.gov.pk and follow the domicile service route published there." },
      { q: "What documents are needed for domicile?", a: "Check the official portal for the latest document list; prepare identity, family and residence documents as it directs." },
      { q: "What is the domicile fee in Punjab?", a: "No fee was verified today; check the official portal for the latest figure before paying." },
      { q: "How long does a domicile take?", a: "Check the official portal for the latest delivery or processing time for your route." },
      { q: "Whose domicile do I need for admission or a job?", a: "Follow the receiving institution's requirement and the official service guidance for your case." },
      { q: "How do I track my domicile application?", a: "Use the tracking detail on your receipt and the method the official portal directs." },
      { q: "What if the e-Khidmat site does not load?", a: "Retry later from the official address; do not use a lookalike private site." },
      { q: "What should I check on receiving the certificate?", a: "Name, parentage, district and dates; report any error immediately through the official route." },
      { q: "Can an agent get my domicile faster?", a: "Do not pay an agent promising an official certificate; apply only through the official route." },
      { q: "What is the e-Khidmat helpline?", a: "No helpline was verified today; use contact details from the official portal only." },
    ],
    related: ["board-of-revenue-punjab", "epay-punjab", "plra-land-record-fard", "e-stamp-paper-punjab"],
    keywords: "punjab domicile certificate apply, domicile documents punjab, domicile fee punjab, ekhidmat.punjab.gov.pk domicile, domicile tracking punjab, e khidmat domicile tracking, ekhidmat punjab, domicile tracking id, e-khidmat domicile punjab",
    evidence: "Content pack + facts 2026-12-17: mybill-batch-2026-12-17/content/e-khidmat-domicile.md, facts/e-khidmat-domicile.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
  },
  {
    slug: "maryam-ki-dastak",
    path: "/institution/maryam-ki-dastak/",
    portal: "punjab",
    name: "Maryam Ki Dastak — Doorstep Services",
    shortName: "Maryam Ki Dastak",
    dept: "PITB (launched June 2024, CM Maryam Nawaz)",
    category: "complaints",
    mode: "B",
    officialUrl: "https://dastak.punjab.gov.pk",
    officialLabel: "dastak.punjab.gov.pk",
    isNew: true,
    blurb:
      "430 Punjab government services at your doorstep — including driving licences and domicile — on the Dastak portal.",
    title: "Maryam Ki Dastak — Doorstep Services Punjab — MyBillPak",
    description:
      "Maryam Ki Dastak: 430 Punjab government services at your doorstep in 40 districts — register with mobile, CNIC and email on dastak.punjab.gov.pk.",
    intro: [
      "Maryam Ki Dastak is PITB's doorstep-service programme (launched June 2024), delivering government services to citizens' homes. As of 8 December 2026 it listed 430 services — 79 citizen services and 351 business services — across 40 districts, with helpline 1202.",
      "Dastak is now the overlap hub for several services on this portal: driving-licence applications and renewals moved there from DLIMS in September 2026, and domicile is a route there too. Registration needs a mobile number, CNIC, email and password; each service needs its own documents. The doorstep fee is Rs 950 plus a Rs 15 platform fee on top of the government fee (per guides). Dastak is not a cash or loan scheme. Note: Dastak KP (dastak.kp.gov.pk) is a different arms-licence service — do not confuse the two.",
      "Dastak's value is clearest for people who cannot easily travel to an office — the facilitator comes to the home instead. With 430 services listed across 40 districts as of 8 December 2026, the practical first step is finding your exact service in the list and reading its document requirements before registering, because each service asks for its own papers.",
      "On this portal, Dastak connects directly to DLIMS driving licence applications and renewals, the e-Khidmat domicile certificate, and eBiz Punjab building-plan help. The fee structure is worth stating plainly before you book: the government fee for the service, plus Rs 950 doorstep fee and Rs 15 platform fee. Before booking, read the chosen service's document list on the portal and keep the originals ready for the facilitator's visit, since a missing document is the usual reason a doorstep visit has to be repeated.",
    ],
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/0/0f/Houses_in_old_Lahore%2C_Pakistan.jpg",
      alt: "Houses in old Lahore, Pakistan",
      caption: "Houses in old Lahore, Pakistan. Photo: NoorFatimaSultanKhan, CC BY-SA 3.0, via Wikimedia Commons.",
      width: 900,
      height: 675,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Open dastak.punjab.gov.pk and register with your mobile number, CNIC, email and password.",
      "Choose the service you need from the 430 listed services.",
      "Upload the service-specific documents the portal asks for.",
      "Pay the government fee plus the doorstep fee (Rs 950) and the Rs 15 platform fee.",
      "A facilitator visits your doorstep to complete the service.",
    ],
    stepsUr: [
      "dastak.punjab.gov.pk kholein aur mobile number, CNIC, email aur password se register karein.",
      "430 services mein se apni darkar service muntakhib karein.",
      "Woh documents upload karein jo service mange.",
      "Government fee ke sath doorstep fee (Rs 950) aur Rs 15 platform fee ada karein.",
      "Facilitator aapke darwaze par aa kar service mukammal kare ga.",
    ],
    inputs: [
      "Register: mobile number, CNIC, email, password",
      "Per service: service-specific documents",
      "Doorstep fee Rs 950 + Rs 15 platform fee, on top of the government fee",
    ],
    warnings: [
      "Dastak is not a cash or loan scheme — anyone offering Dastak cash is running a scam.",
      "Dastak Punjab (dastak.punjab.gov.pk) is not Dastak KP (dastak.kp.gov.pk) — the KP service is a different arms-licence service.",
    ],
    helpline: "1202",
    faqs: [
      {
        q: "What is Maryam Ki Dastak?",
        a: "PITB's doorstep-service programme (launched June 2024) — 430 services (79 citizen + 351 business) across 40 districts, delivered to your home.",
      },
      {
        q: "How do I register on Dastak?",
        a: "On dastak.punjab.gov.pk with your mobile number, CNIC, email and password. Each service then needs its own documents.",
      },
      {
        q: "What does the doorstep service cost?",
        a: "The government fee for the service, plus a doorstep fee of Rs 950 and a Rs 15 platform fee (per guides).",
      },
      {
        q: "Can I apply for a driving licence on Dastak?",
        a: "Yes — new licence applications, renewals and duplicates moved to Dastak from DLIMS in September 2026. Licence verification and the e-License are still done on DLIMS, not on Dastak.",
      },
      {
        q: "Is Dastak a cash or loan scheme?",
        a: "No. Dastak is a government-services programme — anyone offering Dastak cash is running a scam.",
      },
    ],
    related: [
      "dlims-driving-licence",
      "e-khidmat-domicile",
      "ebiz-punjab-building-plan",
    ],
    keywords: "Maryam Ki Dastak doorstep services Punjab facilitator 1202",
    evidence: `${EVIDENCE}, Maryam Ki Dastak row`,
  },
  {
    slug: "ppsc-apply-merit-list",
    diagram: "psid-ppsc",
    path: "/institution/ppsc-apply-merit-list/",
    portal: "punjab",
    name: "PPSC — Apply Online & Merit Lists",
    shortName: "PPSC",
    dept: "Punjab Public Service Commission",
    category: "jobs",
    mode: "B",
    officialUrl: "https://ppsc.gop.pk",
    officialLabel: "ppsc.gop.pk",
    isNew: true,
    blurb: "Apply online for PPSC jobs and check the complete merit list by case number: PSID fee payment, revised lists and what recommendation status really means.",
    title: "PPSC Apply Online & Merit List: Complete Guide",
    description: "Apply online for PPSC jobs and check the complete merit list by case number: PSID fee payment, revised lists and what recommendation status really means.",
    h1: "PPSC Apply Online and Merit List — Application, PSID Fee and Final Recommendations",
    ctaLabel: "Apply on the official PPSC website",
    ctaNote: "Leaving MyBillPak opens the official Punjab Public Service Commission website, where Apply Online, advertisements and merit lists are handled by PPSC itself.",
    hideCtaUrl: true,
    ogImage: "/og-jobs-courses.png",
    lastUpdated: "2026-12-17",
    dateLabel: "Last updated",
    faqHeading: "PPSC apply online and merit list FAQs — PSID fee, case number and revised lists",
    quickFacts: [
      { label: "Commission", value: "Punjab Public Service Commission (PPSC)" },
      { label: "Apply", value: "Online application at ppsc.gop.pk" },
      { label: "Fee", value: "Deposit online after generating PSID, amount in advertisement" },
      { label: "Merit list", value: "Final recommendations complete merit list by case number" },
      { label: "Lists", value: "Revised merit lists replace earlier versions" },
      { label: "Warning", value: "Beware fraudulent websites and social media pages" },
    ],
    intro: [
      "PPSC apply online is done only at ppsc.gop.pk: read the advertisement and Important Instructions, fill the online application, generate your PSID and deposit the fee online, then submit before the closing date. After the written test and interview, the complete merit list is published on the PPSC Final Results Complete Merit List page, searchable by result date, case number and post. This guide joins both halves — applying correctly and reading your merit position without being misled.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What PPSC does — merit-based selection for Punjab posts" },
      {
        type: "paragraph",
        text: "The Punjab Public Service Commission states its mission as selecting and recommending suitable candidates through a merit-based, transparent and expeditious process to promote excellence, professionalism and competence in the Punjab Public Service, and rendering advice to Government. Departments send their posts to PPSC, PPSC advertises them in numbered advertisements, tests and interviews candidates, and recommends names in merit order.",
      },
      {
        type: "paragraph",
        text: "That recommending role matters when you read a result. PPSC merit list documents state that the list is issued for information only and that any entry in it does not confer any absolute right or claim for final selection. Appointment follows the department's process after recommendation, including document verification. A recommended status is therefore a major step, not an appointment letter, and a not recommended status in one case does not bar you from applying in the next advertisement.",
      },
      { type: "heading", level: 2, text: "Before you apply — advertisement, instructions and eligibility" },
      {
        type: "paragraph",
        text: "Start from the advertisement for your exact post, not from a job-page summary. The PPSC homepage facilitation desk links the documents candidates are expected to use: How to apply online, How to deposit fee online, How to pay rechecking fee, Important Instructions, Upcoming Jobs, Frequently Asked Questions and Notified Quotas Information. Read the Important Instructions together with your advertisement, because eligibility, age, qualification, domicile, quota and closing date are set post by post.",
      },
      {
        type: "paragraph",
        text: "Check yourself against every condition before paying any fee. PPSC warns candidates on its homepage not to wait for the last date and to apply now through the online system, and it separately warns candidates to beware of fraudulent websites and social media pages. Type ppsc.gop.pk yourself — note the gop.pk ending — and treat any page asking for payment outside the online application flow, or promising selection, as fraud. If you are not eligible for a post, a submitted application and a paid fee do not create eligibility.",
      },
      { type: "heading", level: 2, text: "How to apply online and deposit the PSID fee" },
      {
        type: "paragraph",
        text: "Open Apply Online on ppsc.gop.pk, select your post from the open advertisement, and complete the online application with details exactly as your documents show them. The fee is deposited online after generating a PSID inside the application process, following PPSC's fee-deposit guidance. No fee amount is printed here because the amount depends on the recruitment type and advertisement and the current instruction document was not readable in full today; check the official portal for the latest figure shown with your post before paying.",
      },
      {
        type: "paragraph",
        text: "Roman Urdu mein: apply sirf ppsc.gop.pk se karein aur fee sirf apnay PSID par jama karwayein, kisi agent ko paisay na dein. Paying the fee is not the same as submitting: return to the application, complete every section, submit, and save your application number and the submitted copy. Keep the PSID payment record with it. If a payment does not reflect, use the official fee guidance and PPSC contact routes from the website rather than paying a second time to a different account or person.",
      },
      { type: "heading", level: 2, text: "After applying — scrutiny, test, interview and results" },
      {
        type: "paragraph",
        text: "PPSC publishes results and eligibility or scrutiny criteria, news and highlights, and schedules on its website, and candidates are expected to keep checking ppsc.gop.pk for their case. Written test, interview schedule and call information for your post come through official PPSC channels; a forwarded message is only a prompt to check the website, never the authority itself.",
      },
      {
        type: "paragraph",
        text: "Keep original documents ready and consistent: CNIC, domicile, qualification certificates and any experience or departmental permission the advertisement requires. Scrutiny compares your application claims with documents, and a claim you cannot prove can remove you even after a good test score. If PPSC issues a notice about your case — a revised schedule, a centre-change policy or an eligibility list — the notice on the official website governs, so read it in full rather than relying on a screenshot summary.",
      },
      { type: "heading", level: 2, text: "Checking the PPSC complete merit list by case number" },
      {
        type: "paragraph",
        text: "Open the Final Results Complete Merit List page on ppsc.gop.pk. Lists are arranged with result date, case number and post title, newest first in the page copy read today, and revised lists are marked as Revised with a number, such as a first or third revised merit list for the same case. Find your case number first, then confirm the post title and department match your application, because the same post name in another department is a different case.",
      },
      {
        type: "paragraph",
        text: "Open the newest version for your case. A revised merit list replaces the earlier list for that case, so a position quoted from an older PDF may no longer stand. Inside the list, search your name or application number and read your merit number, quota and status together: recommended candidates are listed in merit order, followed by candidates who could not come in the orbit of selection and candidates who could not qualify the interview, as the list format shows. Download and save the PDF for your record, with its result date.",
      },
      { type: "heading", level: 2, text: "Mistakes, troubleshooting and limitations" },
      {
        type: "paragraph",
        text: "PPSC merit lists carry their own correction warning: if an error or omission is detected in eligibility, result or merit list at any stage, the mistake will be corrected and the merit list withdrawn by the Commission for review. That is why revised lists exist and why you should always quote the latest version. It also means a screenshot of an old list, however widely shared, proves nothing about your current position.",
      },
      {
        type: "paragraph",
        text: "Common application failures are leaving submission to the closing day, paying a fee without completing submission, entering marks or dates that differ from documents, and applying for a post whose qualification or domicile condition was never met. No PPSC helpline number was verified on an official page read today, so none is printed here; use the Contact Details route on ppsc.gop.pk. If your name is missing from a list you expected, first re-check the case number, post and newest revision, then use the official contact route with your application number — not a social media page using the PPSC name.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official sources listed in the SEO spec, read on 17 December 2026. MyBillPak is an independent information site, not a government department; advertisements, fees and merit lists change, so confirm the latest position on the official portal before acting.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "Related guides on MyBillPak" },
      {
        type: "paragraph",
        text: "Compare these related guides before you apply:",
      },
      {
        type: "links",
        items: [
          { label: "Punjab portal hub", href: "/punjab-portal/" },
          { label: "SPSC jobs", href: "/institution/spsc-jobs/" },
          { label: "KPPSC jobs", href: "/institution/kppsc-jobs/" },
          { label: "SED Punjab SIS", href: "/institution/sed-punjab-sis/" },
          { label: "Honhaar Scholarship", href: "/institution/honhaar-scholarship/" },
          { label: "ePay Punjab", href: "/institution/epay-punjab/" },
        ],
      },
    ],
    sources: [
      { label: "PPSC home", href: "https://ppsc.gop.pk" },
      { label: "PPSC Final Results Complete Merit List", href: "https://www.ppsc.gop.pk/FinalResultMeritList.aspx" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "Where do I apply online for PPSC jobs?", a: "Only at ppsc.gop.pk through Apply Online, after reading your advertisement and the Important Instructions." },
      { q: "How is the PPSC fee paid?", a: "Online after generating a PSID inside the application process, following PPSC fee-deposit guidance; check the official portal for the amount shown with your post." },
      { q: "Does paying the PSID fee submit my application?", a: "No. Complete every section, submit the application, and save your application number and payment record." },
      { q: "Where do I check the PPSC merit list?", a: "On the Final Results Complete Merit List page at ppsc.gop.pk, arranged by result date, case number and post." },
      { q: "What does a revised merit list mean?", a: "It replaces the earlier list for that case, so always read the newest revision and its result date." },
      { q: "What does recommended status mean in a PPSC merit list?", a: "You are recommended in merit order, but PPSC states the list is for information only and does not itself confer an absolute right to final selection." },
      { q: "What is not recommended or could not come in the orbit of selection?", a: "Your merit position fell below the number of candidates recommended for the available posts in that case." },
      { q: "Can a PPSC merit list be withdrawn or corrected?", a: "Yes. PPSC states errors in eligibility, result or merit list will be corrected and the list withdrawn for review." },
      { q: "How do I avoid fake PPSC pages?", a: "Type ppsc.gop.pk yourself, note the gop.pk ending, and never pay outside the online application PSID flow; PPSC warns against fraudulent websites and social media pages." },
      { q: "What is the PPSC helpline?", a: "No helpline was verified on an official page today; use the Contact Details route on ppsc.gop.pk with your application number." },
    ],
    related: ["spsc-jobs", "kppsc-jobs", "sed-punjab-sis", "honhaar-scholarship"],
    keywords: "punjab public service commission jobs, ppsc complete merit list case number, ppsc final recommendations, ppsc psid fee deposit online, ppsc important instructions candidates, ppsc apply online merit list",
    evidence: "Content pack + facts 2026-12-17: mybill-batch-2026-12-17/content/ppsc-apply-merit-list.md, facts/ppsc-apply-merit-list.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
  },
  {
    slug: "bise-lahore-result",
    diagram: "roll-bise-lahore",
    path: "/institution/bise-lahore-result/",
    portal: "punjab",
    name: "BISE Lahore — Result Check",
    shortName: "BISE Lahore",
    dept: "Board of Intermediate & Secondary Education, Lahore",
    category: "boards",
    mode: "B",
    officialUrl: "https://biselahore.com",
    officialLabel: "biselahore.com",
    isNew: true,
    blurb:
      "Check the BISE Lahore Matric and Inter result by roll number on the board's own website — gazette, result card, rechecking and private-candidate routes explained.",
    title: "BISE Lahore Result — Check by Roll Number & Gazette",
    description:
      "BISE Lahore result check by roll number for Matric and Inter: gazette, online result card, 15-day rechecking window and private-candidate route explained.",
    h1: "BISE Lahore Result — Matric & Inter Check by Roll Number",
    ctaLabel: "Check your result on biselahore.com",
    ctaNote:
      "You are leaving MyBillPak and opening the board's own official website in a new tab. MyBillPak does not publish or change results.",
    hideCtaUrl: true,
    ogImage: "/og-board-results.png",
    lastUpdated: "2026-12-13",
    dateLabel: "Last updated",
    faqHeading: "BISE Lahore result questions parents and students ask",
    quickFacts: [
      { label: "Board", value: "Board of Intermediate & Secondary Education, Lahore" },
      { label: "Districts covered", value: "Lahore, Kasur, Sheikhupura, Nankana Sahib" },
      { label: "Exams", value: "Matric (SSC 9th & 10th) and Inter (HSSC 11th & 12th)" },
      { label: "Check with", value: "Roll number from your slip, on biselahore.com" },
      { label: "Rechecking window", value: "Online within 15 days of the result" },
      { label: "Board phone", value: "+92 42 99200192-197" },
    ],
    governmentService: {
      serviceType: "Matric and Intermediate examination results",
      areaServed: "Lahore, Kasur, Sheikhupura and Nankana Sahib districts, Punjab",
      providerUrl: "https://biselahore.com",
    },
    intro: [
      "The BISE Lahore result covers Matric and Intermediate candidates from four districts — Lahore, Kasur, Sheikhupura and Nankana Sahib. This page explains how to check marks by roll number on the board's official website, how the gazette and online result card differ, and what to do next if a paper needs rechecking or you appeared as a private candidate.",
    ],
    sections: [
      {
        type: "heading",
        level: 2,
        text: "BISE Lahore Result by roll number: start with your district and session",
      },
      {
        type: "paragraph",
        text: "BISE Lahore is the examining board for Lahore division's four districts: Lahore, Kasur, Sheikhupura and Nankana Sahib. If your school or college is in one of these districts, your Matric (SSC Part-I and Part-II) and Inter (HSSC Part-I and Part-II) results are declared by this board. A student in Okara, Gujranwala or Faisalabad belongs to a different Punjab board, and a Lahore roll number will not work on that board's portal — the board named on your roll number slip is always the one to check.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Open biselahore.com and follow the result link for your examination.",
          "Select the level and part — for example SSC Part-II (10th) or HSSC Part-I (11th) — and the correct annual: First Annual or Second Annual.",
          "Type the roll number exactly as printed on the slip for that attempt, complete any captcha shown, and submit.",
          "Match the name and father's name on screen with your slip before trusting the marks, then save or print the page for your record.",
        ],
      },
      {
        type: "paragraph",
        text: "The session choice causes most failed searches. First Annual and Second Annual examinations have separate roll numbers, so a Second Annual candidate who types the First Annual roll number will see either no record or an old result. Keep the slip for the attempt you actually sat in front of you, and re-check the part (9th versus 10th, 11th versus 12th) if the portal returns nothing.",
      },
      {
        type: "heading",
        level: 2,
        text: "Result gazette, online result card and DMC — which one counts?",
      },
      {
        type: "paragraph",
        text: "On result day the board publishes three views of the same record, and they do not carry equal weight. The board's own gazette preamble states that the Result Gazette is issued as a notice only, errors and omissions excepted, and that an entry in it does not by itself confer any right to a certificate. The online result card, by contrast, shows your paper-wise marks and essential information, and the board makes it available on its website for both private and regular candidates when the result is declared.",
      },
      {
        type: "table",
        headers: ["Document", "What it shows", "What it is for"],
        rows: [
          [
            "Online result (roll number search)",
            "Your marks and pass/fail status for that session",
            "Fastest check on result day; save a copy",
          ],
          [
            "Result Gazette (PDF)",
            "Every candidate's result, searchable by roll number",
            "Checking a whole class or school; notice only, not a certificate",
          ],
          [
            "Online result card",
            "Paper-wise marks for private and regular candidates",
            "Your detailed record until the printed card/DMC is issued",
          ],
          [
            "Printed result card / DMC and certificate",
            "Board-issued record through your institution or the board",
            "Admissions and jobs — keep the original safe",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "If the gazette and your online result card ever disagree, treat the result card as the record to query with the board, not the gazette line. For Inter Part-I, the gazette also explains the pass rule it applies: 33% or above in a subject earns the marks shown, while a subject below 33% is shown by abbreviation and may be re-appeared with Part-II, after which the final subject result is decided on Part-I and Part-II marks together (Islamic Education, held only in Part-I, is the exception).",
      },
      {
        type: "heading",
        level: 2,
        text: "Private candidates: admission, slip and result route",
      },
      {
        type: "paragraph",
        text: "Private candidates — students not enrolled in an affiliated school or college — deal with the board directly at every stage, while regular students are handled through their institution. Admission forms for private candidates are submitted through the private-candidate portal linked from the board's current admission notice on biselahore.com; regular students' forms go through their school or college. Always start from the latest notice in the board's Notifications section, because portal links and fee slabs change with each session and old links from previous years may point to a closed form.",
      },
      {
        type: "list",
        items: [
          "Admission: follow the private-candidate link in the current admission schedule notice; keep the paid challan and form copy.",
          "Roll number slip: private candidates download the slip from the board's online systems; regular students collect theirs from their school or college office.",
          "Result: the same roll number search and online result card as regular candidates — the gazette preamble confirms result cards are published online for private and regular candidates alike.",
          "Date sheet: published in the board's Notifications archive; your slip shows your centre and group, so check both against the date sheet.",
        ],
      },
      {
        type: "paragraph",
        text: "Do not wait for a slip or result card by post when the board has published it online. Visit the board office only if the online record is missing or wrong, taking your form copy, challan and CNIC or B-Form.",
      },
      {
        type: "heading",
        level: 2,
        text: "Paper rechecking: the 15-day window",
      },
      {
        type: "paragraph",
        text: "If you believe a paper's marks were added or transferred wrongly, the board allows re-checking applications online through its website within 15 days of the declaration of the result. That deadline is printed in the result gazette itself, so count it from the declaration date of your own result — not from the day you first saw your marks. Applications after the window are not entertained, and the fee is the amount shown on the online form or challan for that session; confirm it there before paying, as fee figures quoted on unofficial websites vary and go out of date.",
      },
      {
        type: "list",
        items: [
          "Apply online on biselahore.com within 15 days of your result's declaration.",
          "Select only the paper(s) you genuinely suspect — rechecking is charged per subject.",
          "Keep the challan receipt and the mobile number and email you gave on the form active for the board's reply.",
          "Do not let rechecking delay your next admission or Second Annual form; the two processes run on separate schedules.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Rechecking verifies counting and transfer of marks; it is not a promise that answers will be re-marked or that marks will rise. Anyone outside the board offering to 'increase marks' for money is committing fraud — report it instead of paying.",
      },
      {
        type: "heading",
        level: 2,
        text: "Wrong name, missing result or a failed subject — what next?",
      },
      {
        type: "list",
        items: [
          "No record found: re-check the part, the annual (First/Second) and every digit of the roll number; then try the gazette PDF search for your roll number.",
          "Name or father's name spelling wrong: the board's Downloads section carries correction forms (name, father name, date of birth, subject and migration among them), and its E-Correction service lets you track an application by tracking ID.",
          "Failed or below 33% in a subject: watch the Notifications archive for the Second Annual admission schedule for your level and apply within its fee slabs.",
          "Result-day website slow: wait and retry on biselahore.com, or download the gazette PDF and search it offline — do not enter your roll number on lookalike result sites.",
          "Still stuck: call the board on +92 42 99200192-197, or lodge a complaint through the board's complaints page by phone, email or its online portal.",
        ],
      },
      {
        type: "paragraph",
        text: "Fake result websites copy the board's name each season and harvest roll numbers, phone numbers and payment for a 'detailed marksheet' the board publishes free. Use only biselahore.com and its subdomains, typed by you. Checking never requires a fee, OTP or CNIC.",
      },
      {
        type: "heading",
        level: 2,
        text: "Roman Urdu: walidain aur talib ilmon ke liye",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "BISE Lahore ka result sirf Lahore, Kasur, Sheikhupura aur Nankana Sahib ke talib ilmon ka hota hai — apni roll number slip par likha board hi check karein.",
          "biselahore.com kholein, apna class (9th, 10th, 11th ya 12th) aur First Annual ya Second Annual durust muntakhib karein.",
          "Usi imtihan ki slip wala roll number likhein — purani slip ka number kaam nahi karega.",
          "Result card online mil jata hai; gazette sirf notice hai, certificate nahi.",
          "Paper rechecking ke liye result ke elan ke 15 din ke andar board ki website par online darkhwast dein.",
          "Kisi ghair-rasmi website ko roll number, CNIC ya fees na dein — result check karna bilkul muft hai.",
          "Masla ho to board ko +92 42 99200192-197 par call karein.",
        ],
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "Other Punjab boards and next steps" },
      {
        type: "richParagraph",
        segments: [
          { text: "All Punjab board and citizen services are grouped on the " },
          { label: "Punjab Portal hub", href: "/punjab-portal/" },
          {
            text: ". If your district falls under a neighbouring board, or you are moving from Matric toward a diploma or scholarship, start here:",
          },
        ],
      },
      {
        type: "links",
        items: [
          {
            label: "BISE Faisalabad result — check by roll number and gazette",
            href: "/institution/bise-faisalabad-result/",
          },
          {
            label: "BISE Gujranwala result — Matric and Inter roll number check",
            href: "/institution/bise-gujranwala-result/",
          },
          {
            label: "BISE Rawalpindi result — gazette and result card guide",
            href: "/institution/bise-rawalpindi-result/",
          },
          {
            label: "PBTE result — DAE and technical diploma results in Punjab",
            href: "/institution/pbte-result/",
          },
          {
            label: "Honhaar Scholarship — Punjab merit scholarship after Matric/Inter",
            href: "/institution/honhaar-scholarship/",
          },
          {
            label: "LESCO bill check — Lahore electricity bill by reference number",
            href: "/lesco-bill/",
          },
        ],
      },
    ],
    sources: [
      { label: "BISE Lahore — About the Board (jurisdiction)", href: "https://www.biselahore.com/about" },
      {
        label: "BISE Lahore Result Gazette preamble, Inter Part-I First Annual 2026 (gazette notice, result cards, 15-day rechecking)",
        href: "https://data.biselahore.com/dt/downloads/Preambles/HSSC/11th/2026_11th.pdf",
      },
      { label: "BISE Lahore — Notifications (date sheets, admission schedules)", href: "https://www.biselahore.com/notifications" },
      { label: "BISE Lahore — Downloads (correction and migration forms)", href: "https://www.biselahore.com/downloads" },
      { label: "BISE Lahore — Complaints (phone and online portal)", href: "https://biselahore.com/complaints" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    helpline: "+92 42 99200192-197",
    faqs: [
      {
        q: "Which districts does the BISE Lahore result cover?",
        a: "Lahore, Kasur, Sheikhupura and Nankana Sahib. The board states its current jurisdiction is confined to these four districts; students elsewhere in Punjab belong to their own divisional board.",
      },
      {
        q: "How do I check my BISE Lahore Matric or Inter result?",
        a: "Open biselahore.com, follow the result link, select your part (9th, 10th, 11th or 12th) and the correct First or Second Annual session, then enter the roll number from that attempt's slip.",
      },
      {
        q: "Why does my roll number show no result?",
        a: "Usually the wrong session or part is selected, or an old First Annual roll number is being used for a Second Annual result. Each attempt has its own roll number — use the slip for the exam you sat.",
      },
      {
        q: "Is the result gazette the official proof of my marks?",
        a: "No. The board's gazette preamble says the gazette is a notice only, errors and omissions excepted, and does not itself confer a right to a certificate. Your online result card and later the printed card/DMC are the records that count.",
      },
      {
        q: "Where do private candidates get their result card?",
        a: "Online on the board's website, the same as regular candidates — the gazette confirms result cards with paper-wise marks are published online for private and regular candidates when the result is declared.",
      },
      {
        q: "How long do I have to apply for paper rechecking?",
        a: "Within 15 days of the declaration of your result, online through the board's website, as printed in the result gazette. The fee is the amount shown on the form or challan for that session.",
      },
      {
        q: "What does below 33% in an Inter Part-I subject mean?",
        a: "The subject is shown by abbreviation in the gazette. You may re-appear in it with Part-II; otherwise the final subject result is decided on Part-I and Part-II marks together, except Islamic Education which is held only in Part-I.",
      },
      {
        q: "My name is spelled wrong on the result. How is it corrected?",
        a: "Use the board's correction forms from its Downloads section (name, father name, date of birth and subject corrections are listed there) and track the application through the board's E-Correction service with its tracking ID.",
      },
      {
        q: "How do private candidates apply for admission and get a roll number slip?",
        a: "Through the private-candidate portal linked from the current admission notice on biselahore.com, and the slip is downloaded from the board's online systems. Regular students apply and collect slips through their school or college.",
      },
      {
        q: "Is there a fee to check the BISE Lahore result online?",
        a: "No. Checking by roll number, the gazette PDF and the online result card are free on biselahore.com. Any site charging for your result, or asking for an OTP or CNIC, is not the board.",
      },
    ],
    related: [
      "bise-faisalabad-result",
      "bise-gujranwala-result",
      "bise-rawalpindi-result",
      "pbte-result",
    ],
    keywords:
      "bise lahore result matric inter roll number gazette result card rechecking private candidate",
    evidence:
      "Pilot rewrite 2026-12-13; verified against biselahore.com/about, complaints, notifications, downloads and the Inter Part-I First Annual 2026 gazette preamble on data.biselahore.com (crawled official copies). SMS result code unconfirmed on official site — omitted.",
  },
  {
    slug: "bise-rawalpindi-result",
    diagram: "roll-bise-rawalpindi",
    path: "/institution/bise-rawalpindi-result/",
    portal: "punjab",
    name: "BISE Rawalpindi — Result Check",
    shortName: "BISE Rawalpindi",
    dept: "Board of Intermediate & Secondary Education, Rawalpindi",
    category: "boards",
    mode: "B",
    officialUrl: "https://biserawalpindi.edu.pk",
    officialLabel: "biserawalpindi.edu.pk",
    isNew: true,
    blurb:
      "Check BISE Rawalpindi Matric and Inter results by roll number — or by SMS to 800296 — on the official board website.",
    title: "BISE Rawalpindi Result Check by Roll Number — MyBillPak",
    description:
      "BISE Rawalpindi result: enter your roll number on biserawalpindi.edu.pk, or SMS the roll number to 800296.",
    intro: [
      "The Board of Intermediate & Secondary Education, Rawalpindi publishes Matric and Intermediate results on biserawalpindi.edu.pk. Check with your roll number (and captcha where the form asks for it), selecting the exam and session — the same pattern as the other Punjab boards.",
      "You can also check by SMS: send your roll number to 800296.",
      "For a Rawalpindi board student, result day usually means a phone, a roll number slip, and a family waiting for the marks. The official route is biserawalpindi.edu.pk: open the result section, select the exam and session, enter the roll number and the captcha where the form asks for it, and submit. Choosing the session first is the small step that prevents the most common failure — a correct roll number searched against the wrong exam.",
      "Keep the roll number slip beside you while you type. Roll numbers are long, one wrong digit produces either no result or somebody else's, and result-day nerves make transcription errors easy. When the result appears, read the name and roll number at the top before reading the marks, and save a screenshot or print for school or college paperwork that may ask for it later.",
      "If the website will not load under result-day traffic, the board's SMS route is the fallback: send the roll number to 800296. Use only biserawalpindi.edu.pk for the web check — unofficial result sites copy board names to collect traffic, and a result shown anywhere else is not the board's result. Neighbouring Punjab boards on this portal include BISE Lahore, BISE Gujranwala and BISE Sargodha, each with its own official site and SMS code, so a student who has moved boards should check the board that actually conducted the exam. Students who sat the exam as private candidates should be extra careful to use the roll number issued for that attempt, since there is no school office keeping a copy for them. Writing the roll number down in more than one place before result day is a small precaution that prevents a stressful search when the result is announced.",
    ],
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/b/ba/Old_building_of_raja_bazaar_Rawalpindi.jpg",
      alt: "An old building in Raja Bazaar, Rawalpindi",
      caption: "An old building in Raja Bazaar, Rawalpindi. Photo: Fahads1982, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 1200,
      variant: "card",
      after: 2,
    },
    stepsEn: [
      "Open the official BISE Rawalpindi website at biserawalpindi.edu.pk.",
      "On biserawalpindi.edu.pk, go to the result section and select the exam and session.",
      "Enter your BISE Rawalpindi roll number and the captcha, then submit to see your result.",
      "Alternatively, send your roll number by SMS to 800296.",
    ],
    stepsUr: [
      "Official BISE Rawalpindi website biserawalpindi.edu.pk kholein.",
      "BISE Rawalpindi ki website par result section mein exam aur session muntakhib karein.",
      "Apna BISE Rawalpindi roll number aur captcha darj karke submit karein — natija nazar aaye ga.",
      "Muthbadil ke tor par apna roll number SMS karke 800296 par bhej dein.",
    ],
    inputs: [
      "BISE Rawalpindi roll number, plus captcha (select exam and session)",
      "SMS: roll number to 800296",
    ],
    warnings: [
      "Only use biserawalpindi.edu.pk. Any other result website claiming BISE Rawalpindi results is not the board.",
    ],
    faqs: [
      {
        q: "How do I check my BISE Rawalpindi result?",
        a: "On biserawalpindi.edu.pk: select the exam and session, enter your roll number and the captcha, and submit. Or SMS your roll number to 800296.",
      },
      {
        q: "Can I check my BISE Rawalpindi result by SMS?",
        a: "Yes — send your roll number by SMS to 800296.",
      },
      {
        q: "Which BISE Rawalpindi roll number do I use?",
        a: "Use the roll number printed on your BISE Rawalpindi roll number slip for the exam and session you sat.",
      },
      {
        q: "Where do I check a Lahore result instead of a Rawalpindi one?",
        a: "On the BISE Lahore page on this portal — BISE Rawalpindi and BISE Lahore each have their own website and result portal.",
      },
      {
        q: "What if my BISE Rawalpindi roll number shows no result?",
        a: "Check the roll number and the exam/session selection again, then try the SMS route to 800296. If it still shows nothing, contact the BISE Rawalpindi office through biserawalpindi.edu.pk.",
      },
    ],
    related: [
      "bise-lahore-result",
      "bise-gujranwala-result",
      "bise-sargodha-result",
    ],
    keywords: "BISE Rawalpindi result roll number 800296 matric inter",
    evidence: `${EVIDENCE}, BISE Rawalpindi row`,
  },
  {
    slug: "bise-multan-result",
    diagram: "roll-bise-multan",
    path: "/institution/bise-multan-result/",
    portal: "punjab",
    name: "BISE Multan — Result Check",
    shortName: "BISE Multan",
    dept: "Board of Intermediate & Secondary Education, Multan",
    category: "boards",
    mode: "B",
    officialUrl: "https://bisemultan.edu.pk",
    officialLabel: "bisemultan.edu.pk",
    isNew: true,
    blurb:
      "Check BISE Multan Matric and Inter results by roll number — or by SMS to 800293 — on the official board website.",
    title: "BISE Multan Result Check by Roll Number — MyBillPak",
    description:
      "BISE Multan result: enter your roll number on bisemultan.edu.pk, or SMS the roll number to 800293. Main domain only — subdomains differ.",
    intro: [
      "The Board of Intermediate & Secondary Education, Multan publishes Matric and Intermediate results on bisemultan.edu.pk. On bisemultan.edu.pk, check with your roll number — and the captcha where the form asks for it — after selecting the exam and session.",
      "You can also check by SMS: send your roll number to 800293. This page links only the main board domain: the result subdomain is cited two ways in published sources (results.bisemultan.edu.pk and web.bisemultan.edu.pk), so no subdomain is linked until a live check confirms it — use the result link on the board's own website.",
      "Multan board students should start from the main domain, bisemultan.edu.pk, and follow the result link on the board's own website. That advice is deliberate: published sources cite the result subdomain two ways — results.bisemultan.edu.pk and web.bisemultan.edu.pk — so this page links only the verified main domain rather than guessing which subdomain is correct. A link reached from the board's homepage is the board's own route, whatever subdomain it opens.",
      "On the result form, select the exam and session, then enter the roll number and the captcha where asked. Have the roll number slip in hand and type the number exactly as printed; a single wrong digit is the usual reason a Multan result search returns nothing. When the marks appear, confirm the name and roll number shown are yours before saving a screenshot or print for later admission or job paperwork.",
      "The SMS alternative avoids website traffic altogether: send the roll number to 800293. It suits students checking from areas with weak internet as well as anyone whose browser keeps timing out on result day. Related southern Punjab boards on this portal are BISE Bahawalpur, BISE DG Khan and BISE Sahiwal — each board publishes only its own Matric and Intermediate results, so check the board named on your roll number slip, not the nearest city.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Multan_Fort.jpg/960px-Multan_Fort.jpg",
      alt: "Multan Fort, with the tomb of Shah Rukn-e-Alam in view",
      caption: "Multan Fort \u2014 the city whose board results BISE Multan publishes. Photo: Junaidahmadj, CC BY-SA 3.0, via Wikimedia Commons.",
      width: 900,
      height: 600,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Open the official BISE Multan website at bisemultan.edu.pk.",
      "Go to the result section on bisemultan.edu.pk and select the exam and session.",
      "Enter your BISE Multan roll number and the captcha, then submit to see your result.",
      "Alternatively, send your roll number by SMS to 800293.",
    ],
    stepsUr: [
      "Official BISE Multan website bisemultan.edu.pk kholein.",
      "bisemultan.edu.pk par result section mein exam aur session muntakhib karein.",
      "Apna BISE Multan roll number aur captcha darj karke submit karein — natija nazar aaye ga.",
      "Muthbadil ke tor par apna roll number SMS karke 800293 par bhej dein.",
    ],
    inputs: [
      "BISE Multan roll number, plus captcha (select exam and session)",
      "SMS: roll number to 800293",
    ],
    warnings: [
      "This page links only the main domain bisemultan.edu.pk — the result subdomain is cited two ways in published sources, so use the result link on the board's own website.",
    ],
    faqs: [
      {
        q: "How do I check my BISE Multan result?",
        a: "On bisemultan.edu.pk: use the result link on the board's own website, select the exam and session, enter your roll number and the captcha, and submit. Or SMS your roll number to 800293.",
      },
      {
        q: "Can I check my BISE Multan result by SMS?",
        a: "Yes — send your roll number by SMS to 800293.",
      },
      {
        q: "Why is there no direct BISE Multan result-subdomain link here?",
        a: "The result subdomain is cited two ways in published sources (results.bisemultan.edu.pk and web.bisemultan.edu.pk). This page links only the main domain until a live check confirms the subdomain.",
      },
      {
        q: "Which BISE Multan roll number do I use?",
        a: "Use the roll number printed on your BISE Multan roll number slip for the exam and session you sat.",
      },
      {
        q: "What if my BISE Multan roll number shows no result?",
        a: "Check the roll number and the exam/session selection again, then try the SMS route to 800293. If it still shows nothing, contact the BISE Multan office through bisemultan.edu.pk.",
      },
    ],
    related: [
      "bise-bahawalpur-result",
      "bise-dg-khan-result",
      "bise-sahiwal-result",
    ],
    keywords: "BISE Multan result roll number 800293 matric inter",
    evidence: `${EVIDENCE}, BISE Multan row`,
  },
  {
    slug: "bise-faisalabad-result",
    diagram: "roll-bise-faisalabad",
    path: "/institution/bise-faisalabad-result/",
    portal: "punjab",
    name: "BISE Faisalabad — Result Check",
    shortName: "BISE Faisalabad",
    dept: "Board of Intermediate & Secondary Education, Faisalabad",
    category: "boards",
    mode: "B",
    officialUrl: "https://bisefsd.edu.pk",
    officialLabel: "bisefsd.edu.pk",
    isNew: true,
    blurb:
      "Check BISE Faisalabad Matric and Inter results by roll number — or by SMS to 800240 — on the official board website.",
    title: "BISE Faisalabad Result Check by Roll Number — MyBillPak",
    description:
      "BISE Faisalabad result: enter your roll number on bisefsd.edu.pk, or SMS the roll number to 800240.",
    intro: [
      "The Board of Intermediate & Secondary Education, Faisalabad publishes Matric and Intermediate results on bisefsd.edu.pk. On bisefsd.edu.pk, check with your roll number — and the captcha where the form asks for it — after selecting the exam and session.",
      "You can also check by SMS: send your roll number to 800240.",
      "Faisalabad's board works under a shortened domain that students sometimes mistype: bisefsd.edu.pk. Bookmarking or carefully typing that exact address matters, because lookalike result sites trade on students searching in a hurry on result day. From the board site, open the result section, select the exam and session, enter the roll number and captcha, and submit to see the Matric or Intermediate result.",
      "Most failed Faisalabad searches are session mistakes, not board mistakes. A roll number from one annual examination searched under another session will not return the expected marks, so match the exam and session selections to the slip in your hand before typing. Read the name and roll number on the result screen first, then the subject marks, and keep a screenshot or print — colleges and employers may ask for the result long after result day.",
      "When the site is crowded, SMS is the board's parallel route: send the roll number to 800240. It needs no internet connection and no captcha, which makes it the practical choice for many families checking from a basic phone. Students who appeared through a different board should use that board's page instead — BISE Lahore, BISE Sargodha and BISE Gujranwala are the related Punjab boards linked from this portal, each with its own domain and SMS code. Students who have lost the slip should recover the roll number from their school or college record rather than guessing digits on the result form. A guessed number that happens to return a result is almost certainly another candidate's marks, and acting on it — celebrating, applying, or paying a fee — creates problems that a short delay to confirm the correct number would have avoided.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Government_college_University_faisalabad.jpg/960px-Government_college_University_faisalabad.jpg",
      alt: "The lawn of Government College University, Faisalabad",
      caption: "Government College University, Faisalabad \u2014 the city whose board results BISE Faisalabad publishes. Photo: As4155756, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 675,
      variant: "card",
      after: 1,
    },
    stepsEn: [
      "Open the official BISE Faisalabad website at bisefsd.edu.pk.",
      "On bisefsd.edu.pk, go to the result section and select the exam and session.",
      "Enter your BISE Faisalabad roll number and the captcha, then submit to see your result.",
      "Alternatively, send your roll number by SMS to 800240.",
    ],
    stepsUr: [
      "Official BISE Faisalabad website bisefsd.edu.pk kholein.",
      "BISE Faisalabad ki website par result section mein exam aur session muntakhib karein.",
      "Apna BISE Faisalabad roll number aur captcha darj karke submit karein — natija nazar aaye ga.",
      "Muthbadil ke tor par apna roll number SMS karke 800240 par bhej dein.",
    ],
    inputs: [
      "BISE Faisalabad roll number, plus captcha (select exam and session)",
      "SMS: roll number to 800240",
    ],
    warnings: [
      "Only use bisefsd.edu.pk. Any other result website claiming BISE Faisalabad results is not the board.",
    ],
    faqs: [
      {
        q: "How do I check my BISE Faisalabad result?",
        a: "On bisefsd.edu.pk: select the exam and session, enter your roll number and the captcha, and submit. Or SMS your roll number to 800240.",
      },
      {
        q: "Can I check my BISE Faisalabad result by SMS?",
        a: "Yes — send your roll number by SMS to 800240.",
      },
      {
        q: "Which BISE Faisalabad roll number do I use?",
        a: "Use the roll number printed on your BISE Faisalabad roll number slip for the exam and session you sat.",
      },
      {
        q: "Where do I check a Lahore result instead of a Faisalabad one?",
        a: "On the BISE Lahore page on this portal — BISE Faisalabad and BISE Lahore each have their own website and result portal.",
      },
      {
        q: "What if my BISE Faisalabad roll number shows no result?",
        a: "Check the roll number and the exam/session selection again, then try the SMS route to 800240. If it still shows nothing, contact the BISE Faisalabad office through bisefsd.edu.pk.",
      },
    ],
    related: [
      "bise-lahore-result",
      "bise-sargodha-result",
      "bise-gujranwala-result",
    ],
    keywords: "BISE Faisalabad result roll number 800240 matric inter",
    evidence: `${EVIDENCE}, BISE Faisalabad row`,
  },
);

INSTITUTIONS.push(
  {
    slug: "bise-gujranwala-result",
    diagram: "roll-bise-gujranwala",
    path: "/institution/bise-gujranwala-result/",
    portal: "punjab",
    name: "BISE Gujranwala — Result Check",
    shortName: "BISE Gujranwala",
    dept: "Board of Intermediate & Secondary Education, Gujranwala",
    category: "boards",
    mode: "B",
    officialUrl: "https://bisegrw.edu.pk",
    officialLabel: "bisegrw.edu.pk",
    isNew: true,
    blurb:
      "Check BISE Gujranwala Matric and Inter results by roll number — or by SMS to 800299 — on the official board website.",
    title: "BISE Gujranwala Result Check by Roll Number — MyBillPak",
    description:
      "BISE Gujranwala result: enter your roll number on bisegrw.edu.pk, or SMS the roll number to 800299.",
    intro: [
      "The Board of Intermediate & Secondary Education, Gujranwala publishes Matric and Intermediate results on bisegrw.edu.pk. On bisegrw.edu.pk, check with your roll number — and the captcha where the form asks for it — after selecting the exam and session. Matric 2nd Annual 2026 saw 20,649 of 42,014 candidates pass (49.15%).",
      "You can also check by SMS: send your roll number to 800299.",
      "Gujranwala board results are checked on bisegrw.edu.pk — another shortened domain worth typing exactly, since result-day searches attract imitation sites. Open the result section, select the exam and session, enter the roll number and the captcha, and submit. The board publishes both Matric and Intermediate results this way, and the session selection must match the examination your roll number was issued for.",
      "The Matric 2nd Annual 2026 figures show why families watch this result closely: 20,649 of 42,014 candidates passed, a pass rate of 49.15%. For a student who appeared in that attempt, using the roll number issued for it — not an earlier one — is essential. When the result loads, verify the name and roll number before the marks, and save a screenshot or print for admission files.",
      "SMS gives Gujranwala students a second official channel: send the roll number to 800299 when the website is slow or the internet connection is poor. No other website's result should be treated as the board's, however similar its name looks. Related boards on this portal include BISE Lahore, BISE Rawalpindi and BISE Sargodha; a student who changed boards between Matric and Intermediate should check each result with the board that conducted that exam. Private candidates should keep their roll number record safely, since no institution holds a copy for them, and parents checking for Matric students should match the session selection to the slip before reading marks aloud. Those two habits prevent nearly every result-day panic that reaches a board office.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Railway_Station_city_Gujranwala.jpg/960px-Railway_Station_city_Gujranwala.jpg",
      alt: "The main railway station in Gujranwala",
      caption: "Gujranwala railway station \u2014 the city whose board results BISE Gujranwala publishes. Photo: Tipoo Fawwad, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 507,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "Open the official BISE Gujranwala website at bisegrw.edu.pk.",
      "On bisegrw.edu.pk, go to the result section and select the exam and session.",
      "Enter your BISE Gujranwala roll number and the captcha, then submit to see your result.",
      "Alternatively, send your roll number by SMS to 800299.",
    ],
    stepsUr: [
      "Official BISE Gujranwala website bisegrw.edu.pk kholein.",
      "BISE Gujranwala ki website par result section mein exam aur session muntakhib karein.",
      "Apna BISE Gujranwala roll number aur captcha darj karke submit karein — natija nazar aaye ga.",
      "Muthbadil ke tor par apna roll number SMS karke 800299 par bhej dein.",
    ],
    inputs: [
      "BISE Gujranwala roll number, plus captcha (select exam and session)",
      "SMS: roll number to 800299",
    ],
    warnings: [
      "Only use bisegrw.edu.pk. Any other result website claiming BISE Gujranwala results is not the board.",
    ],
    faqs: [
      {
        q: "How do I check my BISE Gujranwala result?",
        a: "On bisegrw.edu.pk: select the exam and session, enter your roll number and the captcha, and submit. Or SMS your roll number to 800299.",
      },
      {
        q: "Can I check my BISE Gujranwala result by SMS?",
        a: "Yes — send your roll number by SMS to 800299.",
      },
      {
        q: "What was the Matric 2nd Annual 2026 result in Gujranwala?",
        a: "20,649 of 42,014 candidates passed (49.15%).",
      },
      {
        q: "Which BISE Gujranwala roll number do I use?",
        a: "Use the roll number printed on your BISE Gujranwala roll number slip for the exam and session you sat.",
      },
      {
        q: "What if my BISE Gujranwala roll number shows no result?",
        a: "Check the roll number and the exam/session selection again, then try the SMS route to 800299. If it still shows nothing, contact the BISE Gujranwala office through bisegrw.edu.pk.",
      },
    ],
    related: [
      "bise-lahore-result",
      "bise-rawalpindi-result",
      "bise-sargodha-result",
    ],
    keywords: "BISE Gujranwala result roll number 800299 matric inter",
    evidence: `${EVIDENCE}, BISE Gujranwala row`,
  },
  {
    slug: "bise-bahawalpur-result",
    diagram: "roll-bise-bahawalpur",
    path: "/institution/bise-bahawalpur-result/",
    portal: "punjab",
    name: "BISE Bahawalpur — Result Check",
    shortName: "BISE Bahawalpur",
    dept: "Board of Intermediate & Secondary Education, Bahawalpur",
    category: "boards",
    mode: "B",
    officialUrl: "https://bisebwp.edu.pk",
    officialLabel: "bisebwp.edu.pk",
    isNew: true,
    blurb:
      "Check BISE Bahawalpur Matric and Inter results by roll number — or by SMS to 800298 — on the official board website.",
    title: "BISE Bahawalpur Result Check by Roll Number — MyBillPak",
    description:
      "BISE Bahawalpur result: enter your roll number on bisebwp.edu.pk, or SMS the roll number to 800298.",
    intro: [
      "The Board of Intermediate & Secondary Education, Bahawalpur publishes Matric and Intermediate results on bisebwp.edu.pk. On bisebwp.edu.pk, check with your roll number — and the captcha where the form asks for it — after selecting the exam and session.",
      "You can also check by SMS: send your roll number to 800298.",
      "In Bahawalpur, the board's official home is bisebwp.edu.pk, and the result check there follows the pattern Punjab students know: open the result section, select the exam and session, type the roll number and captcha, and submit. The shortened domain is the detail to get right — typing a guessed longer address is how students land on unofficial result sites that have no connection to the board.",
      "Keep the roll number slip next to the phone or computer while checking. Long roll numbers invite one-digit errors, and a wrong digit either finds nothing or finds another candidate. Matching the session selection to the examination on the slip matters just as much. Once the marks are on screen, confirm the name and roll number are yours, then save a screenshot or print for college admission or other paperwork.",
      "For students without reliable internet on result day, the board's SMS channel is the practical alternative: send the roll number to 800298 and receive the result by text. That route also helps parents checking on a basic phone. The other southern Punjab boards on this portal — BISE Multan, BISE DG Khan and BISE Sahiwal — publish their own Matric and Intermediate results separately, so always check with the board named on your slip rather than a neighbouring board. Parents checking on a child's behalf should use the same care with the session selection, because Matric and Intermediate results sit on the same board site. If the result still does not appear after rechecking the roll number and session, the school or college that entered the candidate is the natural first place to ask which board and session the entry was made under.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/View_of_Noor_Mahal_Bahawalpur.jpg/960px-View_of_Noor_Mahal_Bahawalpur.jpg",
      alt: "Noor Mahal in Bahawalpur",
      caption: "Noor Mahal in Bahawalpur. Photo: Asif Nawaz, CC BY-SA 3.0, via Wikimedia Commons.",
      width: 900,
      height: 598,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Open the official BISE Bahawalpur website at bisebwp.edu.pk.",
      "On bisebwp.edu.pk, go to the result section and select the exam and session.",
      "Enter your BISE Bahawalpur roll number and the captcha, then submit to see your result.",
      "Alternatively, send your roll number by SMS to 800298.",
    ],
    stepsUr: [
      "Official BISE Bahawalpur website bisebwp.edu.pk kholein.",
      "BISE Bahawalpur ki website par result section mein exam aur session muntakhib karein.",
      "Apna BISE Bahawalpur roll number aur captcha darj karke submit karein — natija nazar aaye ga.",
      "Muthbadil ke tor par apna roll number SMS karke 800298 par bhej dein.",
    ],
    inputs: [
      "BISE Bahawalpur roll number, plus captcha (select exam and session)",
      "SMS: roll number to 800298",
    ],
    warnings: [
      "Only use bisebwp.edu.pk. Any other result website claiming BISE Bahawalpur results is not the board.",
    ],
    faqs: [
      {
        q: "How do I check my BISE Bahawalpur result?",
        a: "On bisebwp.edu.pk: select the exam and session, enter your roll number and the captcha, and submit. Or SMS your roll number to 800298.",
      },
      {
        q: "Can I check my BISE Bahawalpur result by SMS?",
        a: "Yes — send your roll number by SMS to 800298.",
      },
      {
        q: "Which BISE Bahawalpur roll number do I use?",
        a: "Use the roll number printed on your BISE Bahawalpur roll number slip for the exam and session you sat.",
      },
      {
        q: "Where do I check a Multan result instead of a Bahawalpur one?",
        a: "On the BISE Multan page on this portal — BISE Bahawalpur and BISE Multan each have their own website and result portal.",
      },
      {
        q: "What if my BISE Bahawalpur roll number shows no result?",
        a: "Check the roll number and the exam/session selection again, then try the SMS route to 800298. If it still shows nothing, contact the BISE Bahawalpur office through bisebwp.edu.pk.",
      },
    ],
    related: [
      "bise-multan-result",
      "bise-dg-khan-result",
      "bise-sahiwal-result",
    ],
    keywords: "BISE Bahawalpur result roll number 800298 matric inter",
    evidence: `${EVIDENCE}, BISE Bahawalpur row`,
  },
  {
    slug: "bise-sargodha-result",
    diagram: "roll-bise-sargodha",
    path: "/institution/bise-sargodha-result/",
    portal: "punjab",
    name: "BISE Sargodha — Result Check",
    shortName: "BISE Sargodha",
    dept: "Board of Intermediate & Secondary Education, Sargodha",
    category: "boards",
    mode: "B",
    officialUrl: "https://bisesargodha.edu.pk",
    officialLabel: "bisesargodha.edu.pk",
    isNew: true,
    blurb:
      "Check BISE Sargodha Matric and Inter results by roll number — or by SMS to 800290 — on the official board website.",
    title: "BISE Sargodha Result Check by Roll Number — MyBillPak",
    description:
      "BISE Sargodha result: enter your roll number on bisesargodha.edu.pk, or SMS the roll number to 800290. Main domain only — subdomains differ.",
    intro: [
      "The Board of Intermediate & Secondary Education, Sargodha publishes Matric and Intermediate results on bisesargodha.edu.pk. On bisesargodha.edu.pk, check with your roll number — and the captcha where the form asks for it — after selecting the exam and session.",
      "You can also check by SMS: send your roll number to 800290. This page links only the main board domain: the result subdomain is cited as results.bisesargodha.edu.pk in the verification sources without an independent confirmation, so use the result link on the board's own website.",
      "Sargodha students should begin at the board's main domain, bisesargodha.edu.pk, and use the result link on the board's own website. This page links the main domain deliberately: a result subdomain is cited in verification sources without independent confirmation, so following the board homepage's own link is safer than trusting a subdomain address copied from elsewhere.",
      "On the result form, select the exam and session before entering the roll number and captcha. That order prevents the commonest Sargodha search failure — a correct roll number looked up under the wrong session. Type the number from the slip rather than from memory, and when the result appears, check the name and roll number at the top before reading subject marks. A saved screenshot or print is worth keeping for admission and job applications.",
      "SMS is the board's traffic-proof alternative: send the roll number to 800290. It is especially useful where internet access is patchy or the website is overloaded in the first hours after announcement. Related Punjab boards linked here are BISE Rawalpindi, BISE Faisalabad and BISE Lahore, and each publishes only its own Matric and Intermediate results — the board on your roll number slip is the one whose result you need. Private candidates, who have no school office holding their record, should store the roll number in more than one place before announcement day. Parents checking for younger students should likewise match the session to the slip, because Matric and Intermediate results are both reached through the same board website.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Sargodha%2C_Pakistan_-_panoramio.jpg/960px-Sargodha%2C_Pakistan_-_panoramio.jpg",
      alt: "Sargodha, Pakistan",
      caption: "Sargodha, Pakistan. Photo: Sikandar Sajid, CC BY 3.0, via Wikimedia Commons.",
      width: 900,
      height: 675,
      variant: "card",
      after: 2,
    },
    stepsEn: [
      "Open the official BISE Sargodha website at bisesargodha.edu.pk.",
      "Go to the result section on bisesargodha.edu.pk and select the exam and session.",
      "Enter your BISE Sargodha roll number and the captcha, then submit to see your result.",
      "Alternatively, send your roll number by SMS to 800290.",
    ],
    stepsUr: [
      "Official BISE Sargodha website bisesargodha.edu.pk kholein.",
      "bisesargodha.edu.pk par result section mein exam aur session muntakhib karein.",
      "Apna BISE Sargodha roll number aur captcha darj karke submit karein — natija nazar aaye ga.",
      "Muthbadil ke tor par apna roll number SMS karke 800290 par bhej dein.",
    ],
    inputs: [
      "BISE Sargodha roll number, plus captcha (select exam and session)",
      "SMS: roll number to 800290",
    ],
    warnings: [
      "This page links only the main domain bisesargodha.edu.pk — use the result link on the board's own website.",
    ],
    faqs: [
      {
        q: "How do I check my BISE Sargodha result?",
        a: "On bisesargodha.edu.pk: use the result link on the board's own website, select the exam and session, enter your roll number and the captcha, and submit. Or SMS your roll number to 800290.",
      },
      {
        q: "Can I check my BISE Sargodha result by SMS?",
        a: "Yes — send your roll number by SMS to 800290.",
      },
      {
        q: "Why is there no direct BISE Sargodha result-subdomain link here?",
        a: "The result subdomain is cited in published sources without an independent confirmation in verification, so this page links only the main domain — use the result link on the board's own website.",
      },
      {
        q: "Which BISE Sargodha roll number do I use?",
        a: "Use the roll number printed on your BISE Sargodha roll number slip for the exam and session you sat.",
      },
      {
        q: "What if my BISE Sargodha roll number shows no result?",
        a: "Check the roll number and the exam/session selection again, then try the SMS route to 800290. If it still shows nothing, contact the BISE Sargodha office through bisesargodha.edu.pk.",
      },
    ],
    related: [
      "bise-rawalpindi-result",
      "bise-faisalabad-result",
      "bise-lahore-result",
    ],
    keywords: "BISE Sargodha result roll number 800290 matric inter",
    evidence: `${EVIDENCE}, BISE Sargodha row`,
  },
  {
    slug: "bise-sahiwal-result",
    diagram: "roll-bise-sahiwal",
    path: "/institution/bise-sahiwal-result/",
    portal: "punjab",
    name: "BISE Sahiwal — Result Check",
    shortName: "BISE Sahiwal",
    dept: "Board of Intermediate & Secondary Education, Sahiwal",
    category: "boards",
    mode: "B",
    officialUrl: "https://bisesahiwal.edu.pk",
    officialLabel: "bisesahiwal.edu.pk",
    isNew: true,
    blurb:
      "Check BISE Sahiwal Matric and Inter results by roll number — or by SMS to 800292 — on the official board website.",
    title: "BISE Sahiwal Result Check by Roll Number — MyBillPak",
    description:
      "BISE Sahiwal result: enter your roll number on bisesahiwal.edu.pk, or SMS the roll number to 800292.",
    intro: [
      "The Board of Intermediate & Secondary Education, Sahiwal publishes Matric and Intermediate results on bisesahiwal.edu.pk. On bisesahiwal.edu.pk, check with your roll number — and the captcha where the form asks for it — after selecting the exam and session.",
      "You can also check by SMS: send your roll number to 800292.",
      "Sahiwal's board publishes Matric and Intermediate results on bisesahiwal.edu.pk. From the result section, select the exam and session, enter the roll number and the captcha where the form asks, and submit. Students checking for the first time should have the roll number slip open in front of them; the number must be entered exactly as printed, digit for digit.",
      "A result search that returns nothing is usually a mismatch rather than a missing result: the wrong session selected, a transposed digit, or an annual roll number used for a different attempt. Recheck those three things before assuming the board has not published. When the marks load, read the name and roll number first to be sure the result is yours, then save a screenshot or print for later use.",
      "The SMS route suits Sahiwal families checking without internet: send the roll number to 800292. It bypasses result-day website traffic entirely. Only bisesahiwal.edu.pk is the board's website, so a result displayed on any other site should not be relied on. Neighbouring boards on this portal — BISE Multan, BISE Bahawalpur and BISE Lahore — each run their own result systems, and the correct one is always the board that conducted your examination. Parents often check Sahiwal results on behalf of Matric students, and the same discipline applies: slip in hand, session matched, name verified on screen before marks are read out to the family. If a candidate's result genuinely does not appear after those checks, the entering school or college can confirm the board and session under which the candidate was registered.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/SahiwalStation.jpg/960px-SahiwalStation.jpg",
      alt: "The railway station in Sahiwal, Punjab, Pakistan",
      caption: "The railway station in Sahiwal, Punjab, Pakistan. Photo: Torbenbrinker, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 528,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Open the official BISE Sahiwal website at bisesahiwal.edu.pk.",
      "On bisesahiwal.edu.pk, go to the result section and select the exam and session.",
      "Enter your BISE Sahiwal roll number and the captcha, then submit to see your result.",
      "Alternatively, send your roll number by SMS to 800292.",
    ],
    stepsUr: [
      "Official BISE Sahiwal website bisesahiwal.edu.pk kholein.",
      "BISE Sahiwal ki website par result section mein exam aur session muntakhib karein.",
      "Apna BISE Sahiwal roll number aur captcha darj karke submit karein — natija nazar aaye ga.",
      "Muthbadil ke tor par apna roll number SMS karke 800292 par bhej dein.",
    ],
    inputs: [
      "BISE Sahiwal roll number, plus captcha (select exam and session)",
      "SMS: roll number to 800292",
    ],
    warnings: [
      "Only use bisesahiwal.edu.pk. Any other result website claiming BISE Sahiwal results is not the board.",
    ],
    faqs: [
      {
        q: "How do I check my BISE Sahiwal result?",
        a: "On bisesahiwal.edu.pk: select the exam and session, enter your roll number and the captcha, and submit. Or SMS your roll number to 800292.",
      },
      {
        q: "Can I check my BISE Sahiwal result by SMS?",
        a: "Yes — send your roll number by SMS to 800292.",
      },
      {
        q: "Which BISE Sahiwal roll number do I use?",
        a: "Use the roll number printed on your BISE Sahiwal roll number slip for the exam and session you sat.",
      },
      {
        q: "Where do I check a Multan result instead of a Sahiwal one?",
        a: "On the BISE Multan page on this portal — BISE Sahiwal and BISE Multan each have their own website and result portal.",
      },
      {
        q: "What if my BISE Sahiwal roll number shows no result?",
        a: "Check the roll number and the exam/session selection again, then try the SMS route to 800292. If it still shows nothing, contact the BISE Sahiwal office through bisesahiwal.edu.pk.",
      },
    ],
    related: [
      "bise-multan-result",
      "bise-bahawalpur-result",
      "bise-lahore-result",
    ],
    keywords: "BISE Sahiwal result roll number 800292 matric inter",
    evidence: `${EVIDENCE}, BISE Sahiwal row`,
  },
  {
    slug: "bise-dg-khan-result",
    diagram: "roll-bise-dgkhan",
    path: "/institution/bise-dg-khan-result/",
    portal: "punjab",
    name: "BISE DG Khan — Result Check",
    shortName: "BISE DG Khan",
    dept: "Board of Intermediate & Secondary Education, DG Khan",
    category: "boards",
    mode: "B",
    officialUrl: "https://bisedgkhan.edu.pk",
    officialLabel: "bisedgkhan.edu.pk",
    isNew: true,
    blurb:
      "Check BISE DG Khan Matric and Inter results by roll number — or by SMS to 800295 — on the official board website.",
    title: "BISE DG Khan Result Check by Roll Number — MyBillPak",
    description:
      "BISE DG Khan result: enter your roll number on bisedgkhan.edu.pk, or SMS the roll number to 800295.",
    intro: [
      "The Board of Intermediate & Secondary Education, DG Khan publishes Matric and Intermediate results on bisedgkhan.edu.pk. On bisedgkhan.edu.pk, check with your roll number — and the captcha where the form asks for it — after selecting the exam and session.",
      "You can also check by SMS: send your roll number to 800295.",
      "For DG Khan board students, the official result route is bisedgkhan.edu.pk: open the result section, select the exam and session, enter the roll number and captcha, and submit. The board publishes Matric and Intermediate results on the same site, so the session selection is what separates one examination's result from another's — match it to the slip you were issued.",
      "Result-day errors are usually typing errors. Keep the roll number slip beside you, enter the number exactly as printed, and if nothing returns, recheck the session and each digit before trying again. When the result appears, confirm the name and roll number shown belong to you, then keep a screenshot or print — admission offices may ask for it well after the announcement rush has passed.",
      "Where internet access is weak, SMS is the board's own fallback: send the roll number to 800295. No captcha and no website queue are involved, which makes it the dependable option for many families in the DG Khan area. Treat any other result website as unofficial. The related boards on this portal are BISE Multan, BISE Bahawalpur and BISE Sahiwal, and each publishes only its own results, so check the board named on your roll number slip. Parents checking for a Matric student should follow the same routine — slip in hand, correct session, name checked before marks. If the result cannot be found after rechecking, the school or college that entered the candidate can confirm the board and session of the entry, which resolves most such cases without a trip to the board office.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Mountains_in_Dera_Ghazi_Khan_District.jpg/960px-Mountains_in_Dera_Ghazi_Khan_District.jpg",
      alt: "Mountains in Dera Ghazi Khan District",
      caption: "Mountains in Dera Ghazi Khan District. Photo: Khanantik, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 672,
      variant: "card",
      after: 1,
    },
    stepsEn: [
      "Open the official BISE DG Khan website at bisedgkhan.edu.pk.",
      "On bisedgkhan.edu.pk, go to the result section and select the exam and session.",
      "Enter your BISE DG Khan roll number and the captcha, then submit to see your result.",
      "Alternatively, send your roll number by SMS to 800295.",
    ],
    stepsUr: [
      "Official BISE DG Khan website bisedgkhan.edu.pk kholein.",
      "BISE DG Khan ki website par result section mein exam aur session muntakhib karein.",
      "Apna BISE DG Khan roll number aur captcha darj karke submit karein — natija nazar aaye ga.",
      "Muthbadil ke tor par apna roll number SMS karke 800295 par bhej dein.",
    ],
    inputs: [
      "BISE DG Khan roll number, plus captcha (select exam and session)",
      "SMS: roll number to 800295",
    ],
    warnings: [
      "Only use bisedgkhan.edu.pk. Any other result website claiming BISE DG Khan results is not the board.",
    ],
    faqs: [
      {
        q: "How do I check my BISE DG Khan result?",
        a: "On bisedgkhan.edu.pk: select the exam and session, enter your roll number and the captcha, and submit. Or SMS your roll number to 800295.",
      },
      {
        q: "Can I check my BISE DG Khan result by SMS?",
        a: "Yes — send your roll number by SMS to 800295.",
      },
      {
        q: "Which BISE DG Khan roll number do I use?",
        a: "Use the roll number printed on your BISE DG Khan roll number slip for the exam and session you sat.",
      },
      {
        q: "Where do I check a Multan result instead of a DG Khan one?",
        a: "On the BISE Multan page on this portal — BISE DG Khan and BISE Multan each have their own website and result portal.",
      },
      {
        q: "What if my BISE DG Khan roll number shows no result?",
        a: "Check the roll number and the exam/session selection again, then try the SMS route to 800295. If it still shows nothing, contact the BISE DG Khan office through bisedgkhan.edu.pk.",
      },
    ],
    related: [
      "bise-multan-result",
      "bise-bahawalpur-result",
      "bise-sahiwal-result",
    ],
    keywords: "BISE DG Khan result roll number 800295 matric inter",
    evidence: `${EVIDENCE}, BISE DG Khan row`,
  },
  {
    slug: "sed-punjab-sis",
    path: "/institution/sed-punjab-sis/",
    portal: "punjab",
    name: "School Education Punjab — SIS & School Search",
    shortName: "SED Punjab SIS",
    dept: "School Education Department, Punjab (PMIU)",
    category: "jobs",
    mode: "B",
    officialUrl: "https://schools.punjab.gov.pk",
    officialLabel: "schools.punjab.gov.pk",
    isNew: true,
    blurb: "SED Punjab SIS explained: School Information System login, teacher and school data, e-transfer rounds, mutual transfer and fixing wrong records safely.",
    title: "SED Punjab SIS Login, e-Transfer & Teacher Data",
    description: "SED Punjab SIS explained: School Information System login, teacher and school data, e-transfer rounds, mutual transfer and fixing wrong records safely.",
    h1: "SED Punjab SIS — School Information System Login, e-Transfer and Teacher Data",
    ctaLabel: "Open the official School Education Department Punjab site",
    ctaNote: "Leaving MyBillPak opens the official School Education Department Punjab website, from where SIS and related department systems are reached.",
    hideCtaUrl: true,
    ogImage: "/og-jobs-courses.png",
    lastUpdated: "2026-12-17",
    dateLabel: "Last updated",
    faqHeading: "SED Punjab SIS FAQs — login, e-transfer and data correction",
    quickFacts: [
      { label: "System", value: "School Information System (SIS) Punjab" },
      { label: "Department", value: "School Education Department (SED), Government of Punjab" },
      { label: "Used by", value: "SED personnel for school and staff data collection" },
      { label: "Covers", value: "Public schools and teaching staff information" },
      { label: "Transfer", value: "e-Transfer rounds under SED transfer rules" },
      { label: "Official site", value: "schools.punjab.gov.pk" },
    ],
    intro: [
      "SED Punjab SIS is the School Information System used by Punjab's School Education Department personnel for data collection on public schools and teaching staff. Teachers use SIS records when an e-transfer round opens, and transfer finalisation depends on verification of teacher records, sanctioned posts and enrolment data. This guide explains what SIS is, how login and e-transfer fit together, and how to get a wrong record corrected without trusting forwarded links or paid agents.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What SIS is — the department's school and staff record" },
      {
        type: "paragraph",
        text: "The Punjab Portal describes the School Information System mobile app as the tool used by personnel of the School Education Department for data collection. The department's own website, schools.punjab.gov.pk, points readers to detailed information about all public schools of Punjab and information about the teaching staff, alongside initiatives such as the Integrated Management Information Systems and the School Locator App.",
      },
      {
        type: "paragraph",
        text: "Think of SIS as the record layer underneath decisions, not as a public job portal. School enrolment, teacher posting and sanctioned-post data entered in SIS feed planning, monitoring and transfer processing. That is why a small error — a wrong school, subject, qualification or service detail — can block a transfer or a promotion file later. Parents and students do not apply for admission through a teacher's SIS login, and job seekers do not get appointed through SIS; recruitment runs through the advertised process for the post.",
      },
      { type: "heading", level: 2, text: "SIS login — who signs in and how to stay safe" },
      {
        type: "paragraph",
        text: "SIS access belongs to authorised school and department personnel, through the SIS system and its mobile app. The exact current login screens, password-reset route and registration steps were not readable in full on an official page today, so check the official portal for the latest figure and instructions, and take the route only from schools.punjab.gov.pk or sis.punjab.gov.pk typed by you. If you are a serving teacher who cannot sign in, your school head and the district education office are the safe first contact, because they can confirm whether your record exists and under which school it sits.",
      },
      {
        type: "paragraph",
        text: "Never share your SIS password with a colleague, a computer-shop operator or anyone offering to submit a transfer application for a fee. A transfer application submitted from your account is treated as yours, including the school preferences in it. Use your own phone where possible, log out on shared computers, and keep the mobile number attached to your record current through your school office, because account recovery depends on department records, not on a stranger's promise.",
      },
      { type: "heading", level: 2, text: "e-Transfer through SIS — rounds, not a year-round window" },
      {
        type: "paragraph",
        text: "The School Education Department website records that the Government of Punjab approved the e-Transfer Policy 2024. The SIS system itself explains that e-transfer uses provisional data based on self-reporting in SIS by schools and teachers, that application submission and processing are subject to the transfer rules approved by SED, and that finalisation depends on verification of all data and relevant documents — teacher records, sanctioned posts and enrolment — by the concerned offices and issuing authorities.",
      },
      {
        type: "paragraph",
        text: "The practical meaning is that e-transfer opens in announced rounds, not whenever a teacher wishes to move. The SIS page copy read today still carried an older round notice, so no current round date is printed here; check the official portal for the latest date before preparing preferences. When a round is announced, read the category that applies to you — individual, mutual or another notified category — the eligibility conditions and the preference rules in the official notification first, then apply inside SIS within the announced window and save your submitted application record.",
      },
      { type: "heading", level: 2, text: "Mutual transfer and school preferences" },
      {
        type: "paragraph",
        text: "SIS includes mutual transfer features: teachers available for mutual transfer can be matched, and contact details of available teachers are visible only to other teachers who are a match for them, accessed via the SIS mobile app. That privacy design is deliberate. A mutual arrangement found through social media still has to be entered and verified inside the system, and both records, posts and eligibility must satisfy the transfer rules before anything is final.",
      },
      {
        type: "paragraph",
        text: "Choose preferences as if each one could be granted, because the system processes what you submit, not what you meant. Check the school's location, level and your subject or cadre fit before ranking it, and confirm that your own current posting and service data in SIS are correct before the round closes. If a preferred school shows a vacancy that later verification finds is not a sanctioned vacant post, the application cannot be finalised on that preference — the provisional-data warning in SIS exists for exactly this situation.",
      },
      { type: "heading", level: 2, text: "Wrong data in SIS — correction before it blocks you" },
      {
        type: "paragraph",
        text: "Because SIS data is self-reported by schools and teachers and then verified, corrections follow the department's verification chain rather than a public edit button. Start by identifying the exact wrong field and the document that proves the correct value, such as your appointment or posting order, qualification certificate or service record. Roman Urdu mein: ghalat data ki correction apnay school head aur district office ke zariye karwayein, kisi agent ko paisay na dein. Ask the school head to process or forward the correction through the official channel and keep a copy of your written request with its date.",
      },
      {
        type: "paragraph",
        text: "Do this correction work before a transfer round, a promotion exercise or a census deadline, not during the final days. Census and enrolment data in SIS also affect how a school's posts are viewed, so school heads should reconcile student enrolment and staff strength with ground reality whenever the department asks for updating. If a correction is refused or delayed, ask for the reason in writing from the office concerned; that paper trail is what a senior office needs to intervene.",
      },
      { type: "heading", level: 2, text: "Mistakes, troubleshooting and limitations" },
      {
        type: "paragraph",
        text: "The biggest limitation is that SIS cannot fix a record that was never entered, and it cannot grant a transfer outside the notified policy and round. Teachers sometimes wait for a rumoured round instead of correcting data, apply with preferences they would not accept, or hand their login to someone else and then dispute the submitted choices. Each of those is avoidable: keep your record clean all year, read the round notification yourself, and submit from your own account.",
      },
      {
        type: "paragraph",
        text: "No SIS helpline number was verified on an official page read today, so none is printed here; use contact routes taken only from schools.punjab.gov.pk and your district education office. Beware pages and videos that copy the SIS name and ask for CNIC, password or payment — the department does not need your password to help you. For department announcements, the School Education Department website and the Punjab Portal education page are the starting points, and your school head remains the fastest check on whether a notice applies to your cadre and district.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official sources listed in the SEO spec, read on 17 December 2026. MyBillPak is an independent information site, not a government department; transfer rounds and login routes change, so confirm the latest position on the official portal before acting.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "Related guides on MyBillPak" },
      {
        type: "paragraph",
        text: "Compare these related guides before you apply:",
      },
      {
        type: "links",
        items: [
          { label: "Punjab portal hub", href: "/punjab-portal/" },
          { label: "PPSC apply and merit list", href: "/institution/ppsc-apply-merit-list/" },
          { label: "Honhaar Scholarship", href: "/institution/honhaar-scholarship/" },
          { label: "BISE Lahore result", href: "/institution/bise-lahore-result/" },
          { label: "ePay Punjab", href: "/institution/epay-punjab/" },
          { label: "DigiSkills free courses", href: "/institution/digiskills-free-courses/" },
        ],
      },
    ],
    sources: [
      { label: "School Education Department Punjab", href: "https://schools.punjab.gov.pk" },
      { label: "Education, Punjab Portal", href: "https://punjab.gov.pk/education" },
      { label: "School Information System", href: "https://sis.punjab.gov.pk" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "What is SED Punjab SIS?", a: "The School Information System, used by School Education Department personnel for data collection on Punjab public schools and teaching staff." },
      { q: "Who uses the SIS Punjab app?", a: "Authorised SED personnel, including school and teaching staff whose records are maintained in the system." },
      { q: "Can I apply for e-transfer in SIS at any time?", a: "No. e-Transfer runs in announced rounds under SED transfer rules; check the official portal for the latest date." },
      { q: "Why was my SIS transfer not finalised?", a: "Finalisation depends on verification of teacher records, sanctioned posts and enrolment data by the concerned offices." },
      { q: "How does mutual transfer work in SIS?", a: "Matching teachers available for mutual transfer can see each other's contact details through the SIS mobile app, then the case is verified in the system." },
      { q: "I cannot log in to SIS. What should I do?", a: "Use only the official route from schools.punjab.gov.pk or sis.punjab.gov.pk, and ask your school head or district education office to confirm your record." },
      { q: "How do I correct wrong data in SIS?", a: "Take the proving document to your school head and process the correction through the official district channel, keeping a dated copy of your request." },
      { q: "Should I give my SIS password to someone to apply for me?", a: "Never. An application submitted from your account is treated as yours, including its school preferences." },
      { q: "Is SIS used for new teacher recruitment?", a: "No. SIS holds school and staff records and supports processes such as e-transfer; appointments follow the advertised recruitment process." },
      { q: "What is the SIS Punjab helpline?", a: "No helpline was verified on an official page today; use schools.punjab.gov.pk and your district education office only." },
    ],
    related: ["ppsc-apply-merit-list", "honhaar-scholarship", "bise-lahore-result", "epay-punjab"],
    keywords: "sis punjab school information system, sis punjab e-transfer apply, sis punjab teacher data correction, schools punjab gov pk, sed punjab teacher transfer online, sed punjab sis login",
    evidence: "Content pack + facts 2026-12-17: mybill-batch-2026-12-17/content/sed-punjab-sis.md, facts/sed-punjab-sis.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
  },
  {
    slug: "punjab-irrigation-canal-water",
    path: "/institution/punjab-irrigation-canal-water/",
    portal: "punjab",
    name: "Punjab Irrigation — Canal Water & Complaints",
    shortName: "Punjab Irrigation",
    dept: "Irrigation Department, Punjab",
    category: "complaints",
    mode: "B",
    officialUrl: "https://irrigation.punjab.gov.pk",
    officialLabel: "irrigation.punjab.gov.pk",
    isNew: true,
    isInfoOnly: true,
    blurb:
      "Daily canal discharge data and the Warabandi complaint route on the Punjab Irrigation Department site — no individual lookup online.",
    title: "Punjab Irrigation Canal Water & Complaints — MyBillPak",
    description:
      "Punjab Irrigation: daily canal discharges on irrigation.punjab.gov.pk; Warabandi complaints by helpline 0800-11333 or WhatsApp.",
    intro: [
      "The Irrigation Department, Punjab publishes daily canal discharge data on irrigation.punjab.gov.pk. There is no citizen lookup by ID for an individual Warabandi or water share — Warabandi disputes go through the complaint system, not a self-service page.",
      "Complaints are taken on helpline 0800-11333 (9am–5pm) and WhatsApp 0318-4177270, and a complaint ID is issued (WRMIS). This page publishes no abiana rates: flat abiana rates reported in June 2026 could not be verified, so no figure is given here.",
      "Farmers check canal discharge data to plan around water availability, and the daily figures on irrigation.punjab.gov.pk are the department's published position. What the website cannot do is settle an individual Warabandi turn or water-share dispute — that is what the complaint helpline, the WhatsApp number and the WRMIS complaint ID are for, so keep the ID issued to you and quote it on every follow-up.",
      "The related Punjab services for a farming household are the Punjab Kissan Card for seasonal finance, PLRA for the land record behind a holding, and the Board of Revenue Punjab as the parent revenue body. No abiana figure is quoted on this page because the reported flat rates could not be verified. When you complain, state the canal and the nature of the Warabandi or water-share problem clearly, and note the date, time and complaint ID together. That record is what makes a follow-up call productive instead of a fresh start, and it is also the evidence that a complaint was made if the dispute needs to be taken further within the department.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Irrigation_canals_of_Faislabad_%28cropped%29.jpg/960px-Irrigation_canals_of_Faislabad_%28cropped%29.jpg",
      alt: "An irrigation canal in Faisalabad District, Pakistan",
      caption: "An irrigation canal in Faisalabad District, Pakistan. Photo: PSSP, CC BY 2.0, via Wikimedia Commons.",
      width: 900,
      height: 563,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Open irrigation.punjab.gov.pk to read the daily canal discharge data.",
      "For a Warabandi dispute or other complaint, call the helpline 0800-11333 (9am–5pm) or WhatsApp 0318-4177270.",
      "Keep the complaint ID issued to you (WRMIS) and follow up with it.",
    ],
    stepsUr: [
      "Rozana canal discharge data ke liye irrigation.punjab.gov.pk kholein.",
      "Warabandi tanaza ya kisi aur shikayat ke liye helpline 0800-11333 (subah 9 se shaam 5) par call karein ya WhatsApp 0318-4177270 par rabta karein.",
      "Apni complaint ID (WRMIS) mehfooz rakhein aur usi se peervi karein.",
    ],
    inputs: [
      "Canal discharges: no inputs — published daily on the department site",
      "Complaints: helpline 0800-11333 (9am–5pm) or WhatsApp 0318-4177270; a complaint ID is issued (WRMIS)",
    ],
    warnings: [
      "There is no individual Warabandi lookup online — disputes go through the complaint system.",
      "No abiana rates are published on this page: flat abiana rates reported in June 2026 could not be verified.",
    ],
    helpline: "0800-11333",
    faqs: [
      {
        q: "Can I check my Warabandi online?",
        a: "No — there is no individual Warabandi lookup online. Warabandi disputes go through the Irrigation Department's complaint system.",
      },
      {
        q: "Where is the daily canal discharge data?",
        a: "Published on irrigation.punjab.gov.pk.",
      },
      {
        q: "How do I complain about canal water?",
        a: "Call the helpline 0800-11333 (9am–5pm) or WhatsApp 0318-4177270. A complaint ID is issued (WRMIS) — keep it for follow-up.",
      },
      {
        q: "What are the abiana rates?",
        a: "This page publishes no abiana rates: flat rates reported in June 2026 could not be verified. Check the official department site for current figures.",
      },
      {
        q: "What are the complaint hours?",
        a: "The helpline 0800-11333 works 9am–5pm.",
      },
    ],
    related: [
      "punjab-kissan-card",
      "board-of-revenue-punjab",
      "plra-land-record-fard",
    ],
    keywords: "Punjab Irrigation canal Warabandi discharge complaint WRMIS",
    evidence: `${EVIDENCE}, Punjab Irrigation Department row`,
  },
  {
    slug: "punjab-kissan-card",
    path: "/institution/punjab-kissan-card/",
    portal: "punjab",
    name: "Punjab Kissan Card — Subsidy & Loan",
    shortName: "Punjab Kissan Card",
    dept: "Agriculture Department, Punjab (with PITB; card issued by Bank of Punjab)",
    category: "welfare",
    mode: "B",
    officialUrl: "https://agripunjab.gov.pk/kissan-card",
    officialLabel: "agripunjab.gov.pk/kissan-card",
    isNew: true,
    blurb: "Punjab Kissan Card registration by SMS PKC CNIC to 8070: interest-free input loan, eligibility up to 12.5 acres, balance check, repayment and dealers.",
    title: "Punjab Kissan Card: 8070 Registration & Loan Limit",
    description: "Punjab Kissan Card registration by SMS PKC CNIC to 8070: interest-free input loan, eligibility up to 12.5 acres, balance check, repayment and dealers.",
    h1: "Punjab Kissan Card Registration — PKC SMS to 8070, Loan Limit & Balance Check",
    ctaLabel: "Visit the official Agriculture Department Kissan Card page",
    ctaNote: "You are leaving MyBillPak for the Agriculture Department Punjab Kissan Card page. Confirm the current phase and limit there before sending any SMS.",
    hideCtaUrl: true,
    ogImage: "/og-welfare-support.png",
    lastUpdated: "2026-12-14",
    dateLabel: "Last updated",
    faqHeading: "Punjab Kissan Card FAQs — 8070, balance check and loan limit",
    quickFacts: [
      { label: "Authority", value: "Agriculture Department Punjab with PITB; card issued by Bank of Punjab" },
      { label: "Register", value: "SMS pkc + space + CNIC to 8070" },
      { label: "Loan on official scheme page", value: "Interest-free, up to Rs 150,000 per season, capped at Rs 30,000 per acre" },
      { label: "Land", value: "1 to 12.5 acres, record in PLRA" },
      { label: "Card validity", value: "Six months + one-month grace for repayment" },
      { label: "Use", value: "Agriculture inputs such as fertiliser and seed through authorised vendors" },
    ],
    intro: [
      "Punjab Kissan Card registration starts with one SMS — type pkc, a space and your CNIC number, and send it to 8070 from a SIM registered on your own CNIC. The Chief Minister Punjab Kissan Card is an interest-free seasonal loan for crop inputs, run by the Agriculture Department Punjab with PITB, with the card issued by the Bank of Punjab. This guide explains the loan limit per acre, who is eligible, how verification works, and what a kissan card balance check can and cannot do.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What the Punjab Kissan Card gives you — input loan, not cash support" },
      {
        type: "paragraph",
        text: "The card finances a crop season, from sowing to harvesting. On the official Punjab Portal scheme page, each card is valid for six months and permits up to Rs 150,000 per season, capped at Rs 30,000 per acre, for landholders owning between 1 and 12.5 acres. The loan amount can only be used for the purchase of agriculture inputs — fertiliser, seed and similar inputs — through authorised vendors, and the Agriculture Department page lists district-wise registered dealers for purchasing inputs through the card, along with registered filling pumps. That design matters for planning: this is working capital tied to inputs for one season, not a cash grant, not money for land or machinery, and not a general-purpose credit card. Farmers who need machinery finance should look at the Green Tractor Scheme instead, and livestock farmers at the separate Livestock Card. Because phases and limits are revised by the government, check the official portal for the latest figure for the current season before you plan purchases around a forwarded message or an old screenshot.",
      },
      { type: "heading", level: 2, text: "Who is eligible and who is not" },
      {
        type: "paragraph",
        text: "Eligibility is checked against records, not decided at a counter. The official criteria are: land holding up to 12.5 acres, with the scheme page describing landholders owning between 1 and 12.5 acres; a mobile SIM registered against your own CNIC, PMD-verified; and land ownership whose record is available in PLRA, the Punjab Land Records Authority system. Behind the scenes, the farmer registration database built by PITB is interfaced with the PLRA record, and verification also runs through NADRA, PMD and eECIB before the Bank of Punjab issues the card. Each check can stop an application on its own. Land still in a father's or grandfather's name, a CNIC number that differs from the land record, or a SIM registered to a brother or shopkeeper are exactly the mismatches that leave a farmer pending while neighbours receive cards. Fix the record first — the PLRA land record is the foundation — then register. Roman Urdu mein: pehle zameen ka record aur SIM apne CNIC par durust karein, phir 8070 par message bhejein, warna darkhwast wahin ruk jayegi.",
      },
      { type: "heading", level: 2, text: "How to register or apply — pkc CNIC to 8070" },
      {
        type: "paragraph",
        text: "The official how-to-apply instruction on the Punjab Portal is short: for registration, write pkc, a space, then your CNIC number, and send the SMS to 8070. Use the phone whose SIM is registered on your own CNIC, type the CNIC carefully without mistakes, and keep the reply you receive. The keyword matters: 8070 is a shared Punjab shortcode, and pkc is the Kissan Card keyword, so a message with only a CNIC, or with another scheme's keyword, is not a Kissan Card registration. There is no need to pay an agent to send this SMS for you, and anyone asking for your card PIN or a fee to \"activate\" a registration should be refused. Registration being open in a particular week depends on the current phase, so check the official Agriculture Department Kissan Card page for the latest position rather than trusting a last-date claim in a forwarded post. The department page also carries balloting winners lists and dealer lists, which makes it the first place to confirm what stage the scheme has reached in your district.",
      },
      { type: "heading", level: 2, text: "Approval, balloting and disbursement timeline" },
      {
        type: "paragraph",
        text: "After the SMS, your record is verified digitally: PITB's farmer registration database against PLRA land records, plus NADRA identity, PMD SIM and eECIB credit checks. Only after registration and verification is the Chief Minister Kissan Card issued by the Bank of Punjab. The scheme page notes the loan facility was initially provided on a first-come, first-served basis within its farmer target, and the Agriculture Department publishes balloting winners lists, so meeting the eligibility criteria does not by itself guarantee a card in a given round. No official timeline for approval or card delivery was confirmed on the pages read for this guide, so check the official portal for the latest figure and dates for your phase. If your status stalls, work backwards through the checks in order — PLRA record, SIM ownership, CNIC consistency — because those are the records the system actually reads, and correcting them helps every future phase as well.",
      },
      { type: "heading", level: 2, text: "Kissan card balance check — what is officially confirmed" },
      {
        type: "paragraph",
        text: "\"Kissan card balance check\" is one of the most searched questions about this card, so be careful with the answers circulating online. On the official pages read for this guide, the 8070 SMS is published as the registration channel, and no SMS balance-check format or public web balance-login portal was confirmed. The card itself is a Bank of Punjab product, so your balance and due amount are bank records: ask the Bank of Punjab through its official channels or a branch, and check the official portal for the latest figure and channel before entering your CNIC or card number on any website that promises a balance check. A site that is neither the Agriculture Department, the Punjab Portal nor the Bank of Punjab has no business holding your card details. The same caution applies to helpline numbers in forwarded messages: no helpline was confirmed on an official page read today, so take contact details only from the official department or bank pages.",
      },
      { type: "heading", level: 2, text: "Terms, repayment and conditions to know" },
      {
        type: "paragraph",
        text: "Plan the season backwards from repayment. The card is valid for six months, and a one-month grace period is provided after the six months for debt repayment or fund returns. The loan is interest-free, but it is still a loan: the amount spent on inputs must come back after harvest, and your eECIB credit record is part of verification, so a default can affect future borrowing. Spend only on the inputs the season genuinely needs, buy through authorised or registered dealers as the scheme intends, and keep receipts with your card record. Do not treat the per-acre cap as a target to spend in full — a smaller, well-timed input purchase that the crop can repay is better than a maximum draw followed by a weak harvest. If a newer phase changes the per-acre or per-season limit, the bank's record of your own card is what counts, so confirm your live limit with the Bank of Punjab and check the official portal for the latest figure.",
      },
      { type: "heading", level: 2, text: "Not the Livestock Card, and not Sindh's Hari Card" },
      {
        type: "paragraph",
        text: "Three similarly named cards cause real confusion. The Punjab Livestock Card is a separate Punjab scheme for calf fattening, with its own registration keyword on 8070 and animal-based eligibility — sending the livestock keyword will not register you for crop inputs, and pkc will not register animals. The Benazir Hari Card belongs to Sindh's agriculture support for hari farmers, not to Punjab landholders. And the Kissan Card itself is sometimes spelled \"Kisan Card\" in searches and posts; both spellings refer to the same Chief Minister Punjab Kissan Card, so search either way but register only through the official pkc SMS to 8070. Matching the card to your province and your farming type — crop inputs in Punjab, livestock fattening in Punjab, hari support in Sindh — saves a wasted season of waiting on the wrong list.",
      },
      { type: "heading", level: 2, text: "Complaint, appeal and where to go" },
      {
        type: "paragraph",
        text: "Take each problem to the office that owns the record. Land-record problems belong with PLRA; SIM-ownership problems with your mobile operator's registration against your CNIC; card-account and balance problems with the Bank of Punjab as issuer; and scheme questions — dealers, balloting lists, current phase — with the Agriculture Department through its official Kissan Card page. Keep your CNIC, the SMS reply and any bank paperwork together when you visit, and never hand your PIN to a dealer or intermediary. For related Punjab farm support, see the Livestock Card, the Green Tractor Scheme and the Punjab Irrigation page for canal water matters, or browse the Punjab portal hub.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official sources listed in the SEO spec, read on 14 December 2026. MyBillPak is an independent information site, not a government department; scheme terms change by phase, so confirm the latest position on the official portal before acting.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "Related guides on MyBillPak" },
      {
        type: "paragraph",
        text: "Compare these related guides before you apply:",
      },
      {
        type: "links",
        items: [
          { label: "Punjab Livestock Card", href: "/institution/punjab-livestock-card/" },
          { label: "Punjab Green Tractor Scheme", href: "/institution/punjab-green-tractor-scheme/" },
          { label: "PLRA land record (Fard)", href: "/institution/plra-land-record-fard/" },
          { label: "Benazir Hari Card Sindh", href: "/institution/benazir-hari-card-sindh/" },
          { label: "Punjab Irrigation canal water", href: "/institution/punjab-irrigation-canal-water/" },
          { label: "Punjab portal hub", href: "/punjab-portal/" },
        ],
      },
    ],
    sources: [
      { label: "Punjab Portal — CM Kissan Card scheme", href: "https://www.punjab.gov.pk/cm-kissan-card-scheme" },
      { label: "SMU Punjab — Kissan Card", href: "https://smu.punjab.gov.pk/kissan-card" },
      { label: "Agriculture Department Punjab — Kissan Card", href: "https://agripunjab.gov.pk/kissan-card" },
      { label: "Agriculture Department Punjab — CM initiatives", href: "https://www.agripunjab.gov.pk/agri-adp-cminitiatives" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "How do I do Punjab Kissan Card registration?", a: "Send an SMS with pkc, a space and your CNIC number to 8070, from a SIM registered on your own CNIC." },
      { q: "What is the kissan card loan limit per acre?", a: "The official scheme page caps it at Rs 30,000 per acre, up to Rs 150,000 per season; check the official portal for the latest figure for the current phase." },
      { q: "Who is eligible for the CM Punjab Kissan Card?", a: "Landholders of 1 to 12.5 acres with land record in PLRA and a PMD-verified SIM registered on their own CNIC, subject to NADRA and eECIB verification." },
      { q: "How do I do a kissan card balance check?", a: "No SMS balance format or public web balance portal was confirmed on official pages read today; your balance is a Bank of Punjab record, so ask the bank through official channels." },
      { q: "Which bank issues the Kissan Card?", a: "The Bank of Punjab, after registration and verification through PITB, PLRA, NADRA, PMD and eECIB." },
      { q: "What can I buy with the card?", a: "Agriculture inputs such as fertiliser and seed, through authorised vendors and registered dealers listed by the Agriculture Department." },
      { q: "How long do I have to repay?", a: "The card is valid for six months, with a one-month grace period after that for repayment." },
      { q: "Is the loan interest-free?", a: "Yes, the scheme page describes interest-free loans from sowing to harvesting, but the amount spent must still be repaid." },
      { q: "Is Kisan Card the same as Kissan Card?", a: "Yes — both spellings are used for the same Chief Minister Punjab Kissan Card; registration is pkc plus CNIC to 8070 either way." },
      { q: "Why is my application pending?", a: "Commonly a record mismatch: land not in PLRA in your name, SIM not registered on your CNIC, or a failed identity or credit check." },
    ],
    related: ["punjab-livestock-card", "punjab-green-tractor-scheme", "plra-land-record-fard", "benazir-hari-card-sindh"],
    keywords: "punjab kissan card, kisan card registration punjab, kissan card balance check, pkc 8070, kissan card loan limit per acre, cm punjab kissan card, punjab kissan card registration 8070",
    evidence: "Content pack + facts 2026-12-14: mybill-batch-2026-12-14/content/punjab-kissan-card.md, facts/punjab-kissan-card.facts.md (GSC zero impressions 2026-12-14, queries from search phrasing; check-portal items worded as such; Last updated, not Last verified).",
  },
);

/** Already-live pages in this portal (linked, NOT rebuilt). */
const LIVE_CARDS: HubCard[] = [
  {
    name: "LESCO — Electricity Bill",
    shortName: "LESCO",
    dept: "Lahore Electric Supply Company",
    category: "utilities",
    mode: "A",
    path: "/lesco-bill/",
    blurb:
      "Check your LESCO duplicate bill live — 14-digit reference number and the official portal's security code.",
    keywords: "LESCO bill Lahore electricity reference",
  },
  {
    name: "MEPCO — Electricity Bill",
    shortName: "MEPCO",
    dept: "Multan Electric Power Company",
    category: "utilities",
    mode: "A",
    path: "/mepco-bill/",
    blurb:
      "Check your MEPCO duplicate bill live — 14-digit reference number and the official portal's security code.",
    keywords: "MEPCO bill Multan electricity reference",
  },
  {
    name: "FESCO — Electricity Bill",
    shortName: "FESCO",
    dept: "Faisalabad Electric Supply Company",
    category: "utilities",
    mode: "A",
    path: "/fesco-bill/",
    blurb:
      "Check your FESCO duplicate bill live — 14-digit reference number and the official portal's security code.",
    keywords: "FESCO bill Faisalabad electricity reference",
  },
  {
    name: "GEPCO — Electricity Bill",
    shortName: "GEPCO",
    dept: "Gujranwala Electric Power Company",
    category: "utilities",
    mode: "A",
    path: "/gepco-bill/",
    blurb:
      "Check your GEPCO duplicate bill live — 14-digit reference number and the official portal's security code.",
    keywords: "GEPCO bill Gujranwala electricity reference",
  },
  {
    name: "IESCO — Electricity Bill",
    shortName: "IESCO",
    dept: "Islamabad Electric Supply Company",
    category: "utilities",
    mode: "A",
    path: "/iesco-bill/",
    blurb:
      "Check your IESCO duplicate bill live — 14-digit reference number and the official portal's security code.",
    keywords: "IESCO bill Islamabad Rawalpindi electricity reference",
  },
  {
    name: "SNGPL — Gas Bill",
    shortName: "SNGPL",
    dept: "Sui Northern Gas Pipelines Ltd",
    category: "utilities",
    mode: "B",
    path: "/sngpl-bill/",
    blurb:
      "Check your SNGPL gas bill on the official portal — 11-digit consumer number and captcha; helpline 1199.",
    keywords: "SNGPL gas bill consumer number sui northern",
  },
  {
    name: "WASA Lahore — Water Bill",
    shortName: "WASA Lahore",
    dept: "Water & Sanitation Agency Lahore",
    category: "utilities",
    mode: "B",
    path: "/wasa-lahore-bill/",
    blurb:
      "Check your WASA Lahore water bill — 8-digit account number; helpline 1334.",
    keywords: "WASA Lahore water bill account",
  },
  {
    name: "WASA Rawalpindi — Water Bill",
    shortName: "WASA Rawalpindi",
    dept: "Water & Sanitation Agency Rawalpindi",
    category: "utilities",
    mode: "B",
    path: "/wasa-rawalpindi-bill/",
    blurb:
      "Check your WASA Rawalpindi water bill with your consumer code (C-Code).",
    keywords: "WASA Rawalpindi water bill consumer code",
  },
  {
    name: "WASA Faisalabad — Water Bill",
    shortName: "WASA Faisalabad",
    dept: "Water & Sanitation Agency Faisalabad",
    category: "utilities",
    mode: "B",
    path: "/wasa-faisalabad-bill/",
    blurb:
      "Check your WASA Faisalabad water bill with your consumer or account number.",
    keywords: "WASA Faisalabad water bill consumer",
  },
  {
    name: "WASA Multan — Water Bill",
    shortName: "WASA Multan",
    dept: "Water & Sanitation Agency Multan",
    category: "utilities",
    mode: "B",
    path: "/wasa-multan-bill/",
    blurb:
      "Check your WASA Multan water bill with your consumer or account number.",
    keywords: "WASA Multan water bill consumer",
  },
  {
    name: "WASA Gujranwala — Water Bill",
    shortName: "WASA Gujranwala",
    dept: "Water & Sanitation Agency Gujranwala",
    category: "utilities",
    mode: "B",
    path: "/wasa-gujranwala-bill/",
    blurb:
      "Check your WASA Gujranwala water bill with your consumer or account number.",
    keywords: "WASA Gujranwala water bill consumer",
  },
  {
    name: "Suthra Punjab — Sanitation Bill",
    shortName: "Suthra Punjab",
    dept: "Suthra Punjab (Punjab Waste Management programme)",
    category: "utilities",
    mode: "B",
    path: "/suthra-punjab-bill/",
    blurb:
      "Check your Suthra Punjab sanitation bill with the 20-digit PSID from your bill; helpline 1139.",
    keywords: "Suthra Punjab sanitation bill PSID LWMC",
  },
  {
    name: "Punjab Vehicle Verification (MTMIS)",
    shortName: "MTMIS Vehicle Check",
    dept: "Excise, Taxation & Narcotics Control Dept, Punjab",
    category: "transport",
    mode: "B",
    path: "/punjab-vehicle-verification/",
    blurb:
      "Verify a Punjab-registered vehicle by registration number — owner, make/model, chassis and token tax status.",
    keywords: "MTMIS Punjab vehicle verification registration excise",
  },
  {
    name: "Punjab e-Challan (PSCA)",
    shortName: "Punjab e-Challan",
    dept: "Punjab Safe Cities Authority",
    category: "transport",
    mode: "B",
    path: "/punjab-e-challan/",
    blurb:
      "Check a Punjab traffic e-challan by vehicle number and owner CNIC — violation, photo, amount and PSID.",
    keywords: "Punjab e-challan PSCA traffic fine PSID",
  },
];

export function buildHubRecords(): RouteRecord[] {
  const portal = getPortalMeta("punjab");
  const all: HubCard[] = [...INSTITUTIONS, ...V2_INSTITUTIONS, ...LIVE_CARDS];
  const cardsByPath = new Map(all.map((c) => [c.path, c]));
  return [
    buildPortalRecord(portal, all),
    ...[...INSTITUTIONS, ...V2_INSTITUTIONS].map((inst) =>
      buildInstitutionRecord(inst, portal, cardsByPath),
    ),
  ];
}
