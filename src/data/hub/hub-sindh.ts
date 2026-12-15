/**
 * Hub data — Sindh portal.
 *
 * Source: ~/workspace/mybill-delivery/hub-verify-sindh-kpk-balochistan-2026-12-10.md
 * (Sindh table S1–S17; verified 10 Dec 2026). Every URL, step, input,
 * fee, helpline and warning below comes from that file's rows.
 * Index-verified rows (direct fetch failed, corroborated by indexed
 * official pages / recent guides) are flagged on their pages:
 * e-Stamping Sindh (HTTP 403), TRACS (DNS/network), DLS Sindh (stale
 * 2024 fragment), e-Pay Sindh (DNS/network). Omitted per the
 * verify-first rule: the old CTPL portal (replaced by TRACS Oct 2025),
 * the unverified BIEK online-result subdomain (biek.com.pk), and the
 * directory-only board domains (bisehyd.edu.pk, bisesukkur.edu.pk,
 * biselrk.com, bisemirpurkhas.edu.pk). BSEK (Matric, Karachi) is built
 * per the parent's de-dup instruction from the S13 note naming
 * bsek.edu.pk — no full row exists, so its page is flagged
 * index-verified and the report calls for a live re-check.
 */

import type { RouteRecord } from "../../router/routes";
import {
  buildInstitutionRecord,
  buildPortalRecord,
  getPortalMeta,
  type HubCard,
  type HubInstitution,
} from "./hubTypes";
import { V2_INSTITUTIONS } from "./hub-sindh-v2";

const EVIDENCE = "hub-verify-sindh-kpk-balochistan-2026-12-10.md, Sindh table";

const INSTITUTIONS: HubInstitution[] = [
  {
    slug: "sindh-zameen-land-record",
    diagram: "fard-sindh",
    path: "/institution/sindh-zameen-land-record/",
    portal: "sindh",
    name: "Sindh Zameen — Land Record (LARMIS)",
    shortName: "Sindh Zameen",
    dept: "Board of Revenue, Sindh (Sindh Zameen Platform)",
    category: "land",
    mode: "B",
    officialUrl: "https://sindhzameen.gos.pk",
    officialLabel: "sindhzameen.gos.pk",
    isNew: true,
    blurb: "Search Sindh land records on Sindh Zameen by owner name or CNIC: Village Forms VII-A, VII-B and II, certified copies and Revenue Service Centre help today.",
    title: "Sindh Zameen: Land Record Search by Name & CNIC",
    description: "Search Sindh land records on Sindh Zameen by owner name or CNIC: Village Forms VII-A, VII-B and II, certified copies and Revenue Service Centre help today.",
    h1: "Sindh Zameen Land Record — Search Record of Rights by Name or CNIC",
    ctaLabel: "Visit the official Sindh Zameen portal",
    ctaNote: "The button leaves MyBillPak for the official Board of Revenue Sindh portal, where you search the record and find your service centre.",
    hideCtaUrl: true,
    ogImage: "/og-land-revenue.png",
    lastUpdated: "2026-12-15",
    dateLabel: "Last updated",
    faqHeading: "Sindh Zameen FAQs — record search, Village Forms and certified copies",
    quickFacts: [
      { label: "Authority", value: "Board of Revenue, Government of Sindh" },
      { label: "Portal", value: "sindhzameen.gos.pk" },
      { label: "Records", value: "Village Form VII-A, VII-B and Village Form II" },
      { label: "Also on portal", value: "Property registry search, cadastral survey maps, revenue deed verification" },
      { label: "Certified copy", value: "Through a Revenue Service Centre — check the official portal for the latest figure" },
      { label: "System", value: "Sindh Zameen platform (LARMIS)" },
    ],
    intro: [
      "Sindh Zameen is the Board of Revenue, Government of Sindh's official portal for digital land administration — property registry search, cadastral survey maps and revenue deed verification — covering Village Form VII-A, Village Form VII-B and Village Form II. For most families the practical question is simpler: whose name is on the record for our land, and does the seller's name match before money changes hands? This guide explains how the online search works, what the Village Forms are, why the screen result is a preview rather than the legal document, and how a certified copy is obtained.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What Sindh Zameen is — Board of Revenue's LARMIS platform" },
      {
        type: "paragraph",
        text: "Land records in Sindh are maintained by the Board of Revenue, and Sindh Zameen is its public-facing digital platform, built on the Land Administration and Revenue Management Information System (LARMIS). The portal presents itself as the official route for digital land administration, property registry search, cadastral survey maps and revenue deed verification, and warns that unauthorised use or misrepresentation of its official public data is prohibited. That warning is worth heeding in reverse, too: only the Board of Revenue's own portal is the official source, so a land record offered by an unrelated website, an agent's screenshot or a forwarded PDF should be re-checked on sindhzameen.gos.pk before it is relied on. Type the address yourself rather than following links in messages, especially when a purchase depends on the result. The official spelling is sindhzameen — one word — at sindhzameen.gos.pk; searches typed as \"sand zamin\" or \"sindh zamen\" should still land you on that exact domain, and any other spelling in the address bar is a reason to stop and retype it.",
      },
      { type: "heading", level: 2, text: "Village Forms VII-A, VII-B and II — which record you are looking at" },
      {
        type: "paragraph",
        text: "Sindh's record of rights is kept in Village Forms rather than the Fard format used in Punjab and KP. Village Form VII-A and VII-B relate to agricultural land and its mutation history — broadly, the record of rights and the register in which changes of ownership are entered — while Village Form II is the urban property register used for smaller towns. Knowing which form your property sits in prevents a fruitless search: farmland in a deh will not appear as an urban Form II entry, and a town plot should not be hunted in the agricultural forms. When you find an entry, note the form type, deh, survey or plot identifiers and the entry details exactly, because those references are what a service centre will ask for when you request a certified copy, and what a lawyer or bank will compare against the seller's documents.",
      },
      { type: "heading", level: 2, text: "How to search Sindh land records by name or CNIC" },
      {
        type: "paragraph",
        text: "Search on the portal is by owner name or by CNIC — confirm the current search options on the portal itself, as layouts change. A name search follows the structure of the revenue record itself — district, then taluka, then deh, then the owner name as recorded — so choosing the correct deh matters as much as spelling the name correctly; a record that exists can be missed entirely under the wrong deh. A CNIC search suits owners checking entries linked to their own identity card. Whichever route you use, treat spelling variations seriously: revenue records were written over decades, and a name recorded with a different spelling, a father's name included, or an older CNIC reference may not surface on the first attempt. Try the name as it appears in family documents, check neighbouring dehs where boundaries are uncertain, and if the record still does not appear, that is a service-centre question rather than proof the land has no record. Roman Urdu mein: pehle sahi deh muntakhib karein, phir naam record wali spelling se likhein — ghalat deh mein sahi record bhi nahi milega.",
      },
      { type: "heading", level: 2, text: "The online result is a preview — certified copy is the legal document" },
      {
        type: "paragraph",
        text: "The most important limit to understand is that viewing a record online and holding a legally usable copy are two different things. Sindh's land revenue law provides for service centres maintaining the computerised record of rights and providing mutation, transfer, deed registration and certified copies of that record, and it is the certified copy from the centre that banks, courts and buyers should rely on. Use the online search for what it is good at — confirming an entry exists, checking names and shares, spotting a mismatch before travelling — then obtain the certified copy through the Revenue Service Centre for any transaction. Fees for certified copies were not confirmed on an official page read for this guide, so check the official portal for the latest figure before you go, and take your CNIC plus the entry references from your online search.",
      },
      { type: "heading", level: 2, text: "Mutation and transfer in Sindh" },
      {
        type: "paragraph",
        text: "A search shows the record as it stands; mutation is the process that changes it after a sale, inheritance or gift. Under the Sindh Land Revenue framework, service centres handle mutation and transfer alongside certified copies of the computerised record, with corrections attested through the centre's designated officer. In practice, expect the paper trail to matter: the registered deed or inheritance documents, CNICs of the parties, and the existing record entry all feed the mutation, and the record is only updated once that process completes. For a buyer, the safe sequence is to search the record, obtain a certified copy, complete registration, ensure mutation is entered, and then search again to confirm the record now carries the new owner's name. Paying in full on the strength of an online preview, before mutation, leaves the buyer holding documents while the official record still names someone else.",
      },
      { type: "heading", level: 2, text: "When the record is missing, wrong or not yours to search" },
      {
        type: "paragraph",
        text: "Blank results and wrong entries have ordinary causes: the land may sit in a deh you did not select, the entry may predate computerisation or carry no CNIC link, the name may be recorded under a relative, or the property may fall under a different authority altogether — Karachi in particular has multiple land-owning and development authorities whose records are not the Board of Revenue's Village Forms. Corrections to the computerised record are attested through the service centre, so take identity documents and supporting papers there rather than paying an intermediary to \"fix\" a record informally. If a seller cannot explain why the record does not match their claim, or discourages a certified copy, treat that as a reason to pause the purchase, not a detail to overlook.",
      },
      { type: "heading", level: 2, text: "Sindh Zameen is not PLRA, and not KP eFard" },
      {
        type: "paragraph",
        text: "Each province's land record system is separate, with its own portal, forms and vocabulary. Sindh uses Sindh Zameen and Village Forms VII-A, VII-B and II; Punjab landowners use PLRA's Fard system; KP uses the Board of Revenue's eFard with biometric verification; Balochistan has its own route. A Sindh record cannot be pulled from the Punjab portal, and a Punjab Fard proves nothing about Sindh land. Families with property in more than one province need the matching portal for each parcel — the sibling pages are linked below.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official sources listed in the SEO spec, read on 15 December 2026. MyBillPak is an independent information site, not a government department; fees and procedures change, so confirm the latest position on the official portal before acting.",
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
          { label: "PLRA land record (Fard) Punjab", href: "/institution/plra-land-record-fard/" },
          { label: "KP land record eFard", href: "/institution/kp-land-record-efard/" },
          { label: "Balochistan land record", href: "/institution/balochistan-land-record/" },
          { label: "e-Stamping Sindh", href: "/institution/e-stamping-sindh/" },
          { label: "PULSE land verification", href: "/institution/pulse-land-verification/" },
          { label: "Sindh portal hub", href: "/sindh-portal/" },
        ],
      },
    ],
    sources: [
      { label: "Sindh Zameen portal (Board of Revenue Sindh)", href: "https://sindhzameen.gos.pk" },
      { label: "Sindh Land Revenue (Amendment) Act 2013 (service centres)", href: "https://sindhzameen.gos.pk/demo_Registries/pdf/SLA1967.pdf" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "How do I search a Sindh land record online?", a: "On sindhzameen.gos.pk, search by owner name — district, taluka and deh first — or by CNIC, then note the form type and entry details." },
      { q: "What is Sindh Zameen?", a: "The Board of Revenue, Government of Sindh's official portal for digital land administration, property registry search, cadastral maps and revenue deed verification." },
      { q: "What are Village Forms VII-A, VII-B and II?", a: "VII-A and VII-B relate to agricultural land records and mutations; Village Form II is the urban property register for smaller towns." },
      { q: "Is the online result legally valid?", a: "Treat it as a preview; the certified copy from a Revenue Service Centre is the document to rely on for transactions, banks and courts." },
      { q: "How do I get a certified copy?", a: "Through the Revenue Service Centre for your district, with your CNIC and the entry references from your online search; check the official portal for the latest fee figure." },
      { q: "Why does my record not appear in search?", a: "Common causes are the wrong deh selected, a name spelling that differs from the record, an entry without a CNIC link, or property under a different authority." },
      { q: "What is LARMIS?", a: "The Land Administration and Revenue Management Information System behind the Sindh Zameen platform." },
      { q: "How does mutation work in Sindh?", a: "Service centres handle mutation and transfer of the computerised record after a sale or inheritance; search again afterwards to confirm the new owner's name." },
      { q: "Can I search by CNIC instead of name?", a: "Yes — CNIC search sits alongside name search on the portal; it suits owners checking entries linked to their own card." },
      { q: "Is Sindh Zameen the same as Punjab's PLRA?", a: "No — Sindh uses Village Forms on Sindh Zameen, Punjab uses PLRA's Fard system, and KP uses eFard; match the portal to the province." },
    ],
    related: ["plra-land-record-fard", "kp-land-record-efard", "balochistan-land-record", "e-stamping-sindh"],
    keywords: "sindh land record online check, sindhzameen.gos.pk, village form vii-a vii-b, sindh fard, larmis sindh, land record sindh cnic, sindh zameen land record search",
    evidence: "Content pack + facts 2026-12-15: mybill-batch-2026-12-15/content/sindh-zameen-land-record.md, facts/sindh-zameen-land-record.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
  },
  {
    slug: "e-stamping-sindh",
    diagram: "challan-32a-sindh",
    path: "/institution/e-stamping-sindh/",
    portal: "sindh",
    name: "e-Stamping Sindh — Challan 32-A",
    shortName: "e-Stamp Sindh",
    dept: "Board of Revenue, Sindh (e-Stamping Citizen Portal)",
    category: "land",
    mode: "B",
    officialUrl: "https://estamps.gos.pk/",
    officialLabel: "estamps.gos.pk",
    isNew: true,
    blurb:
      "Generate a Sindh e-stamp Challan 32-A at estamps.gos.pk, pay the duty at a designated bank, collect the certificate and verify it online.",
    title: "e-Stamping Sindh — Challan 32-A, Pay & Verify Stamp",
    description:
      "e-Stamping Sindh guide: generate Challan 32-A at estamps.gos.pk, check the duty, pay at a designated bank, collect the e-stamp and verify it before signing.",
    h1: "e-Stamping Sindh — Generate Challan 32-A, Pay Duty & Verify Your Stamp",
    ctaLabel: "Open the Sindh e-Stamping portal",
    ctaNote:
      "You are leaving MyBillPak and opening the Government of Sindh's own e-Stamping Citizen Portal in a new tab.",
    hideCtaUrl: true,
    ogImage: "/og-land-revenue.png",
    lastUpdated: "2026-12-13",
    dateLabel: "Last updated",
    faqHeading: "Sindh e-stamp questions, answered",
    quickFacts: [
      { label: "Portal", value: "estamps.gos.pk — Government of Sindh e-Stamping Citizen Portal" },
      { label: "Covers", value: "Judicial and non-judicial stamps of Rs 500 and above" },
      { label: "Below Rs 500", value: "Buy from a stamp vendor, not the portal" },
      { label: "Pay at", value: "Designated National Bank of Pakistan or Sindh Bank branches" },
      { label: "Query number", value: "0800-77000" },
    ],
    intro: [
      "In Sindh, a stamp of Rs 500 or more is not bought as printed paper from a vendor: you generate a Challan Form 32-A yourself on the Government of Sindh e-Stamping Citizen Portal at estamps.gos.pk, pay the duty at a designated bank branch, and the bank prints your e-stamp certificate on yellow security paper. The system exists to stop fake stamp paper, so the habit that protects you most is verifying the issued stamp on the same portal before you sign or submit the document it supports.",
    ],
    sections: [
      { type: "heading", level: 2, text: "Verify an e-Stamping Sindh paper before you sign" },
      {
        type: "paragraph",
        text: "Start with verification whenever someone hands you an e-stamp. The portal offers 'Verify your e-Stamps' and a separate 'Verify or Print existing Challan Form 32-A' option. Enter the details exactly as printed and compare the returned names, CNICs, amount and document type against your deal.",
      },
      {
        type: "list",
        items: [
          "A genuine Sindh e-stamp traces back to a Challan 32-A generated on estamps.gos.pk and paid at a designated bank; if the seller cannot show that trail, do not proceed on trust.",
          "Check that the buyer and seller names and CNICs on the certificate are the actual parties to your transaction, not a previous buyer from an earlier, abandoned deal.",
          "Never accept a photocopy or a phone photo as the stamp itself — the bank prints the certificate on specially designed legal-size yellow security paper, and that original is what offices verify.",
          "If verification returns nothing or different details, stop and call the portal query number 0800-77000 before paying any further amount.",
        ],
      },
      { type: "heading", level: 2, text: "Generate Challan 32-A online in Sindh" },
      {
        type: "paragraph",
        text: "The portal warns that mobile devices are not recommended and asks you to use a laptop or PC, so plan the form-filling on a computer. No agent is needed: the challan is designed for the citizen to generate directly.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Open estamps.gos.pk and choose the option to generate a new Challan Form 32-A to pay stamp duty.",
          "Select the district and taluka, the stamp paper type and the deed or document type that matches your transaction.",
          "Enter the buyer, seller and applicant (the person purchasing the stamp) details with their CNICs, plus the property or transaction details the form asks for — area, location and covered area where relevant, because the duty calculation uses them.",
          "Review the duty the system calculates, then generate, print and sign the challan.",
          "Keep the challan number safe: the portal's verify-or-print option lets you retrieve an existing Challan 32-A if the printout is lost before payment.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Read every CNIC digit and name spelling on the generated challan before paying. Correcting an unpaid challan is easy — generate a fresh one — but a paid challan cannot simply be edited, and fixing it becomes a formal refund matter.",
      },
      { type: "heading", level: 2, text: "Stamp duty by document and value: let the portal calculate" },
      {
        type: "paragraph",
        text: "Duty depends on the document type and, for property, the official valuation — the portal builds valuation rates into its calculation and offers a 'Calculate Valuation Rate of Your Land' tool (Property DC Valuation). Rates are revised by notification, so this guide prints no percentage: budget and pay the amount the portal calculates for your deed and property on the day.",
      },
      {
        type: "paragraph",
        text: "The same portal handles related payments through Challan 32-A variants — registration fee, mutation fee and certified true copy fee, digital scanning, copying and duplicate fees, and adhesive stamps — so if an office asks you to pay one of those, generate that specific challan type rather than adding the amount to a stamp-duty challan. Stamps below Rs 500 stay outside this system and are bought from stamp vendors in the traditional way.",
      },
      { type: "heading", level: 2, text: "Pay at the bank, collect the e-stamp certificate" },
      {
        type: "list",
        ordered: true,
        items: [
          "Take the signed, printed Challan 32-A and your original CNIC to a designated branch of the National Bank of Pakistan or Sindh Bank — only computer-generated challans are accepted for stamp-duty deposit.",
          "Pay the duty at the counter. On payment, the bank prints the e-stamp certificate on the yellow security paper; check the names, CNICs and amount on it before leaving the branch.",
          "Where the portal offers an online payment (e-Pay) option for your challan type, follow its on-screen instructions exactly — it will state whether you still collect the e-stamp from a selected bank or need no bank visit.",
          "Submit the certificate with your document to the Sub-Registrar, housing society or land developer as your case requires; those offices can verify it against the same system.",
        ],
      },
      {
        type: "paragraph",
        text: "Keep the paid challan and bank receipt with the certificate: together they prove payment if the stamp is questioned, and carry the references any deficiency or refund application needs.",
      },
      { type: "heading", level: 2, text: "Correction, refund and reissue: wrong amount or wrong details" },
      {
        type: "list",
        items: [
          "Challan generated but not yet paid: do not pay it. Generate a corrected Challan 32-A with the right details and use only the new one.",
          "Duty paid short: ask the portal or the query number about paying the deficiency through the system, keeping your previous e-stamp reference ready, rather than buying a second unrelated stamp.",
          "Challan paid with wrong details, or stamp unused, spoiled or no longer required: this is a refund or cancellation matter, not an edit. Under Rule 12 of the Sindh E-Stamp Rules, 2020, the Chief Inspector of Stamps or Collector may allow a refund on application with the original e-stamp, after the treasury confirms through the system that it has not been used for registration or any other purpose.",
          "Lost printout before payment: use the portal's verify-or-print option for the existing Challan 32-A instead of generating a duplicate payment.",
        ],
      },
      {
        type: "paragraph",
        text: "Never hand-correct a paid certificate or reuse a stamp bought for one transaction on another document — both destroy the verification trail, and an office checking it will find the mismatch.",
      },
      { type: "heading", level: 2, text: "Helpline, common mistakes and fake-stamp warnings" },
      {
        type: "paragraph",
        text: "The portal publishes the query number 0800-77000. If it will not load on your phone, switch to a laptop or PC as the portal advises. For a paid-stamp problem, keep challan number, stamp number and bank receipt ready when you call.",
      },
      {
        type: "list",
        items: [
          "Paying cash to an agent 'for stamp paper' instead of paying a Challan 32-A at a designated bank — the oldest route to a fake stamp.",
          "Generating the challan for the wrong district or taluka, which misstates the valuation basis for the property.",
          "Choosing a deed type that does not match the actual transaction to lower the duty; the mismatch surfaces at registration.",
          "Signing the deed first and verifying the stamp afterwards — verification takes minutes on the portal and should come before signatures and token money.",
        ],
      },
      {
        type: "richParagraph",
        segments: [
          { text: "Buying or selling land in Sindh as well? Check the recorded ownership first through the " },
          { label: "Sindh Zameen land record", href: "/institution/sindh-zameen-land-record/" },
          { text: ", and see the " },
          { label: "Sindh portal hub", href: "/sindh-portal/" },
          { text: " for the province's other services. A transaction in another province uses that province's e-stamping system — " },
          { label: "e-Stamping Punjab", href: "/institution/e-stamp-paper-punjab/" },
          { text: ", " },
          { label: "KP e-Stamping and e-Registry", href: "/institution/kp-e-stamping-eregistry/" },
          { text: " or " },
          { label: "Balochistan e-Stamping", href: "/institution/balochistan-e-stamping/" },
          { text: "." },
        ],
      },
      { type: "heading", level: 2, text: "Roman Urdu guide: Sindh mein e-stamp kaisay banayein" },
      {
        type: "list",
        items: [
          "Rs 500 ya is se zyada ka stamp Sindh mein dukaan se nahi milta; pehle estamps.gos.pk par laptop ya PC se Challan Form 32-A banayein, kyun ke portal mobile par istemal ki sifarish nahi karta.",
          "Challan mein kharidar, farokht kunanda aur darkhwast guzar ke naam aur CNIC bilkul durust likhein, aur zila, taluka aur deed ki qisam bhi sahi muntakhib karein.",
          "Challan print kar ke sign karein aur National Bank of Pakistan ya Sindh Bank ki designated branch mein duty jama karwayein; bank peele security kagaz par e-stamp certificate print kar ke de ga.",
          "Dastakhat karne se pehle usi portal par 'Verify your e-Stamps' se stamp lazmi check karein ke naam, CNIC aur raqam aap ke saude se milti hai.",
          "Ghalti ho jaye to ada-shuda challan tabdeel nahi hota; refund ke liye asal e-stamp ke saath Chief Inspector of Stamps ya Collector ko darkhwast deni hoti hai. Sawal ho to 0800-77000 par call karein.",
        ],
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "Related Sindh and e-stamping services" },
      {
        type: "richParagraph",
        segments: [
          { text: "For other Sindh government payments, see " },
          { label: "Sindh e-Payments", href: "/institution/sindh-e-payments/" },
          { text: "; for the ownership record behind a property deal, start with " },
          { label: "Sindh Zameen land record search", href: "/institution/sindh-zameen-land-record/" },
          { text: "." },
        ],
      },
      {
        type: "links",
        items: [
          { label: "e-Stamping Punjab — Challan 32-A", href: "/institution/e-stamp-paper-punjab/" },
          { label: "KP e-Stamping and e-Registry challan", href: "/institution/kp-e-stamping-eregistry/" },
          { label: "Balochistan e-Stamping challan", href: "/institution/balochistan-e-stamping/" },
          { label: "Sindh portal hub", href: "/sindh-portal/" },
        ],
      },
    ],
    sources: [
      { label: "Government of Sindh e-Stamping Citizen Portal", href: "https://estamps.gos.pk/" },
      { label: "e-Stamping portal home — challan and verification services", href: "http://estamps.gos.pk/eStampCitizenPortal/ChallanFormView/HomePage" },
      { label: "e-Stamping portal — Verify Stamp", href: "https://estamps.gos.pk/eStampCitizenPortal/ChallanFormView/VerifyStamp" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    helpline: "0800-77000",
    faqs: [
      {
        q: "How do I generate an e-stamp Challan 32-A in Sindh?",
        a: "On estamps.gos.pk using a laptop or PC: choose the new Challan Form 32-A option, select district, taluka, stamp type and deed type, enter buyer, seller and applicant CNICs with the property details, review the calculated duty, then print and sign the challan.",
      },
      {
        q: "Which stamps go through the Sindh e-Stamping portal?",
        a: "Judicial and non-judicial stamps of Rs 500 and above. Stamps below Rs 500 are bought from stamp vendors in the traditional way.",
      },
      {
        q: "Where do I pay the Sindh e-stamp challan?",
        a: "At a designated branch of the National Bank of Pakistan or Sindh Bank, taking the signed printed challan and your original CNIC. The bank prints the e-stamp certificate on yellow security paper. Where the portal offers online payment for your challan type, follow its instructions for collection.",
      },
      {
        q: "How much stamp duty will I pay in Sindh?",
        a: "It depends on the document type and, for property, the official valuation; the portal calculates it from the details you enter and provides a Property DC Valuation tool to check the value basis. Use the amount the portal calculates on the day rather than an older rate quoted elsewhere.",
      },
      {
        q: "How do I verify a Sindh e-stamp is genuine?",
        a: "Use the 'Verify your e-Stamps' service on estamps.gos.pk and compare the returned names, CNICs, amount and document type with the certificate and your transaction. The portal also lets you verify or reprint an existing Challan 32-A.",
      },
      {
        q: "Can I use the Sindh e-Stamping portal on my phone?",
        a: "The portal states that mobile devices are not recommended and asks you to use a laptop or PC. If the site behaves badly on a phone, switch devices rather than re-entering the challan repeatedly.",
      },
      {
        q: "I made a mistake on the challan. Can it be corrected?",
        a: "If it is unpaid, generate a fresh corrected challan and pay only that one. A paid challan cannot simply be edited; an unused, spoiled or wrongly paid e-stamp is a refund matter under Rule 12 of the Sindh E-Stamp Rules, 2020, applied for with the original stamp to the Chief Inspector of Stamps or Collector.",
      },
      {
        q: "What if I paid less duty than required?",
        a: "Keep your e-stamp and challan references and ask through the portal query number 0800-77000 about paying the deficiency through the system, instead of buying a second unrelated stamp or altering the certificate by hand.",
      },
      {
        q: "I lost the printed challan before paying. What now?",
        a: "Use the portal's 'Verify or Print existing Challan Form 32-A' option to retrieve it, rather than generating and paying a duplicate.",
      },
      {
        q: "What is the Sindh e-Stamping helpline?",
        a: "The portal publishes the query number 0800-77000. Keep your challan number, stamp number and bank receipt ready when you call.",
      },
    ],
    related: [
      "sindh-zameen-land-record",
      "sindh-e-payments",
    ],
    keywords:
      "e-Stamping Sindh Challan 32-A estamps.gos.pk stamp duty Sindh verify e-stamp stamp paper Karachi Board of Revenue Sindh",
    evidence:
      "mybill-pilot-2026-12-13/content/e-stamping-sindh.facts.md — verified 2026-12-13 against estamps.gos.pk official pages (crawled copies; direct fetch returns HTTP 403)",
    governmentService: {
      serviceType: "Stamp duty e-stamping and Challan 32-A issuance",
      areaServed: "Sindh, Pakistan",
      providerUrl: "https://estamps.gos.pk/",
    },
  },
  {
    slug: "sindh-e-challan",
    diagram: "challan-traffic-sindh",
    path: "/institution/sindh-e-challan/",
    portal: "sindh",
    name: "Sindh e-Challan — TRACS",
    shortName: "Sindh e-Challan (TRACS)",
    dept: "Sindh Traffic Police (TRACS — Traffic Regulation & Citation System)",
    category: "transport",
    mode: "B",
    officialUrl: "https://tracs.sindhpolice.gov.pk",
    officialLabel: "tracs.sindhpolice.gov.pk",
    isNew: true,
    indexVerified: true,
    blurb:
      "Check a Sindh traffic e-challan on TRACS with your CNIC, registered mobile and vehicle number — TRACS replaced CTPL in Oct 2025.",
    title: "Sindh e-Challan Check — TRACS — MyBillPak",
    description:
      "Sindh e-challan on TRACS: check by CNIC, registered mobile and vehicle number at tracs.sindhpolice.gov.pk. TRACS replaced CTPL (Oct 2025).",
    intro: [
      "TRACS — the Traffic Regulation & Citation System — is the Sindh Traffic Police portal for e-challans at tracs.sindhpolice.gov.pk. It launched in October 2025 and replaces the old CTPL portal — do not link or use CTPL. TRACS covers the camera cities Karachi, Hyderabad and Sukkur.",
      "Check a challan with the owner CNIC (or the chassis number for company, bank or leased vehicles), the mobile number registered to the vehicle, and the vehicle number, plus the \"I'm not a robot\" check. The e-ticket shows the violation, amount and PSID; pay through 1LINK online banking or at a TRACS Sahulat Centre. The TRACS 4 Citizens app is the alternative. Note: the portal's address is confirmed by guides that read the live portal — the direct fetch failed from the research network, so this page is flagged for a live-browser re-check.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Karachi_Traffic_Police.jpg/960px-Karachi_Traffic_Police.jpg",
      alt: "Karachi Traffic Police officers in 2015",
      caption: "Karachi Traffic Police, 2015. Photo: Voice of America, Public domain, via Wikimedia Commons.",
      width: 900,
      height: 540,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "Open the TRACS portal at tracs.sindhpolice.gov.pk.",
      "Go to Check Challan (Search E-Ticket).",
      "Enter the owner CNIC (or chassis number for company, bank or leased vehicles), the mobile number registered to the vehicle, and the vehicle number — then complete the \"I'm not a robot\" check.",
      "Read the e-ticket: violation, amount and PSID.",
      "Pay the PSID through 1LINK online banking or at a TRACS Sahulat Centre.",
    ],
    stepsUr: [
      "TRACS portal tracs.sindhpolice.gov.pk kholein.",
      "Check Challan (Search E-Ticket) par jayein.",
      "Malik ka CNIC (ya company, bank ya leased gaari ke liye chassis number), gaari se registered mobile number aur vehicle number darj karein — phir \"I'm not a robot\" check mukammal karein.",
      "E-ticket parhein: khilaf warzi, raqam aur PSID.",
      "PSID 1LINK online banking se ya TRACS Sahulat Centre par ada karein.",
    ],
    inputs: [
      "Owner CNIC (or chassis number for company / bank / leased vehicles)",
      "Mobile number registered to the vehicle",
      "Vehicle number",
      "\"I'm not a robot\" check",
    ],
    warnings: [
      "TRACS replaced the old CTPL portal in October 2025 — do not use CTPL links.",
      "TRACS covers the camera cities Karachi, Hyderabad and Sukkur.",
      "One later guide cites challan.sindhpolice.gov.pk as the TRACS e-ticket address instead of tracs.sindhpolice.gov.pk — the two addresses conflict and neither has been confirmed live from our research network, so use the link above first; a live-browser re-check is still owed.",
      "Verification note: this portal's address is confirmed by guides that read the live portal, but the direct fetch failed from the research network — a live-browser re-check is recommended.",
    ],
    helpline: "1915",
    faqs: [
      {
        q: "How do I check a Sindh traffic challan?",
        a: "On TRACS at tracs.sindhpolice.gov.pk: Check Challan (Search E-Ticket) with the owner CNIC, the mobile number registered to the vehicle and the vehicle number.",
      },
      {
        q: "What replaced the CTPL portal?",
        a: "TRACS — the Traffic Regulation & Citation System — replaced CTPL in October 2025. Do not use CTPL links.",
      },
      {
        q: "How do I pay a Sindh e-challan?",
        a: "Pay the PSID from the e-ticket through 1LINK online banking or at a TRACS Sahulat Centre.",
      },
      {
        q: "Which cities does TRACS cover?",
        a: "The camera cities Karachi, Hyderabad and Sukkur.",
      },
      {
        q: "Is there a TRACS app?",
        a: "Yes — the TRACS 4 Citizens app is the alternative to the portal. The helpline is 1915.",
      },
    ],
    related: [
      "sindh-driving-licence-verification",
      "sindh-e-payments",
      "sindh-vehicle-verification",
    ],
    keywords: "Sindh e-challan TRACS CTPL traffic fine Karachi 1915",
    evidence: `${EVIDENCE}, S9 Sindh Traffic Police e-Challan (TRACS) row (INDEX)`,
  },
  {
    slug: "sindh-driving-licence-verification",
    diagram: "licence-sindh",
    path: "/institution/sindh-driving-licence-verification/",
    portal: "sindh",
    name: "Driving Licence Sindh — Verification",
    shortName: "Driving Licence Sindh",
    dept: "Driving License Sindh, Sindh Police (DLS)",
    category: "transport",
    mode: "B",
    officialUrl: "https://dls.sindhpolice.gov.pk",
    officialLabel: "dls.sindhpolice.gov.pk",
    isNew: true,
    indexVerified: true,
    blurb:
      "Verify a Sindh driving licence by CNIC and track your licence card — the DLS portal moved to dls.sindhpolice.gov.pk.",
    title: "Driving Licence Sindh Verification by CNIC — MyBillPak",
    description:
      "Verify a Sindh driving licence by 13-digit CNIC on dls.sindhpolice.gov.pk. Track your card by tracking number. DLS moved from dls.gos.pk.",
    intro: [
      "Driving License Sindh (DLS) verifies licences on dls.sindhpolice.gov.pk. The Verify License tab takes your 13-digit CNIC (the older form also asked for name and licence number with the CNIC). Track a licence card with the tracking number from your receipt. Applications go through dlsonline.sindhpolice.gov.pk.",
      "The domain moved: the old dls.gos.pk is legacy, and the current address is dls.sindhpolice.gov.pk (confirmed by a November 2026 guide that read the live pages). Note: the direct fetch in verification returned only a stale 2024 fragment, so this page is flagged for a live-browser re-check.",
      "Licence verification serves two different moments. The first is proving a licence is genuine — before handing a vehicle to a driver, during a document check, or when an employer asks a candidate to show that the licence in their wallet matches the official record. The second is waiting for the physical card after applying, when the question is simply where the card has reached. DLS Sindh separates those moments into different tools: the Verify License tab for the record itself, and the Track License page for the card's progress, so choosing the right tab is the first step.",
      "Verification itself is deliberately light: the current tab takes your 13-digit CNIC, where the older form also asked for name and licence number alongside it. That makes the CNIC the number to have ready and to type carefully, digit by digit, because the search keys on identity rather than on the card's printed details. Tracking works differently, using the tracking number from your receipt, which is why keeping that receipt until the card arrives matters — without the number, the tracking page has nothing to follow. New applications sit apart again, on dlsonline.sindhpolice.gov.pk.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Traffic_under_the_Nagan_Flyover_-_panoramio.jpg/960px-Traffic_under_the_Nagan_Flyover_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      alt: "Traffic passing under the Nagan Flyover in Karachi",
      caption: "Traffic under the Nagan Flyover, Karachi. Photo: Anwar Ahmed, CC BY-SA 3.0, via Wikimedia Commons.",
      width: 900,
      height: 675,
      variant: "inset",
      after: 1,
    },
    stepsEn: [
      "Open the DLS portal at dls.sindhpolice.gov.pk.",
      "Go to the Verify License tab (Driving License / International Permit).",
      "Enter your 13-digit CNIC and submit to verify the licence.",
      "To track a licence card, use the Track License page with the tracking number from your receipt.",
      "For new applications, use dlsonline.sindhpolice.gov.pk.",
    ],
    stepsUr: [
      "DLS portal dls.sindhpolice.gov.pk kholein.",
      "Verify License tab (Driving License / International Permit) par jayein.",
      "Apna 13-digit CNIC darj karke submit karein — licence verify ho jaye ga.",
      "Licence card track karne ke liye Track License page par receipt ka tracking number istemal karein.",
      "Nayi darkhwast ke liye dlsonline.sindhpolice.gov.pk istemal karein.",
    ],
    inputs: [
      "Verify: 13-digit CNIC (older form also asked name + licence number + CNIC)",
      "Track card: tracking number from the receipt",
      "Applications: dlsonline.sindhpolice.gov.pk",
    ],
    warnings: [
      "The DLS domain moved from dls.gos.pk to dls.sindhpolice.gov.pk — use the new address; the old one is legacy.",
      "Verification note: a November 2026 guide read the live pages on the new domain, but the direct fetch returned only a stale 2024 fragment — a live-browser re-check is recommended.",
    ],
    helpline: "021-35379999",
    faqs: [
      {
        q: "How do I verify a Sindh driving licence?",
        a: "On dls.sindhpolice.gov.pk, use the Verify License tab with your 13-digit CNIC.",
      },
      {
        q: "How do I track my Sindh licence card?",
        a: "On the Track License page with the tracking number from your receipt.",
      },
      {
        q: "Where do I apply for a Sindh driving licence?",
        a: "Through dlsonline.sindhpolice.gov.pk.",
      },
      {
        q: "Is dls.gos.pk still the DLS website?",
        a: "No — the domain moved to dls.sindhpolice.gov.pk. The old dls.gos.pk is legacy.",
      },
      {
        q: "What is the DLS Sindh helpline?",
        a: "021-35379999, with WhatsApp on 0370-0906774.",
      },
    ],
    related: [
      "sindh-e-challan",
      "sindh-e-payments",
      "sindh-vehicle-verification",
    ],
    keywords: "DLS Sindh driving licence verify CNIC track",
    evidence: `${EVIDENCE}, S10 DLS Sindh row (INDEX — strong, recent)`,
  },
  {
    slug: "sindh-e-payments",
    diagram: "psid-epay-sindh",
    path: "/institution/sindh-e-payments/",
    portal: "sindh",
    name: "e-Pay Sindh — Government Payments",
    shortName: "e-Pay Sindh",
    dept: "Government of Sindh (e-Payment GoS)",
    category: "tax",
    mode: "B",
    officialUrl: "https://epay.gos.pk",
    officialLabel: "epay.gos.pk",
    isNew: true,
    indexVerified: true,
    blurb:
      "Pay Sindh government dues through e-Pay Sindh — vehicle and property tax by PSID, via 1LINK, bank apps, ATM, JazzCash or Easypaisa.",
    title: "e-Pay Sindh — Pay Government Dues Online — MyBillPak",
    description:
      "e-Pay Sindh: pay vehicle and property tax by PSID (12-digit vehicle, 19-digit property) via 1LINK, bank app, ATM, JazzCash or Easypaisa.",
    intro: [
      "e-Pay Sindh (e-Payment GoS) is the Sindh government's central payment aggregator at epay.gos.pk, launched by the Chief Minister of Sindh and named as the central aggregator in multiple 2026 sources. Depending on the service, you enter the vehicle or property details and get a PSID — 12 digits for vehicle tax, 19 digits for property tax — then pay through 1LINK/1Bill, a bank app, ATM, JazzCash or Easypaisa.",
      "Token tax also runs through the e-Payment GoS app and taxportal.excise.gos.pk. The SRB e-payment channel (srb.gos.pk) is a separate tax channel — do not conflate the two. Note: the aggregator's own step flow could not be read directly in verification (the fetch failed), so this page is flagged for a live-browser re-check before the link is treated as fully confirmed.",
      "The idea behind e-Pay Sindh is consolidation: instead of each department running its own payment counter, the Sindh government's central aggregator at epay.gos.pk issues a PSID for the due and lets you pay it through channels you already use. Vehicle tax and property tax are the headline examples, with a 12-digit PSID for vehicle tax and a 19-digit PSID for property tax, and the length difference is a useful sanity check that you are paying the right kind of bill.",
      "Once the PSID exists, payment runs through 1LINK/1Bill, a bank app, an ATM, JazzCash or Easypaisa, so the bank queue becomes optional.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Meezan_Bank_Head_office%2C_Karachi_%28cropped%29.jpg/960px-Meezan_Bank_Head_office%2C_Karachi_%28cropped%29.jpg",
      alt: "Head office of Meezan Bank Limited in Karachi",
      caption: "The head office of Meezan Bank Limited in Karachi \u2014 e-Pay Sindh dues are paid through banks and payment apps. Photo: Nomi887, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 547,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "Open the e-Pay Sindh portal at epay.gos.pk.",
      "Choose the service (vehicle tax, property tax, or another Sindh government due).",
      "Enter the vehicle or property details to get the PSID — 12 digits for vehicle tax, 19 digits for property tax.",
      "Pay the PSID through 1LINK/1Bill, your bank app, an ATM, JazzCash or Easypaisa.",
      "For token tax, you can also use the e-Payment GoS app or taxportal.excise.gos.pk.",
    ],
    stepsUr: [
      "e-Pay Sindh portal epay.gos.pk kholein.",
      "Service muntakhib karein (vehicle tax, property tax, ya koi aur Sindh government due).",
      "Vehicle ya property ki tafseel darj karke PSID lein — vehicle tax ke liye 12 digits, property tax ke liye 19 digits.",
      "PSID 1LINK/1Bill, bank app, ATM, JazzCash ya Easypaisa se ada karein.",
      "Token tax ke liye e-Payment GoS app ya taxportal.excise.gos.pk bhi istemal kar sakte hain.",
    ],
    inputs: [
      "Per service: vehicle or property details, then PSID (12-digit vehicle tax; 19-digit property tax)",
      "Payment: 1LINK/1Bill, bank app, ATM, JazzCash, Easypaisa",
    ],
    warnings: [
      "The SRB e-payment channel (srb.gos.pk) is a separate tax channel — do not conflate it with e-Pay Sindh.",
      "Verification note: the aggregator's own step flow could not be read directly in verification (the fetch failed) — a live-browser re-check is recommended before treating this link as fully confirmed.",
    ],
    faqs: [
      {
        q: "What is e-Pay Sindh?",
        a: "The Sindh government's central payment aggregator at epay.gos.pk — vehicle and property tax and other Sindh government dues, paid by PSID.",
      },
      {
        q: "What is the PSID for vehicle and property tax?",
        a: "12 digits for vehicle tax and 19 digits for property tax. You get the PSID from the service details, then pay it through 1LINK/1Bill, a bank app, ATM, JazzCash or Easypaisa.",
      },
      {
        q: "Can I pay token tax through e-Pay Sindh?",
        a: "Yes — token tax also runs through the e-Payment GoS app and taxportal.excise.gos.pk.",
      },
      {
        q: "Is SRB e-payment the same as e-Pay Sindh?",
        a: "No. The SRB e-payment channel (srb.gos.pk) is a separate tax channel — do not conflate the two.",
      },
      {
        q: "Why is this page flagged for a re-check?",
        a: "The aggregator's own step flow could not be read directly in verification (the fetch failed). The address is named as the central aggregator in multiple 2026 sources, but a live-browser re-check is recommended.",
      },
    ],
    related: [
      "sindh-e-challan",
      "sindh-driving-licence-verification",
      "e-stamping-sindh",
    ],
    keywords: "e-Pay Sindh epay GoS PSID vehicle property tax 1LINK",
    evidence: `${EVIDENCE}, S11 Sindh e-Payments row (INDEX)`,
  },
  {
    slug: "spsc-jobs",
    diagram: "psid-spsc",
    path: "/institution/spsc-jobs/",
    portal: "sindh",
    name: "SPSC — Jobs, Apply & Results",
    shortName: "SPSC",
    dept: "Sindh Public Service Commission",
    category: "jobs",
    mode: "B",
    officialUrl: "https://spsc.gov.pk",
    officialLabel: "spsc.gov.pk",
    isNew: true,
    blurb:
      "Apply for Sindh government jobs on the SPSC candidate portal — advertisements, online apply, roll number slips and results.",
    title: "SPSC Jobs — Apply Online & Results — MyBillPak",
    description:
      "SPSC Sindh jobs: apply online on spsc.gov.pk with CNIC — fee Rs 500 per post via PSID/1Bill. Roll number slips and results on the portal.",
    intro: [
      "The Sindh Public Service Commission (SPSC) recruits for Sindh government posts. Its candidate portal at spsc.gov.pk carries the advertisements (Ad 07/2026 and CCE-2026 notices were live at verification), online apply, roll-number slips and call letters, and results — plus the SPSC mobile app. The mirror spsc.gos.pk serves the same site.",
      "A candidate account needs your CNIC, mobile number and email. Each advertisement needs the education and domicile details for that post, and the fee is Rs 500 per post via PSID/1Bill (Ad 07/2026). The office is on Thandi Sarak, Hyderabad, phone 022-9200694.",
      "SPSC is where Sindh government recruitment becomes concrete for a candidate: an advertisement names the posts, the portal takes the application, and the same account later carries the roll number slip, call letter and result. That single-account journey is why setting up the candidate profile carefully matters. Your CNIC, mobile number and email anchor the account, so use a mobile number and inbox you will still control months later when a test date is announced, rather than a temporary number borrowed for registration day.",
      "Each advertisement then asks for the education and domicile details relevant to that post, and the fee is Rs 500 per post via PSID/1Bill, as in Ad 07/2026. Reading the advertisement fully before selecting a post is the step candidates most often skip, yet it decides whether your qualifications and domicile match what the post requires. Notices such as Ad 07/2026 and the CCE-2026 material live on spsc.gov.pk alongside results, and the SPSC mobile app mirrors the portal for candidates who track announcements by phone. The mirror address spsc.gos.pk serves the same site, so either address reaches the same commission.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/PK_Hyderabad_asv2020-02_img29_Pakka_Qila_Road.jpg/960px-PK_Hyderabad_asv2020-02_img29_Pakka_Qila_Road.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      alt: "Colonial buildings by Pakka Qila in Hyderabad, Sindh",
      caption: "Colonial buildings next to Pakka Qila (the Strong Fort) in Hyderabad, Sindh. Photo: A.Savin, FAL, via Wikimedia Commons.",
      width: 900,
      height: 506,
      variant: "card",
      after: 1,
    },
    stepsEn: [
      "Open the SPSC candidate portal at spsc.gov.pk and read the advertisement for the post you want.",
      "Create a candidate account with your CNIC, mobile number and email.",
      "Select the advertisement, fill in the education and domicile details for the post, and submit.",
      "Pay the fee of Rs 500 per post via PSID/1Bill.",
      "Download your roll number slip or call letter from the portal before the test, and check results there after it.",
    ],
    stepsUr: [
      "SPSC candidate portal spsc.gov.pk kholein aur us post ka ishtehar parhein jis ke liye darkhwast deni hai.",
      "CNIC, mobile number aur email se candidate account banayein.",
      "Ishtehar muntakhib karein, us post ke liye taleem aur domicile ki tafseel bhar dein, aur submit karein.",
      "Har post ki Rs 500 fee PSID/1Bill se ada karein.",
      "Test se pehle portal se apna roll number slip ya call letter download karein, aur baad mein natija wahin check karein.",
    ],
    inputs: [
      "Candidate account: CNIC, mobile number, email",
      "Education and domicile details, as the SPSC advertisement states",
      "Fee: Rs 500 per post via PSID/1Bill (Ad 07/2026)",
    ],
    warnings: [
      "The mirror spsc.gos.pk serves the same site as spsc.gov.pk — it is not a different body.",
      "Never pay anyone who promises an SPSC job or a guaranteed result. SPSC recruitment is by test and merit only.",
    ],
    helpline: "022-9200694",
    faqs: [
      {
        q: "How do I apply for an SPSC job?",
        a: "On spsc.gov.pk: create a candidate account with your CNIC, mobile number and email, select the advertisement, fill in the education and domicile details, and pay Rs 500 per post via PSID/1Bill.",
      },
      {
        q: "What is the SPSC application fee?",
        a: "Rs 500 per post via PSID/1Bill (Ad 07/2026).",
      },
      {
        q: "Where do I get my SPSC roll number slip?",
        a: "On the SPSC portal — roll-number slips and call letters are published there, and the SPSC mobile app is an alternative.",
      },
      {
        q: "Is spsc.gos.pk a different commission?",
        a: "No — spsc.gos.pk is a mirror serving the same site as spsc.gov.pk.",
      },
      {
        q: "Where is the SPSC office?",
        a: "Thandi Sarak, Hyderabad. Phone 022-9200694.",
      },
    ],
    related: [
      "biek-karachi-result",
      "bise-hyderabad-result",
      "sindh-zameen-land-record",
    ],
    keywords: "SPSC Sindh jobs apply CCE advertisement roll number slip",
    evidence: `${EVIDENCE}, S12 SPSC row (FETCH)`,
  },
];

INSTITUTIONS.push(
  {
    slug: "biek-karachi-result",
    diagram: "roll-biek-karachi",
    path: "/institution/biek-karachi-result/",
    portal: "sindh",
    name: "BIEK Karachi — Inter Result",
    shortName: "BIEK Karachi",
    dept: "Board of Intermediate Education Karachi (BIEK)",
    category: "boards",
    mode: "B",
    officialUrl: "https://biek.edu.pk",
    officialLabel: "biek.edu.pk",
    isNew: true,
    blurb:
      "Check BIEK Karachi Intermediate (11th & 12th) results — gazette PDFs by class and group, or the online result portal.",
    title: "BIEK Karachi Inter Result — Gazette & Online — MyBillPak",
    description:
      "BIEK Karachi Inter result: gazette PDF by class/group/year on biek.edu.pk — find your seat (roll) number. BIEK covers Inter only.",
    intro: [
      "The Board of Intermediate Education Karachi (BIEK) covers Intermediate — 11th and 12th — only. Its official site is biek.edu.pk. Results are published as gazette PDFs per class, group and year: open the Result Declaration section, open the gazette for your group, and find your seat (roll) number in it.",
      "The online-result portal also asks for roll number, name, mobile number and a maths check. The BIEK Android app is an alternative. Karachi has two boards — BIEK for Inter and BSEK for Matric — and this portal has a separate page for each.",
      "Karachi students first have to answer a question students in other Sindh cities never face: which of the city's two boards holds the result? BIEK is the Intermediate board, covering 11th and 12th, while Matric belongs to BSEK. An Inter candidate searching the Matric board, or a Matric candidate searching here, will find nothing, and that mix-up accounts for a large share of failed Karachi result searches. If you sat an Intermediate exam through a Karachi college, BIEK at biek.edu.pk is your board, and the class and group you sat decide which gazette you open.",
      "Within BIEK, results are organised as gazette PDFs per class, group and year under Result Declaration. That structure rewards precision: choose the class you sat, the group you were entered in, and the correct year, then find your seat (roll) number inside the document. Opening a neighbouring group's gazette is an easy mistake when several files are listed together, and it produces the same empty search as a wrong number. The online-result portal is the alternative route, asking for roll number, name, mobile number and a maths check, and the BIEK Android app offers another way in for students who prefer a phone.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Silver_Jubilee_Gate_Karachi_University.jpg/960px-Silver_Jubilee_Gate_Karachi_University.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      alt: "Silver Jubilee Gate of the University of Karachi",
      caption: "The Silver Jubilee Gate of the University of Karachi. Photo: King Eliot, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 558,
      variant: "inset",
      after: 2,
    },
    stepsEn: [
      "Open the official BIEK website at biek.edu.pk.",
      "Go to Result Declaration and choose your class, group and year to open the gazette PDF.",
      "Find your seat (roll) number in the BIEK gazette.",
      "Alternatively, use the online-result portal with your roll number, name, mobile number and the maths check.",
    ],
    stepsUr: [
      "Official BIEK website biek.edu.pk kholein.",
      "Result Declaration mein apni class, group aur year muntakhib karke gazette PDF kholein.",
      "BIEK ki gazette mein apna seat (roll) number talash karein.",
      "Muthbadil ke tor par online-result portal par roll number, naam, mobile number aur maths check se natija dekhein.",
    ],
    inputs: [
      "Gazette: class, group and year — then find your seat (roll) number",
      "Online result: roll number, name, mobile number, maths check",
    ],
    warnings: [
      "BIEK covers Intermediate (11th and 12th) only — Matric results for Karachi are on the BSEK page, not here.",
      "Only use biek.edu.pk. The online-result address biek.com.pk/online-result is reported but was not separately verified — use the result link on biek.edu.pk itself.",
    ],
    faqs: [
      {
        q: "How do I check my BIEK Karachi Inter result?",
        a: "On biek.edu.pk: open Result Declaration, choose your class, group and year to open the gazette PDF, and find your seat (roll) number in it. The online-result portal is an alternative.",
      },
      {
        q: "Does BIEK cover Matric as well?",
        a: "No — BIEK covers Intermediate (11th and 12th) only. Matric for Karachi is BSEK — see the BSEK Karachi page on this portal.",
      },
      {
        q: "What do I need for the online result?",
        a: "Your roll number, name, mobile number and the maths check on the online-result portal.",
      },
      {
        q: "Is there a BIEK app?",
        a: "Yes — the BIEK Android app is an alternative to the website.",
      },
      {
        q: "Where are the 2026 result gazettes?",
        a: "On biek.edu.pk — the 2026 result gazettes are indexed on the domain, under Result Declaration.",
      },
    ],
    related: [
      "bsek-karachi-result",
      "bise-hyderabad-result",
      "spsc-jobs",
    ],
    keywords: "BIEK Karachi Inter result gazette seat number 11th 12th",
    evidence: `${EVIDENCE}, S13 BISE Karachi — BIEK row (FETCH)`,
  },
  {
    slug: "bsek-karachi-result",
    diagram: "roll-bsek-karachi",
    path: "/institution/bsek-karachi-result/",
    portal: "sindh",
    name: "BSEK Karachi — Matric Result",
    shortName: "BSEK Karachi",
    dept: "Board of Secondary Education Karachi (BSEK)",
    category: "boards",
    mode: "B",
    officialUrl: "https://bsek.edu.pk",
    officialLabel: "bsek.edu.pk",
    isNew: true,
    indexVerified: true,
    blurb:
      "Check BSEK Karachi Matric results by roll number on the official board website — BSEK covers Matric; BIEK covers Inter.",
    title: "BSEK Karachi Matric Result Check — MyBillPak",
    description:
      "BSEK Karachi Matric result: check by roll number on bsek.edu.pk. BSEK covers Matric for Karachi; BIEK covers Inter.",
    intro: [
      "The Board of Secondary Education Karachi (BSEK) covers Matric for Karachi. Its official site is bsek.edu.pk. Karachi has two boards — BSEK for Matric and BIEK for Intermediate — and this portal has a separate page for each, so you check the right board for your class.",
      "Check the Matric result on bsek.edu.pk with your roll number, using the result link on the board's own website. Note: BSEK is named with its domain in the verification file's Karachi note, but it has no full verification row of its own — this page is flagged for a live-browser re-check, and no SMS code or result-subdomain claim is made here.",
      "Matric students in Karachi belong to BSEK, and that single fact resolves most of the confusion around Karachi results. The city runs two boards side by side: BSEK for Matric at bsek.edu.pk and BIEK for Intermediate at biek.edu.pk. A student who has just finished Matric sometimes searches the Intermediate board because its name appears first in results, while an older sibling's Inter result genuinely was on BIEK. Check the class you sat before you check the number: Matric means BSEK, and this page's board is the one that holds your result.",
      "On the board's own website, the result route asks you to select the Matric exam and session and enter your roll number. The session selection deserves the same care as the number itself, because a correct roll number submitted against the wrong session can return nothing. Use the roll number printed on your BSEK roll number slip for the exam and session you actually sat, copy it digit by digit, and only conclude the result is unavailable after both the number and the session have been rechecked. Parents checking on a child's behalf should work from the slip rather than from memory, since a remembered number is where transposed digits usually enter.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Empress_Market_Saddar_Karachi_cropped.jpg/960px-Empress_Market_Saddar_Karachi_cropped.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      alt: "Empress Market in Saddar, Karachi",
      caption: "Empress Market in Saddar, Karachi. Photo: Siddiqi, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 617,
      variant: "card",
      after: 1,
    },
    stepsEn: [
      "Open the official BSEK website at bsek.edu.pk.",
      "Go to the result section on the board's own website and select the exam (Matric) and session.",
      "Enter your BSEK roll number and submit to see your Matric result.",
    ],
    stepsUr: [
      "Official BSEK website bsek.edu.pk kholein.",
      "Board ki apni website par result section mein exam (Matric) aur session muntakhib karein.",
      "Roll number darj karke submit karein — natija nazar aaye ga.",
    ],
    inputs: [
      "Roll number (select exam and session)",
    ],
    warnings: [
      "BSEK covers Matric for Karachi only — Intermediate results are on the BIEK page, not here.",
      "Verification note: BSEK's domain is named in the verification file, but it has no full verification row — a live-browser re-check is recommended, and no SMS code is claimed on this page.",
    ],
    faqs: [
      {
        q: "How do I check my BSEK Karachi Matric result?",
        a: "On bsek.edu.pk: use the result link on the board's own website, select the Matric exam and session, enter your roll number and submit.",
      },
      {
        q: "Does BSEK cover Intermediate as well?",
        a: "No — BSEK covers Matric for Karachi only. Intermediate is BIEK — see the BIEK Karachi page on this portal.",
      },
      {
        q: "Why are there two Karachi boards?",
        a: "\"BISE Karachi\" is two boards: BIEK (Intermediate, biek.edu.pk) and BSEK (Matric, bsek.edu.pk). Check the board for your class.",
      },
      {
        q: "Which BSEK Karachi roll number do I use?",
        a: "Use the roll number printed on your BSEK Karachi roll number slip for the Matric exam and session you sat.",
      },
      {
        q: "What if my BSEK Karachi roll number shows no result?",
        a: "Check the roll number and the exam/session selection again. If it still shows nothing, contact the BSEK Karachi office through bsek.edu.pk.",
      },
    ],
    related: [
      "biek-karachi-result",
      "bise-hyderabad-result",
      "spsc-jobs",
    ],
    keywords: "BSEK Karachi Matric result roll number secondary",
    evidence: `${EVIDENCE}, S13 note (BISE Karachi is two boards — BSEK named, no full row)`,
  },
  {
    slug: "bise-hyderabad-result",
    diagram: "roll-bise-hyderabad",
    path: "/institution/bise-hyderabad-result/",
    portal: "sindh",
    name: "BISE Hyderabad — Result Check",
    shortName: "BISE Hyderabad",
    dept: "Board of Intermediate & Secondary Education, Hyderabad",
    category: "boards",
    mode: "B",
    officialUrl: "https://biseh.edu.pk",
    officialLabel: "biseh.edu.pk",
    isNew: true,
    blurb:
      "Check BISE Hyderabad results by seat (roll) number in the gazette PDF — SSC-I Science gazette announced 9 Dec 2026.",
    title: "BISE Hyderabad Result Check — Gazette PDF — MyBillPak",
    description:
      "BISE Hyderabad result: open the gazette PDF on biseh.edu.pk and find your seat (roll) number. Covers 9 districts.",
    intro: [
      "The Board of Intermediate & Secondary Education, Hyderabad publishes results on biseh.edu.pk. Check with your seat (roll) number: open the Important Updates box, follow the RESULT link for your exam, and find your number in the gazette PDF with Find-in-page. The SSC-I Science gazette was announced on 9 December 2026.",
      "The board covers Hyderabad, Matiari, Tando Allahyar, Tando Muhammad Khan, Jamshoro, Dadu, Thatta, Sujawal and Badin. The address bisehyd.edu.pk appears in one directory — it is not the verified address; use biseh.edu.pk.",
      "Hyderabad board results are read from a gazette, so the skill is finding the right document and then finding yourself inside it. On biseh.edu.pk the Important Updates box carries the RESULT link for each exam, and following the link for your own exam opens the gazette PDF where your seat (roll) number can be located with Find-in-page. Choosing the correct exam link matters more than anything else: the SSC-I Science gazette announced on 9 December 2026, for example, answers only SSC-I Science candidates, and a student from a different class searching that file will find nothing no matter how carefully the number is typed.",
      "The board's coverage is wide, which is why so many Sindh students belong here. BISE Hyderabad covers Hyderabad, Matiari, Tando Allahyar, Tando Muhammad Khan, Jamshoro, Dadu, Thatta, Sujawal and Badin — nine districts in all. A candidate from Thatta, Badin or Jamshoro sometimes searches a Karachi board first because Karachi is the bigger name, but the entry-sending school decides the board, and for these districts that board is Hyderabad. If your institution is in one of the nine districts, start at biseh.edu.pk before trying any other board's website.",
      "One directory address causes avoidable confusion: bisehyd.edu.pk appears in a directory but is not the verified address, while biseh.edu.pk is the board's own site. Saving the gazette PDF after it opens is a practical step on result day, because the file can then be searched again offline if the website slows under heavy traffic. Search for the seat number exactly as printed, and if it is missing, confirm you opened the gazette for your exam before concluding anything is wrong. Only after that check should you contact the board office through biseh.edu.pk, and never pay a third party for a result the board publishes itself.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Showing_Jamshoro_and_Hyderabad_city_-_in_between_Indus_river_flows.jpg/960px-Showing_Jamshoro_and_Hyderabad_city_-_in_between_Indus_river_flows.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      alt: "Jamshoro and Hyderabad with the Indus River between them",
      caption: "Jamshoro in the foreground and Hyderabad beyond, with the Indus River between them. Photo: Ayazan57, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 507,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "Open the official BISE Hyderabad website at biseh.edu.pk.",
      "In the Important Updates box, follow the RESULT link for your exam.",
      "Open the gazette PDF and find your seat (roll) number with Find-in-page.",
    ],
    stepsUr: [
      "Official BISE Hyderabad website biseh.edu.pk kholein.",
      "Important Updates box mein apne exam ka RESULT link kholein.",
      "Gazette PDF kholein aur Find-in-page se apna seat (roll) number talash karein.",
    ],
    inputs: ["Seat (roll) number — result is a gazette PDF, Find-in-page"],
    warnings: [
      "Use biseh.edu.pk only — bisehyd.edu.pk appears in one directory but is not the verified address.",
    ],
    faqs: [
      {
        q: "How do I check my BISE Hyderabad result?",
        a: "On biseh.edu.pk: in the Important Updates box, follow the RESULT link for your exam, open the gazette PDF and find your seat (roll) number with Find-in-page.",
      },
      {
        q: "Which districts does BISE Hyderabad cover?",
        a: "Hyderabad, Matiari, Tando Allahyar, Tando Muhammad Khan, Jamshoro, Dadu, Thatta, Sujawal and Badin.",
      },
      {
        q: "Is bisehyd.edu.pk the Hyderabad board site?",
        a: "No — bisehyd.edu.pk appears in one directory but is not the verified address. Use biseh.edu.pk.",
      },
      {
        q: "What was announced on 9 December 2026?",
        a: "The SSC-I Science gazette was announced on the BISE Hyderabad homepage on 9 December 2026.",
      },
      {
        q: "What if my BISE Hyderabad seat number is not in the gazette?",
        a: "Check the number and the exam link again — gazettes are per exam. If it is still missing, contact the BISE Hyderabad board office through biseh.edu.pk.",
      },
    ],
    related: [
      "bise-sukkur-result",
      "biek-karachi-result",
      "spsc-jobs",
    ],
    keywords: "BISE Hyderabad result gazette seat number SSC",
    evidence: `${EVIDENCE}, S14 BISE Hyderabad row (FETCH)`,
  },
  {
    slug: "bise-sukkur-result",
    diagram: "roll-bise-sukkur",
    path: "/institution/bise-sukkur-result/",
    portal: "sindh",
    name: "BISE Sukkur — Result Check",
    shortName: "BISE Sukkur",
    dept: "Board of Intermediate & Secondary Education, Sukkur",
    category: "boards",
    mode: "B",
    officialUrl: "https://bisesuksindh.edu.pk",
    officialLabel: "bisesuksindh.edu.pk",
    isNew: true,
    blurb:
      "Check BISE Sukkur results by seat (roll) number in the gazette PDF — also split by district.",
    title: "BISE Sukkur Result Check — Gazette PDF — MyBillPak",
    description:
      "BISE Sukkur result: open the gazette PDF on bisesuksindh.edu.pk and find your seat (roll) number. Covers Sukkur, Khairpur, Ghotki.",
    intro: [
      "The Board of Intermediate & Secondary Education, Sukkur publishes results on bisesuksindh.edu.pk. Check with your seat (roll) number: open the result gazette PDF — also split by district — and find your number in it.",
      "The board covers Sukkur, Khairpur and Ghotki. The address bisesukkur.edu.pk appears in one guide — it is not the verified address; use bisesuksindh.edu.pk.",
      "A BISE Sukkur result check is a document search, not a login. The board publishes the result as a gazette PDF, and your task is to open the right gazette and locate your seat (roll) number inside it. That distinction saves a lot of frustration: there is no account to create and no password to remember, but there is a file to choose correctly. Pick the gazette for the exam you actually sat, because a seat number from one exam will not appear in another exam's gazette, and then search within the PDF for the number exactly as printed on your slip.",
      "Sukkur's gazettes carry one extra feature worth using: they are also split by district. The board covers Sukkur, Khairpur and Ghotki, and opening your own district's portion first narrows the document you have to search. A student from Khairpur who opens a Ghotki section may conclude wrongly that the result is missing, when the number was simply in a different part of the same publication. Checking the district heading before searching is a small step that prevents the most common false alarm on this board's site.",
      "Address accuracy matters here too. The verified board address is bisesuksindh.edu.pk, while bisesukkur.edu.pk appears in one guide and is not the verified address. Type or follow the verified domain, especially on result day when lookalike pages and forwarded links circulate on social media. Downloading the gazette once and keeping the PDF also helps if the site is slow under result-day traffic, since you can search the saved file repeatedly without reloading. If your seat number is absent from the correct exam and district gazette after a careful search, contact the board office through bisesuksindh.edu.pk rather than paying anyone who promises to reveal the result another way.",
    ],
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/5/52/Sukkur_Barrage_in_daylight.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
      alt: "Sukkur Barrage on the Indus River in daylight",
      caption: "Sukkur Barrage on the Indus River. Photo: Ashahid83, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 675,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Open the official BISE Sukkur website at bisesuksindh.edu.pk.",
      "Open the result gazette PDF for your exam (also split by district).",
      "Find your seat (roll) number in the BISE Sukkur gazette.",
    ],
    stepsUr: [
      "Official BISE Sukkur website bisesuksindh.edu.pk kholein.",
      "Apne exam ki result gazette PDF kholein (zila ke hisab se bhi taqseem hai).",
      "BISE Sukkur ki gazette mein apna seat (roll) number talash karein.",
    ],
    inputs: ["Seat (roll) number — result is a gazette PDF (also split by district)"],
    warnings: [
      "Use bisesuksindh.edu.pk only — bisesukkur.edu.pk appears in one guide but is not the verified address.",
    ],
    faqs: [
      {
        q: "How do I check my BISE Sukkur result?",
        a: "On bisesuksindh.edu.pk: open the result gazette PDF for your exam and find your seat (roll) number in it. Gazettes are also split by district.",
      },
      {
        q: "Which districts does BISE Sukkur cover?",
        a: "Sukkur, Khairpur and Ghotki.",
      },
      {
        q: "Is bisesukkur.edu.pk the Sukkur board site?",
        a: "No — bisesukkur.edu.pk appears in one guide but is not the verified address. Use bisesuksindh.edu.pk.",
      },
      {
        q: "What if my BISE Sukkur seat number is not in the gazette?",
        a: "Check the number and the exam gazette again — gazettes are per exam and split by district. If it is still missing, contact the BISE Sukkur board office through bisesuksindh.edu.pk.",
      },
      {
        q: "Where do I check a Hyderabad result instead?",
        a: "On the BISE Hyderabad page on this portal — each board has its own website.",
      },
    ],
    related: [
      "bise-hyderabad-result",
      "bise-larkana-result",
      "spsc-jobs",
    ],
    keywords: "BISE Sukkur result gazette seat number",
    evidence: `${EVIDENCE}, S15 BISE Sukkur row (FETCH)`,
  },
  {
    slug: "bise-larkana-result",
    diagram: "roll-bise-larkana",
    path: "/institution/bise-larkana-result/",
    portal: "sindh",
    name: "BISE Larkana — Result Check",
    shortName: "BISE Larkana",
    dept: "Board of Intermediate & Secondary Education, Larkana",
    category: "boards",
    mode: "B",
    officialUrl: "https://biselrk.edu.pk",
    officialLabel: "biselrk.edu.pk",
    isNew: true,
    blurb:
      "Check BISE Larkana results by seat (roll) number on the official board website — the site itself spells it \"Larkano\".",
    title: "BISE Larkana Result Check by Roll Number — MyBillPak",
    description:
      "BISE Larkana result: enter your seat (roll) number on biselrk.edu.pk. Covers Larkana, Qambar Shahdadkot, Shikarpur, Jacobabad, Kashmore.",
    intro: [
      "The Board of Intermediate & Secondary Education, Larkana publishes results on biselrk.edu.pk. Check with your seat (roll) number through the result search form on biselrk.edu.pk, as the board's guides describe. The board covers Larkana, Qambar Shahdadkot, Shikarpur, Jacobabad, Kashmore and two Dadu talukas.",
      "The address biselrk.com appears in two directories — it is not the verified address; use biselrk.edu.pk. The board's own site spells the city \"Larkano\".",
      "For a Larkana board candidate, the result route is a search form rather than a gazette download. The board's guides describe entering your seat (roll) number on biselrk.edu.pk and submitting it to see the result, so the number on your slip is the only input you need to prepare. Copy it digit by digit before you start, and if the form returns nothing, re-enter it slowly before assuming the result has not been declared — a mistyped digit and an undeclared result look identical on screen, but only one of them is fixed by checking your own typing.",
      "Knowing whether Larkana is even your board prevents a wasted search. BISE Larkana covers Larkana, Qambar Shahdadkot, Shikarpur, Jacobabad and Kashmore, along with two Dadu talukas. That last detail explains a common confusion: a student connected to Dadu may belong to Larkana or to Hyderabad depending on the taluka, so the school that sent the entry, not the district name alone, decides which board website holds the result. Students from Qambar Shahdadkot, Shikarpur, Jacobabad or Kashmore, by contrast, are squarely in Larkana board territory and should start here.",
      "Two naming quirks surround this board. Its own site spells the city \"Larkano\", which is the board's spelling rather than a sign you have reached the wrong website. The real wrong turn is biselrk.com, an address that appears in two directories but is not the verified one; biselrk.edu.pk is the address to use. On a busy result day, forwarded links often point at the directory address, so checking the domain before entering your seat number is worthwhile. If a correct number still shows no result, the board office through biselrk.edu.pk is the official route for help, and no fee should be paid to anyone offering the result privately.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Moenjodaro%2C_Larkana%2C_Sindh%2C_Pakistan.jpg/960px-Moenjodaro%2C_Larkana%2C_Sindh%2C_Pakistan.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      alt: "Ruins of Moenjodaro near Larkana, Sindh",
      caption: "Moenjodaro, in Larkana district, Sindh. Photo: Akhtargorshani, CC BY-SA 3.0, via Wikimedia Commons.",
      width: 900,
      height: 675,
      variant: "card",
      after: 2,
    },
    stepsEn: [
      "Open the official BISE Larkana website at biselrk.edu.pk.",
      "Go to the result search form on biselrk.edu.pk.",
      "Enter your seat (roll) number on the BISE Larkana form and submit to see your result.",
    ],
    stepsUr: [
      "Official BISE Larkana website biselrk.edu.pk kholein.",
      "biselrk.edu.pk par result search form par jayein.",
      "Apna BISE Larkana seat (roll) number darj karke submit karein — natija nazar aaye ga.",
    ],
    inputs: ["Seat (roll) number, via the BISE Larkana result search form"],
    warnings: [
      "Use biselrk.edu.pk only — biselrk.com appears in two directories but is not the verified address.",
    ],
    faqs: [
      {
        q: "How do I check my BISE Larkana result?",
        a: "On biselrk.edu.pk: use the result search form with your seat (roll) number.",
      },
      {
        q: "Which districts does BISE Larkana cover?",
        a: "Larkana, Qambar Shahdadkot, Shikarpur, Jacobabad, Kashmore and two Dadu talukas.",
      },
      {
        q: "Is biselrk.com the Larkana board site?",
        a: "No — biselrk.com appears in two directories but is not the verified address. Use biselrk.edu.pk.",
      },
      {
        q: "Why does the site spell it \"Larkano\"?",
        a: "That is how the board's own site spells the city name.",
      },
      {
        q: "What if my BISE Larkana seat number shows no result?",
        a: "Check the number again, then contact the BISE Larkana board office through biselrk.edu.pk.",
      },
    ],
    related: [
      "bise-sukkur-result",
      "bise-mirpurkhas-result",
      "spsc-jobs",
    ],
    keywords: "BISE Larkana Larkano result seat number roll",
    evidence: `${EVIDENCE}, S16 BISE Larkana row (FETCH)`,
  },
  {
    slug: "bise-mirpurkhas-result",
    diagram: "roll-bise-mirpurkhas",
    path: "/institution/bise-mirpurkhas-result/",
    portal: "sindh",
    name: "BISE Mirpurkhas — Result Check",
    shortName: "BISE Mirpurkhas",
    dept: "Board of Intermediate & Secondary Education, Mirpurkhas",
    category: "boards",
    mode: "B",
    officialUrl: "https://bisempk.edu.pk",
    officialLabel: "bisempk.edu.pk",
    isNew: true,
    blurb:
      "Check BISE Mirpurkhas results by seat (roll) number on the official board website — online enrolment at online.bisempk.edu.pk.",
    title: "BISE Mirpurkhas Result Check by Roll Number — MyBillPak",
    description:
      "BISE Mirpurkhas result: enter your seat (roll) number on bisempk.edu.pk. Covers Mirpurkhas, Umerkot, Tharparkar.",
    intro: [
      "The Board of Intermediate & Secondary Education, Mirpurkhas publishes results on bisempk.edu.pk. Check with your seat (roll) number through the result search form on bisempk.edu.pk, as the board's guides describe. Online enrolment runs at online.bisempk.edu.pk.",
      "The board covers Mirpurkhas, Umerkot and Tharparkar. The address bisemirpurkhas.edu.pk appears in two directories — it is not the verified address; use bisempk.edu.pk.",
      "Students searching for a Mirpurkhas board result usually arrive with one thing in hand: the seat number printed for the exam they sat. That number is the whole key on bisempk.edu.pk, because the result search form described in the board's guides asks for the seat (roll) number rather than a name or CNIC. Before you open the form, copy the number exactly as it appears on your slip, including every digit in order, and keep the slip beside you while you type. A single transposed digit is the most common reason a correct result appears to be missing, and re-typing slowly is faster than guessing at alternative spellings of a name the form never asked for.",
      "Which students belong to this board matters just as much as the number itself. BISE Mirpurkhas covers Mirpurkhas, Umerkot and Tharparkar, so a candidate from those districts checks here even if a relative in Hyderabad or Karachi uses a different board website. Families with children in different districts often land on the wrong board first, because every Sindh board page looks similar and search results mix them together. If your school or college sent your entry through Mirpurkhas, this is your board; if the entry went through another board, the same seat number will not produce your result here.",
      "Two address traps catch Mirpurkhas students every result season. The first is bisemirpurkhas.edu.pk, which appears in two directories but is not the verified address — the board's own site is bisempk.edu.pk. The second is confusing the result search with online enrolment, which runs separately at online.bisempk.edu.pk and is for enrolment, not for reading a declared result. Use the result form on the main site for the result itself, and treat any other site offering a Mirpurkhas result for a fee, or asking for personal details beyond the seat number, as unofficial. If the number still returns nothing after a careful re-entry, the board office contact route through bisempk.edu.pk is the next step, not a paid intermediary.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Chitorri_graves_view7.JPG/960px-Chitorri_graves_view7.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      alt: "Canopy tombs at Chitorri Graveyard near Mirpur Khas",
      caption: "Canopy tombs at the Chitorri Graveyard near Mirpur Khas. Photo: Saqib Qayyum, CC BY-SA 3.0, via Wikimedia Commons.",
      width: 900,
      height: 675,
      variant: "inset",
      after: 1,
    },
    stepsEn: [
      "Open the official BISE Mirpurkhas website at bisempk.edu.pk.",
      "Go to the result search form on bisempk.edu.pk.",
      "Enter your seat (roll) number on the BISE Mirpurkhas form and submit to see your result.",
    ],
    stepsUr: [
      "Official BISE Mirpurkhas website bisempk.edu.pk kholein.",
      "bisempk.edu.pk par result search form par jayein.",
      "Apna BISE Mirpurkhas seat (roll) number darj karke submit karein — natija nazar aaye ga.",
    ],
    inputs: ["Seat (roll) number, via the BISE Mirpurkhas result search form"],
    warnings: [
      "Use bisempk.edu.pk only — bisemirpurkhas.edu.pk appears in two directories but is not the verified address.",
    ],
    faqs: [
      {
        q: "How do I check my BISE Mirpurkhas result?",
        a: "On bisempk.edu.pk: use the result search form with your seat (roll) number.",
      },
      {
        q: "Which districts does BISE Mirpurkhas cover?",
        a: "Mirpurkhas, Umerkot and Tharparkar.",
      },
      {
        q: "Is bisemirpurkhas.edu.pk the Mirpurkhas board site?",
        a: "No — bisemirpurkhas.edu.pk appears in two directories but is not the verified address. Use bisempk.edu.pk.",
      },
      {
        q: "Where is online enrolment for BISE Mirpurkhas?",
        a: "At online.bisempk.edu.pk.",
      },
      {
        q: "What if my BISE Mirpurkhas seat number shows no result?",
        a: "Check the number again, then contact the BISE Mirpurkhas board office through bisempk.edu.pk.",
      },
    ],
    related: [
      "bise-larkana-result",
      "bise-hyderabad-result",
      "spsc-jobs",
    ],
    keywords: "BISE Mirpurkhas result seat number roll enrolment",
    evidence: `${EVIDENCE}, S17 BISE Mirpurkhas row (FETCH)`,
  },
);

/** Already-live pages in this portal (linked, NOT rebuilt). */
const LIVE_CARDS: HubCard[] = [
  {
    name: "K-Electric — Duplicate Bill",
    shortName: "K-Electric",
    dept: "K-Electric",
    category: "utilities",
    mode: "B",
    path: "/k-electric-bill/",
    blurb:
      "Check your K-Electric duplicate bill — 13-digit account number and 8-digit consumer number on the official form.",
    keywords: "K-Electric KE bill duplicate account consumer",
  },
  {
    name: "HESCO — Electricity Bill",
    shortName: "HESCO",
    dept: "Hyderabad Electric Supply Company",
    category: "utilities",
    mode: "A",
    path: "/hesco-bill/",
    blurb:
      "Check your HESCO duplicate bill live — 14-digit reference number and the official portal's security code.",
    keywords: "HESCO bill Hyderabad electricity reference",
  },
  {
    name: "SEPCO — Electricity Bill",
    shortName: "SEPCO",
    dept: "Sukkur Electric Power Company",
    category: "utilities",
    mode: "A",
    path: "/sepco-bill/",
    blurb:
      "Check your SEPCO duplicate bill live — 14-digit reference number and the official portal's security code.",
    keywords: "SEPCO bill Sukkur electricity reference",
  },
  {
    name: "SSGC — Gas Bill",
    shortName: "SSGC",
    dept: "Sui Southern Gas Company",
    category: "utilities",
    mode: "B",
    path: "/ssgc-bill/",
    blurb:
      "Check your SSGC gas bill on the official portal — 10-digit customer number only; helpline 1199.",
    keywords: "SSGC gas bill customer viewbill sui southern",
  },
  {
    name: "KWSC Karachi — Water Bill",
    shortName: "KWSC Karachi",
    dept: "Karachi Water & Sewerage Corporation",
    category: "utilities",
    mode: "B",
    path: "/kwsc-karachi-bill/",
    blurb:
      "Check your KWSC Karachi water bill — 12-character consumer number starting with a letter; helpline 1334.",
    keywords: "KWSC Karachi water bill KWSB consumer",
  },
  {
    name: "Sindh Vehicle Verification",
    shortName: "Sindh Vehicle Check",
    dept: "Excise, Taxation & Narcotics Control Dept, Sindh",
    category: "transport",
    mode: "B",
    path: "/sindh-vehicle-verification/",
    blurb:
      "Verify a Sindh-registered vehicle by registration number or CNIC on the Excise Sindh portal.",
    keywords: "Sindh vehicle verification excise registration",
  },
];

export function buildHubRecords(): RouteRecord[] {
  const portal = getPortalMeta("sindh");
  const all: HubCard[] = [...INSTITUTIONS, ...V2_INSTITUTIONS, ...LIVE_CARDS];
  const cardsByPath = new Map(all.map((c) => [c.path, c]));
  return [
    buildPortalRecord(portal, all),
    ...[...INSTITUTIONS, ...V2_INSTITUTIONS].map((inst) =>
      buildInstitutionRecord(inst, portal, cardsByPath),
    ),
  ];
}
