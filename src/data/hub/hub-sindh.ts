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
    blurb: "Check a Sindh TRACS e-challan on the Sindh Police portal: camera e-ticket evidence, payment reference, dispute route, fines and licence suspension risk.",
    title: "Sindh E-Challan TRACS Check, Payment and Dispute",
    description: "Check a Sindh TRACS e-challan on the Sindh Police portal: camera e-ticket evidence, payment reference, dispute route, fines and licence suspension risk.",
    h1: "Sindh E-Challan TRACS Check Online — Camera Ticket, Payment and Dispute",
    ctaLabel: "Open the official Sindh TRACS portal",
    ctaNote: "Leaving MyBillPak opens the official Sindh Police TRACS portal; follow its current e-ticket check and payment links.",
    hideCtaUrl: true,
    ogImage: "/og-transport-vehicle.png",
    lastUpdated: "2026-12-16",
    dateLabel: "Last updated",
    faqHeading: "Sindh TRACS e-challan FAQs — check, payment, evidence and dispute",
    quickFacts: [
      { label: "System", value: "TRACS — Sindh Police traffic e-ticket system" },
      { label: "Official portal", value: "tracs.sindhpolice.gov.pk" },
      { label: "Province", value: "Sindh — Karachi and other Sindh cities" },
      { label: "Not this system", value: "KP challan verification or Punjab e-challan" },
      { label: "Fines", value: "Check the official portal for the latest figure" },
      { label: "Payment", value: "Use only the reference and channel shown on the official ticket" },
    ],
    intro: [
      "A Sindh e-challan check online runs through TRACS, the Sindh Police traffic e-ticket system at tracs.sindhpolice.gov.pk. Camera-detected violations in Karachi and other Sindh cities become e-tickets against the vehicle, and the owner is expected to find, review and settle them through that official portal. This guide explains how to approach the TRACS check safely, how to read a camera ticket and its evidence, how payment and dispute routes should be handled, and why ignoring tickets can put more than money at risk. Because the TRACS portal could not be read directly on the day this guide was prepared, fine amounts, deadlines and helpline details are directed back to the official portal instead of repeated from unofficial lists.",
    ],
    sections: [
      { type: "heading", level: 2, text: "Start on the official TRACS domain" },
      {
        type: "paragraph",
        text: "Type tracs.sindhpolice.gov.pk yourself and follow the e-ticket check link the portal currently presents. E-challan scams work by sending a message with a payment link for a ticket that may not exist, so the domain is your first check: it must end in sindhpolice.gov.pk. Enter only the details the official form asks for — vehicle and owner identifiers are exactly what fraud pages harvest — and never pay from a link in a text message, WhatsApp forward or social-media advertisement. If the portal does not load, retry later or reach it through official Sindh Police channels; an outage is not a reason to use a look-alike site. Roman Urdu mein: e-challan sirf TRACS ki official website par check karein, message mein aye link se payment na karein.",
      },
      { type: "heading", level: 2, text: "Checking tickets against your vehicle" },
      {
        type: "paragraph",
        text: "Have the vehicle registration number exactly as printed on the plate and registration book, plus owner identity details the form requests, before you start. A single wrong character can return no record even when a ticket exists, so re-check the registration format, including its letter series, before concluding you are clear. Check the full result, not just the first ticket: a vehicle used daily in camera-covered areas can carry more than one unpaid e-ticket, and settling one does not clear the others. Newly issued tickets may take time to appear, so a clear result today is not proof about a violation yesterday — check again after some days if you believe a camera recorded you. Buyers of a used Sindh vehicle should ask the seller to show a current TRACS check before purchase, because unpaid tickets follow the vehicle record.",
      },
      { type: "heading", level: 2, text: "Reading the camera evidence and notice" },
      {
        type: "paragraph",
        text: "For each e-ticket, review the violation type, date, time, location, vehicle number and amount shown, and any image or evidence the portal presents. Ask three questions: is this my vehicle, was it at that place at that time, and does the evidence show the violation alleged? A cloned or misread plate, a vehicle already sold, or a wrong location are dispute matters, not payment matters — but they must be raised through the official route with documents, not ignored. Keep screenshots of the ticket and evidence with the date you checked. If a notice reached you late because the vehicle is registered to a previous owner or an old address, that is a registration-record problem to fix as well as a ticket to resolve.",
      },
      { type: "heading", level: 2, text: "Fines, discounts and deadlines" },
      {
        type: "paragraph",
        text: "Sindh traffic fine schedules have been revised in recent years and unofficial lists mix old and new amounts freely. Do not budget from a forwarded chart: the amount on your e-ticket in TRACS is the figure that matters, and check the official portal for the latest figure, any early-payment reduction and the payment deadline that applies to your ticket. Note the deadline from the ticket itself and act inside it, whether you pay or dispute, because late handling can remove options that early handling keeps. If the amount shown looks inconsistent with the violation, screenshot it and ask through the official channel before paying a different sum to anyone. No fine amount is stated in this guide because none was verified on the official TRACS portal today.",
      },
      { type: "heading", level: 2, text: "Paying an e-ticket safely" },
      {
        type: "paragraph",
        text: "Pay only through the payment reference and channel shown on the official TRACS ticket or portal. Before confirming, match the vehicle number, ticket reference and amount on the payment screen against the ticket; after paying, keep the receipt and re-check TRACS until the ticket status reflects payment. Never share a bank PIN or one-time code with a caller claiming to clear challans, and never pay into a personal account for a discount. If a payment is debited but the ticket still shows unpaid after a reasonable update period, take the transaction record to the official traffic channel rather than paying again. A paid status on TRACS, kept with the receipt, is your proof if the same ticket is questioned during transfer, renewal or a traffic stop.",
      },
      { type: "heading", level: 2, text: "Disputing a wrong ticket" },
      {
        type: "paragraph",
        text: "Dispute promptly through the official TRACS or Sindh traffic police route published on the portal, with the ticket details, CNIC, registration documents and your evidence — for example sale and transfer papers if the vehicle was no longer yours, or records showing the vehicle elsewhere. Ask what deadline applies to objections and get a reference number for your submission; deadlines were not verified on the official portal today, so check the official portal for the latest figure and procedure. Continue to monitor the ticket status while the dispute is pending and keep every reply. Ignoring a wrong ticket is the riskiest option: an unresolved record can complicate vehicle transfer and other official transactions even when the underlying ticket was mistaken.",
      },
      { type: "heading", level: 2, text: "Licence risk and repeat violations" },
      {
        type: "paragraph",
        text: "Repeated or unpaid violations are not only a money problem. Traffic enforcement systems link tickets to vehicle and licence records, and serious or persistent offending can put the driving licence itself at risk under the applicable law — confirm the current demerit, suspension and repeat-offence position on the official portal rather than from social-media claims. The practical defence is boring and effective: check TRACS regularly if you drive in Karachi or other camera-covered Sindh cities, settle or dispute every ticket inside its deadline, keep the vehicle registration and owner contact details current so notices reach you, and correct the driving habits — helmet, seat belt, signals, speed and lane discipline — that generate camera tickets in the first place.",
      },
      { type: "heading", level: 2, text: "TRACS versus KP and Punjab challans" },
      {
        type: "paragraph",
        text: "Each province records its own fines. A KP challan is verified by challan number on ptpkp.gov.pk, a Punjab e-challan in Punjab's system and a motorway fine through NHMP; none appears in TRACS, and Sindh tickets do not appear in theirs. If you drive between provinces, check each system separately. No helpline number was verified on the official TRACS portal read for this guide, so take contact and facilitation-centre details only from tracs.sindhpolice.gov.pk or other official Sindh Police domains. Browse the Sindh portal hub for licence and vehicle services, and remember that clearing e-tickets does not renew an expired licence or registration — each record must be kept current in its own system.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official source listed in the SEO spec, read on 16 December 2026. MyBillPak is an independent information site, not a government department; fines and procedures change, so confirm the latest position on the official portal before acting.",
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
          { label: "Sindh portal hub", href: "/sindh-portal/" },
          { label: "KP e-challan check", href: "/institution/kp-e-challan/" },
          { label: "Sindh driving licence verification", href: "/institution/sindh-driving-licence-verification/" },
          { label: "DLIMS driving licence (Punjab)", href: "/institution/dlims-driving-licence/" },
          { label: "NHMP Motorway Police", href: "/institution/nhmp-motorway-police/" },
          { label: "Punjab route permit", href: "/institution/punjab-route-permit/" },
        ],
      },
    ],
    sources: [
      { label: "Sindh Police TRACS portal", href: "https://tracs.sindhpolice.gov.pk" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "Where do I check a Sindh e-challan online?", a: "On the official Sindh Police TRACS portal, tracs.sindhpolice.gov.pk, following its current e-ticket check link." },
      { q: "What details do I need for a TRACS check?", a: "The vehicle registration number exactly as printed, plus owner details the official form asks for." },
      { q: "My e-challan is not showing — am I clear?", a: "Re-check the registration format and check again after some days; new tickets may take time to appear." },
      { q: "What is the Sindh e-challan fine for my violation?", a: "The amount on your TRACS e-ticket governs; check the official portal for the latest figure and deadline." },
      { q: "How do I pay a TRACS e-ticket?", a: "Use only the payment reference and channel shown on the official ticket, keep the receipt and re-check the status." },
      { q: "Should I pay from a link sent by message?", a: "No — type the official TRACS address yourself; message links are a common e-challan scam." },
      { q: "How do I dispute a wrong Sindh e-challan?", a: "Use the official route on the TRACS portal with ticket details, CNIC, registration documents and evidence, inside the deadline shown." },
      { q: "I sold the vehicle but tickets keep coming — what now?", a: "Dispute with sale and transfer papers and get the registration record corrected; do not ignore the tickets." },
      { q: "Can unpaid e-challans affect my licence?", a: "Repeat or unpaid violations can put licence and vehicle transactions at risk; confirm the current position on the official portal." },
      { q: "What is the Sindh TRACS helpline?", a: "No helpline was verified on the official portal read today; take contact details only from tracs.sindhpolice.gov.pk." },
    ],
    related: ["kp-e-challan", "sindh-driving-licence-verification", "dlims-driving-licence", "nhmp-motorway-police"],
    keywords: "tracs sindh e challan, karachi e challan check by vehicle number, sindh police e ticket payment, tracs challan dispute, sindh traffic fine list, sindh e challan check online",
    evidence: "Content pack + facts 2026-12-16: mybill-batch-2026-12-16/content/sindh-e-challan.md, facts/sindh-e-challan.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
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
    blurb: "Verify a Sindh driving licence online on the DLS Sindh Police portal: learner, permanent test, renewal, duplicate, international permit and card tracking.",
    title: "Sindh Driving Licence Verification Online by CNIC",
    description: "Verify a Sindh driving licence online on the DLS Sindh Police portal: learner, permanent test, renewal, duplicate, international permit and card tracking.",
    h1: "Sindh Driving Licence Verification Online — DLS Learner, Renewal and Duplicate",
    ctaLabel: "Visit the official Driving License Sindh website",
    ctaNote: "Leaving MyBillPak opens the official Driving License Sindh (DLS) website under Sindh Police; follow its current verification and application links.",
    hideCtaUrl: true,
    ogImage: "/og-transport-vehicle.png",
    lastUpdated: "2026-12-16",
    dateLabel: "Last updated",
    faqHeading: "Sindh driving licence verification FAQs — DLS check, learner and renewal",
    quickFacts: [
      { label: "Authority", value: "Driving License Sindh (DLS), Sindh Police" },
      { label: "Official site", value: "dls.sindhpolice.gov.pk" },
      { label: "Province", value: "Sindh — Karachi, Hyderabad, Sukkur and other Sindh districts" },
      { label: "Not this system", value: "Punjab DLIMS, KP or Quetta licence records" },
      { label: "Fees and tests", value: "Check the official portal for the latest figure" },
      { label: "Card delivery", value: "Track only through the official DLS route shown on your receipt" },
    ],
    intro: [
      "Sindh driving licence verification belongs to Driving License Sindh — DLS — under Sindh Police, reached through dls.sindhpolice.gov.pk. That distinction matters because a Karachi, Hyderabad or Sukkur licence will not appear on Punjab's DLIMS, and a Punjab licence will not appear in Sindh's record. This guide explains how to approach the official DLS verification route, how learner, permanent test, renewal, duplicate and international permit services fit together, and what to do when the online record and the card disagree. Because the DLS pages could not be fully read on the day this guide was prepared, every fee, test rule and contact detail is directed back to the official portal rather than repeated from unofficial charts.",
    ],
    sections: [
      { type: "heading", level: 2, text: "Start on the official DLS domain" },
      {
        type: "paragraph",
        text: "Type dls.sindhpolice.gov.pk yourself and follow the verification or application links the site currently presents. Licence verification is a classic target for look-alike pages that harvest CNIC numbers or charge for a free check, so the domain is your first safety test: it must end in sindhpolice.gov.pk. Enter only the details the official form asks for, on that domain, and never send CNIC scans to a social-media page or agent promising a licence without a test. If the site is slow or a page does not load, retry later or use the contact route published on the official domain; a temporary outage is not a reason to pay a private site. Roman Urdu mein: Sindh licence sirf DLS ki official website par check karein, CNIC kisi ghair-rasmi page par na likhein.",
      },
      { type: "heading", level: 2, text: "Reading a verification result" },
      {
        type: "paragraph",
        text: "Compare the returned record with the physical card in detail: holder name, licence type, vehicle categories and validity dates where shown. Category is the point employers and traffic police care about — a motorcycle category does not cover a car, and a car category does not cover commercial vehicles. An expired licence that appears online is still expired; verification proves the record exists, not that it is currently valid. Keep a dated screenshot for your own file, but treat it as personal data and do not post it publicly. If you are verifying someone else's licence for employment, do it with their knowledge and check the issuing province first, because searching Sindh's system for a licence issued elsewhere produces a misleading blank.",
      },
      { type: "heading", level: 2, text: "Learner licence and the permanent test" },
      {
        type: "paragraph",
        text: "Plan the Sindh route as two stages: a learner licence first, then the permanent licence after the required learning period and tests. The exact waiting period, age limits, medical requirements, theory-test standard and road-test arrangements must be taken from the current DLS instructions — check the official portal for the latest figure and rules before applying, because provincial schedules and procedures are revised. Prepare your CNIC, photographs and any documents the official instructions list, in the format they specify, and choose the vehicle category carefully at learner stage; changing category later can mean starting parts of the process again. Nobody legitimate can sell you a pass: a licence obtained without the test is a liability at every traffic stop and after any accident.",
      },
      { type: "heading", level: 2, text: "Renewal, duplicate and international permit" },
      {
        type: "paragraph",
        text: "Renew before expiry where the current rules allow, and verify the existing record first so the category and expiry in the system match your card. For a lost or damaged card, follow the duplicate route DLS currently publishes and expect to prove identity and the original licence record; a police report may be part of that process, so confirm the document list on the official portal rather than from a photocopy shop. An international driving permit depends on a valid underlying Sindh licence, so verify that record and confirm current permit requirements and validity on the official site before booking travel or a rental car abroad. For every service, check the official portal for the latest figure and pay only through the payment channel DLS itself generates or directs.",
      },
      { type: "heading", level: 2, text: "Karachi and Sindh centres, card tracking" },
      {
        type: "paragraph",
        text: "Sindh licence services are delivered through DLS branches in Karachi and other Sindh cities, but branch lists, timings and which services each branch offers change. Take the current branch information from the official DLS site on the day you plan to go, and confirm whether your service needs an appointment, an online application first, or a walk-in visit. If a new or renewed card is dispatched to you, track it only through the official tracking route or courier reference shown on your receipt, and keep that receipt until the card is in hand. If tracking stalls, contact DLS through the official domain with your application reference rather than paying anyone who claims they can release the card.",
      },
      { type: "heading", level: 2, text: "Correction, complaints and wrong records" },
      {
        type: "paragraph",
        text: "A misspelt name, wrong category or missing record should be corrected by DLS, not worked around. Take the original card, CNIC and application receipts to the issuing branch, explain the error in writing, and keep copies with dates and reference numbers. Do not drive on a category the record does not show while correction is pending. No helpline number was verified on an official DLS page read for this guide, so take contact and complaint routes only from dls.sindhpolice.gov.pk and check the official portal for the latest figure or contact route. If a branch visit does not resolve a complaint, use the Sindh Police complaint channel published on official Sindh Police domains, with your documents and timeline attached.",
      },
      { type: "heading", level: 2, text: "Sindh DLS versus Punjab DLIMS and other provinces" },
      {
        type: "paragraph",
        text: "Initials cause expensive confusion. DLS is Sindh, DLIMS is Punjab's licence system, KP licences sit with Khyber Pakhtunkhwa traffic police, and Quetta licences with Quetta Traffic Police. A \"no record\" result usually means the wrong province was searched, not that the licence is fake — and a genuine-looking card from another province still needs checking in its home system. Drivers moving to Sindh should ask DLS what route applies to an out-of-province licence instead of assuming it transfers automatically. Sindh e-challans are a separate TRACS record again: a clean licence check does not clear camera tickets against your vehicle, so use the Sindh e-challan guide linked below as well.  Keep the verification screenshot, application receipts and card copies together, and re-verify after renewal, duplicate issue or any correction, so the record you show an employer or traffic officer is the current DLS record rather than an old printout from a previous year.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official source listed in the SEO spec, read on 16 December 2026. MyBillPak is an independent information site, not a government department; licence rules and fees change, so confirm the latest position on the official portal before acting.",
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
          { label: "Sindh portal hub", href: "/sindh-portal/" },
          { label: "Sindh e-challan (TRACS)", href: "/institution/sindh-e-challan/" },
          { label: "DLIMS driving licence (Punjab)", href: "/institution/dlims-driving-licence/" },
          { label: "Quetta driving licence verification", href: "/institution/quetta-driving-licence-verification/" },
          { label: "KP driving licence verification", href: "/institution/kp-driving-licence-verification/" },
          { label: "NHMP Motorway Police", href: "/institution/nhmp-motorway-police/" },
        ],
      },
    ],
    sources: [
      { label: "Driving License Sindh", href: "https://dls.sindhpolice.gov.pk" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "Where do I verify a Sindh driving licence online?", a: "On the official Driving License Sindh website, dls.sindhpolice.gov.pk, following its current verification link." },
      { q: "Will a Punjab licence show in Sindh's DLS record?", a: "No — Punjab licences are checked on DLIMS; each province keeps its own record." },
      { q: "What should I compare in the verification result?", a: "Name, licence type, vehicle categories and validity dates against the physical card." },
      { q: "How do I get a learner licence in Sindh?", a: "Follow the current DLS learner instructions on the official portal, including documents and category choice." },
      { q: "What are the Sindh licence fees and test rules?", a: "Check the official portal for the latest figure and current test requirements before applying." },
      { q: "How do I renew or replace a Sindh licence?", a: "Verify the existing record first, then follow the current DLS renewal or duplicate route and document list." },
      { q: "Can I get an international permit on a Sindh licence?", a: "Confirm current DLS requirements and ensure the underlying licence is valid before travel." },
      { q: "How do I track my licence card?", a: "Use only the official tracking route or courier reference shown on your DLS receipt." },
      { q: "What is the DLS Sindh helpline?", a: "No helpline was verified on an official DLS page read today; take contact details only from dls.sindhpolice.gov.pk." },
      { q: "Does licence verification clear Sindh e-challans?", a: "No — camera tickets are a separate TRACS record; check them on the Sindh e-challan portal." },
    ],
    related: ["sindh-e-challan", "dlims-driving-licence", "quetta-driving-licence-verification", "kp-driving-licence-verification"],
    keywords: "dls sindh licence verification by cnic, driving license sindh online check, sindh learner licence online, dls licence renewal, sindh international driving permit, sindh driving licence verification",
    evidence: "Content pack + facts 2026-12-16: mybill-batch-2026-12-16/content/sindh-driving-licence-verification.md, facts/sindh-driving-licence-verification.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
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
    blurb: "e-Pay Sindh guide: pay Sindh government taxes, fees and challans by app, internet banking, ATM and branchless banking, verify receipts and fix failed payments.",
    title: "e-Pay Sindh: Pay Government Challans and Taxes Online",
    description: "e-Pay Sindh guide: pay Sindh government taxes, fees and challans by app, internet banking, ATM and branchless banking, verify receipts and fix failed payments.",
    h1: "e-Pay Sindh — Pay Sindh Government Taxes, Fees and Challans Online",
    ctaLabel: "Visit the official e-Pay Sindh portal",
    ctaNote: "Leaving MyBillPak opens the official e-Pay Sindh portal of the Government of Sindh; generate and pay challans only there or through your bank.",
    hideCtaUrl: true,
    ogImage: "/og-tax-business.png",
    lastUpdated: "2026-12-16",
    dateLabel: "Last updated",
    faqHeading: "e-Pay Sindh FAQs — challan generation, PSID payment, receipts and refunds",
    quickFacts: [
      { label: "Platform", value: "e-Pay Sindh, Government of Sindh" },
      { label: "Purpose", value: "Digital payment of provincial taxes and levies" },
      { label: "Channels", value: "Mobile app, internet banking, ATM, OTC, branchless banking" },
      { label: "Portal", value: "epay.gos.pk" },
      { label: "Partner record", value: "PITB–Sindh Finance Department implementation" },
      { label: "Not", value: "ePay Punjab — a separate provincial system" },
    ],
    intro: [
      "ePay Sindh challan payment is meant to replace the bank-queue-and-paper-challan routine for Sindh government taxes, fees and levies with a digital payment you can make from a phone, internet banking, an ATM or a branchless-banking outlet. The Punjab Information Technology Board's record of the project says PITB and the Sindh Finance Department contracted to implement e-Pay Sindh to give Sindh citizens an alternate, easy mode of payment through mobile application and web portal, enabling digital payments against government taxes and levies through mobile app, internet banking, ATMs, over-the-counter and branchless banking. Our check could not load epay.gos.pk today, so this guide explains the verified design and the safe routine around it, and flags every department list, fee and timing to confirm on the official portal.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What e-Pay Sindh is — and who runs it" },
      {
        type: "paragraph",
        text: "e-Pay Sindh is a Government of Sindh payment platform, implemented with PITB under the Sindh Finance Department, with the State Bank and 1Link represented at the contract signing PITB records. Its stated aims are to reduce pilferage in government receipts, increase provincial revenue and make payment easier for citizens. That design matters for trust: money is meant to move from your bank or wallet into government accounts through banking rails, generating a traceable record, instead of cash passing through intermediaries. It is a payment layer, not the department that assessed your tax or fee — the excise, revenue, transport or other department still owns the underlying record, the amount due and any correction. Keep that split in mind whenever something goes wrong: payment proof comes from the bank and platform, while liability correction comes from the department.",
      },
      { type: "heading", level: 2, text: "Which departments and payments are covered" },
      {
        type: "paragraph",
        text: "Coverage is the question to verify before relying on the platform for a specific due. Provincial platforms typically onboard departments in phases, so a tax or fee payable online this year may have been counter-only earlier, and another department may still be joining. Because epay.gos.pk could not be loaded in today's check, this page does not print a department list as fact: check the official portal for the latest figure and the current services menu for your exact payment — vehicle-related taxes, property or professional taxes, registration or licence fees, traffic challans or other provincial receipts — and confirm the department itself directs you to e-Pay Sindh for that head. If a department's own portal generates its own challan or PSID, follow that department's instruction rather than forcing the payment through a different route. Roman Urdu mein: pehle portal par apna department aur fee check karein, phir challan banayein.",
      },
      { type: "heading", level: 2, text: "Generate the challan and pay — the safe routine" },
      {
        type: "paragraph",
        text: "The safe routine has five steps whatever the service. First, start only from epay.gos.pk, the official app, your own bank app or the department's official site — never a link in a forwarded message. Second, enter the reference the department gave you, such as a vehicle, property, CNIC-linked or challan reference, exactly as printed, and check the name, department, head of account and amount the system returns before generating the challan or PSID. Third, pay through a channel you control: mobile or internet banking, ATM, card, wallet or over-the-counter at a bank or branchless outlet, keeping the PSID or challan number unchanged. Fourth, save the receipt, transaction ID, date and amount as a screenshot and, for important payments, a printed copy. Fifth, verify after the settlement time the portal states that the department record shows paid. Amounts, PSID validity and channel fees change, so check the official portal for the latest figure at generation time rather than trusting an old screenshot.",
      },
      { type: "heading", level: 2, text: "Receipt verification and payment status" },
      {
        type: "paragraph",
        text: "A bank debit is proof you paid; a department record marked paid is proof the liability cleared — you want both. After paying, use the status or verification facility the portal or department provides, entering the challan, PSID or transaction reference exactly, and save the result with its date. For vehicle, property or licence matters, confirm the underlying record itself updated, because a future transfer, renewal or inspection will check that record, not your phone gallery. If status does not update within the time the portal indicates, do not pay again in panic: first re-check the reference digits, then take the bank receipt and transaction ID to the department or platform support route shown on the official site. Duplicate payment creates a refund problem that is slower to solve than a status query. Keep receipts at least until the next cycle of the same tax or fee has been assessed cleanly.",
      },
      { type: "heading", level: 2, text: "Failed, duplicate or wrong payments — correction route" },
      {
        type: "paragraph",
        text: "Separate three failures. If money left your account but no receipt or status appeared, collect the bank statement entry, transaction ID, PSID or challan number, date, amount and the department and head selected, and raise it through the official support route and your bank in parallel; banks can trace the transaction, departments can trace the credit. If you paid twice, keep both receipts and apply for adjustment or refund through the department that received the money, following its current procedure — check the official portal for the latest figure and form rather than paying an agent who promises a quick refund. If you paid the wrong head, wrong vehicle or wrong reference, contact the department immediately with both the wrong and correct references; correction depends on whether the credit can be reallocated, and speed matters. Never share OTPs, PINs or passwords with anyone claiming to reverse an e-Pay transaction; genuine support needs references, not your banking credentials. No helpline was verified on an official page read today, so take contact details only from epay.gos.pk or the department's official site.",
      },
      { type: "heading", level: 2, text: "e-Pay Sindh versus ePay Punjab and department portals" },
      {
        type: "paragraph",
        text: "ePay Punjab and e-Pay Sindh are separate provincial systems with separate governments, departments and challans; a Punjab PSID does not pay a Sindh liability and a Sindh challan does not clear a Punjab due, even where the screens look similar because PITB technology sits behind provincial platforms. Match the platform to the government that assessed you: Sindh department, e-Pay Sindh; Punjab department, ePay Punjab. Department portals add a third lane — for example Sindh sales tax on services belongs to the Sindh Revenue Board's own e-payment system, and a Karachi traffic e-challan belongs to the Sindh traffic system, each with its own reference and verification. Before paying, read the challan header: government, department, head of account and reference type tell you which lane you are in. That one check prevents the commonest digital-payment error in Pakistan — a successful payment into the wrong system. Families with vehicles, property or business dues in both provinces should keep separate folders and separate receipt files for Sindh and Punjab payments, labelled by government, department, reference number and tax period, so a future renewal or audit never mixes the two records.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official sources listed in the SEO spec, read on 16 December 2026; epay.gos.pk itself was unreachable in today's check, so unverified details are flagged for portal confirmation. MyBillPak is an independent information site, not a government department; confirm the latest position on the official portal before acting.",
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
          { label: "Sindh portal hub", href: "/sindh-portal/" },
          { label: "ePay Punjab", href: "/institution/epay-punjab/" },
          { label: "Sindh e-Challan", href: "/institution/sindh-e-challan/" },
          { label: "SRB Sindh sales tax e-filing", href: "/institution/srb-sindh-sales-tax-efiling/" },
          { label: "BRA Balochistan sales tax", href: "/institution/bra-balochistan-sales-tax/" },
          { label: "KPRA sales tax e-filing", href: "/institution/kpra-sales-tax-efiling/" },
        ],
      },
    ],
    sources: [
      { label: "PITB e-Pay Sindh implementation record", href: "https://pitb.gov.pk/index.php/node/9688" },
      { label: "e-Pay Sindh portal (unreachable from our check today — see facts file)", href: "https://epay.gos.pk" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "What is e-Pay Sindh?", a: "The Government of Sindh digital payment platform for provincial taxes and levies, implemented with PITB under the Sindh Finance Department." },
      { q: "How do I pay a Sindh government challan online?", a: "Generate the challan or PSID on the official portal or department route, verify name, head and amount, then pay by bank app, internet banking, ATM, card, wallet or OTC." },
      { q: "Which departments are on e-Pay Sindh?", a: "Coverage expands in phases and the portal was unreachable in today's check, so check the official portal for the latest services list for your payment." },
      { q: "What channels can I pay through?", a: "PITB's record lists mobile app, internet banking, ATMs, over-the-counter and branchless banking." },
      { q: "How do I verify my e-Pay Sindh receipt?", a: "Use the portal or department status facility with your challan, PSID or transaction reference, and confirm the department record shows paid." },
      { q: "Money was deducted but status shows unpaid — what now?", a: "Do not pay again; take the bank transaction ID and receipt to the department and your bank for tracing." },
      { q: "I paid twice. How do I get a refund?", a: "Keep both receipts and apply through the receiving department's current adjustment or refund procedure shown on the official portal." },
      { q: "Is e-Pay Sindh the same as ePay Punjab?", a: "No — separate provincial systems; match the platform to the government that assessed your tax or fee." },
      { q: "Is Sindh sales tax paid through e-Pay Sindh?", a: "Sindh sales tax on services has the Sindh Revenue Board's own e-payment route; follow the department named on your challan." },
      { q: "What is the e-Pay Sindh helpline?", a: "No helpline was verified on an official page read today; take contact details only from epay.gos.pk or the department's site." },
    ],
    related: ["epay-punjab", "sindh-e-challan", "srb-sindh-sales-tax-efiling", "bra-balochistan-sales-tax"],
    keywords: "e-pay sindh online payment, sindh government tax pay online, epay gos psid, sindh challan verify receipt, epay sindh vs epay punjab, epay sindh challan payment",
    evidence: "Content pack + facts 2026-12-16: mybill-batch-2026-12-16/content/sindh-e-payments.md, facts/sindh-e-payments.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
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
    blurb: "Apply for SPSC jobs online through the candidate portal: upload documents first, choose your advertisement and post, and follow test and interview results.",
    title: "SPSC Jobs: Apply Online, Documents & Results",
    description: "Apply for SPSC jobs online through the candidate portal: upload documents first, choose your advertisement and post, and follow test and interview results.",
    h1: "SPSC Jobs — Apply Online Through the Candidate Portal, Documents and Results",
    ctaLabel: "Apply on the official SPSC website",
    ctaNote: "Leaving MyBillPak opens the official Sindh Public Service Commission website, where advertisements, the candidate portal and results are handled by SPSC itself.",
    hideCtaUrl: true,
    ogImage: "/og-jobs-courses.png",
    lastUpdated: "2026-12-17",
    dateLabel: "Last updated",
    faqHeading: "SPSC jobs FAQs — candidate portal, documents and results",
    quickFacts: [
      { label: "Commission", value: "Sindh Public Service Commission (SPSC), Hyderabad" },
      { label: "Apply", value: "Online through the SPSC candidate portal" },
      { label: "First step", value: "Create login and upload mandatory documents" },
      { label: "Documents", value: "CNIC, photograph, certificates, domicile and PRC Form-D where applicable" },
      { label: "Results", value: "Written test and interview results on spsc.gov.pk" },
      { label: "Contact", value: "022-9200694 and info@spsc.gov.pk" },
    ],
    intro: [
      "SPSC jobs are applied for online through the Sindh Public Service Commission candidate portal at spsc.gov.pk, and the first step is not the post — it is your document profile. Create your login, upload the mandatory documents, complete your biodata exactly as the documents show, then select the advertisement and post and submit before the closing date. This guide explains that order, the document list, and how written test and interview results are followed without paying any agent.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What SPSC recruits — and where advertisements live" },
      {
        type: "paragraph",
        text: "The Sindh Public Service Commission, Hyderabad, recruits for Government of Sindh posts and publishes its work on spsc.gov.pk: recent announcements, written test schedules, written test results and interview results each have their own section on the official website. Posts appear in numbered consolidated advertisements and in separate competitive examinations, and each advertisement carries its own posts, qualifications, age and quota conditions, fee and closing date.",
      },
      {
        type: "paragraph",
        text: "That advertisement is the only reliable source for a specific post. Job pages and social media posts copy SPSC advertisements with errors in fee, last date and eligibility, and old advertisements keep circulating after they close. No current advertisement fee or closing date is printed on this page because the advertisement documents themselves were not readable on the official site today; check the official portal for the latest figure and date for the exact advertisement and serial number you want, before paying anything.",
      },
      { type: "heading", level: 2, text: "Candidate portal first — the document management system" },
      {
        type: "paragraph",
        text: "SPSC has launched an Integrated Document Management System in its candidate portal. Under this system you must first create a login and upload the required documents; after uploading the mandatory documents you can access the regular dashboard, update your biodata and apply for advertised posts. SPSC advises all existing and prospective candidates to log in and complete their document profiles at the earliest, instead of starting on the closing day.",
      },
      {
        type: "paragraph",
        text: "The mandatory uploads, wherever applicable, are: CNIC or NICOP, recent photograph, matriculation or O-Level certificate showing date of birth with marks sheet, intermediate or A-Level certificate and marks sheet, graduation degree or pass certificate with transcript, HEC equivalence certificate for a foreign degree or a qualification requiring equivalence, postgraduate degree or pass certificate with transcript where the post requires it, domicile certificate, Permanent Residence Certificate in Form-D, NOC or departmental permission if you already serve in government or a relevant organisation, and disability certificate if you apply against the differently-abled quota. Upload clear, readable scanned copies, because scrutiny is done from these files.",
      },
      { type: "heading", level: 2, text: "How to apply online for an SPSC post, step by step" },
      {
        type: "paragraph",
        text: "Log in to the SPSC candidate portal, open the Document Management Section, upload clear scanned copies of the required documents, then proceed to the regular dashboard. Enter or update personal information, qualifications, experience and other credentials, making sure the information in your profile is the same as the information shown on the uploaded documents. Then select the relevant advertisement and post, review the application and uploaded documents carefully, and complete and submit the online application before the closing date.",
      },
      {
        type: "paragraph",
        text: "Roman Urdu mein: apply sirf spsc.gov.pk se karein aur documents pehle upload kar lein, akhri din ka intizar na karein. Pay only the fee and through only the channel printed in your advertisement, and keep the payment record and submitted application copy together. SPSC also offers a mobile app to submit applications online and stay informed about updates, linked from its official website — install it only through that official link, not through a forwarded file. If the portal rejects a document, replace it with a clearer scan of the same document; do not upload a different person's certificate or an edited image.",
      },
      { type: "heading", level: 2, text: "Editing, locking and missing documents" },
      {
        type: "paragraph",
        text: "You may add, replace or update uploaded documents until the closing date of the relevant advertisement. After the closing date, documents submitted against that advertisement are locked and cannot be changed or replaced for that application, so check accuracy, validity and readability of every document before the deadline. All required documents must be obtained and uploaded on or before the closing date of the advertisement.",
      },
      {
        type: "paragraph",
        text: "Two documents get limited flexibility. If you have not yet obtained an NOC or departmental permission, or an HEC equivalence certificate, you may initially proceed with the application, but you must obtain and upload the certificate within the prescribed time. Fail to submit it and you will not be eligible to appear in the SPSC screening test or written examination or test. Treat that as a hard deadline in your diary, not as a formality, and start the NOC or equivalence process the day you apply.",
      },
      { type: "heading", level: 2, text: "Test schedules, results and interview stage" },
      {
        type: "paragraph",
        text: "SPSC publishes written test schedules, written test results and interview results on its website, post by post and department by department. Follow the section that matches your stage, and match the post title and department exactly, because similar titles in different departments are separate recruitments. Recent announcements on the homepage carry public notices, corrigenda and examination instructions, including changes that affect candidates already in a process, so re-check announcements for your advertisement before any test or interview.",
      },
      {
        type: "paragraph",
        text: "Keep your CNIC, application record and original documents ready for scrutiny and interview, and make sure names, date of birth, domicile and PRC details agree across every document. Where they do not agree, get the record corrected through the issuing authority rather than explaining it away at the interview table. For queries, SPSC publishes 022-9200694 and info@spsc.gov.pk on its website, with office hours Monday to Friday, 9 AM to 5 PM.",
      },
      { type: "heading", level: 2, text: "Mistakes, troubleshooting and limitations" },
      {
        type: "paragraph",
        text: "The costliest SPSC mistakes are applying under the wrong advertisement, letting documents lock with an unreadable scan, and trusting a copied fee or last date. Advertisements run in parallel with different fees and closing dates, so confirm the advertisement number, post serial, quota and qualification on the official advertisement before you submit or pay. Check the official portal for the latest figure whenever a third-party page quotes a fee, and never pay a person who promises a post, a test pass or an interview call — SPSC selection runs through its advertised process, and its own accountability notices show impersonation and unfair means lead to disqualification.",
      },
      {
        type: "paragraph",
        text: "If you cannot log in, recover access through the candidate portal route on spsc.gov.pk and then complete your document profile before choosing a post. If a document is missing, use the NOC and equivalence flexibility only within its prescribed time. And if your post is not in a current advertisement, prepare your document profile now and watch the announcements; a complete profile is what turns a short application window into a calm submission.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official sources listed in the SEO spec, read on 17 December 2026. MyBillPak is an independent information site, not a government department; advertisements, fees and dates change, so confirm the latest position on the official portal before acting.",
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
          { label: "Sindh portal hub", href: "/sindh-portal/" },
          { label: "KPPSC jobs", href: "/institution/kppsc-jobs/" },
          { label: "PPSC apply and merit list", href: "/institution/ppsc-apply-merit-list/" },
          { label: "SEF Sindh scholarship", href: "/institution/sef-sindh-scholarship/" },
          { label: "Sindh Youth Card", href: "/institution/sindh-youth-card/" },
          { label: "NAVTTC free courses", href: "/institution/navttc-free-courses/" },
        ],
      },
    ],
    sources: [
      { label: "SPSC home", href: "https://spsc.gov.pk" },
      { label: "SPSC document management press release", href: "https://spsc.gov.pk/recent-announcements/Aug2026/PR_IDMS.pdf" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    helpline: "022-9200694",
    faqs: [
      { q: "How do I apply for SPSC jobs online?", a: "Create a candidate portal login at spsc.gov.pk, upload mandatory documents, complete biodata, select the advertisement and post, review and submit before the closing date." },
      { q: "What documents must I upload in the SPSC candidate portal?", a: "Where applicable: CNIC or NICOP, photograph, matric and intermediate certificates with marks sheets, degrees with transcripts, domicile, PRC Form-D, and NOC, equivalence or disability certificate if they apply to you." },
      { q: "Can I change documents after the closing date?", a: "No. Documents can be added or replaced until the closing date; after that they are locked for that application." },
      { q: "I do not have my NOC yet. Can I still apply?", a: "You may proceed initially, but you must obtain and upload the NOC or departmental permission within the prescribed time or you cannot sit the test." },
      { q: "What is the SPSC application fee and last date?", a: "Each advertisement sets its own fee and closing date; check the official portal for the latest figure and date for your advertisement." },
      { q: "Where do I check SPSC written test results?", a: "In the Written Test Results section on spsc.gov.pk, matching your exact post title and department." },
      { q: "Where are SPSC interview results published?", a: "In the Interview Results section on the official SPSC website, with announcements and notices on the homepage." },
      { q: "Is there an SPSC mobile app?", a: "Yes, SPSC links its mobile app from spsc.gov.pk for online applications and updates; install it only through the official link." },
      { q: "What is the SPSC contact number and email?", a: "022-9200694 and info@spsc.gov.pk, published on the official website, office hours Monday to Friday 9 AM to 5 PM." },
      { q: "Can an agent get me an SPSC post?", a: "No. Apply only through spsc.gov.pk and pay only the advertised fee through the advertised channel; promises of selection for cash are fraud." },
    ],
    related: ["kppsc-jobs", "ppsc-apply-merit-list", "sef-sindh-scholarship", "sindh-youth-card"],
    keywords: "sindh public service commission jobs, spsc candidate portal documents, spsc advertisement apply, spsc written test results, spsc interview results, info@spsc.gov.pk, spsc jobs apply online",
    evidence: "Content pack + facts 2026-12-17: mybill-batch-2026-12-17/content/spsc-jobs.md, facts/spsc-jobs.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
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
