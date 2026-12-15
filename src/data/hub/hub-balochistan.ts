/**
 * Hub data — Balochistan portal.
 *
 * Source: ~/workspace/mybill-delivery/hub-verify-sindh-kpk-balochistan-2026-12-10.md
 * (Balochistan table B1–B9; verified 10 Dec 2026). Every URL, step,
 * input, fee, helpline and warning below comes from that file's rows.
 * Index-verified rows (direct fetch failed, corroborated by indexed
 * official pages / recent guides) are flagged on their pages: Q-WASA,
 * Balochistan land record, Balochistan Excise and BBISE. Omitted per
 * the verify-first rule: the Quetta Traffic Police e-challan ONLINE
 * CHECK (no portal exists — paper slip + counters only), the
 * balochistan-zameen.gob.pk domain (cited by one guide, not
 * independently verified — not linked, not mentioned), and the
 * unverified board domain bbiseqta.edu.pk (old site, now redirects).
 */

import type { RouteRecord } from "../../router/routes";
import {
  buildInstitutionRecord,
  buildPortalRecord,
  getPortalMeta,
  type HubCard,
  type HubInstitution,
} from "./hubTypes";
import { V2_INSTITUTIONS } from "./hub-balochistan-v2";

const EVIDENCE =
  "hub-verify-sindh-kpk-balochistan-2026-12-10.md, Balochistan table";

const INSTITUTIONS: HubInstitution[] = [
  {
    slug: "qwasa-quetta-bill",
    diagram: "bill-water",
    path: "/institution/qwasa-quetta-bill/",
    portal: "balochistan",
    name: "Q-WASA Quetta — Water Bill",
    shortName: "Q-WASA Quetta",
    dept: "Quetta Water & Sanitation Authority",
    category: "utilities",
    mode: "B",
    officialUrl: "https://qwasa.gob.pk",
    officialLabel: "qwasa.gob.pk",
    isNew: true,
    indexVerified: true,
    blurb:
      "Find your Q-WASA Quetta water bill on the authority's online billing portal — use your consumer details.",
    title: "Q-WASA Quetta Water Bill — Online Billing — MyBillPak",
    description:
      "Q-WASA Quetta water bill: find your bill on the online billing portal at qwasa.gob.pk with your consumer details.",
    intro: [
      "The Quetta Water & Sanitation Authority (Q-WASA) has an online billing portal linked from its website, qwasa.gob.pk — go to Citizen Services and choose \"Find my bill\" to reach it, then Generate Bill or View Bill.",
      "Enter your consumer details from the bill to generate or view it. The exact field labels could not be read (the direct fetch was blocked by the host's firewall, \"Unauthorized Access\"), so this page describes the navigation only and invents no field names. The billing portal host is linked from qwasa.gob.pk — the authority's site is the front door, not the billing host.",
      "Most people searching for a Q-WASA bill online want one of two things: a fresh copy of the current water bill, or a duplicate because the paper bill never arrived or was lost. Both start the same way, on qwasa.gob.pk, because the authority's own website is the verified front door and the billing portal sits behind its Citizen Services menu. Starting from the authority's homepage also protects you from lookalike pages that copy the Q-WASA name — the address to trust is the .gob.pk one, and the \"Find my bill\" link you follow from there is the authority's own route into its billing system.",
      "Before you begin, keep the paper bill beside you if you have one, because the portal asks for your consumer details exactly as they appear on it. If the details you type do not match the authority's record, re-check each character against the bill rather than guessing a variation. For anything the portal cannot settle — a new connection, a complaint, or a billing dispute — the authority's office is on New Zarghoon Road, Quetta, the helpline is 081 9211609, and the website carries a complaint form asking for your name, email, phone, subject and a description of the problem.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Hanna_lake_near_Quetta.jpg/960px-Hanna_lake_near_Quetta.jpg",
      alt: "Hanna Lake near Quetta, Balochistan",
      caption: "Hanna Lake near Quetta. Photo: Sana.iqbal, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 675,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "Open the Q-WASA website at qwasa.gob.pk.",
      "Go to Citizen Services and choose \"Find my bill\" to reach the online billing portal.",
      "Choose Generate Bill or View Bill.",
      "Enter your consumer details from the bill and submit.",
    ],
    stepsUr: [
      "Q-WASA ki website qwasa.gob.pk kholein.",
      "Citizen Services mein jayein aur \"Find my bill\" muntakhib karein — online billing portal khul jaye ga.",
      "Generate Bill ya View Bill muntakhib karein.",
      "Bill se apne consumer details darj karein aur submit karein.",
    ],
    inputs: [
      "Consumer or account details from the bill (\"use your consumer details\")",
      "The exact field labels could not be read — the portal was not directly fetchable",
    ],
    warnings: [
      "The authority's name is Q-WASA (Quetta Water & Sanitation Authority) — not \"QWS\".",
      "Use qwasa.gob.pk as the front door; the billing portal is linked from it.",
      "Verification note: the site is confirmed by indexed official pages, but the direct fetch was blocked by the host firewall (\"Unauthorized Access\") — a live-browser re-check is recommended.",
    ],
    helpline: "081 9211609",
    faqs: [
      {
        q: "How do I find my Q-WASA Quetta water bill?",
        a: "On qwasa.gob.pk: go to Citizen Services, choose \"Find my bill\" to reach the online billing portal, then Generate Bill or View Bill, and enter your consumer details from the bill.",
      },
      {
        q: "What do I need to check my Q-WASA bill?",
        a: "Your consumer or account details from the bill. The exact field labels could not be read, so this page does not list them.",
      },
      {
        q: "How do I get a new Q-WASA connection?",
        a: "You need an attested CNIC copy, an attested sale deed, an E&T assessment copy and a site plan.",
      },
      {
        q: "How do I complain to Q-WASA?",
        a: "Through the complaint form on the website (name, email, phone, subject, description) or by calling 081 9211609.",
      },
      {
        q: "Where is the Q-WASA office?",
        a: "New Zarghoon Road, Quetta. The helpline is 081 9211609.",
      },
    ],
    related: [
      "balochistan-land-record",
      "balochistan-vehicle-verification",
      "quetta-driving-licence-verification",
    ],
    keywords: "Q-WASA Quetta water bill consumer find my bill",
    evidence: `${EVIDENCE}, B1 Q-WASA row (INDEX)`,
  },
  {
    slug: "balochistan-land-record",
    diagram: "fard-balochistan",
    path: "/institution/balochistan-land-record/",
    portal: "balochistan",
    name: "Balochistan Land Record — Fard (Guide)",
    shortName: "Balochistan Land Record",
    dept: "Board of Revenue Balochistan (BLRMIS)",
    category: "land",
    mode: "B",
    officialUrl: "https://balochistan-zameen.gob.pk",
    officialLabel: "balochistan-zameen.gob.pk",
    isNew: true,
    blurb: "Balochistan land record guide: how to get a fard where online search is limited, BLRMIS and Markaz-e-Sahooliyat centres, mutation, registry and complaints.",
    title: "Balochistan Land Record: Fard, BLRMIS & Mutation Guide",
    description: "Balochistan land record guide: how to get a fard where online search is limited, BLRMIS and Markaz-e-Sahooliyat centres, mutation, registry and complaints.",
    h1: "Balochistan Land Record — How to Get a Fard, BLRMIS Status and Mutation",
    ctaLabel: "Visit the official Balochistan Zameen / BLRA portal",
    ctaNote: "Leaving MyBillPak takes you to the official Balochistan land-records portal, where any fee, form or status shown there replaces the general guidance on this page.",
    hideCtaUrl: true,
    ogImage: "/og-land-revenue.png",
    lastUpdated: "2026-12-15",
    dateLabel: "Last updated",
    faqHeading: "Balochistan Land Record FAQs — fard, BLRMIS and mutation",
    quickFacts: [
      { label: "Authority", value: "Board of Revenue Balochistan / Balochistan Land Records Authority (BLRA)" },
      { label: "Official portal", value: "balochistan-zameen.gob.pk" },
      { label: "Portal services shown", value: "eStamping, Registry of Deeds, Markaz-e-Sahooliyat, Grievance" },
      { label: "Useful links shown", value: "Property Register, Tax Calculator, Fee Schedules, Complaint" },
      { label: "BLRA address shown", value: "2-Kilometer DHA Housing Society, Quetta" },
      { label: "Fard fee and time", value: "Check the official portal for the latest figure" },
    ],
    intro: [
      "A Balochistan land record search does not work like Punjab's or Sindh's, so start with the right expectation: this guide explains how to get a fard in Balochistan where online service is limited, what the BLRMIS digitisation programme is meant to change, and how mutation and registry fit together. The official portal read for this page, balochistan-zameen.gob.pk, presents itself around public facilitation projects — eStamping, Registry of Deeds, Markaz-e-Sahooliyat and Grievance — with useful-information links for Property Register, Tax Calculator, Fee Schedules and Complaint. It is run for the Balochistan Land Records Authority, whose Quetta address and phone number are printed on the homepage. Treat that portal, and the revenue office for the district where the land sits, as the authority — not a dealer, a photocopy, or a website selling an instant download.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What a fard proves — and what it does not" },
      {
        type: "paragraph",
        text: "A fard is an extract of the revenue record for a piece of land: the recorded owner or owners, the share, the area and identifiers such as mouza, khewat and khasra, and entries that affect the holding. Buyers ask for it because a sale deed alone only shows what a seller claimed; the fard shows what the revenue record currently says. Read it as a snapshot, not a guarantee. A fard can be genuine yet old, genuine yet for a different khasra, or genuine while a dispute, a pending mutation or a charge sits elsewhere in the file. That is why the practical rule in every province applies with extra force where records are partly paper: get a fresh fard close to payment, match every identifier against the deed and the plot on the ground, and ask what entries have been made since the copy in the seller's hand was issued. Roman Urdu mein: purani fard par paisa na dein, taza fard lein aur khasra number zameen se milayein.",
      },
      { type: "heading", level: 2, text: "BLRMIS status: digitisation is a programme, not a switch" },
      {
        type: "paragraph",
        text: "BLRMIS — the Balochistan Land Records Management Information System — is the name attached to computerising the province's revenue record, and the honest summary for a citizen is that coverage has been built in stages rather than switched on province-wide at once. The official portal homepage read today carries a news item about Markaz-e-Sahooliyat Khanozai advancing digital land record services, and describes the wider aim as making the revenue system more transparent, efficient and citizen-friendly. What it did not confirm on the page read today is a district-by-district list of where a computerised fard is issued today, or a public search where anyone can type a khasra number and see the owner. So do not plan around a forwarded list of \"online districts.\" Ask the facilitation centre or tehsil office for your district whether your mouza is computerised, partly entered, or still on the manual register, and check the official portal for the latest figure and coverage before travelling.",
      },
      { type: "heading", level: 2, text: "How to get a fard where online service is limited" },
      {
        type: "paragraph",
        text: "Prepare as if the visit will be in person, because for many holdings it still will be. Carry your original CNIC and a copy, every identifier you have for the land — district, tehsil, mouza, khewat and khasra numbers — any old fard, registry or allotment paper, and the seller's CNIC copy if you are verifying before a purchase. At a Markaz-e-Sahooliyat or Arazi Record Centre, expect identity checking and a fee challan before the extract is issued; where the record is manual, the patwari and tehsil revenue staff hold the register and the copy comes through that office instead. No fard fee or issue time was confirmed on an official page read today, so check the official portal for the latest figure, pay only against a proper challan or receipt, and keep the receipt with the fard. If staff say the record is not yet computerised, ask which office holds the manual register and get that answer in writing where possible — it saves a second wasted trip.",
      },
      { type: "heading", level: 2, text: "Mutation (intiqal) after a sale, gift or inheritance" },
      {
        type: "paragraph",
        text: "Registry and mutation are two different steps, and confusing them leaves buyers exposed. Registry records the deed; mutation — intiqal — updates the revenue record so the new owner's name replaces or joins the old entry. Until mutation is entered and attested through the revenue process, the next fard may still show the seller, which is exactly the gap in which double-sale and inheritance disputes grow. After any purchase, gift or inheritance division, ask the revenue office what mutation application, documents and fee apply in that district, follow the entry until it is attested, and then obtain a fresh fard showing the updated position. Timelines and fees were not confirmed on an official page read today, so check the official portal for the latest figure rather than accepting a dealer's estimate. The same discipline applies to heirs: a family understanding is not a record entry, and the fard will keep naming the deceased until the inheritance mutation is done.",
      },
      { type: "heading", level: 2, text: "Registry, tax calculator and fee schedules on the portal" },
      {
        type: "paragraph",
        text: "The portal homepage groups Registry of Deeds with eStamping as facilitation projects, and lists Property Register, Tax Calculator and Fee Schedules under useful information. Use those tools to prepare, not to conclude. A calculator output is only as good as the value and category typed into it, and stamp duty, registration charges and valuation tables change with budgets and notifications. Before a deed is written, confirm the current valuation basis and each charge with the Sub-Registrar or revenue office handling the transaction, and check the official portal for the latest figure on the day you pay. Keep the challans, the deed and the later mutation entry together as one file: together they tell the full story of the transfer, while any one document alone can mislead a future buyer, a bank, or your own family.",
      },
      { type: "heading", level: 2, text: "Settlement, revenue offices and correcting the record" },
      {
        type: "paragraph",
        text: "Some problems are not fard problems at all. A wrong name spelling, a missing heir, an area that does not match the map, or land under settlement or GIS-based measurement needs the revenue hierarchy — patwari, tehsildar, Assistant Commissioner and Deputy Commissioner level offices, with the Board of Revenue above them — rather than a fresh extract repeating the same error. The portal homepage mentions a GIS Based Land Settlement workshop under the Board of Revenue, which is a reminder that measurement and record correction are active work in the province. If your entry is wrong, apply for correction through the district revenue office with your supporting documents, keep diary numbers for every application, and use the portal's Grievance or Complaint route if a case stalls without explanation. Do not pay anyone who promises to \"fix\" a record entry privately; a correction that is not entered through the revenue process protects nobody.",
      },
      { type: "heading", level: 2, text: "Buying safely in Balochistan — a short checklist" },
      {
        type: "paragraph",
        text: "Before paying for land anywhere in Balochistan: obtain a fresh fard yourself or watch it being issued; match mouza, khasra, area and owner name against the deed and the physical plot; ask whether the mouza is computerised or manual and where the register sits; confirm registry charges and stamp duty officially on the day; complete mutation after registry and pull a post-mutation fard; and keep every challan and receipt. In Gwadar, also check the scheme side with the Gwadar Development Authority, because a revenue record and a development-authority approval answer different questions. If a seller resists any of these steps, that resistance is information. Roman Urdu mein: jo bechne wala taza fard aur mutation se katraye, us deal se ruk kar pehle record mukammal check karein.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official sources listed in the SEO spec, read on 15 December 2026. MyBillPak is an independent information site, not a government department; fees, coverage and procedures change, so confirm the latest position on the official portal before acting.",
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
          { label: "Balochistan portal hub", href: "/balochistan-portal/" },
          { label: "Balochistan e-Stamping", href: "/institution/balochistan-e-stamping/" },
          { label: "GDA Gwadar", href: "/institution/gda-gwadar/" },
          { label: "PLRA land record (Fard)", href: "/institution/plra-land-record-fard/" },
          { label: "Sindh Zameen land record", href: "/institution/sindh-zameen-land-record/" },
          { label: "KP land record e-Fard", href: "/institution/kp-land-record-efard/" },
        ],
      },
    ],
    sources: [
      { label: "Balochistan Zameen / BLRA portal", href: "https://balochistan-zameen.gob.pk" },
      { label: "Board of Revenue Balochistan", href: "https://bor.balochistan.gov.pk" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    helpline: "(081) 9202667",
    faqs: [
      { q: "Can I check Balochistan land records online?", a: "No public khasra search was confirmed on the official portal homepage read today; it highlights facilitation centres, registry, e-stamping and grievance services, so plan on the centre or revenue office for your district." },
      { q: "How do I get a fard in Balochistan?", a: "Take your CNIC and the land identifiers — district, tehsil, mouza, khewat and khasra — to the Markaz-e-Sahooliyat or Arazi Record Centre where computerised, or the tehsil revenue office where the register is manual." },
      { q: "What is the Balochistan fard fee?", a: "No fee was confirmed on an official page read today; check the official portal for the latest figure and pay only against a challan or receipt." },
      { q: "What is BLRMIS?", a: "The Balochistan Land Records Management Information System, the programme computerising revenue records in stages; coverage by district should be confirmed on the official portal or at your district office." },
      { q: "Which districts are computerised under BLRMIS?", a: "A current district list was not confirmed on an official page read today, so ask the facilitation centre or tehsil office whether your mouza is computerised before travelling." },
      { q: "What is the difference between registry and mutation?", a: "Registry records the deed; mutation (intiqal) updates the revenue record into the new owner's name, and a fresh fard afterwards should show the change." },
      { q: "What phone number does the BLRA publish?", a: "The portal homepage lists (081) 9202667 and the BLRA address at 2-Kilometer DHA Housing Society, Quetta." },
      { q: "Someone offered an instant online Balochistan fard — is it official?", a: "Treat it as unverified: no such public download was confirmed on the official portal read today, and a fard should come from the centre or revenue office holding the record." },
      { q: "Where do I complain about a land-record problem?", a: "The portal lists Grievance and Complaint routes; keep your application diary numbers and documents ready when you file." },
      { q: "Does a fard alone prove a plot is safe to buy?", a: "No — match a fresh fard against the deed and the plot, confirm charges officially, complete mutation after registry, and check scheme approval separately where a development authority applies." },
    ],
    related: ["balochistan-e-stamping", "gda-gwadar", "plra-land-record-fard", "sindh-zameen-land-record"],
    keywords: "balochistan land record online, fard balochistan, BLRMIS, balochistan zameen, arazi record centre balochistan, mutation balochistan, markaz e sahooliyat, balochistan land record fard",
    evidence: "Content pack + facts 2026-12-15: mybill-batch-2026-12-15/content/balochistan-land-record.md, facts/balochistan-land-record.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
  },
  {
    slug: "balochistan-vehicle-verification",
    diagram: "vehicle-reg-balochistan",
    path: "/institution/balochistan-vehicle-verification/",
    portal: "balochistan",
    name: "Balochistan Excise — Vehicle Verification & Tax",
    shortName: "Balochistan Excise",
    dept: "Balochistan Excise & Taxation Department",
    category: "transport",
    mode: "B",
    officialUrl: "https://excise.balochistan.gov.pk",
    officialLabel: "excise.balochistan.gov.pk",
    isNew: true,
    indexVerified: true,
    blurb:
      "Verify a Balochistan vehicle by registration number and district — go through excise.balochistan.gov.pk, not a forwarded link.",
    title: "Balochistan Vehicle Verification & Token Tax — MyBillPak",
    description:
      "Verify a Balochistan vehicle by registration number + district on excise.balochistan.gov.pk. Token tax by PSID.",
    intro: [
      "The Balochistan Excise & Taxation Department's site is excise.balochistan.gov.pk (homepage and services read 24 October 2026; the department's July–September 2025 newsletter confirms the web verification launch). Verification needs the registration number and the district — 35 districts, including Quetta, Gwadar, Hub, Kech/Turbat, Khuzdar and Lasbela.",
      "Token tax: a lifetime option for cars up to 1000cc (Rs 10,500–12,000); larger cars Rs 1,400–2,000 per year; EV motor-vehicle tax is waived till 30 June 2030. The NADRA Pak ID app now shows Balochistan digital registration cards. Tax is paid with a PSID at taxes.excise.gob.pk, reached through the department's site.",
      "Vehicle verification matters most at the moment of buying or selling: a buyer in Quetta, Gwadar, Hub or any of the other districts covered wants to confirm that the registration number on the plate matches the Excise Department's record before money changes hands. Because the check needs the district as well as the registration number, have both ready — a correct number searched under the wrong district will not give you the confirmation you are looking for. The same departmental site also covers the plate-status check, by district and vehicle type, and the token-tax side, where the lifetime option for cars up to 1000cc and the yearly rates for larger cars are set out above.",
      "Treat the route into the form as part of the verification itself. The form lives on a .com address with no government branding, so the only safe way in is the link on the department's own homepage at excise.balochistan.gov.pk; a forwarded link from a seller, a dealer or a messaging group proves nothing about where it really leads. If you are paying token tax rather than verifying, the payment side generates a PSID from your mobile number, registration number and district, and the NADRA Pak ID app now also shows Balochistan digital registration cards for owners who prefer to carry the card on their phone.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Balochistan_road_and_landscape_WP_0015410.jpg/960px-Balochistan_road_and_landscape_WP_0015410.jpg",
      alt: "The coastal highway road near Gwadar, Balochistan",
      caption: "The coastal highway near Gwadar, Balochistan. Photo: M.bilalkhan7007, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 506,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Open the department's website at excise.balochistan.gov.pk.",
      "Go to Services and choose Online Vehicle Verification.",
      "Enter the district and the registration number, then verify.",
      "For a plate-status check, use the district and vehicle type.",
      "For tax payment, use your mobile number, registration number and district — it generates a PSID (taxes.excise.gob.pk).",
    ],
    stepsUr: [
      "Department ki website excise.balochistan.gov.pk kholein.",
      "Services mein jayein aur Online Vehicle Verification muntakhib karein.",
      "Zila aur registration number darj karein, phir verify karein.",
      "Plate status check ke liye zila aur vehicle type istemal karein.",
      "Tax adaigi ke liye mobile number, registration number aur zila dein — PSID banaye gi (taxes.excise.gob.pk).",
    ],
    inputs: [
      "Verification: registration number + district (35 districts incl. Quetta, Gwadar, Hub, Kech/Turbat, Khuzdar, Lasbela)",
      "Tax payment: mobile number + registration number + district → PSID (taxes.excise.gob.pk)",
    ],
    warnings: [
      "The verification form itself sits on etanb.com — a .com with no government branding — reached only through the department homepage link. Route yourself through excise.balochistan.gov.pk and do not trust a forwarded link to the form.",
      "Verification note: the portal is confirmed by indexed official pages and the department newsletter, but the direct fetch could not be completed — a live-browser re-check is recommended.",
    ],
    faqs: [
      {
        q: "How do I verify a Balochistan-registered vehicle?",
        a: "On excise.balochistan.gov.pk: Services → Online Vehicle Verification, with the district and registration number.",
      },
      {
        q: "What is the warning about the verification form?",
        a: "The form itself sits on etanb.com (a .com with no government branding), reached only via the department homepage link. Go through excise.balochistan.gov.pk and do not trust a forwarded link.",
      },
      {
        q: "How much is Balochistan token tax?",
        a: "A lifetime option for cars up to 1000cc (Rs 10,500–12,000); larger cars Rs 1,400–2,000 per year; EV motor-vehicle tax is waived till 30 June 2030.",
      },
      {
        q: "How do I pay Balochistan token tax?",
        a: "With your mobile number, registration number and district — it generates a PSID (taxes.excise.gob.pk).",
      },
      {
        q: "Can I see my Balochistan registration card on my phone?",
        a: "Yes — the NADRA Pak ID app now shows Balochistan digital registration cards.",
      },
    ],
    related: [
      "quetta-driving-licence-verification",
      "balochistan-land-record",
      "qwasa-quetta-bill",
    ],
    keywords: "Balochistan Excise vehicle verification token tax PSID",
    evidence: `${EVIDENCE}, B3 Balochistan Excise row (INDEX)`,
  },
  {
    slug: "quetta-driving-licence-verification",
    diagram: "licence-quetta",
    path: "/institution/quetta-driving-licence-verification/",
    portal: "balochistan",
    name: "Quetta Traffic Police — Driving Licence Verification",
    shortName: "Quetta Driving Licence",
    dept: "Quetta Traffic Police",
    category: "transport",
    mode: "B",
    officialUrl: "https://qtp.gob.pk",
    officialLabel: "qtp.gob.pk",
    isNew: true,
    blurb:
      "Verify a Quetta driving licence by CNIC on qtp.gob.pk — the licence verification card is front and centre.",
    title: "Quetta Driving Licence Verification by CNIC — MyBillPak",
    description:
      "Verify a Quetta driving licence by 13-digit CNIC on qtp.gob.pk. Online licence appointments on the same site.",
    intro: [
      "The Quetta Traffic Police site is qtp.gob.pk — its homepage shows a LICENSE VERIFICATION card front and centre, and verification is by CNIC. The same site also takes online licence appointments, and the Balochistan Traffic Police Android app (50,000+ downloads, updated 29 July 2026) adds licence and violations history.",
      "The office is SSP Traffic, Spinny Road, Quetta; the phone is 081-9213316 and the email is info@qtp.gob.pk. Note: dlims.balochistan.gov.pk is claimed by one weaker source — qtp.gob.pk is the evidenced primary address.",
      "A Quetta driving licence check is usually needed for a practical reason: an employer wants to confirm a driver's licence before handing over a vehicle, a licence holder wants to be sure the record is in order before renewal, or a family member is checking the status on someone's behalf. In each case the check runs on the CNIC, not on the licence number, so the 13-digit CNIC of the licence holder is the one detail to have ready before opening qtp.gob.pk. Typing the CNIC carefully matters — a single wrong digit either returns nothing or, worse, leaves you unsure whether the licence itself or your typing is the problem.",
      "The Quetta Traffic Police site is worth knowing beyond this one check. The same homepage that carries the LICENSE VERIFICATION card also takes online licence appointments, so a renewal or a fresh application can be booked without first visiting the office to ask. For the record you carry with you, the Balochistan Traffic Police Android app adds licence and violations history, which is the closest thing Quetta has to an online challan record — there is no separate public e-challan lookup portal, so anyone offering one should not be trusted with your CNIC.",
      "If the online check does not settle your question, the office to approach is SSP Traffic on Spinny Road, Quetta, by phone on 081-9213316 or by email at info@qtp.gob.pk. Keep to the evidenced address throughout: dlims.balochistan.gov.pk is claimed by one weaker source only, while qtp.gob.pk is the site whose homepage, verification card and appointment option were read and confirmed. Entering your CNIC on the wrong lookalike domain is the one mistake this page exists to prevent.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Main_street_of_QUETTA_MEEZAN_CHOCK_PAKISTAN.jpeg/960px-Main_street_of_QUETTA_MEEZAN_CHOCK_PAKISTAN.jpeg",
      alt: "A main street at Meezan Chowk, Quetta, in the morning",
      caption: "A main street at Meezan Chowk, Quetta. Photo: Biba khan, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 1200,
      variant: "inset",
      after: 2,
    },
    stepsEn: [
      "Open the Quetta Traffic Police site at qtp.gob.pk.",
      "Go to Driving License, then License Verification.",
      "Enter your 13-digit CNIC, tick the captcha, and submit to verify.",
      "For a licence appointment, use the online appointment option on the same site.",
    ],
    stepsUr: [
      "Quetta Traffic Police ki site qtp.gob.pk kholein.",
      "Driving License par jayein, phir License Verification par.",
      "Apna 13-digit CNIC darj karein, captcha tick karein aur submit karein.",
      "Licence appointment ke liye usi site par online appointment option istemal karein.",
    ],
    inputs: ["13-digit CNIC and a captcha tick"],
    warnings: [
      "dlims.balochistan.gov.pk is claimed by one weaker source — qtp.gob.pk is the evidenced primary address. Do not use the weaker-claimed domain.",
    ],
    helpline: "081-9213316",
    faqs: [
      {
        q: "How do I verify a Quetta driving licence?",
        a: "On qtp.gob.pk: Driving License → License Verification, with your 13-digit CNIC and a captcha tick.",
      },
      {
        q: "Can I book a licence appointment online?",
        a: "Yes — online licence appointments are on the same site (qtp.gob.pk).",
      },
      {
        q: "Is there a Balochistan traffic app?",
        a: "Yes — the Balochistan Traffic Police Android app (50,000+ downloads, updated 29 July 2026) adds licence and violations history.",
      },
      {
        q: "What is the Quetta Traffic Police helpline?",
        a: "081-9213316. The office is SSP Traffic, Spinny Road, Quetta; email info@qtp.gob.pk.",
      },
      {
        q: "Is dlims.balochistan.gov.pk the right site?",
        a: "No — that domain is claimed by one weaker source. qtp.gob.pk is the evidenced primary address.",
      },
    ],
    related: [
      "balochistan-vehicle-verification",
      "bpsc-jobs",
      "bbise-quetta-result",
    ],
    keywords: "Quetta driving licence verification CNIC traffic police",
    evidence: `${EVIDENCE}, B4 Quetta Traffic Police row (FETCH)`,
  },
  {
    slug: "bpsc-jobs",
    diagram: "psid-bpsc",
    path: "/institution/bpsc-jobs/",
    portal: "balochistan",
    name: "BPSC — Jobs, Apply & Results",
    shortName: "BPSC",
    dept: "Balochistan Public Service Commission",
    category: "jobs",
    mode: "B",
    officialUrl: "https://bpsc.gob.pk",
    officialLabel: "bpsc.gob.pk",
    isNew: true,
    blurb:
      "Apply for Balochistan government jobs on bpsc.gob.pk — online fee via 1Link since 5 May 2026, no green challan.",
    title: "BPSC Jobs — Apply Online — MyBillPak",
    description:
      "BPSC jobs: apply online on bpsc.gob.pk — CNIC account, fee via 1Link/1Bill (PSID) since 5 May 2026. Not bpsc.gov.pk.",
    intro: [
      "The Balochistan Public Service Commission (BPSC) recruits for Balochistan government posts on bpsc.gob.pk — the live site lists its functions, latest news, downloads and jobs. Apply Online (apply_now) takes you to a candidate account: log in with your CNIC, select the advertisement, fill it in, and pay the fee online.",
      "The fee is paid online via 1Link/1Bill (PSID) since 5 May 2026 — the old green challan is gone. The Admission Certificate (your roll-number slip) is issued on the site. The office is on Samangali Road, Quetta 87300.",
      "For a candidate in Balochistan, the BPSC application is a sequence where each stage depends on the one before it: the CNIC candidate account comes first, the advertisement selection second, and the online fee payment last. Creating the account early, before a closing date is near, means the education and domicile details the advertisement asks for can be entered calmly and checked against your documents rather than typed in a hurry. Because every advertisement states its own requirements, read the specific advertisement for the post you want instead of relying on what a previous year's advertisement asked for.",
      "The fee step is where older habits now cause trouble. Since 5 May 2026 the fee is paid online via 1Link/1Bill with a PSID, and the green challan that candidates used to deposit at a bank counter no longer exists — anyone still offering to deposit a BPSC challan for you is working from an outdated routine. Keep the PSID payment record safe until your Admission Certificate appears on the site, since that certificate, your roll-number slip, is the document that admits you to the test.",
      "Two address traps surround this commission. The first is bpsc.gov.pk, which is not Balochistan's commission at all; the second is that \"BPSC\" also names Bihar's commission in India, so search results mix the two. The Balochistan commission is bpsc.gob.pk, its office is on Samangali Road, Quetta 87300, and its helpline is 081-9203264 for candidates whose account, payment or certificate question the website does not answer.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Quetta-City.jpg/960px-Quetta-City.jpg",
      alt: "Quetta at dusk, with clouds over the Chiltan mountain peak",
      caption: "Quetta at dusk, beneath the Chiltan peak. Photo: Zalmay harun87, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 506,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "Open bpsc.gob.pk and go to Apply Online (apply_now).",
      "Log in to your candidate account with your CNIC.",
      "Select the advertisement, fill in the education and domicile details, and submit.",
      "Pay the fee online via 1Link/1Bill (PSID) — the old green challan is gone.",
      "Get your Admission Certificate (roll-number slip) from the site.",
    ],
    stepsUr: [
      "bpsc.gob.pk kholein aur Apply Online (apply_now) par jayein.",
      "Apne candidate account mein CNIC se log in karein.",
      "Ishtehar muntakhib karein, taleem aur domicile ki tafseel bhar dein aur submit karein.",
      "Fee online 1Link/1Bill (PSID) se ada karein — purani green challan khatam ho gayi hai.",
      "Apna Admission Certificate (roll-number slip) site se lein.",
    ],
    inputs: [
      "Candidate account: CNIC login",
      "Education and domicile details, as the BPSC advertisement states",
      "Fee: online via 1Link/1Bill (PSID) since 5 May 2026 (old green challan gone)",
    ],
    warnings: [
      "bpsc.gov.pk is NOT Balochistan's commission — use bpsc.gob.pk only. (\"BPSC\" also = Bihar, India.)",
    ],
    helpline: "081-9203264",
    faqs: [
      {
        q: "How do I apply for a BPSC job?",
        a: "Online on bpsc.gob.pk: Apply Online (apply_now), log in with your CNIC, select the advertisement, fill in the education and domicile details, and pay the fee online via 1Link/1Bill.",
      },
      {
        q: "How do I pay the BPSC fee?",
        a: "Online via 1Link/1Bill (PSID) since 5 May 2026. The old green challan is gone.",
      },
      {
        q: "Where is my BPSC Admission Certificate?",
        a: "The Admission Certificate (roll-number slip) is issued on bpsc.gob.pk.",
      },
      {
        q: "Is bpsc.gov.pk the Balochistan commission?",
        a: "No. bpsc.gov.pk is NOT Balochistan's commission — use bpsc.gob.pk only. (\"BPSC\" also = Bihar, India.)",
      },
      {
        q: "Where is the BPSC office?",
        a: "Samangali Road, Quetta 87300. The helpline is 081-9203264.",
      },
    ],
    related: [
      "bbise-quetta-result",
      "balochistan-land-record",
      "quetta-driving-licence-verification",
    ],
    keywords: "BPSC Balochistan jobs apply 1Link PSID",
    evidence: `${EVIDENCE}, B5 BPSC row (FETCH)`,
  },
  {
    slug: "bbise-quetta-result",
    diagram: "roll-bbise-quetta",
    path: "/institution/bbise-quetta-result/",
    portal: "balochistan",
    name: "BBISE Quetta — Result",
    shortName: "BBISE Quetta",
    dept: "Balochistan Board of Intermediate & Secondary Education, Quetta",
    category: "boards",
    mode: "B",
    officialUrl: "https://bbise.edu.pk",
    officialLabel: "bbise.edu.pk",
    isNew: true,
    indexVerified: true,
    blurb:
      "Check BBISE Quetta results by roll number — all Balochistan districts, SSC and HSSC.",
    title: "BBISE Quetta Result by Roll Number — MyBillPak",
    description:
      "BBISE Quetta result: check by roll number on bbise.edu.pk (SSC/HSSC). Covers all Balochistan districts.",
    intro: [
      "The Balochistan Board of Intermediate & Secondary Education (BBISE), Quetta is the province's board — it covers all Balochistan districts. Its new site is bbise.edu.pk (the old bbiseqta.edu.pk redirects here). The result portal is bbise.edu.pk/Result: choose SSC or HSSC, then enter the roll number, year, session and class and search.",
      "The 2026 results: SSC on 7 May 2026, HSSC on 20 July 2026. Gazette copies are on the Notifications page. No SMS result service is listed for this board.",
      "Result day for BBISE Quetta covers the whole province at once, because this single board in Quetta examines SSC and HSSC candidates from every Balochistan district. That scale is why the result portal asks for more than a roll number: the level, year, session and class together pin your roll number to one examination, since the same number can exist again in another year or session. Having your roll-number slip beside you while you search removes most failed attempts, which usually come from a wrong session or class rather than a missing result.",
      "Enter the roll number as digits only, exactly as printed, and if the portal returns nothing, work through the four fields one at a time before assuming the result is not out. The 2026 announcements — SSC on 7 May 2026 and HSSC on 20 July 2026 — show the board's usual order, with the secondary result first and the intermediate result following in the summer. For schools and colleges that need the complete picture rather than one candidate, the gazette copies on the Notifications page are the official record of the whole result.",
      "One route does not exist for this board: no SMS result service is listed, so a message promising your BBISE result by text, or a third-party site asking for payment to reveal it, is not the board. The board's own address also changed — the old bbiseqta.edu.pk redirects to bbise.edu.pk — so bookmarks and shared links from earlier years should be updated to the current site and its /Result portal.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Classroom_1_-_WASH_in_schools_-_Pakistan_%2838435105931%29.jpg/960px-Classroom_1_-_WASH_in_schools_-_Pakistan_%2838435105931%29.jpg",
      alt: "Students in a school classroom in Pakistan",
      caption: "A school classroom in Pakistan. Photo: SuSanA Secretariat, CC BY-SA 2.0, via Wikimedia Commons.",
      width: 900,
      height: 598,
      variant: "card",
      after: 2,
    },
    stepsEn: [
      "Open the board's website at bbise.edu.pk.",
      "Go to Results — the result portal is at bbise.edu.pk/Result.",
      "Choose SSC or HSSC.",
      "Enter your roll number (digits only), year, session and class, then Search Result.",
      "Gazette copies are on the Notifications page.",
    ],
    stepsUr: [
      "Board ki website bbise.edu.pk kholein.",
      "Results par jayein — result portal bbise.edu.pk/Result par hai.",
      "SSC ya HSSC muntakhib karein.",
      "Apna roll number (sirf digits), saal, session aur class darj karein, phir Search Result par click karein.",
      "Gazette ki copies Notifications page par hain.",
    ],
    inputs: [
      "Level: SSC or HSSC",
      "Roll number (digits only), year, session and class",
    ],
    warnings: [
      "The old site bbiseqta.edu.pk redirects to the new site — use bbise.edu.pk.",
      "No SMS result service is listed for this board.",
    ],
    faqs: [
      {
        q: "How do I check my BBISE Quetta result?",
        a: "On bbise.edu.pk: go to Results (bbise.edu.pk/Result), choose SSC or HSSC, and enter your roll number (digits only), year, session and class.",
      },
      {
        q: "Which districts does BBISE Quetta cover?",
        a: "All Balochistan districts.",
      },
      {
        q: "When were the 2026 results announced?",
        a: "SSC on 7 May 2026 and HSSC on 20 July 2026.",
      },
      {
        q: "Where are the gazettes?",
        a: "On the Notifications page of bbise.edu.pk.",
      },
      {
        q: "Is bbiseqta.edu.pk still the board's site?",
        a: "No — the old site redirects to the new one. Use bbise.edu.pk.",
      },
    ],
    related: [
      "bpsc-jobs",
      "balochistan-land-record",
      "quetta-driving-licence-verification",
    ],
    keywords: "BBISE Quetta result roll number SSC HSSC Balochistan",
    evidence: `${EVIDENCE}, B6 BBISE row (INDEX)`,
  },
];

const LIVE_CARDS: HubCard[] = [
  {
    path: "/qesco-bill/",
    name: "QESCO — Electricity Bill",
    shortName: "QESCO",
    dept: "Quetta Electric Supply Company",
    category: "utilities",
    mode: "A",
    blurb:
      "Check your QESCO duplicate bill live — 14-digit reference number and the official portal's security code.",
    keywords: "QESCO bill Quetta electricity reference",
  },
  {
    path: "/ssgc-bill/",
    name: "SSGC — Gas Bill",
    shortName: "SSGC",
    dept: "Sui Southern Gas Company",
    category: "utilities",
    mode: "B",
    blurb:
      "Check your SSGC gas bill on the official portal — your customer number from the bill.",
    keywords: "SSGC gas bill customer number Sindh Balochistan",
  },
];

export function buildHubRecords(): RouteRecord[] {
  const portal = getPortalMeta("balochistan");
  const all: HubCard[] = [...INSTITUTIONS, ...V2_INSTITUTIONS, ...LIVE_CARDS];
  const cardsByPath = new Map(all.map((c) => [c.path, c]));
  return [
    buildPortalRecord(portal, all),
    ...[...INSTITUTIONS, ...V2_INSTITUTIONS].map((inst) =>
      buildInstitutionRecord(inst, portal, cardsByPath),
    ),
  ];
}
