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
    blurb: "Verify a Balochistan vehicle by registration number through Excise Balochistan: check owner record, token tax, transfer, plates and correction routes.",
    title: "Balochistan Vehicle Verification by Registration No.",
    description: "Verify a Balochistan vehicle by registration number through Excise Balochistan: check owner record, token tax, transfer, plates and correction routes.",
    h1: "Balochistan Vehicle Verification — Check Registration Record Online",
    ctaLabel: "Visit the official Excise Balochistan website",
    ctaNote: "Leaving MyBillPak opens the official Excise, Taxation and Anti-Narcotics Department Balochistan website, where vehicle registration and tax services are published by the department itself.",
    hideCtaUrl: true,
    ogImage: "/og-transport-vehicle.png",
    lastUpdated: "2026-12-16",
    dateLabel: "Last updated",
    faqHeading: "Balochistan vehicle verification FAQs — record, tax, transfer and plates",
    quickFacts: [
      { label: "Authority", value: "Excise, Taxation and Anti-Narcotics Department, Balochistan" },
      { label: "Official site", value: "excise.balochistan.gov.pk" },
      { label: "Vehicle function", value: "Registration of motor vehicles and road tax" },
      { label: "Online service", value: "Web-based vehicle verification launched" },
      { label: "Token tax", value: "Lifetime option for non-commercial vehicles" },
      { label: "Transfer safeguard", value: "Biometric verification of seller and buyer" },
    ],
    intro: [
      "Balochistan vehicle verification means checking a vehicle's registration record with the province's own Excise department before you buy it, transfer it or pay its tax. The responsible body is the Excise, Taxation and Anti-Narcotics Department, Government of Balochistan, whose official website is excise.balochistan.gov.pk and which has launched web-based online vehicle verification. This guide explains how to check a record by registration number, read token tax and transfer position, and handle new registration, plates, corrections and duplicate documents without relying on unofficial look-alike sites.",
    ],
    sections: [
      { type: "heading", level: 2, text: "Which department holds Balochistan vehicle records" },
      {
        type: "paragraph",
        text: "The department's official website states its functions under the Rules of Business 2012, including assessment and collection of taxes on professions, trades, callings and employment, on urban immovable property, and registration of motor vehicles together with collecting road tax with federal withholding and income tax. In other words, the same department that registers your vehicle also collects its motor vehicle tax, which is why verification, token tax and transfer all run through Excise rather than through the traffic police or a development authority. The department works through north and south zones with district excise offices across Balochistan, so the district where a vehicle was registered matters when a record needs correction. Tax rates, registration fees and plate charges are revised by finance legislation, so check the official portal for the latest figure before paying anyone a quoted amount.",
      },
      { type: "heading", level: 2, text: "How to verify a vehicle by registration number" },
      {
        type: "paragraph",
        text: "Reach the verification service through the department's own website, excise.balochistan.gov.pk, rather than through a forwarded link or a search advertisement, because unofficial sites borrow provincial names to look official. The department's own newsletter confirms that web-based online vehicle verification has been launched, alongside smart cards replacing traditional registration books. Enter the registration number exactly as it appears on the plate and registration book or smart card, and select the registration district if the form asks for it — a vehicle registered in Hub, Gwadar, Khuzdar or Turbat is not a Quetta record, and searching the wrong district can return nothing. Then compare what the record shows with the vehicle in front of you and the seller's documents: owner name, make and model, chassis and engine numbers, and registration district should all agree. If no record appears, or details conflict, do not pay and have the district Excise office check the file. Roman Urdu mein: number plate aur registration book ka number bilkul waisa hi likhein jaisa darj hai, aur district bhi sahi chunein.",
      },
      { type: "heading", level: 2, text: "Token tax, road tax and lifetime payment" },
      {
        type: "paragraph",
        text: "Verification and tax payment are related but separate steps: a record can exist while tax is outstanding, so ask for the vehicle's tax position as part of any purchase. Balochistan has introduced lifetime motor vehicle tax for non-commercial vehicles, alongside the yearly pattern many owners know as token tax, and the department publicises online tax payment through its official channels. Which option applies to a particular vehicle, what period is already paid, and what amount is due depend on the vehicle's category and record, so check the official portal for the latest figure and generate any payment through official challan or e-payment routes in the correct registration number. Keep the paid receipt with the registration documents, because a buyer will ask for it and a roadside check may too. Never hand token money to an intermediary without an official receipt showing your vehicle's number.",
      },
      { type: "heading", level: 2, text: "Transfer of ownership and biometric verification" },
      {
        type: "paragraph",
        text: "When a Balochistan-registered vehicle changes hands, the transfer must be recorded with Excise so the registration record names the new owner; an unrecorded sale leaves tax, challan and liability questions pointing at the wrong person. The department has introduced biometric verification for seller and buyer at the time of registration and transfer, a safeguard against impersonation and disputed sales, so both parties should expect identity verification as part of the process. Before paying, verify the record, confirm the seller is the recorded owner or is lawfully authorised to sell, check tax dues, and agree in writing who bears transfer fee and any outstanding amounts. Fees and tax components on transfer change, so check the official portal for the latest figure. Complete the transfer promptly after purchase and keep the updated smart card or registration document, transfer receipt and sale agreement together.",
      },
      { type: "heading", level: 2, text: "New registration, number plates and personalised marks" },
      {
        type: "paragraph",
        text: "A new or newly imported vehicle, or one brought into Balochistan for registration, is registered through the district Excise office for the owner's area, with the department allocating the registration mark and issuing the registration document — increasingly a smart card rather than a traditional book, as the department rolls smart cards out. Balochistan has also introduced personalised registration marks linked with the owner's CNIC and a personalised vanity plate scheme for owners of vehicles registered in the province. Eligibility, available series and charges for personalised marks are set by the department and can change, so check the official portal for the latest figure before committing to a mark. Use only plates issued through Excise; a plate that does not match the registration record creates problems at every check, and a delayed plate should be followed up with the issuing district office with your receipt in hand.",
      },
      { type: "heading", level: 2, text: "Correction, duplicate book or card, and offices" },
      {
        type: "paragraph",
        text: "Records go wrong: a misspelt owner name, a wrong engine digit, a lost registration book or smart card. Corrections and duplicates are handled by the Excise office that holds the vehicle's file, normally the registration district, and the department will want identity proof, the vehicle documents you still hold, and an explanation supported by evidence for any change to the record. Do not try to correct a record through a dealer or an unofficial website, and do not buy a vehicle whose chassis or engine number does not match its record on the promise that it will be fixed later — that mismatch must be resolved by Excise before money moves. If you are unsure which office holds the file, start from the registration district shown in the record and ask that office to direct you. No helpline number was verified on an official department page read for this guide, so take contact details only from excise.balochistan.gov.pk and check the official portal for the latest figure or contact route.",
      },
      { type: "heading", level: 2, text: "Balochistan vs other provinces — MTMIS and look-alike sites" },
      {
        type: "paragraph",
        text: "Each province keeps its own vehicle database, and the portals do not search each other's records. MTMIS is the Punjab Excise system; a Balochistan-registered vehicle will not be verified through Punjab, Sindh, Khyber Pakhtunkhwa or Islamabad portals, and a Punjab-registered vehicle will not appear in Balochistan's record. Sites calling themselves MTMIS Balochistan are not the department — the official route starts at excise.balochistan.gov.pk. If a vehicle carries plates from another province but is being sold in Quetta or Hub, verify it with that province's Excise portal, using the KP vehicle verification guide linked below for Khyber Pakhtunkhwa, and think carefully about transfer and tax implications before buying across provinces. For driving licence questions in the provincial capital, see the Quetta driving licence verification guide, and browse the Balochistan portal hub for related services.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official sources listed in the SEO spec, read on 16 December 2026. MyBillPak is an independent information site, not a government department; rates and services change, so confirm the latest position on the official portal before acting.",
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
          { label: "Quetta driving licence verification", href: "/institution/quetta-driving-licence-verification/" },
          { label: "KP vehicle verification", href: "/institution/kp-vehicle-verification/" },
          { label: "QDA Quetta housing schemes", href: "/institution/qda-quetta-housing-schemes/" },
          { label: "Balochistan land record", href: "/institution/balochistan-land-record/" },
          { label: "GDA Gwadar", href: "/institution/gda-gwadar/" },
        ],
      },
    ],
    sources: [
      { label: "Excise Balochistan home", href: "https://excise.balochistan.gov.pk" },
      { label: "Excise Balochistan newsletter Jul–Sep 2025", href: "https://excise.balochistan.gov.pk/wp-content/uploads/2025/11/EXC-NEWSLETTER-JULY-SEP-2025.pdf" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "How do I verify a Balochistan vehicle online?", a: "Reach the online vehicle verification service through excise.balochistan.gov.pk, enter the registration number exactly as on the plate and book, and select the registration district if asked." },
      { q: "Which department holds Balochistan vehicle records?", a: "The Excise, Taxation and Anti-Narcotics Department, Government of Balochistan, which registers motor vehicles and collects road tax." },
      { q: "What should the verification record match?", a: "Owner name, make and model, chassis and engine numbers and registration district should agree with the vehicle and the seller's documents." },
      { q: "No record appears for my number — what now?", a: "Recheck the number and district, then have the district Excise office check the file before paying for the vehicle." },
      { q: "How does Balochistan token tax work?", a: "Motor vehicle tax is collected by Excise, with a lifetime option introduced for non-commercial vehicles; check the official portal for the latest figure for your vehicle." },
      { q: "Is biometric verification required on transfer?", a: "The department has introduced biometric verification of seller and buyer at registration and transfer, so expect identity verification for both parties." },
      { q: "Can I get a personalised number plate in Balochistan?", a: "Personalised registration marks linked with the owner's CNIC and a vanity plate scheme have been introduced; check the official portal for the latest figure and eligibility." },
      { q: "What if my registration book or smart card is lost?", a: "Apply for a duplicate through the Excise office holding the vehicle's file, with identity proof and the documents you still hold." },
      { q: "Is there an MTMIS for Balochistan?", a: "MTMIS is Punjab's system; Balochistan vehicles are verified through the Balochistan Excise department's own service." },
      { q: "What is the Excise Balochistan helpline?", a: "No helpline was verified on an official department page read today; take contact details only from excise.balochistan.gov.pk." },
    ],
    related: ["quetta-driving-licence-verification", "kp-vehicle-verification", "qda-quetta-housing-schemes", "balochistan-land-record"],
    keywords: "excise balochistan vehicle check, quetta vehicle verification online, balochistan token tax check, vehicle transfer balochistan, mtmis balochistan, balochistan vehicle verification",
    evidence: "Content pack + facts 2026-12-16: mybill-batch-2026-12-16/content/balochistan-vehicle-verification.md, facts/balochistan-vehicle-verification.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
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
    blurb: "Verify a Quetta driving licence by CNIC on qtp.gob.pk: learner, permanent, duplicate and international licence routes, renewal, correction and complaints.",
    title: "Quetta Driving Licence Verification by CNIC Online",
    description: "Verify a Quetta driving licence by CNIC on qtp.gob.pk: learner, permanent, duplicate and international licence routes, renewal, correction and complaints.",
    h1: "Quetta Driving Licence Verification by CNIC — Learner, Permanent and Duplicate",
    ctaLabel: "Visit the official Quetta Traffic Police website",
    ctaNote: "Leaving MyBillPak opens the official Quetta Traffic Police website, where licence verification through CNIC is offered.",
    hideCtaUrl: true,
    ogImage: "/og-transport-vehicle.png",
    lastUpdated: "2026-12-16",
    dateLabel: "Last updated",
    faqHeading: "Quetta driving licence verification FAQs — CNIC check, learner and duplicate",
    quickFacts: [
      { label: "Authority", value: "Quetta Traffic Police, Balochistan" },
      { label: "Official site", value: "qtp.gob.pk" },
      { label: "Verification", value: "Through CNIC number, per official home page" },
      { label: "Services shown", value: "Learner, permanent, international and duplicate licence" },
      { label: "Province", value: "Balochistan — not Punjab DLIMS or Sindh DLS" },
      { label: "Fees", value: "Check the official portal for the latest figure" },
    ],
    intro: [
      "Quetta driving licence verification starts on qtp.gob.pk, the official Quetta Traffic Police website, whose home page states plainly: \"Get your verification through your CNIC number.\" That one line matters because Balochistan licences are not checked on Punjab's DLIMS, Sindh's DLS or a Motorway Police record. This guide explains how to verify a Quetta-issued licence by CNIC, how the learner, permanent, international and duplicate routes shown on the official site fit together, and what to do when the online record does not match the card in your wallet.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What Quetta Traffic Police handles" },
      {
        type: "paragraph",
        text: "The official home page presents Quetta Traffic Police as Balochistan's traffic force, with road-safety messaging for Balochistan's roads and a digitised services section. Four licence services are displayed side by side: licence verification, learner permit, permanent licence and international licence, with duplicate licence requirements also shown. Treat that menu as the authoritative map of what the department offers online or describes online. If a private website promises a Balochistan licence without a test, a home-delivered card for cash, or verification for a fee, it is not describing the official route. Equally, a licence issued by another province will not become a Quetta record simply because the holder now lives in Balochistan; the issuing authority's record is the one to check first.",
      },
      { type: "heading", level: 2, text: "How to verify a licence by CNIC" },
      {
        type: "paragraph",
        text: "Open qtp.gob.pk yourself by typing the address, rather than following a forwarded link, and choose the licence verification service. Enter the holder's CNIC number exactly as printed on the CNIC, complete any security check the form presents, and submit. Then compare every field returned against the physical card: name spelling, licence type, vehicle category and validity dates where shown. A match on name alone is not enough — a motorcycle-only category does not authorise driving a car, and an expired permanent licence is not made valid by appearing online. Save a dated screenshot for your own records, but never share a CNIC screenshot publicly; it is an identity document number, not a receipt. Roman Urdu mein: CNIC number sirf official qtp.gob.pk par likhein, kisi agent ya ghair-rasmi website ko na dein.",
      },
      { type: "heading", level: 2, text: "Learner permit to permanent licence" },
      {
        type: "paragraph",
        text: "The official site separates the learner permit from the permanent licence, and that sequence is the safe way to plan. A learner stage comes first, with its own requirements page, followed by the permanent licence criteria. Read both requirement lists on qtp.gob.pk before visiting any office, because document lists, age or medical conditions and test arrangements can be revised by the department. Prepare originals and copies of identity documents the site asks for, keep photographs recent, and do not pay anyone who offers to skip the test. Check the official portal for the latest figure for any fee, and pay only through the channel the department itself directs. If the requirements pages do not answer a point — for example a category upgrade from motorcycle to car — ask the licence branch before booking travel or leave from work.",
      },
      { type: "heading", level: 2, text: "Renewal, duplicate and international licence" },
      {
        type: "paragraph",
        text: "Duplicate licence requirements have their own section on the official home page, which tells you the department expects a defined document set for a lost or damaged card rather than a fresh application from scratch. For renewal, first verify the existing record by CNIC so you know the category and expiry the system holds, then follow the renewal instructions currently published or given at the branch; check the official portal for the latest figure and validity period instead of relying on an old fee chart. The international licence service is likewise listed separately: it depends on holding a valid underlying licence, so verify that record first and confirm current document requirements on the official site before planning travel. In every case, a card that cannot be verified online deserves a branch visit before it is relied on abroad or by an employer.",
      },
      { type: "heading", level: 2, text: "When the record is missing or wrong" },
      {
        type: "paragraph",
        text: "No result does not automatically prove a licence is fake, and a wrong category does not fix itself. Re-check the CNIC digits, confirm the licence was actually issued in Balochistan, and try again later if the site is slow. Older or manually issued licences may need the issuing branch to reconcile the record — that is a question for Quetta Traffic Police, not for a middleman. Take the original card, CNIC and any old receipts to the licence office, explain the mismatch in writing, and keep copies of everything submitted with dates and the name of the counter where you submitted it. Do not drive on a category the record does not show while a correction is pending, and do not accept a handwritten assurance as a substitute for a corrected record you can verify again by CNIC.",
      },
      { type: "heading", level: 2, text: "Quetta versus other provinces" },
      {
        type: "paragraph",
        text: "Each province keeps its own licence record. Punjab licences are checked through DLIMS, Sindh through its Driving License Sindh system, Khyber Pakhtunkhwa through its traffic police channels, and motorway-related matters through NHMP. Searching a Quetta licence on another province's portal, or a Punjab licence on qtp.gob.pk, produces a misleading \"no record\". Employers verifying a driver's licence should ask where it was issued and check that authority. Drivers who move provinces should ask the new province's licensing authority what transfer or fresh-licence route applies, rather than assuming the old record migrates. The sibling guides linked below cover Sindh, KP and Punjab so you can repeat the same careful check in the right system.",
      },
      { type: "heading", level: 2, text: "Complaints and safe contact" },
      {
        type: "paragraph",
        text: "No helpline number was verified on the official Quetta Traffic Police page read for this guide, so take contact details only from qtp.gob.pk itself and check the official portal for the latest figure or contact route. Avoid phone numbers in forwarded messages, comments and look-alike pages, especially any that ask for payment to \"activate\" verification. For a complaint, write down the date, office, service sought and documents submitted, and keep the verification screenshot and receipts together. Browse the Balochistan portal hub for related vehicle and challan services, and verify the vehicle separately from the licence — a genuine licence does not prove a vehicle's registration or tax record is clean.  Keep the verification result with your CNIC copy and licence copy in one folder, and re-verify after any renewal, duplicate issue or correction so the record you rely on is the record the department holds today, not the one you remember from an older card.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official source listed in the SEO spec, read on 16 December 2026. MyBillPak is an independent information site, not a government department; licence requirements change, so confirm the latest position on the official portal before acting.",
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
          { label: "Balochistan vehicle verification", href: "/institution/balochistan-vehicle-verification/" },
          { label: "Sindh driving licence verification", href: "/institution/sindh-driving-licence-verification/" },
          { label: "KP driving licence verification", href: "/institution/kp-driving-licence-verification/" },
          { label: "DLIMS driving licence (Punjab)", href: "/institution/dlims-driving-licence/" },
          { label: "NHMP Motorway Police", href: "/institution/nhmp-motorway-police/" },
        ],
      },
    ],
    sources: [
      { label: "Quetta Traffic Police home", href: "https://qtp.gob.pk" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "How do I verify a Quetta driving licence online?", a: "Open qtp.gob.pk, choose licence verification and enter the holder's CNIC number, as the official home page directs." },
      { q: "Can I verify a Balochistan licence by CNIC only?", a: "The official site says verification is through your CNIC number; complete any security check the form shows." },
      { q: "Will a Punjab licence show on qtp.gob.pk?", a: "No — check the issuing province's system, such as DLIMS for Punjab or DLS for Sindh." },
      { q: "What licence services does Quetta Traffic Police list?", a: "Licence verification, learner permit, permanent licence, international licence and duplicate licence requirements." },
      { q: "What is the Quetta licence fee?", a: "Check the official portal for the latest figure; do not rely on old charts or agents." },
      { q: "What if my licence record does not appear?", a: "Re-check the CNIC digits and issuing province, then take the card and CNIC to the licence branch for reconciliation." },
      { q: "How do I get a duplicate licence in Quetta?", a: "Follow the duplicate licence requirements on qtp.gob.pk and confirm current documents at the branch." },
      { q: "Do I need a valid licence for an international licence?", a: "Verify your underlying licence record first and confirm current requirements on the official site." },
      { q: "What is the Quetta Traffic Police helpline?", a: "No helpline was verified on the official page read today; take contact details only from qtp.gob.pk." },
      { q: "Does licence verification also check my vehicle?", a: "No — vehicle registration and tax are separate records; use the Balochistan vehicle verification guide." },
    ],
    related: ["balochistan-vehicle-verification", "sindh-driving-licence-verification", "kp-driving-licence-verification", "dlims-driving-licence"],
    keywords: "balochistan driving licence verification by cnic, qtp licence verification, quetta learner permit, quetta permanent licence, duplicate driving licence quetta, quetta driving licence verification",
    evidence: "Content pack + facts 2026-12-16: mybill-batch-2026-12-16/content/quetta-driving-licence-verification.md, facts/quetta-driving-licence-verification.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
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
    blurb: "Apply online for BPSC jobs in Balochistan: Advertisement 10/2026, Rs 800 fee through 1Link PSID, domicile rules, tests and 12 January 2027 closing date here.",
    title: "BPSC Jobs Balochistan: Apply Online, Fee & Last Date",
    description: "Apply online for BPSC jobs in Balochistan: Advertisement 10/2026, Rs 800 fee through 1Link PSID, domicile rules, tests and 12 January 2027 closing date here.",
    h1: "BPSC Jobs in Balochistan — Apply Online, Fee and Closing Date",
    ctaLabel: "Apply on the official BPSC website",
    ctaNote: "Leaving MyBillPak opens the Balochistan Public Service Commission website, where applications, roll number slips and notices are published.",
    hideCtaUrl: true,
    ogImage: "/og-jobs-courses.png",
    lastUpdated: "2026-12-17",
    dateLabel: "Last updated",
    faqHeading: "BPSC jobs FAQs — Advertisement 10/2026, fee, domicile and roll number slips",
    quickFacts: [
      { label: "Commission", value: "Balochistan Public Service Commission Quetta" },
      { label: "Current advertisement", value: "Consolidated Advertisement No 10/2026 dated 8 December 2026" },
      { label: "Closing date", value: "12 January 2027" },
      { label: "Fee", value: "Rs 800 for BPS-16 and BPS-17 posts" },
      { label: "Payment", value: "Generic PSID through 1Link channels" },
      { label: "Apply", value: "Online only at bpsc.gob.pk" },
    ],
    intro: [
      "BPSC jobs are applied for online only at bpsc.gob.pk, with no hard copy of the online application required. The current Consolidated Advertisement No 10/2026, dated Quetta 8 December 2026, invites applications for initial recruitment to posts in various Government of Balochistan departments and closes on 12 January 2027. The application fee for BPS-16 and BPS-17 posts is Rs 800, deposited online through a generic PSID via 1Link banking channels.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What BPSC recruits for" },
      {
        type: "paragraph",
        text: "The Balochistan Public Service Commission conducts tests, examinations and interviews for initial recruitment to the civil services of the province in B-16 to B-21, except posts specified in the schedule to its functions rules, and to any other posts referred by the government. Its work is organised through recruitment, examination, result, research, regulation, administration, accounts, secrecy, information technology and human resource branches. For candidates, that means BPSC is the examining commission, not the department where you will finally serve. Read the advertisement post by post: department, basic pay scale, qualification, experience, gender eligibility, age limit, syllabus and zonal allocation all sit against each post. Advertisement 10/2026 includes posts across departments such as Social Welfare, Health, Communication Works, Urban Planning, Climate Change and Environment, Prosecution, Irrigation and Anti-Corruption, so a general claim that all graduates can apply for all posts is wrong.",
      },
      { type: "heading", level: 2, text: "Advertisement 10/2026 posts and eligibility" },
      {
        type: "paragraph",
        text: "Posts in the advertisement include Speech Therapist, Sub-Divisional Officer or Assistant Director, Assistant Engineer, Assistant Director environment, Pharmacist, Drug Analyst, Drug Inspector, Audiologist, Tutor Nurse, Head Nurse, Social Welfare Officer, Senior Special Education Teacher, Braille Instructor, Assistant District Public Prosecutor and Investigation Officer, mostly in B-17 with Investigation Officer in B-16. Each post carries its own qualification, such as relevant degrees, professional registration where required, or experience for nursing posts, and most state that both male and female candidates are eligible. Age is calculated on the closing date, and the advertisement prints age limits with general relaxation wording that must be read exactly for your post and category rather than summarised from another advertisement. Eligibility is determined after the screening, professional test or examination on detailed scrutiny, and ineligible candidatures can be cancelled even if a candidate appeared in or qualified the test, so apply only where you meet every condition.",
      },
      { type: "heading", level: 2, text: "Domicile, zonal allocation and experience rules" },
      {
        type: "paragraph",
        text: "Candidates should submit the local or domicile certificate of their district. A married female candidate not already in government service who wishes to apply on her husband local or domicile must submit his certificate containing her name, and for in-service candidates the certificate endorsed in the service record is accepted. Vacancies are allocated by zone under the Government of Balochistan Recruitment Policy of 1991, with women, minority and disabled quotas printed against relevant posts, so your district and zone affect the seats you compete for. Experience, unless otherwise prescribed, means post-qualification experience in a regular full-time paid job, plus relevant on-job training after obtaining the required qualification up to the closing date; part-time, honorary, apprentice and internee experience is not counted. The government also reserves the right not to fill a vacancy or to fill more or less than the number announced.",
      },
      { type: "heading", level: 2, text: "How to apply online and pay the Rs 800 fee" },
      {
        type: "paragraph",
        text: "Complete your BPSC profile first, entering educational data and uploading images of degrees, detailed marks certificates and related documents before applying, as the commission advises on its homepage. Then submit the online application for the exact post at bpsc.gob.pk before 12 January 2027; no extra time is allowed for postal transit and applications after the due date are not accepted. Deposit Rs 800 for BPS-16 and BPS-17 posts online through the generic PSID via 1Link channels, including mobile banking such as EasyPaisa and JazzCash and banking apps, ATMs, internet banking, or over the counter at a 1Link member bank branch, following the guidelines under the Jobs tab. Roman Urdu mein: fees sirf PSID aur 1Link se jama karein, kisi shakhs ko naqad na dein. Keep payment proof and application details safe, and do not send a bank challan or treasury receipt to BPSC unless instructed; the commission says preserve it and produce it when appearing in the exam where applicable.",
      },
      { type: "heading", level: 2, text: "Test, roll number slip, viva voce and documents" },
      {
        type: "paragraph",
        text: "Admission certificates or roll number slips for the screening MCQ or written test will be placed on bpsc.gob.pk, candidates are advised to visit frequently, and intimation is also sent through SMS. Bring original CNIC and the downloaded admission certificate or roll number slip at the test. Syllabus is printed per post, commonly MCQs in the relevant subject or technology, with some subjective papers such as English composition and current affairs or criminal law where stated. Candidates who qualify for viva voce are informed by post, SMS and telephone to furnish one set of verified and attested documents within ten days of the BPSC notice, including photographs, matric and intermediate documents, degree transcripts, CNIC, experience certificate where required, local or domicile certificate and departmental permission for government servants. Incomplete or incorrect documents, or missing the ten-day window, can lead to rejection, so keep documents ready before results.",
      },
      { type: "heading", level: 2, text: "Mistakes, troubleshooting and limitations" },
      {
        type: "paragraph",
        text: "The costly mistakes are applying without the required qualification, experience, gender, religion or local and domicile position, submitting a fake or bogus application, and waiting until the closing date when profile or payment problems cannot be fixed. BPSC warns that such applications may cause serious difficulty in future. Another mistake is paying a person who promises a post, test pass or merit place; the only fee in this advertisement is Rs 800 through the official PSID and 1Link route. If you cannot log in or are not registered, BPSC advises creating an account using the step-by-step guidelines in downloadable PDF format on its home page, and reducing bank challan image size to less than 200 KB before uploading where an upload is required. For recruitment queries, Advertisement 10/2026 prints Deputy Director Recruitment phone 081-9201601. Future advertisements will have different posts, fees and dates; check the official portal for the latest figure and date.",
      },
      {
        type: "paragraph",
        text: "Prepare for the test from the syllabus printed against your post, not from a generic BPSC guess paper. Relevant-subject MCQs reward the degree and professional knowledge the qualification already requires, while subjective papers need structured writing practice. Keep CNIC, domicile, degrees and experience papers in one verified set from application day, because the ten-day document window after viva voce qualification leaves little time to chase attestations.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official sources listed in the SEO spec, read on 17 December 2026. MyBillPak is an independent information site, not a government department; posts, quotas and dates are advertisement-specific, so confirm the latest position on the official portal before acting.",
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
          { label: "KPPSC Jobs", href: "/institution/kppsc-jobs/" },
          { label: "BEF Balochistan Schools", href: "/institution/bef-balochistan-schools/" },
          { label: "B-TEVTA Balochistan Courses", href: "/institution/b-tevta-balochistan-courses/" },
          { label: "BEEF Balochistan Scholarship", href: "/institution/beef-balochistan-scholarship/" },
          { label: "Balochistan Health Card", href: "/institution/balochistan-health-card/" },
        ],
      },
    ],
    sources: [
      { label: "BPSC Home", href: "https://bpsc.gob.pk" },
      { label: "BPSC Consolidated Advertisement No 10/2026", href: "https://bpsc.gob.pk/uploads/Jobs/1796814893.pdf" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    helpline: "081-9201601",
    faqs: [
      { q: "What is the last date for BPSC Advertisement 10/2026?", a: "The closing date printed in the advertisement is 12 January 2027." },
      { q: "How do I apply for BPSC jobs?", a: "Online only through bpsc.gob.pk; no hard copy of the online application is required." },
      { q: "What is the BPSC application fee?", a: "Rs 800 for BPS-16 and BPS-17 posts in Advertisement 10/2026." },
      { q: "How is the fee paid?", a: "Online through a generic PSID via 1Link channels such as mobile banking, ATMs, internet banking or member bank branches." },
      { q: "Is Balochistan domicile required?", a: "Candidates should submit the local or domicile certificate of their district, with the married female and in-service rules in the advertisement." },
      { q: "What is zonal allocation?", a: "Vacancies are allocated by zone under the Government of Balochistan Recruitment Policy of 1991, with quotas printed per post." },
      { q: "How do I get my roll number slip?", a: "Admission certificates or roll number slips are placed on bpsc.gob.pk and candidates are also intimated through SMS." },
      { q: "What must I bring to the test?", a: "Original CNIC and the downloaded admission certificate or roll number slip." },
      { q: "When are documents submitted?", a: "Viva voce qualifiers must furnish verified and attested documents within ten days of the BPSC notice." },
      { q: "What phone number is printed for recruitment queries?", a: "081-9201601 for Deputy Director Recruitment in Advertisement 10/2026." },
    ],
    related: ["kppsc-jobs", "bef-balochistan-schools", "b-tevta-balochistan-courses", "beef-balochistan-scholarship"],
    keywords: "bpsc advertisement 10 2026, bpsc application fee 800 psid, bpsc roll number slip, bpsc domicile zonal allocation, bpsc jobs last date january 2027, bpsc jobs balochistan apply online",
    evidence: "Content pack + facts 2026-12-17: mybill-batch-2026-12-17/content/bpsc-jobs.md, facts/bpsc-jobs.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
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
