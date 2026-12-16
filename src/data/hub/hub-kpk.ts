/**
 * Hub data — Khyber Pakhtunkhwa portal.
 *
 * Source: ~/workspace/mybill-delivery/hub-verify-sindh-kpk-balochistan-2026-12-10.md
 * (KPK table K1–K20; verified 10 Dec 2026). Every URL, step, input,
 * fee, helpline and warning below comes from that file's rows.
 * Index-verified rows (direct fetch failed, corroborated by indexed
 * official pages / recent guides) are flagged on their pages: WSSP,
 * WSSC, KP land/eFard, KP Excise, KP e-challan, KP licence, KPPSC and
 * all 8 BISE boards. Omitted per the verify-first rule: the standalone
 * e-Pay Khyber Pakhtunkhwa web portal (does not exist — e-payments are
 * folded into Zama KP / KP Excise), the Swat BISE SMS code 9818 (thin
 * evidence), and the unverified board domains (bisep.com.pk,
 * bisemardan.edu.pk, bisesswat.edu.pk).
 */

import type { RouteRecord } from "../../router/routes";
import {
  buildInstitutionRecord,
  buildPortalRecord,
  getPortalMeta,
  type HubCard,
  type HubInstitution,
} from "./hubTypes";
import { V2_INSTITUTIONS } from "./hub-kpk-v2";

const EVIDENCE = "hub-verify-sindh-kpk-balochistan-2026-12-10.md, KPK table";

const INSTITUTIONS: HubInstitution[] = [
  {
    slug: "wssp-peshawar-bill",
    diagram: "bill-water",
    path: "/institution/wssp-peshawar-bill/",
    portal: "kpk",
    name: "WSSP Peshawar — Water & Sanitation Bill",
    shortName: "WSSP Peshawar",
    dept: "Water & Sanitation Services Peshawar",
    category: "utilities",
    mode: "B",
    officialUrl: "https://wsspeshawar.org.pk",
    officialLabel: "wsspeshawar.org.pk",
    isNew: true,
    indexVerified: true,
    blurb:
      "Generate your WSSP Peshawar water, conservancy and sewerage bill online with your consumer code — the only KP water company with a bill generator.",
    title: "WSSP Peshawar Water Bill — Online Generator — MyBillPak",
    description:
      "WSSP Peshawar bill: generate your water, conservancy and sewerage bill online with your consumer code on wsspeshawar.org.pk. Helpline 1334.",
    intro: [
      "Water & Sanitation Services Peshawar (WSSP) is the only water and sanitation company in Khyber Pakhtunkhwa with an online bill generator, on wsspeshawar.org.pk. The bill covers water, conservancy and sewerage on one bill.",
      "Generate a duplicate bill from the billing section with your consumer code or account number from the bill. Charges are flat monthly rates by plot size — for example up to 5 marla at Rs 440 per month as the base 2024 tariff, rising 10% per year. The helpline is 1334. Note: the site is confirmed by indexed official pages and guides, but the direct fetch could not be completed from the research network — this page is flagged for a live-browser re-check.",
      "Most people reach this page because the paper bill never arrived, was lost, or is needed again for payment or for a record of the house's charges. That is exactly what the duplicate bill generator is for: the same consumer code or account number printed on an earlier bill regenerates the water, conservancy and sewerage charges together, so there is no need to visit an office just to learn what is due. Keep an old bill or a photo of it somewhere safe, because the consumer code on it is the key to every future duplicate.",
      "Two things catch Peshawar households out. First, the charge is not metered usage — it is a flat monthly rate set by plot size, so a bill that looks unchanged month after month is expected, not a mistake. Second, WSSP covers Peshawar only: if the property is in Abbottabad, Mardan, Swat or another divisional headquarters, that city's own water company applies and, as the WSSC KPK page explains, it has no online generator. For a wrong plot size, a disputed charge or a connection problem, the helpline 1334 is the route, since the generator can only reprint the bill as billed.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Andar_Shehr%2C_Peshawar%2C_Pakistan_-_panoramio.jpg/960px-Andar_Shehr%2C_Peshawar%2C_Pakistan_-_panoramio.jpg",
      alt: "Old-city homes in Andar Shehr, Peshawar",
      caption: "Andar Shehr, in Peshawar's old city — the households WSSP serves with water, conservancy and sewerage on one bill. Photo: franek2 / Wikimedia Commons, CC BY-SA 3.0.",
      width: 900,
      height: 678,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Open the WSSP website at wsspeshawar.org.pk.",
      "Go to the billing section and choose the duplicate bill generator.",
      "Enter your consumer code or account number from the bill.",
      "Submit to generate and view your water, conservancy and sewerage bill.",
    ],
    stepsUr: [
      "WSSP ki website wsspeshawar.org.pk kholein.",
      "Billing section mein duplicate bill generator par jayein.",
      "Apne bill se consumer code ya account number darj karein.",
      "Submit karein — aapka water, conservancy aur sewerage bill ban jaye ga.",
    ],
    inputs: ["Consumer code or account number from the bill"],
    warnings: [
      "WSSP Peshawar is the only KP water company with an online bill generator — the other divisional WSSCs have none (see the WSSC KPK page).",
      "Verification note: this portal's address is confirmed by indexed official pages and guides, but the direct fetch could not be completed — a live-browser re-check is recommended.",
    ],
    helpline: "1334",
    faqs: [
      {
        q: "How do I generate my WSSP Peshawar bill?",
        a: "On wsspeshawar.org.pk: go to the billing section, choose the duplicate bill generator, and enter your consumer code or account number from the bill.",
      },
      {
        q: "What does the WSSP bill cover?",
        a: "Water, conservancy and sewerage on one bill.",
      },
      {
        q: "How is the WSSP bill charged?",
        a: "Flat monthly rates by plot size — for example up to 5 marla at Rs 440 per month as the base 2024 tariff, rising 10% per year.",
      },
      {
        q: "Do other KP cities have an online water bill?",
        a: "No — WSSP Peshawar is the only KP water company with an online bill generator. The other divisional WSSCs are covered on the WSSC KPK page.",
      },
      {
        q: "What is the WSSP helpline?",
        a: "1334 is the published helpline.",
      },
    ],
    related: ["wssc-kpk", "kp-land-record-efard", "zama-kp"],
    keywords: "WSSP Peshawar water bill consumer code sewerage",
    evidence: `${EVIDENCE}, K4 WSSP Peshawar row (INDEX)`,
  },
  {
    slug: "wssc-kpk",
    path: "/institution/wssc-kpk/",
    portal: "kpk",
    name: "WSSCs KPK — Water & Sanitation Companies",
    shortName: "WSSC KPK",
    dept: "Water & Sanitation Services Companies (divisional HQs)",
    category: "utilities",
    mode: "B",
    isNew: true,
    isGuideOnly: true,
    indexVerified: true,
    ctaInternal: {
      label: "Check the WSSP Peshawar Bill",
      href: "/institution/wssp-peshawar-bill/",
    },
    blurb:
      "Guide to KP's divisional water companies — Abbottabad, Kohat, Mardan, Bannu, DI Khan and Swat — none has an online bill portal.",
    title: "WSSC KPK — Water Companies Guide — MyBillPak",
    description:
      "WSSC KPK guide: each divisional HQ is a separate water company with no online bill portal. Only WSSP Peshawar generates bills online.",
    intro: [
      "\"WSSCs\" is not one institution. Each divisional headquarters in Khyber Pakhtunkhwa — Abbottabad, Kohat, Mardan, Bannu, DI Khan and Swat — is a separate Section-42 water and sanitation company with its own site, and most have no bill portal at all. Their services are complaints, new connections and tenders, on helpline 1334.",
      "Two company sites are verified: WSSC Swat (Mingora) at wsscswat.org.pk and WSSC Mardan at wsscm.org.pk (also listed as wsscm.gkp.pk). Only WSSP Peshawar has an online bill generator — use the WSSP Peshawar page on this portal for that. This is a guide page, not a bill-check page: no online bill lookup exists for these companies, so none is promised here.",
      "The confusion this page exists to clear up is the name itself. A resident of Mingora, Mardan, Abbottabad, Kohat, Bannu or DI Khan who searches for a \"WSSC bill online\" is looking for a service that, on the verified evidence, does not exist: each divisional company runs complaints, new connections and tenders, and only Peshawar's WSSP added a bill generator. Knowing that before you start saves you from third-party sites that promise a WSSC bill check they cannot deliver.",
      "So the practical route depends on what you actually need. A Peshawar water bill goes through the WSSP generator with a consumer code. A Swat or Mardan matter starts on that company's own verified site. Anything else — a blocked sewer, a leaking main, a new connection in any of the six divisional cities — goes through the shared helpline 1334. If a company later launches a genuine bill portal, this guide will be updated; until then, no online WSSC bill lookup is promised here because none was verified.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Mardan_hoti.jpg/960px-Mardan_hoti.jpg",
      alt: "A view of Mardan, Khyber Pakhtunkhwa",
      caption: "Mardan \u2014 one of the divisional headquarters served by a KP water and sanitation company. Photo: Berryyousafxai / Wikimedia Commons, CC BY-SA 4.0.",
      width: 900,
      height: 598,
      variant: "card",
      after: 2,
    },
    stepsEn: [
      "For an online water bill in KP, use the WSSP Peshawar page on this portal — it is the only company with a bill generator.",
      "For a WSSC Swat matter, use wsscswat.org.pk. For WSSC Mardan, use wsscm.org.pk.",
      "For complaints or a new connection with any divisional WSSC, call the helpline 1334.",
    ],
    stepsUr: [
      "KP mein online water bill ke liye is portal par WSSP Peshawar page istemal karein — sirf usi ke paas bill generator hai.",
      "WSSC Swat ke mamle ke liye wsscswat.org.pk, aur WSSC Mardan ke liye wsscm.org.pk istemal karein.",
      "Kisi bhi divisional WSSC se shikayat ya naye connection ke liye helpline 1334 par call karein.",
    ],
    inputs: [
      "No online bill lookup exists on any WSSC site",
      "Services: complaints, new connections, tenders; helpline 1334",
    ],
    warnings: [
      "Do not expect an online bill check from a divisional WSSC — only WSSP Peshawar has a bill generator.",
      "Verification note: the two company sites are confirmed by indexed official pages, but the direct fetch could not be completed — a live-browser re-check is recommended.",
    ],
    helpline: "1334",
    faqs: [
      {
        q: "Can I check my WSSC bill online?",
        a: "No — no divisional WSSC has an online bill portal. Only WSSP Peshawar has an online bill generator; use the WSSP Peshawar page on this portal.",
      },
      {
        q: "What are the WSSCs in KP?",
        a: "Separate Section-42 companies per divisional HQ: Abbottabad, Kohat, Mardan, Bannu, DI Khan and Swat — each with its own site.",
      },
      {
        q: "Which WSSC sites are verified?",
        a: "WSSC Swat at wsscswat.org.pk and WSSC Mardan at wsscm.org.pk (also listed as wsscm.gkp.pk).",
      },
      {
        q: "What services do the WSSCs offer online?",
        a: "Complaints, new connections and tenders — no bill lookup. The helpline is 1334.",
      },
      {
        q: "Where do I check a Peshawar water bill then?",
        a: "On the WSSP Peshawar page on this portal — WSSP is the Peshawar company with the online bill generator.",
      },
    ],
    related: ["wssp-peshawar-bill", "kp-land-record-efard", "zama-kp"],
    keywords: "WSSC KPK Swat Mardan Abbottabad Kohat Bannu DI Khan water",
    evidence: `${EVIDENCE}, K5 WSSCs row (INDEX, guide-only)`,
  },
  {
    slug: "zama-kp",
    path: "/institution/zama-kp/",
    portal: "kpk",
    name: "Zama KP — Excise Tax Payment App",
    shortName: "Zama KP",
    dept: "Excise, Taxation & Narcotics Control Department, KP",
    category: "transport",
    mode: "B",
    officialUrl: "https://www.kpexcise.gov.pk/",
    officialLabel: "kpexcise.gov.pk",
    isNew: true,
    blurb:
      "Zama KP app guide: pay KP vehicle token tax by PSID, verify a registration, check dues and receipts, and know when the district excise office is still needed.",
    title: "Zama KP App — Token Tax & Vehicle Check | MyBillPak",
    description:
      "Zama KP app guide: pay KP vehicle token tax by PSID, verify a registration, check dues and receipts, and know when the district excise office is still needed.",
    h1: "Zama KP App: Pay Token Tax and Verify Your Vehicle",
    ctaLabel: "Open the KP Excise department website",
    ctaNote:
      "Zama KP itself is a mobile app from the Excise, Taxation & Narcotics Control Department KP. This button opens the department's own website; token tax is paid inside the genuine app by PSID.",
    hideCtaUrl: true,
    ogImage: "/og-transport-vehicle.png",
    lastUpdated: "2026-12-13",
    dateLabel: "Last updated",
    faqHeading: "Zama KP questions vehicle owners ask",
    quickFacts: [
      { label: "Authority", value: "Excise, Taxation & Narcotics Control Department, Khyber Pakhtunkhwa" },
      { label: "App publisher to look for", value: "Excise Taxation & Narcotics Control Department KPK" },
      { label: "Core jobs", value: "vehicle verification, token tax dues and PSID generation, dues/penalty payment" },
      { label: "Payment", value: "PSID paid through bank app, ATM or mobile banking channels shown in the app" },
      { label: "Rates", value: "shown against your vehicle in the app — check the official portal for the latest figure" },
    ],
    intro: [
      "Zama KP — \"My KP\" — is the Khyber Pakhtunkhwa Excise Department's own mobile app, built so a vehicle owner can see what the province thinks they owe without queueing at a district office. Its centre of gravity is the motor vehicle record: verifying a registration, viewing token tax dues and generating the payment slip that settles them. This guide walks through what the app reliably does, how the PSID payment actually clears, and the situations where the excise office, not the phone, is still the answer.",
    ],
    sections: [
      { type: "heading", level: 2, text: "Who runs it, and getting the genuine app" },
      {
        type: "paragraph",
        text: "The app belongs to the Excise, Taxation and Narcotics Control Department of Khyber Pakhtunkhwa, the department that registers vehicles and collects motor vehicle tax in the province. It was launched as the province's e-payment gateway for provincial taxes, starting with vehicle token tax. Because tax apps attract clones, the publisher name on the store listing is your safety check: it should read as the KP Excise Taxation and Narcotics Control Department. A similarly named app from any other developer, however polished, has no business holding your CNIC, vehicle record or bank payment. Download from the official app stores only, and be suspicious of APK files forwarded through messaging groups.",
      },
      {
        type: "svgFigure",
        svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 306\" width=\"360\" height=\"306\"><rect x=\"30\" y=\"8\" width=\"300\" height=\"56\" rx=\"14\" fill=\"#e0f2fe\" stroke=\"#0369a1\" stroke-width=\"1.5\"/><text x=\"180\" y=\"41\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#0c4a6e\">Register with mobile and OTP</text><path d=\"M180 66 v16 m-6 -6 l6 7 l6 -7\" stroke=\"#0369a1\" stroke-width=\"2\" fill=\"none\"/><rect x=\"30\" y=\"86\" width=\"300\" height=\"56\" rx=\"14\" fill=\"#e0f2fe\" stroke=\"#0369a1\" stroke-width=\"1.5\"/><text x=\"180\" y=\"110\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#0c4a6e\">Select district and registration</text><text x=\"180\" y=\"128\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#0c4a6e\">number</text><path d=\"M180 144 v16 m-6 -6 l6 7 l6 -7\" stroke=\"#0369a1\" stroke-width=\"2\" fill=\"none\"/><rect x=\"30\" y=\"164\" width=\"300\" height=\"56\" rx=\"14\" fill=\"#e0f2fe\" stroke=\"#0369a1\" stroke-width=\"1.5\"/><text x=\"180\" y=\"197\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#0c4a6e\">See dues and generate PSID</text><path d=\"M180 222 v16 m-6 -6 l6 7 l6 -7\" stroke=\"#0369a1\" stroke-width=\"2\" fill=\"none\"/><rect x=\"30\" y=\"242\" width=\"300\" height=\"56\" rx=\"14\" fill=\"#e0f2fe\" stroke=\"#0369a1\" stroke-width=\"1.5\"/><text x=\"180\" y=\"275\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#0c4a6e\">Pay in your bank app, keep receipt</text></svg>",
        alt: "Four steps in the Zama KP app: register with mobile number and OTP, select district and registration number, see dues and generate a PSID, then pay in your bank app and keep the receipt.",
        caption: "Paying KP token tax through Zama KP: the PSID is generated in the app and paid through your bank.",
        width: 360,
        height: 306,
      },
      { type: "heading", level: 2, text: "Setting up your account" },
      {
        type: "paragraph",
        text: "Registration is tied to your mobile number. You sign up with the number, confirm it with the one-time password sent by SMS, and set the verification PIN the app asks for. That PIN then guards the account, so treat it like a banking PIN: do not reuse your phone unlock code, and do not share the OTP with anyone who calls claiming to be from the department. If you change your SIM, expect to re-verify; an account locked to a dead number is a common reason owners end up back at the excise office with their CNIC and registration book.",
      },
      { type: "heading", level: 2, text: "Verifying a vehicle before you pay — or before you buy" },
      {
        type: "paragraph",
        text: "Inside the app, vehicle verification asks for the district where the vehicle is registered and its registration number. The record that comes back is the department's version of the truth: owner name, maker and model, colour, engine capacity, chassis and engine numbers, registration details and the token tax paid-up-to position. Read it against the physical vehicle and its registration book, character by character on the chassis number. A mismatch there is not a clerical detail; it can mean a tampered plate, a cloned identity or a record that was never corrected after an engine change, and each of those becomes your problem the day you pay for the vehicle. Unpaid token tax travels with the vehicle too, so the dues figure is part of the purchase price whether the seller mentions it or not.",
      },
      { type: "heading", level: 2, text: "Paying token tax through a PSID" },
      {
        type: "paragraph",
        text: "The token tax section follows the same district-plus-registration-number lookup, then shows the amount due against that vehicle. Tapping to make payment generates a PSID — a payment slip identification number — which you then pay through a banking channel: a bank app, internet banking, an ATM or a mobile wallet, using the bill-payment option the app indicates. Two habits protect you here. First, pay the exact PSID the app generated for your vehicle, not a number someone sends you; a PSID is tied to a specific liability, and paying a stranger's slip settles a stranger's tax. Second, screenshot or save the bank's success receipt with its transaction reference before closing anything, because that reference is your evidence if the department record is slow to update. Token tax rates themselves are set by provincial schedule and change with finance acts; guides online currently quote conflicting tables, so check the official portal for the latest figure — the amount the app shows against your own registration is the one that matters.",
      },
      { type: "heading", level: 2, text: "Receipts, history and proving you paid" },
      {
        type: "paragraph",
        text: "After payment, the app's token tax history and receipt options are where you confirm the department has credited you. Allow some processing time before panicking: bank-to-government settlement is not always instant, and a record checked minutes after payment can still show the old position. If the dues remain unchanged after a reasonable interval, take the bank receipt and PSID to the district excise office rather than paying a second time. Double payment is far harder to unwind than a delayed update, and no official will ask you to \"pay again to release\" the first payment — that request is a fraud pattern, not a procedure.",
      },
      { type: "heading", level: 2, text: "Registration, transfer and the limits of the app" },
      {
        type: "paragraph",
        text: "Launch material for Zama KP listed wider ambitions — vehicle registration, transfer of ownership, new number plates, application status and dues or penalty payment — alongside verification and token tax. Which of those are fully live for your district today is not something this guide could confirm on an official page, so check the official portal for the latest position and treat the app menu in front of you as the authority. Ownership transfer in particular usually still needs both parties, original documents and biometric verification at some stage, even where an application can be started on a phone. Starting a transfer in the app and finishing it at the office is normal; being told the whole transfer can be done by an agent over WhatsApp is not.",
      },
      { type: "heading", level: 2, text: "When the app cannot answer" },
      {
        type: "paragraph",
        text: "An empty result does not prove a vehicle is unregistered. Older manual registrations, records created in another district, a registration number typed with the wrong district selected, or a plate series the database formats differently can all return nothing. Work through the boring causes first: correct district, number exactly as printed on the registration book, no extra spaces. If it still fails, the district excise office that holds the record — or the Motor Registration Authority in Peshawar for capital-registered vehicles — can search the underlying register. The department website's own vehicle-verification route has been reported unreliable, which is precisely why the app and the office are the two routes this page recommends.",
      },
      { type: "heading", level: 2, text: "Zama KP, Dastak KP and the excise office: three different doors" },
      {
        type: "paragraph",
        text: "KP runs more than one government app, and they are not interchangeable. Zama KP is the Excise Department's tax and vehicle-record app. Dastak KP is the province's broader citizen-services platform, which handles services such as driving licences. The district excise office remains the record-keeper of last resort for corrections, transfers that need physical verification and anything the database gets wrong. Choosing the right door first saves the familiar loop of being bounced between counters: tax and registration record, Zama KP; licence and general citizen services, Dastak; a record that is wrong, the office that created it.",
      },
      { type: "heading", level: 2, text: "Fraud warnings specific to vehicle tax" },
      {
        type: "paragraph",
        text: "Nobody from the Excise Department needs your OTP, your app PIN or your bank password to \"update\" your token tax. Fake challans and lookalike payment links circulate every tax season; the safe pattern is always the same — generate the PSID inside the genuine app yourself, then pay it inside your own bank app. Be equally wary of sellers who show a screenshot of a clean verification instead of letting you run the check: screenshots are edited in minutes, while the live record is not.",
      },
      { type: "heading", level: 2, text: "Roman Urdu mein mukhtasar rehnumai" },
      {
        type: "paragraph",
        text: "Zama KP Khyber Pakhtunkhwa ke Excise Department ki sarkari app hai. Is se aap apni gaari ki registration verify kar sakte hain, token tax ke wajib-ul-ada raqam dekh sakte hain aur PSID bana kar bank app ya ATM se adaigi kar sakte hain. App download karte waqt publisher ka naam zaroor check karein, apna OTP aur PIN kisi ko na dein, aur adaigi ki raseed sambhal kar rakhein. Record ghalat ho ya app jawab na de to mutaliqa zila excise office se rabta karein.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "More KP vehicle and licence services" },
      {
        type: "richParagraph",
        segments: [
          { text: "Browse the " },
          { label: "Dastak KP citizen portal", href: "/institution/dastak-kp-citizen-portal/" },
          { text: " for the full list of services, or compare these related guides:" },
        ],
      },
      {
        type: "links",
        items: [
          { label: "KP vehicle verification", href: "/institution/kp-vehicle-verification/" },
          { label: "KP driving licence verification", href: "/institution/kp-driving-licence-verification/" },
          { label: "KP e-Challan", href: "/institution/kp-e-challan/" },
          { label: "Dastak KP citizen portal", href: "/institution/dastak-kp-citizen-portal/" },
        ],
      },
    ],
    sources: [
      { label: "KP Excise, Taxation & Narcotics Control Department (official site)", href: "https://www.kpexcise.gov.pk/" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "What is the Zama KP app for?", a: "It is the KP Excise Department's app for vehicle verification, viewing token tax dues, generating a PSID to pay them, and settling departmental dues and penalties." },
      { q: "How do I register on Zama KP?", a: "With your mobile number: sign up, enter the OTP sent by SMS, and set the verification PIN the app requests." },
      { q: "How do I pay KP token tax in the app?", a: "Open token tax, select the district, enter the registration number, review the dues shown, generate the PSID, then pay that PSID through your bank app, ATM or mobile banking." },
      { q: "What is a PSID?", a: "A payment slip identification number tied to your specific liability. Paying it through a banking channel settles that exact due." },
      { q: "How much token tax does my car owe?", a: "The app shows the amount against your registration. Published rate tables currently conflict, so check the official portal for the latest figure rather than trusting a chart." },
      { q: "Can I verify a vehicle before buying it?", a: "Yes — the verification section shows owner, vehicle details, chassis and engine numbers and tax position by district and registration number. Match the chassis number to the vehicle itself." },
      { q: "The app shows no record for my vehicle. Is it unregistered?", a: "Not necessarily. Wrong district selection, formatting differences or an older manual record can all cause an empty result; the district excise office can search the register." },
      { q: "I paid but the dues still show. What should I do?", a: "Give settlement some time, keep the bank receipt with its transaction reference, and take the PSID and receipt to the district excise office instead of paying again." },
      { q: "Can I transfer ownership entirely in the app?", a: "Transfer was listed among the app's intended services, but current availability by district could not be confirmed officially. Check the official portal for the latest position; expect document and biometric steps at an office." },
      { q: "Is Zama KP the same as Dastak KP?", a: "No. Zama KP is the Excise Department's tax and vehicle app; Dastak KP is the wider citizen-services platform, used for things like driving licences." },
      { q: "Someone called asking for my OTP to clear my tax. Is that genuine?", a: "No. Department staff do not need your OTP or PIN. Generate the PSID yourself in the genuine app and pay it in your own bank app." },
    ],
    related: ["kp-vehicle-verification", "kp-land-record-efard", "wssp-peshawar-bill"],
    keywords: "Zama KP app token tax vehicle property excise",
    evidence: `${EVIDENCE}, K6 Zama KP row | Content pack + facts 2026-12-13: mybill-batch-2026-12-13/content/zama-kp.md, facts/zama-kp.facts.md (check-portal items worded as such; Last updated, not Last verified).`,
  },
  {
    slug: "kp-land-record-efard",
    diagram: "fard-kp",
    path: "/institution/kp-land-record-efard/",
    portal: "kpk",
    name: "KP Land Record & eFard — Service Delivery Centres",
    shortName: "KP Land Record (eFard)",
    dept: "KP Revenue & Estate Department (Board of Revenue — KPLR Digital Land Records)",
    category: "land",
    mode: "B",
    officialUrl: "https://efard.kplr.gkp.pk",
    officialLabel: "efard.kplr.gkp.pk",
    isNew: true,
    blurb: "Get your KP eFard online: create an account, complete NADRA biometric verification, pay by PSID and download your land record Fard PDF from your home.",
    title: "KP eFard: Get Land Record Fard Online in KP",
    description: "Get your KP eFard online: create an account, complete NADRA biometric verification, pay by PSID and download your land record Fard PDF from your home.",
    h1: "KP Land Record eFard — Get Your Fard Online, Biometric Steps and PSID Payment",
    ctaLabel: "Visit the official KP eFard portal",
    ctaNote: "The button leaves MyBillPak for the official KP Board of Revenue eFard portal, where you register, verify biometrically and download your own Fard.",
    hideCtaUrl: true,
    ogImage: "/og-land-revenue.png",
    lastUpdated: "2026-12-15",
    dateLabel: "Last updated",
    faqHeading: "KP eFard FAQs — account, biometric verification and Fard download",
    quickFacts: [
      { label: "Authority", value: "Board of Revenue, Khyber Pakhtunkhwa" },
      { label: "Portal", value: "efard.kplr.gkp.pk" },
      { label: "Account", value: "Name, father's name, CNIC, mobile, email" },
      { label: "Biometric", value: "One-time NADRA e-Sahulat verification with tracking ID" },
      { label: "Search", value: "By your registered name, father's name and CNIC" },
      { label: "Payment", value: "PSID via banking channels, ATM, Easypaisa, JazzCash, UPaisa or internet banking" },
    ],
    intro: [
      "The KP eFard portal lets a landowner in Khyber Pakhtunkhwa obtain an electronic Fard through efard online — the extract of the ownership record — through a nine-step online process run by the Board of Revenue. You create an account, complete a one-time NADRA biometric verification, let the system search the record against your own name, father's name and CNIC, pay by PSID, and download the Fard as a PDF. This guide explains each step, who the portal can and cannot help, and where mutation and correction work still belongs.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What a Fard is, and what eFard changes" },
      {
        type: "paragraph",
        text: "A Fard is the revenue department's extract showing the ownership record for a piece of land — the document families produce for sales, inheritance, loans and disputes. Traditionally it meant visits to revenue offices and counters; the eFard portal moves the request, payment and download online, with the portal describing citizen services for ownership search, e-Fard requests, payment tracking and secure PDF download. What does not change is the record itself: eFard issues a copy of what the computerised record already holds, so if the underlying entry is wrong, outdated or still in a deceased relative's name, the downloaded Fard will faithfully reproduce that problem. Treat eFard as a delivery channel for the record, not a correction service, and read the downloaded document field by field before relying on it.",
      },
      { type: "heading", level: 2, text: "The nine steps to get your eFard online" },
      {
        type: "paragraph",
        text: "The portal lists the process plainly. First, create your account with your name, father's name, CNIC, mobile number and email address. Second, generate a biometric tracking ID for NADRA biometric verification. Third, visit the nearest NADRA e-Sahulat centre and complete biometric verification using that tracking ID. Fourth, log in again and confirm your biometric status shows as verified. Fifth, submit a new e-Fard application from your dashboard. Sixth, the system searches the land ownership record using your registered name, father's name and CNIC. Seventh, review the results, select the correct ownership record and proceed. Eighth, generate your Payment Slip ID (PSID) and pay the required fee. Ninth, once payment is confirmed, download your digitally generated e-Fard in PDF format from the dashboard. The portal warns that your name, father's name and CNIC must match the land record exactly, or the record cannot be found — most failed searches are spelling or father's-name mismatches, not missing land. Roman Urdu mein: naam, walid ka naam aur CNIC record se bilkul milta hona chahiye, warna system aapki zameen talash nahi karega.",
      },
      { type: "heading", level: 2, text: "Why the NADRA biometric step exists" },
      {
        type: "paragraph",
        text: "The one visit in the process — the NADRA e-Sahulat thumbprint — is deliberate. A Fard is a sensitive ownership document, and biometric verification ties the account to a real, verified person before any record is released, which protects owners against strangers pulling copies of their record. You generate the tracking ID inside your account first, then complete verification at the e-Sahulat centre, then confirm the verified status back in your dashboard before applying. Do the steps in that order: arriving at a centre without a tracking ID, or applying before the status updates, wastes the trip. Keep your original CNIC with you for the visit, and use a mobile number and email you control when registering, because the account becomes your route back to the downloaded document.",
      },
      { type: "heading", level: 2, text: "Whose land you can see — the own-record limit" },
      {
        type: "paragraph",
        text: "The search design defines the limit: the system searches using your registered name, father's name and CNIC, so eFard is built for owners retrieving their own record, not for buyers investigating a seller from home. That protects privacy, but it changes how a purchase should be checked in KP — ask the seller to produce a fresh Fard, verify it through official channels, and do not accept a screenshot of someone else's download as proof of ownership. If your own record does not appear, work through the likely causes in order: a name or father's-name spelling that differs from the revenue record, land still recorded in a parent's or grandfather's name, or an area whose record is not yet in the computerised system. Each cause has a different remedy, and none of them is fixed by creating a second account with altered spellings.",
      },
      { type: "heading", level: 2, text: "Paying by PSID and downloading the PDF" },
      {
        type: "paragraph",
        text: "Payment is cashless by design. After selecting your record you generate a PSID and pay the required fee through a supported digital banking channel, ATM, mobile banking application, Easypaisa, JazzCash, UPaisa or internet banking, and the Fard PDF becomes available in your dashboard once payment is confirmed. The fee amount was not stated on the official portal page read for this guide, so check the official portal for the latest figure at the payment step, and pay only the amount the PSID itself shows — never a different amount to a person claiming to process it faster. Save the downloaded PDF and the payment confirmation together, and note the date of issue: for a sale, loan or court matter, the receiving office may want a recent Fard rather than one downloaded long ago.",
      },
      { type: "heading", level: 2, text: "Mutation, correction and Service Delivery Centres" },
      {
        type: "paragraph",
        text: "Downloading a Fard and changing the record are different services. Mutation — recording a sale, inheritance or gift into the new owner's name — and corrections to names, shares or entries are revenue-office work, handled through the Board of Revenue's Service Delivery Centres and tehsil routes rather than the eFard download flow. Centre locations, appointment arrangements and mutation fees were not confirmed on an official page read for this guide, so check the official portal for the latest figure and your nearest centre before travelling, and take your CNIC, the existing Fard and the documents behind the change (sale deed, inheritance papers or court order, as applicable). Sequence matters in a purchase: registry and mutation update the record, and only then will a fresh eFard show the buyer as owner — downloading a Fard the day after paying a seller proves nothing about the transfer.",
      },
      { type: "heading", level: 2, text: "KP eFard is not Punjab's PLRA Fard" },
      {
        type: "paragraph",
        text: "Every province computerised its land records separately, so the portal, account and Fard format differ by province. KP's system is the Board of Revenue's eFard at efard.kplr.gkp.pk; Punjab landowners use PLRA's system, Sindh uses Sindh Zameen's Village Forms, and Balochistan has its own record route. A KP Fard cannot be downloaded from the Punjab portal, and a Punjab-style Fard is not what a KP office issues, so match the portal to the province where the land sits — especially for families holding land on both sides of a provincial boundary. Links to the sibling provincial pages are below.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official source listed in the SEO spec, read on 15 December 2026. MyBillPak is an independent information site, not a government department; fees and procedures change, so confirm the latest position on the official portal before acting.",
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
          { label: "Sindh Zameen land record", href: "/institution/sindh-zameen-land-record/" },
          { label: "Balochistan land record", href: "/institution/balochistan-land-record/" },
          { label: "KP e-Stamping & e-Registry", href: "/institution/kp-e-stamping-eregistry/" },
          { label: "PDA Peshawar housing schemes", href: "/institution/pda-peshawar-housing-schemes/" },
          { label: "KP portal hub", href: "/kpk-portal/" },
        ],
      },
    ],
    sources: [
      { label: "KP eFard portal (Board of Revenue)", href: "https://efard.kplr.gkp.pk" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "How do I get an eFard online in KP?", a: "Create an account on efard.kplr.gkp.pk, generate a biometric tracking ID, complete NADRA e-Sahulat verification, apply, select your record, pay by PSID and download the PDF." },
      { q: "What details do I need to register?", a: "Your name, father's name, CNIC, mobile number and email address." },
      { q: "Why do I need NADRA biometric verification?", a: "It ties your account to your verified identity before your ownership record is released; you complete it once at a NADRA e-Sahulat centre using your tracking ID." },
      { q: "Can I check someone else's land on eFard?", a: "The system searches by your registered name, father's name and CNIC, so it is designed for owners retrieving their own record." },
      { q: "How do I pay the eFard fee?", a: "Generate a PSID and pay through digital banking, ATM, a mobile banking app, Easypaisa, JazzCash, UPaisa or internet banking." },
      { q: "What is the eFard fee?", a: "It was not stated on the official page read today; check the official portal for the latest figure at the payment step and pay only the PSID amount." },
      { q: "Why is my record not found?", a: "Usually a name, father's-name or CNIC mismatch with the revenue record, land still in a relative's name, or an area not yet computerised." },
      { q: "In what format do I receive the Fard?", a: "As a digitally generated PDF downloaded from your dashboard after payment confirmation." },
      { q: "Does eFard do mutation or correction?", a: "No — eFard issues a copy of the existing record; mutation and corrections are handled through Service Delivery Centres and revenue offices." },
      { q: "Is KP eFard the same as Punjab's PLRA Fard?", a: "No — each province runs its own system; KP land is on the Board of Revenue's eFard portal, Punjab land on PLRA's." },
    ],
    related: ["plra-land-record-fard", "sindh-zameen-land-record", "balochistan-land-record", "kp-e-stamping-eregistry"],
    keywords: "e-fard kpk, kp land record check, fard online kpk, efard.kplr.gkp.pk, kplr land record, fard download kp, kp efard land record online",
    evidence: "Content pack + facts 2026-12-15: mybill-batch-2026-12-15/content/kp-land-record-efard.md, facts/kp-land-record-efard.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
  },
  {
    slug: "kp-vehicle-verification",
    diagram: "vehicle-reg-kp",
    path: "/institution/kp-vehicle-verification/",
    portal: "kpk",
    name: "KP Excise — Vehicle Verification & Token Tax",
    shortName: "KP Excise Vehicle Check",
    dept: "KP Excise & Taxation Department",
    category: "transport",
    mode: "B",
    officialUrl: "https://kpexcise.gov.pk",
    officialLabel: "kpexcise.gov.pk",
    isNew: true,
    blurb: "Verify a KP-registered vehicle with KP Excise by registration number: owner record, token tax arrears, transfer, new registration and duplicate book.",
    title: "KP Vehicle Verification Online by Registration No",
    description: "Verify a KP-registered vehicle with KP Excise by registration number: owner record, token tax arrears, transfer, new registration and duplicate book guide.",
    h1: "KP Vehicle Verification by Registration Number — KP Excise Record and Token Tax",
    ctaLabel: "Visit the official KP Excise website",
    ctaNote: "Leaving MyBillPak opens the official Excise, Taxation and Narcotics Control Department Khyber Pakhtunkhwa website; follow its current vehicle services.",
    hideCtaUrl: true,
    ogImage: "/og-transport-vehicle.png",
    lastUpdated: "2026-12-16",
    dateLabel: "Last updated",
    faqHeading: "KP vehicle verification FAQs — Excise record, token tax and transfer",
    quickFacts: [
      { label: "Authority", value: "Excise, Taxation & Narcotics Control Department, KP" },
      { label: "Official site", value: "kpexcise.gov.pk" },
      { label: "Head office", value: "Auqaf Plaza, Shami Road, Peshawar Cantt" },
      { label: "Office phone", value: "091-9212260 (official site)" },
      { label: "Registration fee", value: "Official table: 1%–4% of vehicle value by category" },
      { label: "Token tax", value: "Check the official portal for the latest figure" },
    ],
    intro: [
      "KP vehicle verification is an Excise record check, not a traffic-police check. Motor vehicle registration in Khyber Pakhtunkhwa sits with the Excise, Taxation and Narcotics Control Department, whose official site at kpexcise.gov.pk describes motor vehicle registration among its regulatory and public-welfare services. Before buying a Peshawar, Mardan, Swat or Abbottabad-registered car or motorcycle, verify the registration record by registration number, match it against the vehicle and seller in front of you, and check token tax and arrears. This guide explains what the department handles, how to read a verification result, and how transfer, new registration and duplicate-book matters should be approached.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What KP Excise handles" },
      {
        type: "paragraph",
        text: "The department's official about page says it collects provincial taxes, duties, fees and cess items, works to trace illegal and smuggled vehicles, and performs services such as motor vehicle registration; it is also mandated to register motor vehicle dealers. Its head office is at Auqaf Plaza, Shami Road, Peshawar Cantt, with the office phone 091-9212260 shown on the official site. That mandate is why the Excise record matters in a purchase: it is the province's own registration and tax record for the vehicle. A seller's photocopied book, a dealer's assurance or a screenshot from an unofficial app is not a substitute for checking the department's record through its current official channel, whether that is the website service, the Zama KP app or the district Excise office.",
      },
      { type: "heading", level: 2, text: "Checking the record by registration number" },
      {
        type: "paragraph",
        text: "Start with the registration number exactly as printed on the number plate and registration book or smart card, and know which district registered the vehicle, because KP records are organised around the registering district. Follow the vehicle verification route currently offered on kpexcise.gov.pk or in the official Zama KP app; if the online route does not answer, take the documents to the district Excise office rather than paying a private site. Enter details only on official channels — registration and owner data are exactly what fraud pages collect. Roman Urdu mein: gaari khareedne se pehle KP Excise ka record registration number se lazmi check karein, seller ke screenshot par bharosa na karein. Save a dated copy of the result for the purchase file.",
      },
      { type: "heading", level: 2, text: "Reading the result like a buyer" },
      {
        type: "paragraph",
        text: "A clean check is a set of matches. The owner name should match the seller's CNIC, the chassis and engine numbers should match the numbers stamped on the vehicle itself — not only the book — and make, model and colour should describe the vehicle in front of you. Registration date and tax status complete the picture. Any mismatch is a stop sign: a different owner means the seller may not be entitled to transfer, a chassis difference can mean a tampered or cloned vehicle, and a colour or model difference needs an official explanation in the record. If no record appears, check the number format and district first, then ask the seller to resolve it at the Excise office before money changes hands; older manual records may need departmental reconciliation.",
      },
      { type: "heading", level: 2, text: "Token tax and arrears" },
      {
        type: "paragraph",
        text: "Token tax is the recurring provincial tax on the vehicle, separate from traffic challans and from the one-time registration fee. Ask for the current tax position in the verification result or at the Excise office, and treat arrears as part of the purchase price negotiation — a cheap vehicle with years of unpaid tax is not cheap. Check the official portal for the latest figure for your vehicle category and period, and pay only through the channel the department directs, keeping the receipt with the registration documents. Zama KP may offer payment services for some Excise dues, but confirm on official channels that the specific tax you owe is payable there and that the payment posts against the correct registration number before relying on an app receipt.",
      },
      { type: "heading", level: 2, text: "New registration fees — the official table" },
      {
        type: "paragraph",
        text: "For a newly purchased vehicle, KP Excise publishes a registration fee table on its official motor vehicle tax page: motorcycles and scooters at 1% of vehicle value, cars, jeeps, vans and pickups up to 1300cc at 1%, from 1300cc to 2500cc at 2%, above 2500cc at 4%, trucks, buses and commercially used vehicles at 1%, and tractors at Rs 1,000. The same page lists advance tax on purchase, registration or transfer by engine capacity and filer status, penalties for failing to register within sixty days of import or purchase, and number plate and registration book package charges. Tables are revised by finance acts, so check the official portal for the latest figure before budgeting, and confirm the assessed vehicle value with the registering office.",
      },
      { type: "heading", level: 2, text: "Transfer and duplicate registration book" },
      {
        type: "paragraph",
        text: "Transfer is where verification pays off: buyer and seller should complete the Excise transfer promptly so the record, tax liability and future challan notices follow the real owner. Confirm the current document list, biometric or attendance requirements and fees with the district Excise office or official site before the deal, and check the official portal for the latest figure. Do not leave a vehicle on an open transfer letter. For a lost registration book or smart card, follow the duplicate route the department currently publishes and expect identity and ownership proof; a duplicate issued to the recorded owner protects everyone, while a book that cannot be matched to the Excise record should halt a purchase. Keep transfer receipts and the updated record copy together.",
      },
      { type: "heading", level: 2, text: "Correction, complaints and other provinces" },
      {
        type: "paragraph",
        text: "Wrong owner spelling, engine or chassis entries and tax postings are corrected by the registering Excise office on documentary proof, not by a dealer. Put the request in writing, keep copies and reference numbers, and re-verify the record after correction. The department's official office phone is 091-9212260; take any other contact details only from kpexcise.gov.pk. A vehicle registered in Punjab, Sindh, Balochistan or Islamabad must be verified in that province's Excise system — a KP check returning nothing for a Lahore-registered car proves nothing. KP traffic challans and driving licences are separate records again, covered in the sibling guides below, and clearing one does not clear the others.  Buyers should also verify again immediately before transfer is submitted, not only at first viewing, because tax postings and record corrections can change between the viewing and the Excise office visit, and the final check is the one that protects the payment.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official sources listed in the SEO spec, read on 16 December 2026. MyBillPak is an independent information site, not a government department; taxes and procedures change, so confirm the latest position on the official portal before acting.",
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
          { label: "KPK portal hub", href: "/kpk-portal/" },
          { label: "Zama KP app", href: "/institution/zama-kp/" },
          { label: "KP e-challan check", href: "/institution/kp-e-challan/" },
          { label: "KP driving licence verification", href: "/institution/kp-driving-licence-verification/" },
          { label: "Balochistan vehicle verification", href: "/institution/balochistan-vehicle-verification/" },
          { label: "Punjab route permit", href: "/institution/punjab-route-permit/" },
        ],
      },
    ],
    sources: [
      { label: "KP Excise about", href: "https://www.kpexcise.gov.pk/new/aboutus/" },
      { label: "Motor vehicle tax and registration fee", href: "https://www.kpexcise.gov.pk/new/mvtax/" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    helpline: "091-9212260",
    faqs: [
      { q: "How do I verify a KP-registered vehicle?", a: "Use the vehicle verification route currently offered on kpexcise.gov.pk or the official Zama KP app, with the registration number and registering district." },
      { q: "What should match in the verification result?", a: "Owner name with seller CNIC, chassis and engine numbers with the vehicle, and make, model and colour with the vehicle itself." },
      { q: "What if no KP vehicle record appears?", a: "Re-check number format and district, then ask the seller to resolve it at the district Excise office before paying." },
      { q: "How do I check KP token tax arrears?", a: "Ask for the tax position in the verification result or at the Excise office; check the official portal for the latest figure." },
      { q: "What is the KP new vehicle registration fee?", a: "The official table lists 1% of value for motorcycles and cars up to 1300cc, 2% to 2500cc and 4% above; check the official portal for the latest figure." },
      { q: "Is there a penalty for late registration in KP?", a: "The official page lists penalties where registration is not done within sixty days of import or purchase." },
      { q: "How is a vehicle transferred in KP?", a: "Through the district Excise office with current documents and fees; complete it promptly and avoid open transfer letters." },
      { q: "How do I get a duplicate registration book?", a: "Follow the duplicate route KP Excise currently publishes, with identity and ownership proof." },
      { q: "Can I pay KP Excise dues on Zama KP?", a: "Confirm on official channels that your specific due is payable there and posts against the correct registration number." },
      { q: "What is the KP Excise contact number?", a: "The official site shows the head office phone 091-9212260, Auqaf Plaza, Shami Road, Peshawar Cantt." },
    ],
    related: ["zama-kp", "kp-e-challan", "kp-driving-licence-verification", "balochistan-vehicle-verification"],
    keywords: "kpk vehicle verification by registration number, kp excise vehicle record check, mtmis kpk verification, kp token tax check, vehicle transfer kpk excise, kp vehicle verification online",
    evidence: "Content pack + facts 2026-12-16: mybill-batch-2026-12-16/content/kp-vehicle-verification.md, facts/kp-vehicle-verification.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
  },
  {
    slug: "kp-e-challan",
    diagram: "challan-traffic-kp",
    path: "/institution/kp-e-challan/",
    portal: "kpk",
    name: "KP Traffic Police — e-Challan Verification",
    shortName: "KP e-Challan",
    dept: "Peshawar Traffic Police (KP Traffic Police)",
    category: "transport",
    mode: "B",
    officialUrl: "https://ptpkp.gov.pk/challan-verification",
    officialLabel: "ptpkp.gov.pk/challan-verification",
    isNew: true,
    blurb: "Check a KP e-challan online by challan number on ptpkp.gov.pk: read the fine, pay by the slip route, dispute errors and understand proposed fine codes.",
    title: "KP E-Challan Check Online by Challan Number",
    description: "Check a KP e-challan online by challan number on ptpkp.gov.pk: read the fine, pay by the slip route, dispute errors and understand proposed fine codes.",
    h1: "KP E-Challan Check Online by Challan Number — Verify, Pay and Dispute",
    ctaLabel: "Open the official KP challan verification page",
    ctaNote: "Leaving MyBillPak opens the official Peshawar Traffic Police challan verification page, where the form asks for the challan number.",
    hideCtaUrl: true,
    ogImage: "/og-transport-vehicle.png",
    lastUpdated: "2026-12-16",
    dateLabel: "Last updated",
    faqHeading: "KP e-challan FAQs — challan number check, payment and disputes",
    quickFacts: [
      { label: "Authority", value: "Peshawar / Khyber Pakhtunkhwa Traffic Police" },
      { label: "Official site", value: "ptpkp.gov.pk" },
      { label: "Search key", value: "Challan number on the official form" },
      { label: "Fine list", value: "Official page headed \"Proposed Traffic Violation Fines\"" },
      { label: "Payment", value: "Follow the route printed on your challan slip" },
      { label: "Province", value: "Khyber Pakhtunkhwa — not Sindh TRACS" },
    ],
    intro: [
      "A KP e-challan check online begins with the slip, not the number plate. The official page at ptpkp.gov.pk/challan-verification is titled \"KP Traffic Challan Verification Online\" and its form asks for one thing: \"Enter Challan Number\". The page describes the service as a way of checking and managing KP traffic challan status, confirming fines, validating payments and tracking challan details. This guide explains how to verify a Peshawar or Khyber Pakhtunkhwa challan by that number, how to read the official fine codes without mistaking a proposed table for your payable amount, and how to dispute a ticket you believe is wrong.",
    ],
    sections: [
      { type: "heading", level: 2, text: "The challan number is the key" },
      {
        type: "paragraph",
        text: "Many drivers search for a KP e-challan by vehicle number or by CNIC, because other provinces work that way. On the official form read for this guide, neither field appears — the challan number printed on your slip is the search key. Keep the slip, or a clear photograph of it, until the fine is cleared and the online status confirms it. Type the number exactly as printed, including any letters, and re-check a single wrong digit before assuming no record exists. If you have lost the slip entirely, the online form cannot reconstruct it from your plate; you will need the issuing traffic office to help identify the challan from its own record. Roman Urdu mein: KP challan check karne ke liye challan number lazmi hai, sirf gaari ke number se online record nahi khulta.",
      },
      { type: "heading", level: 2, text: "Reading the verification result" },
      {
        type: "paragraph",
        text: "Match the result against your slip field by field: violation, vehicle, date and amount where shown. Verification answers three questions — does this challan exist in the system, what does the system say you owe, and has payment been recorded? It does not by itself pay anything. If the amount online differs from the slip, do not pay a third figure suggested by an agent; screenshot both, note the date and time, and ask the traffic office which amount governs. If a challan you already paid still shows unpaid, keep the payment receipt and re-verify after allowing the system time to update, then present the receipt to the issuing office if the status does not change. A clean, paid status is the proof to keep for future licence, transfer or employer checks.",
      },
      { type: "heading", level: 2, text: "Fine codes — and the word \"proposed\"" },
      {
        type: "paragraph",
        text: "Peshawar Traffic Police publishes a detailed Traffic Fine Codes page covering moving violations and parking violations, with separate penalty columns for motorcycle, motorcar or jeep, tri-wheeler, LTV and HTV/PSV. Crucially, the page is headed \"PROPOSED TRAFFIC VIOLATION FINES\". Read it as an official reference table, not as a guarantee of the amount on your slip: for example it lists exceeding the speed limit at Rs 500 for a motorcycle and Rs 1,000 for a motorcar in the proposed table, riding without a helmet at Rs 1,000, and using a mobile phone while driving at Rs 1,000 for a motorcycle and Rs 2,000 for a motorcar. Your payable amount is the one on your challan and confirmed by verification — check the official portal for the latest figure before paying.",
      },
      { type: "heading", level: 2, text: "Paying the challan safely" },
      {
        type: "paragraph",
        text: "The verification page read today does not itself name a payment channel, so follow the payment instructions printed on your challan slip and use only a channel the traffic police itself directs you to. Before paying, confirm the challan number and amount on the verification page; after paying, keep the receipt and verify again until the status reflects payment. Never pay into a personal account, a forwarded wallet number or a link sent by message claiming to clear KP challans at a discount. Zama KP and other provincial apps may handle some KP payments, but do not assume a traffic challan is payable there unless the official challan or traffic police page says so. If a payment fails or is debited without a receipt, take the transaction record to the issuing office rather than paying twice.",
      },
      { type: "heading", level: 2, text: "Dispute, court and impounded vehicles" },
      {
        type: "paragraph",
        text: "If the violation, vehicle or amount is wrong, dispute it promptly through the issuing traffic office with the slip, CNIC, registration documents and any evidence such as photographs or location records. Ask what formal objection or court route applies and what deadline runs from the challan date, and get that answer in writing where possible; deadlines were not confirmed on the official pages read today, so check the official portal for the latest figure and procedure. The proposed fine table itself notes impounding consequences for some serious matters — for example heavy overloading and expired route permit or fitness certificate entries mention impounding until compliance. If your vehicle is impounded, resolve the underlying document or overload issue as well as the fine, and keep every release paper with the paid challan.",
      },
      { type: "heading", level: 2, text: "KP is not Sindh TRACS or Punjab" },
      {
        type: "paragraph",
        text: "Traffic records do not travel between provinces. A Karachi camera ticket belongs to Sindh's TRACS system, a Punjab e-challan to Punjab's system, and a motorway fine to NHMP; none of them will appear on ptpkp.gov.pk, and a KP challan will not appear on theirs. The Peshawar Traffic Police home page also lists driving licence verification, licence procedure and an eTest alongside challan verification, which is a reminder to use the right service for the right record: licence status, vehicle registration through KP Excise, and challan status are three separate checks. Use the sibling guides below for Sindh TRACS, KP vehicle verification and Zama KP so each record is checked in its own system.",
      },
      { type: "heading", level: 2, text: "Complaints and records to keep" },
      {
        type: "paragraph",
        text: "No helpline number was verified on the official Peshawar Traffic Police pages read for this guide, so take contact details only from ptpkp.gov.pk and check the official portal for the latest figure or contact route. Keep a single file for each challan: slip photograph, verification screenshot, payment receipt and any dispute correspondence with dates and reference numbers. That file settles most later questions — a repeated demand, a transfer objection or an employer query — without another office visit. Browse the KPK portal hub for related licence and vehicle services, and remember that paying a challan does not correct an expired licence, fitness certificate or route permit; each must be renewed in its own system.  Drivers who use Peshawar roads daily should verify each new slip promptly while the journey is still fresh in memory, because details that are obvious this week — who was driving, where the vehicle was, whether a signal was working — become hard to prove months later when a dispute finally reaches an office.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official sources listed in the SEO spec, read on 16 December 2026. MyBillPak is an independent information site, not a government department; fines and procedures change, so confirm the latest position on the official portal before acting.",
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
          { label: "KPK portal hub", href: "/kpk-portal/" },
          { label: "Sindh e-challan (TRACS)", href: "/institution/sindh-e-challan/" },
          { label: "KP vehicle verification", href: "/institution/kp-vehicle-verification/" },
          { label: "Zama KP app", href: "/institution/zama-kp/" },
          { label: "KP driving licence verification", href: "/institution/kp-driving-licence-verification/" },
          { label: "NHMP Motorway Police", href: "/institution/nhmp-motorway-police/" },
        ],
      },
    ],
    sources: [
      { label: "KP challan verification", href: "https://ptpkp.gov.pk/challan-verification" },
      { label: "Traffic fine codes", href: "https://ptpkp.gov.pk/traffic-fine-codes/" },
      { label: "Peshawar Traffic Police home", href: "https://ptpkp.gov.pk/" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "How do I check a KP e-challan online?", a: "Open ptpkp.gov.pk/challan-verification and enter the challan number printed on your slip." },
      { q: "Can I check a KP challan by vehicle number or CNIC?", a: "The official form read today asks for the challan number only, so keep your slip safe." },
      { q: "What if I lost my challan slip?", a: "The online form cannot search by plate; ask the issuing traffic office to identify the challan from its record." },
      { q: "Are the fine codes on ptpkp.gov.pk my payable amount?", a: "The table is headed \"Proposed Traffic Violation Fines\" — your slip and verification result govern; check the official portal for the latest figure." },
      { q: "How do I pay a KP traffic challan?", a: "Follow the payment route printed on your slip and keep the receipt, then re-verify the status online." },
      { q: "My paid challan still shows unpaid — what now?", a: "Allow update time, re-verify, then present the payment receipt to the issuing office." },
      { q: "How do I dispute a wrong KP challan?", a: "Take the slip, CNIC, registration documents and evidence to the issuing traffic office and ask for the formal objection route and deadline in writing." },
      { q: "Can a vehicle be impounded over a challan matter?", a: "The proposed fine table notes impounding for some serious entries such as heavy overloading or expired route permit/fitness; resolve the underlying issue too." },
      { q: "Will a Sindh TRACS ticket show on ptpkp.gov.pk?", a: "No — each province keeps its own challan record; check Sindh tickets on TRACS." },
      { q: "What is the KP traffic police helpline?", a: "No helpline was verified on the official pages read today; take contact details only from ptpkp.gov.pk." },
    ],
    related: ["sindh-e-challan", "kp-vehicle-verification", "zama-kp", "kp-driving-licence-verification"],
    keywords: "peshawar traffic challan verification, kpk e challan by vehicle number, kp traffic fine codes, ptpkp challan verification, kp challan payment, kp e challan check online",
    evidence: "Content pack + facts 2026-12-16: mybill-batch-2026-12-16/content/kp-e-challan.md, facts/kp-e-challan.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
  },
  {
    slug: "kp-driving-licence-verification",
    diagram: "licence-kp",
    path: "/institution/kp-driving-licence-verification/",
    portal: "kpk",
    name: "KP Driving Licence Verification",
    shortName: "KP Driving Licence",
    dept: "Peshawar Traffic Police + Directorate of Transport (Dastak)",
    category: "transport",
    mode: "B",
    officialUrl: "https://ptpkp.gov.pk/",
    officialLabel: "ptpkp.gov.pk",
    isNew: true,
    blurb:
      "Verify a KP driving licence by CNIC on the Peshawar Traffic Police site, download the e-Licence, and use Dastak KP for learner, renewal and duplicate services.",
    title: "KP Driving Licence Verification by CNIC | MyBillPak",
    description:
      "Verify a KP driving licence by CNIC on the Peshawar Traffic Police site, download the e-Licence, and use Dastak KP for learner, renewal and duplicate services.",
    h1: "KP Driving Licence Verification, e-Licence and Dastak Services",
    ctaLabel: "Verify a licence on ptpkp.gov.pk",
    ctaNote:
      "You are leaving MyBillPak for the Peshawar Traffic Police website, where licence verification and the e-Licence copy live. Applications and renewals run through Dastak KP.",
    hideCtaUrl: true,
    ogImage: "/og-transport-vehicle.png",
    lastUpdated: "2026-12-13",
    dateLabel: "Last updated",
    faqHeading: "KP driving licence questions drivers ask",
    quickFacts: [
      { label: "Authorities", value: "Peshawar Traffic Police (City Traffic Police Peshawar) for verification/e-Licence; KP Directorate of Transport via Dastak KP for applications" },
      { label: "e-Licence inputs", value: "CNIC + licence number + date of birth (ptpkp.gov.pk/driving-elicense/)" },
      { label: "Helpline", value: "1915 · Licence-related: 091-9225365/66" },
      { label: "Published fees", value: "learner Rs 1,000 · medical Rs 150 · test & e-test Rs 500 · licence Rs 2,000 · duplicate Rs 2,000 · IDP Rs 10,000" },
      { label: "Renewal", value: "Rs 2,500 within one month of expiry; Rs 5,000 after three years of expiry (fee page wording)" },
    ],
    intro: [
      "Khyber Pakhtunkhwa does not have a DLIMS. That single fact explains most failed licence checks in the province: people search for Punjab's system, land on a lookalike site, and conclude their KP licence does not exist. In reality two official doors share the work. The Peshawar Traffic Police website verifies licences and issues the electronic copy, while applications — learner permit, new licence, renewal, duplicate — run through the KP government's Dastak platform under the Directorate of Transport. This page keeps those doors separate and shows which one to knock on.",
    ],
    sections: [
      { type: "heading", level: 2, text: "Verifying a KP licence on the traffic police site" },
      {
        type: "paragraph",
        text: "The City Traffic Police Peshawar homepage puts Driving License Verification among its headline services, alongside traffic challan verification, overseas licence services, the licence procedure and the e-test. Verification is the employer's and the cautious buyer's tool: it answers whether a KP licence record exists and what state it is in, without needing the physical card in hand. Start from ptpkp.gov.pk itself rather than a search advertisement, because the province's licence traffic attracts imitation sites with official-sounding names. If a verification page asks for payment, card details or an OTP, you are not on the traffic police site — close it and type the address yourself.",
      },
      { type: "heading", level: 2, text: "The e-Licence copy: three inputs, no queue" },
      {
        type: "paragraph",
        text: "For your own digital copy, the traffic police e-Licence page asks for exactly three things: your CNIC number, your licence number and your date of birth. That combination is deliberate — the CNIC identifies you, the licence number identifies the record, and the date of birth stops a stranger who merely knows your CNIC from pulling your licence. Type the CNIC as plain digits in the format the form shows. Keep the downloaded copy on your phone as a backup, but carry the physical card as your primary proof until you are certain the checking officer in front of you accepts the electronic version; roadside practice varies, and an argument about acceptance is lost time even when you are right.",
      },
      { type: "heading", level: 2, text: "Learner permit to permanent licence" },
      {
        type: "paragraph",
        text: "The KP route still begins with a learner permit and a waiting period before the test. Peshawar Traffic Police procedure material puts the learner's maturation at 45 days, after which the candidate faces the traffic-signs e-test and the practical driving test. The department's published fee structure lists the learner permit at Rs 1,000, the medical at Rs 150, the driving test and e-test at Rs 500, and the driving licence itself at Rs 2,000. Budget those as separate vouchers or payments rather than one lump sum, and check the official portal for the latest figure before paying, because fee pages are not always updated the week a notification changes. A medical certificate from an authorised practitioner is part of the file, so arrange it before your test appointment rather than on the morning.",
      },
      { type: "heading", level: 2, text: "Dastak KP: applying without the office queue" },
      {
        type: "paragraph",
        text: "The Directorate of Transport has moved the application side onto Dastak, KP's citizen-services platform — a different app from Punjab's service of the same name, so check the publisher before registering. Directorate statements reported in November 2026 describe the learner permit end-to-end in the app: create an account and profile, submit the application, complete NADRA biometric verification through a challan at a NADRA centre or through the Pak ID app, download the fee voucher, pay through the One Bill facility using Easypaisa or a banking app, and download the learner permit once payment clears. Renewal reporting from the Directorate shows the same cashless pattern — application in Dastak, biometric verification, medical examination and fee deposit digitally — with a driving test added where a licence has been expired for a long period. The anti-corruption message in that material is explicit: no cash payment. If anyone at any stage demands cash outside the voucher system, that demand itself is the irregularity to report.",
      },
      { type: "heading", level: 2, text: "Renewal and duplicate: what the fee page says" },
      {
        type: "paragraph",
        text: "The traffic police fee structure lists renewal at Rs 2,500 within one month of expiry and Rs 5,000 after three years of expiry, a duplicate licence at Rs 2,000 and an international driving permit at Rs 10,000. Read those lines carefully: the page does not spell out every intermediate band, so a licence expired by, say, eighteen months needs its exact charge confirmed in Dastak or at the licence branch — check the official portal for the latest figure rather than interpolating. The economics still argue plainly for renewing on time: delay roughly doubles the renewal cost and can pull a fresh driving test back into your life. For a duplicate, expect identity verification to be strict; a duplicate issued loosely would defeat the point of the record.",
      },
      { type: "heading", level: 2, text: "Overseas Pakistanis and licence conversion" },
      {
        type: "paragraph",
        text: "The traffic police site carries a dedicated overseas licence route, and its renewal procedure for overseas Pakistanis works through documents sent via the Pakistani embassy's official email to the Chief Traffic Officer's office, including the renewal form, a scan of the expired licence, identity card, medical fitness certificate and nominee details for fee deposit and card collection. That is a narrow, documented channel — use it exactly as published, and be wary of intermediaries abroad offering to \"arrange\" a KP renewal for a fee. Conversion and category questions, such as moving between motorcycle, car and commercial categories, are handled through the licence branch and Dastak service list; confirm the current requirement for your category before booking tests.",
      },
      { type: "heading", level: 2, text: "When the record is wrong or missing" },
      {
        type: "paragraph",
        text: "A licence that will not verify is usually one of four things: a typing error in the CNIC, a licence issued in another province being checked in KP's system, an old manual record that has not fully migrated, or a genuine error in the underlying data. Eliminate the first two yourself, then take the physical card and CNIC to the licence branch — Traffic Headquarters, Peshawar — or raise it on the licence numbers 091-9225365/66, with 1915 as the general traffic helpline for licence information. Name and date-of-birth corrections follow the identity record, so if your CNIC itself carries the error, NADRA correction comes first and the licence record follows it. Do not pay an agent to \"fix\" a database entry; corrections are an official act with an audit trail, and an unofficial fix is indistinguishable from a fake licence.",
      },
      { type: "heading", level: 2, text: "KP licence versus Punjab DLIMS" },
      {
        type: "paragraph",
        text: "DLIMS is Punjab's Driving License Information Management System, run for Punjab Traffic Police; it knows nothing about KP licences, and KP's systems know nothing about Punjab's. A driver who moves provinces keeps a valid licence but must verify, renew and duplicate it through the issuing province's channels. Employers checking a KP licence on DLIMS will always get a blank, and that blank proves nothing about the licence. The same provincial logic applies to Sindh's and Balochistan's systems, which is why this site keeps a separate guide for each.",
      },
      { type: "heading", level: 2, text: "Fraud warnings around KP licences" },
      {
        type: "paragraph",
        text: "The province's licence fees are published, modest and paid by voucher or One Bill — any offer of a licence without a test, without biometrics or for cash to a personal account is an offer of a fake document, and driving on it compounds the offence. Imitation verification websites harvest CNIC numbers; the genuine doors are ptpkp.gov.pk for checking and the KP Dastak app for applying. Guard the trio of CNIC, licence number and date of birth as you would a bank credential, because together they unlock your e-Licence copy.",
      },
      { type: "heading", level: 2, text: "Roman Urdu mein mukhtasar rehnumai" },
      {
        type: "paragraph",
        text: "KP ka driving licence check karne ke liye Peshawar Traffic Police ki website ptpkp.gov.pk istemal karein; e-Licence copy ke liye CNIC, licence number aur tareekh-e-paidaish darkar hoti hai. Learner permit, naya licence, renewal aur duplicate ke liye KP ki Dastak app hai, jo Punjab wali Dastak se mukhtalif hai. Fees voucher ya One Bill se ada karein, cash kisi ko na dein. Rehnumai ke liye helpline 1915 aur licence branch ke number 091-9225365/66 hain.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "More KP and licence services" },
      {
        type: "richParagraph",
        segments: [
          { text: "Browse the " },
          { label: "Dastak KP citizen portal", href: "/institution/dastak-kp-citizen-portal/" },
          { text: " for the full list of services, or compare these related guides:" },
        ],
      },
      {
        type: "links",
        items: [
          { label: "KP e-Challan verification", href: "/institution/kp-e-challan/" },
          { label: "Dastak KP citizen portal", href: "/institution/dastak-kp-citizen-portal/" },
          { label: "Zama KP excise app", href: "/institution/zama-kp/" },
          { label: "DLIMS Punjab driving licence", href: "/institution/dlims-driving-licence/" },
          { label: "Sindh driving licence verification", href: "/institution/sindh-driving-licence-verification/" },
        ],
      },
    ],
    sources: [
      { label: "Peshawar Traffic Police official website", href: "https://ptpkp.gov.pk/" },
      { label: "Peshawar Traffic Police — driving e-Licence", href: "https://ptpkp.gov.pk/driving-elicense/" },
      { label: "Peshawar Traffic Police — licence fee structure", href: "https://ptpkp.gov.pk/driving-license-fee-structure/" },
      { label: "Peshawar Traffic Police — contact and helplines", href: "https://ptpkp.gov.pk/contact-us/" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    helpline: "1915",
    faqs: [
      { q: "How do I verify a KP driving licence online?", a: "Use the Driving License Verification service on the Peshawar Traffic Police website, ptpkp.gov.pk, reached by typing the address yourself." },
      { q: "How do I download my KP e-Licence?", a: "On ptpkp.gov.pk/driving-elicense/, enter your CNIC, licence number and date of birth to get the electronic copy." },
      { q: "Is there a DLIMS for KPK?", a: "No. DLIMS is Punjab's system. KP verification sits with Peshawar Traffic Police and applications with the Directorate of Transport through Dastak KP." },
      { q: "What are the KP licence fees?", a: "The published structure lists learner permit Rs 1,000, medical Rs 150, test and e-test Rs 500, licence Rs 2,000, duplicate Rs 2,000 and international permit Rs 10,000. Check the official portal for the latest figure." },
      { q: "How much is licence renewal in KP?", a: "Rs 2,500 within one month of expiry and Rs 5,000 after three years of expiry on the published fee page; confirm intermediate bands in Dastak or at the licence branch." },
      { q: "How long before I can take the driving test?", a: "Traffic police procedure material puts learner permit maturation at 45 days, after which the signs e-test and practical test follow." },
      { q: "Can I get a learner permit from home?", a: "Directorate of Transport statements describe the full learner process in the Dastak KP app, including NADRA biometric verification and One Bill fee payment, ending with a downloadable permit." },
      { q: "Is Dastak KP the same as Punjab's Dastak?", a: "No, they are separate provincial platforms with the same name. For a KP licence, use the Khyber Pakhtunkhwa app." },
      { q: "My licence does not verify. What should I do?", a: "Recheck the CNIC digits and that the licence was issued in KP, then take the card and CNIC to the licence branch at Traffic Headquarters Peshawar or call 091-9225365/66." },
      { q: "What is the KP traffic helpline?", a: "1915 for traffic and driving licence information, per the traffic police contact page." },
      { q: "Can overseas Pakistanis renew a KP licence?", a: "Yes, through the published overseas procedure: documents sent via the Pakistani embassy's official email to the Chief Traffic Officer's office, with a nominee for fee deposit and card collection." },
    ],
    related: ["kp-e-challan", "kp-vehicle-verification", "zama-kp"],
    keywords: "KP driving licence verification CNIC e-License Dastak ecitizen",
    evidence: `${EVIDENCE}, K11 KP Driving Licence Verification row (INDEX) | Content pack + facts 2026-12-13: mybill-batch-2026-12-13/content/kp-driving-licence-verification.md, facts/kp-driving-licence-verification.facts.md (check-portal items worded as such; Last updated, not Last verified).`,
  },
  {
    slug: "kppsc-jobs",
    diagram: "psid-kppsc",
    path: "/institution/kppsc-jobs/",
    portal: "kpk",
    name: "KPPSC — Jobs, Apply & Results",
    shortName: "KPPSC",
    dept: "Khyber Pakhtunkhwa Public Service Commission",
    category: "jobs",
    mode: "B",
    officialUrl: "https://kppsc.gov.pk",
    officialLabel: "kppsc.gov.pk",
    isNew: true,
    blurb:
      "KPPSC jobs for Khyber Pakhtunkhwa government posts: apply online only, Rs 500 fee via 1Bill, then test, interview, merit list and recommendation.",
    title: "KPPSC Jobs — Apply Online, Fee, Test & Merit List",
    description:
      "KPPSC jobs explained: online application with KP domicile, Rs 500 fee via 1Bill, call letter, test, interview, quota allocation and merit recommendation.",
    h1: "KPPSC Jobs — From Advertisement to Recommendation in KP",
    ctaLabel: "See current advertisements on kppsc.gov.pk",
    ctaNote:
      "You are leaving MyBillPak and opening the commission's own official website in a new tab. Applications are accepted there only.",
    hideCtaUrl: true,
    ogImage: "/og-jobs-courses.png",
    lastUpdated: "2026-12-13",
    dateLabel: "Last verified",
    faqHeading: "KPPSC application and merit questions candidates ask",
    quickFacts: [
      { label: "Commission", value: "Khyber Pakhtunkhwa Public Service Commission (KPPSC)" },
      { label: "Who can apply", value: "Pakistani citizens with Khyber Pakhtunkhwa domicile" },
      { label: "Application", value: "Online only at kppsc.gov.pk — paper forms are not accepted" },
      { label: "Fee", value: "Rs 500 per application, excluding service charges, via 1Bill" },
      { label: "Documents at apply stage", value: "None — submitted later, when the commission asks" },
      { label: "Office", value: "2 Fort Road, Peshawar Cantt — 091-9214131" },
    ],
    governmentService: {
      serviceType: "Recruitment to Khyber Pakhtunkhwa government posts",
      areaServed: "Khyber Pakhtunkhwa",
      providerUrl: "https://kppsc.gov.pk",
    },
    intro: [
      "KPPSC recruits for Khyber Pakhtunkhwa government departments and the Provincial Management Service — it is the provincial commission, separate from the federal FPSC. Every post follows the same cycle: advertisement, online application with a Rs 500 fee, call letter, test, interview, provisional merit list and tentative recommendation. This guide walks that cycle using the commission's own advertisement conditions.",
    ],
    sections: [
      {
        type: "heading",
        level: 2,
        text: "KP PSC jobs through KPPSC — the complete cycle",
      },
      {
        type: "paragraph",
        text: "The Khyber Pakhtunkhwa Public Service Commission fills provincial posts in departments such as education, health, finance, forestry, law and police, plus competitive examinations like PMS. It does not recruit for federal ministries — that is FPSC — and a KPPSC advertisement is open to Pakistani citizens holding a Khyber Pakhtunkhwa domicile. Each advertisement carries its own serials, and each serial is a separate post with its own qualification, age limit, gender, BPS and allocation, so the advertisement text for your serial, not a summary on a jobs site, decides whether you are eligible.",
      },
      {
        type: "table",
        headers: ["Stage", "What happens", "Your deadline or document"],
        rows: [
          ["Advertisement", "Serials published with qualification, age, BPS and allocation", "Read your serial in full before applying"],
          ["Apply online", "Form on kppsc.gov.pk; preview before submitting", "Closing date, till 5:00 PM; fee Rs 500 via 1Bill"],
          ["Call letter / roll slip", "Uploaded on the commission website before the test", "Print it; carry it with original CNIC"],
          ["Test / written exam", "Ability, screening, CBT or written papers per the schedule", "Reach the centre within 30 minutes of reporting time"],
          ["Interview", "Qualified candidates called after scrutiny of documents", "Attested copies of degrees and domicile when asked"],
          ["Merit & recommendation", "Provisional merit list, then tentative recommendation to government", "Report any error within 10 days of the result"],
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Advertisement, eligibility and quota allocation",
      },
      {
        type: "paragraph",
        text: "Eligibility is judged on the closing date: only the qualification you possess by that date counts, age is reckoned as the advertisement states, and degrees from unrecognized institutions are not accepted. A candidate may hold only one domicile — holding more makes you ineligible — and the domicile produced is final, with no later alteration of its entries accepted. Government servants additionally need a departmental permission certificate to reach the commission within the period the advertisement allows.",
      },
      {
        type: "paragraph",
        text: "Allocation is where KPPSC differs most from a simple merit list. Posts are distributed across open merit and Zones I to VI, with separate female, minority and disabled quotas where the serial shows them. In Advertisement No. 10/2026, for example, 49 Sub Accountant posts are split across merit, the six zones and the three reserved quotas, while a single-post serial may be merit-only or reserved for one quota. Read the allocation row for your serial before applying: your zone and quota decide the pool you actually compete in, and posts are filled strictly in accordance with the advertised allocation.",
      },
      {
        type: "heading",
        level: 2,
        text: "Apply online, pay the Rs 500 fee, keep the proof",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Open kppsc.gov.pk and read the current advertisement and your serial's conditions end to end.",
          "Fill the online application carefully and preview it for correction before submitting — entries must be documentarily provable, because you are called for the examination on the basis of what you typed.",
          "Deposit the application fee of Rs 500, excluding service charges, through the 1Bill option in a banking app (such as NBP, HBL, ABL, Bank of Khyber or Bank of Punjab) or a microfinance app (Easypaisa, JazzCash or Upaisa).",
          "Submit before 5:00 PM on the closing date and save the application and payment confirmation; late or paper applications are not accepted.",
          "Give an active mobile number and email, and keep checking messages, email and the commission website — once an intimation is sent through any of these channels, delayed receipt is not grounds for relaxation.",
        ],
      },
      {
        type: "paragraph",
        text: "No documents are required at submission; they are submitted when the commission asks, with attested copies of original degrees and certificates required at scrutiny. That makes typed accuracy the whole application: a wrong qualification, domicile district or date of birth surfaces at scrutiny, where an ineligible candidate is not called for interview even after qualifying the test, and candidature can be cancelled at any stage if a discrepancy is found.",
      },
      {
        type: "heading",
        level: 2,
        text: "Call letter, test centre and syllabus",
      },
      {
        type: "paragraph",
        text: "Test schedules are published on kppsc.gov.pk by advertisement and post, and call letters (roll number slips) are uploaded on the commission website — in written-examination schedules, 15 days before the examination. Print your call letter and take it with your original CNIC: without both, no candidate is allowed into the test centre. Confirm your roll number and centre location one day before the test, reach within 30 minutes of the reporting time before the main gate closes, and leave mobile phones and electronic gadgets behind — carrying them is strictly prohibited and can lead to disqualification.",
      },
      {
        type: "paragraph",
        text: "Your centre is the one printed on your call letter, not an assumed city: schedules are subject to availability of halls and IT labs, and computer-based tests have been held in the commission's own labs at 2 Fort Road, Peshawar Cantt, an area with limited parking and security restrictions. For preparation, the prescribed syllabus for the examination may be downloaded from the KPPSC website, as the advertisements themselves note — prepare from that syllabus and the schedule's stated test pattern for your post rather than from a coaching centre's guess.",
      },
      {
        type: "heading",
        level: 2,
        text: "Written result, interview, merit list and recommendation",
      },
      {
        type: "paragraph",
        text: "After the test or written examination, shortlisted candidates' applications are scrutinized before they proceed; where applications are very large, a screening test may be held before scrutiny, but ineligibility found afterwards still removes the candidate before interview. Qualified candidates are then interviewed, and the commission publishes a provisional merit list showing the components behind the total — academic marks, test marks, interview marks and any higher-qualification or Hifz marks — followed by tentative recommendations to the government, arranged by merit, zone and quota.",
      },
      {
        type: "list",
        items: [
          "Tentative recommendation is not appointment: it is subject to verification of documents and domicile and to meeting the advertised criteria, and confers no right if a discrepancy appears.",
          "Errors or omissions in a result must be intimated to the commission within 10 days of its announcement.",
          "A re-totaling request must reach the commission within 15 days after announcement of the test or examination result; later requests are not entertained.",
          "If a discrepancy is found after selection, the recommendation can be cancelled before appointment; after appointment the matter goes to the department for disciplinary action.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "The only money KPPSC asks for is the Rs 500 application fee through 1Bill. No agent, officer or website can sell a post, a quota seat or interview marks — anyone demanding payment beyond the official fee is running a fraud. Apply and check results only on kppsc.gov.pk, and confirm anything doubtful on 091-9214131, 9213563, 9213750 or 9212897.",
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes that end a KPPSC application",
      },
      {
        type: "list",
        items: [
          "Applying against the wrong serial or a quota you do not belong to, instead of reading the allocation row.",
          "Leaving the form and 1Bill payment to the closing afternoon, when the 5:00 PM deadline leaves no room for a failed transaction.",
          "Typing a qualification, domicile or date of birth that documents cannot prove — scrutiny cancels such candidature even after a passed test.",
          "Waiting for a posted call letter instead of downloading it from the website, or arriving without the printed letter and original CNIC.",
          "Treating a tentative recommendation as a job offer and resigning or paying someone before the department issues appointment.",
          "Missing the short correction windows: 10 days to intimate a result error, 15 days to seek re-totaling.",
        ],
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "Other commissions and KP services" },
      {
        type: "richParagraph",
        segments: [
          { text: "KP government services are grouped on the " },
          { label: "KPK Portal hub", href: "/kpk-portal/" },
          {
            text: ". Candidates comparing commissions should keep the level straight — federal posts sit with FPSC, and each province has its own commission:",
          },
        ],
      },
      {
        type: "links",
        items: [
          {
            label: "FPSC jobs — federal posts, apply online and written result",
            href: "/institution/fpsc-apply-result/",
          },
          {
            label: "PPSC apply and merit list — Punjab government jobs",
            href: "/institution/ppsc-apply-merit-list/",
          },
          {
            label: "SPSC jobs — Sindh Public Service Commission advertisements",
            href: "/institution/spsc-jobs/",
          },
          {
            label: "BPSC jobs — Balochistan Public Service Commission posts",
            href: "/institution/bpsc-jobs/",
          },
          {
            label: "BISE Peshawar result — Matric and Inter gazette check",
            href: "/institution/bise-peshawar-result/",
          },
          {
            label: "PESCO bill check — KP electricity bill by reference number",
            href: "/pesco-bill/",
          },
        ],
      },
    ],
    sources: [
      { label: "KPPSC Advertisement No. 10/2026 (online-only, Rs 500 via 1Bill, allocation)", href: "https://www.kppsc.gov.pk/advertisement" },
      {
        label: "KPPSC Advertisement No. 5/2026 (general conditions, scrutiny, re-totaling)",
        href: "https://www.kppsc.gov.pk/public/assets/adarchive/files/Advertisement_no_05_2026_DSP_SI_ASI.pdf",
      },
      {
        label: "KPPSC examination schedule (call letters 15 days before, CNIC and centre rules)",
        href: "https://www.kppsc.gov.pk/public/assets/schedule/files/3rd_Schedule_2027_Assistant_Sub_Inspector_Traffic_Warden_System_February_07_2026_01.pdf",
      },
      {
        label: "KPPSC interview result and provisional merit list (tentative recommendation, 10-day error window)",
        href: "https://www.kppsc.gov.pk/interview/interview_details/3469",
      },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    helpline: "091-9214131",
    faqs: [
      {
        q: "Who can apply for KPPSC jobs?",
        a: "Pakistani citizens having domicile of Khyber Pakhtunkhwa, including merged districts, who meet the qualification, age and other conditions of the serial by the closing date. A candidate may hold only one domicile.",
      },
      {
        q: "How do I apply — is a paper form accepted?",
        a: "No. Applications other than online will not be accepted. Apply on kppsc.gov.pk, preview the form for correction, and submit before 5:00 PM on the closing date.",
      },
      {
        q: "What is the KPPSC application fee and how is it paid?",
        a: "Rs 500 excluding service charges, deposited through the 1Bill option in banking apps such as NBP, HBL, ABL, Bank of Khyber and Bank of Punjab, or microfinance apps such as Easypaisa, JazzCash and Upaisa.",
      },
      {
        q: "Do I upload documents with the application?",
        a: "No documents are required at submission. They are submitted when the commission asks, and attested copies of original degrees and certificates are required at scrutiny — so every typed entry must be provable.",
      },
      {
        q: "How does quota allocation work in KPPSC?",
        a: "Posts are filled strictly as advertised: open merit plus Zones I to VI, with female, minority and disabled quotas where the serial shows them. Your zone and quota decide the pool you compete in, so read the allocation row for your serial.",
      },
      {
        q: "Where is my roll number slip or call letter?",
        a: "Uploaded on kppsc.gov.pk before the test — in written-examination schedules, 15 days before the examination. Print it and carry it with your original CNIC; without both you will not be allowed into the centre.",
      },
      {
        q: "Where do I get the syllabus for my post?",
        a: "The prescribed syllabus may be downloaded from the KPPSC website, as the advertisements note. Follow the schedule's stated pattern for your post rather than unofficial summaries.",
      },
      {
        q: "I qualified the test but was not called for interview. Why?",
        a: "Applications are scrutinized before interview, and a candidate found ineligible — wrong qualification, domicile or age on the closing date — is not called even after qualifying the examination or test.",
      },
      {
        q: "Does a tentative recommendation mean I have the job?",
        a: "No. It is subject to verification of documents and domicile and to meeting the advertised criteria, and confers no right of appointment. Wait for the department's appointment process, and report any result error within 10 days.",
      },
      {
        q: "How is KPPSC different from FPSC?",
        a: "KPPSC recruits for Khyber Pakhtunkhwa provincial departments and requires KP domicile; FPSC recruits for federal posts across Pakistan. Applying to the wrong commission for a post wastes the fee and the attempt.",
      },
    ],
    related: [
      "fpsc-apply-result",
      "ppsc-apply-merit-list",
      "spsc-jobs",
      "bpsc-jobs",
    ],
    keywords:
      "kppsc jobs apply online advertisement fee 1bill roll number slip merit list recommendation kpk",
    evidence:
      "Pilot rewrite 2026-12-13; verified against kppsc.gov.pk/advertisement (Ad 10/2026), Ad 5/2026 PDF general conditions, official examination schedule PDF and interview/merit-list pages (crawled official copies).",
  },
  {
    slug: "bise-peshawar-result",
    diagram: "roll-bise-peshawar",
    path: "/institution/bise-peshawar-result/",
    portal: "kpk",
    name: "BISE Peshawar — Result & Gazette",
    shortName: "BISE Peshawar",
    dept: "Board of Intermediate & Secondary Education, Peshawar",
    category: "boards",
    mode: "B",
    officialUrl: "https://www.bisep.edu.pk",
    officialLabel: "bisep.edu.pk",
    isNew: true,
    indexVerified: true,
    blurb:
      "Check BISE Peshawar results by roll number — Peshawar, Charsadda, Chitral, Khyber and Mohmand.",
    title: "BISE Peshawar Result by Roll Number — MyBillPak",
    description:
      "BISE Peshawar result: check by roll number on bisep.edu.pk. Covers Peshawar, Charsadda, Chitral, Khyber, Mohmand.",
    intro: [
      "The Board of Intermediate & Secondary Education, Peshawar covers Peshawar, Charsadda, Chitral, Khyber and Mohmand districts. Results are published on the board's Results page and checked by roll number.",
      "The SSC Annual-I 2026 result was announced on 4 August 2026. Note: bisep.com.pk is not verified — use bisep.edu.pk only.",
      "Result day for BISE Peshawar means one thing for most families: a roll number, typed quickly into a phone, for a student in Peshawar, Charsadda, Chitral, Khyber or Mohmand. That spread is worth pausing on — this single board serves the provincial capital and its neighbouring districts as well as far-apart Chitral and the merged districts of Khyber and Mohmand, which is why its result traffic is among the heaviest in the province and why the official site can feel slow in the first hours. Patience and the correct address beat refreshing a lookalike page: bisep.edu.pk is the verified home, and the similarly named bisep.com.pk is not verified.",
      "Before you search, take the roll number from the roll number slip itself, not from a class list, a school notice or a screenshot someone forwarded — a single transposed digit either fails or, worse, shows another student's result and causes a needless panic. The SSC Annual-I 2026 result, announced on 4 August 2026, followed the same pattern as other sessions: publication on the board's Results page, checked by roll number. If the site does not respond at peak time, wait and retry on the same official address rather than paying anyone who offers the result through a private message — checking your own result on the board's site is free.",
      "A result on screen is the announcement, not the final document. Keep a screenshot or printout for immediate use — college admissions and family records often ask for the marks straight away — but treat the board's issued documents as the authoritative record when they follow through your school or college. And if your institution falls under Mardan, Swat or another neighbouring board rather than Peshawar, use that board's own page on this portal: each KP board publishes separately, and a Peshawar search will never find a Mardan or Swat roll number.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Islamia_College_04.jpg/960px-Islamia_College_04.jpg",
      alt: "Islamia College, Peshawar",
      caption: "Islamia College, Peshawar — BISE Peshawar serves Peshawar, Charsadda, Chitral, Khyber and Mohmand. Photo: Saadkhan12345 / Wikimedia Commons, CC0.",
      width: 900,
      height: 353,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Open the board's website at bisep.edu.pk.",
      "Go to the Results page.",
      "Enter your BISE Peshawar roll number and submit to see your result.",
    ],
    stepsUr: [
      "Board ki website bisep.edu.pk kholein.",
      "Results page par jayein.",
      "Apna BISE Peshawar roll number darj karein aur submit karein — natija nazar aaye ga.",
    ],
    inputs: ["Roll number"],
    warnings: [
      "bisep.com.pk is NOT verified — use bisep.edu.pk only.",
    ],
    faqs: [
      {
        q: "How do I check my BISE Peshawar result?",
        a: "On bisep.edu.pk: go to the Results page and enter your roll number.",
      },
      {
        q: "Which districts does BISE Peshawar cover?",
        a: "Peshawar, Charsadda, Chitral, Khyber and Mohmand.",
      },
      {
        q: "When was the SSC Annual-I 2026 result announced?",
        a: "4 August 2026.",
      },
      {
        q: "Is bisep.com.pk the board's website?",
        a: "No — bisep.com.pk is not verified. Use bisep.edu.pk only.",
      },
      {
        q: "What if my BISE Peshawar roll number shows no result?",
        a: "Re-check the roll number against your roll number slip, and confirm you are on bisep.edu.pk.",
      },
    ],
    related: ["bise-mardan-result", "bise-swat-result", "kppsc-jobs"],
    keywords: "BISE Peshawar result roll number SSC HSSC",
    evidence: `${EVIDENCE}, K13 BISE Peshawar row (INDEX)`,
  },
  {
    slug: "bise-abbottabad-result",
    diagram: "roll-bise-abbottabad",
    path: "/institution/bise-abbottabad-result/",
    portal: "kpk",
    name: "BISE Abbottabad — Result & e-DMC",
    shortName: "BISE Abbottabad",
    dept: "Board of Intermediate & Secondary Education, Abbottabad",
    category: "boards",
    mode: "B",
    officialUrl: "https://www.biseatd.edu.pk",
    officialLabel: "biseatd.edu.pk",
    isNew: true,
    indexVerified: true,
    blurb:
      "Check BISE Abbottabad results by roll number, with e-DMC — Abbottabad, Haripur, Mansehra, Battagram, Torghar, Kohistan.",
    title: "BISE Abbottabad Result by Roll Number — MyBillPak",
    description:
      "BISE Abbottabad result: check by roll number on biseatd.edu.pk, with e-DMC. Covers Abbottabad, Haripur, Mansehra, Battagram, Torghar, Kohistan.",
    intro: [
      "The Board of Intermediate & Secondary Education, Abbottabad covers Abbottabad, Haripur, Mansehra, Battagram, Torghar and Kohistan. Results are checked by roll number on biseatd.edu.pk, and an electronic DMC (e-DMC) is available.",
      "For students across Hazara, BISE Abbottabad is the board that matters: Abbottabad, Haripur and Mansehra in the settled belt, and Battagram, Torghar and Kohistan further into the mountains. That geography shapes result day — many candidates check from home on a phone rather than travelling to a school or an internet café, which makes the roll-number search on biseatd.edu.pk, and the electronic DMC that comes with it, more than a convenience. The e-DMC gives you a document-shaped record of the result straight away, useful when a college asks for marks before the printed certificate reaches you.",
      "The search itself asks for one thing only: the roll number. That simplicity cuts both ways, because a mistyped digit is the whole difference between your result, no result, and somebody else's marks. Read the number off the roll number slip digit by digit, and if the first attempt shows nothing, re-check the slip before assuming the result is missing — on a busy result morning the site may also simply need a few minutes and a second try. There is no fee for checking, and no agent or page that asks for payment to reveal a BISE Abbottabad result is acting for the board.",
      "Once the result is on screen, save the e-DMC rather than relying on memory or a relative's screenshot; admissions, scholarship forms and family records all tend to ask for the same numbers again within weeks. Students whose schools sit in a neighbouring board's territory — Peshawar or Mardan side, for example — will not find their roll numbers here, because each KP board publishes only its own candidates. The related board pages on this portal route you to the right one, and the KPPSC page is there for the next step many intermediate graduates take: applying for provincial government posts.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Abbottabad_Board.jpg/960px-Abbottabad_Board.jpg",
      alt: "The BISE Abbottabad board building",
      caption: "The Board of Intermediate & Secondary Education, Abbottabad — results and e-DMC are checked by roll number. Photo: IamAnisurrahman / Wikimedia Commons, CC BY-SA 4.0.",
      width: 900,
      height: 675,
      variant: "card",
      after: 1,
    },
    stepsEn: [
      "Open the board's website at biseatd.edu.pk.",
      "Go to the Results page.",
      "Enter your roll number and submit to see your result and e-DMC.",
    ],
    stepsUr: [
      "Board ki website biseatd.edu.pk kholein.",
      "Results page par jayein.",
      "Apna roll number darj karein aur submit karein — natija aur e-DMC nazar aayein ge.",
    ],
    inputs: ["Roll number"],
    warnings: [
    ],
    faqs: [
      {
        q: "How do I check my BISE Abbottabad result?",
        a: "On biseatd.edu.pk: go to the Results page and enter your roll number.",
      },
      {
        q: "Which districts does BISE Abbottabad cover?",
        a: "Abbottabad, Haripur, Mansehra, Battagram, Torghar and Kohistan.",
      },
      {
        q: "Can I get an e-DMC?",
        a: "Yes — an electronic DMC is available on the board's site.",
      },
      {
        q: "What do I need to check my BISE Abbottabad result?",
        a: "Your BISE Abbottabad roll number only.",
      },
      {
        q: "What if my BISE Abbottabad roll number shows no result?",
        a: "Re-check the roll number against your roll number slip, and confirm you are on biseatd.edu.pk.",
      },
    ],
    related: ["bise-peshawar-result", "bise-mardan-result", "kppsc-jobs"],
    keywords: "BISE Abbottabad result roll number e-DMC SSC HSSC",
    evidence: `${EVIDENCE}, K14 BISE Abbottabad row (INDEX)`,
  },
  {
    slug: "bise-mardan-result",
    diagram: "roll-bise-mardan",
    path: "/institution/bise-mardan-result/",
    portal: "kpk",
    name: "BISE Mardan — Result",
    shortName: "BISE Mardan",
    dept: "Board of Intermediate & Secondary Education, Mardan",
    category: "boards",
    mode: "B",
    officialUrl: "https://www.bisemdn.edu.pk",
    officialLabel: "bisemdn.edu.pk",
    isNew: true,
    indexVerified: true,
    blurb:
      "Check BISE Mardan results by roll number — Mardan, Nowshera and Swabi.",
    title: "BISE Mardan Result by Roll Number — MyBillPak",
    description:
      "BISE Mardan result: check by roll number on bisemdn.edu.pk. Covers Mardan, Nowshera, Swabi.",
    intro: [
      "The Board of Intermediate & Secondary Education, Mardan covers Mardan, Nowshera and Swabi. Results are checked by roll number on the board's website (a separate results site shows the current exam).",
      "Note: bisemardan.edu.pk is not verified — use bisemdn.edu.pk only.",
      "BISE Mardan covers a compact, densely populated corner of the province — Mardan, Nowshera and Swabi — so its result announcements are felt in a great many households at once. Candidates here check by roll number on bisemdn.edu.pk, where a separate results site carries the current examination. That arrangement is worth knowing before result morning: if the main site looks quiet, follow the result link for the current exam rather than concluding the result has not been published, and be wary of the unverified bisemardan.edu.pk address that circulates in copied announcements.",
      "As with every KP board, the roll number slip is the source of truth. Numbers copied from a friend's message, a school list or last year's documents invite exactly the errors that make a result appear missing — or attach a stranger's marks to your name for an anxious hour. Type the number as printed, submit once, and give the page time at peak load instead of hammering refresh. Checking is free on the board's own site; anyone charging to \"send\" a BISE Mardan result is selling something the board already publishes.",
      "Save what you see. A screenshot or printout of the result serves for immediate admission queries, while the board's formal documents follow through your institution as the lasting record. If your school is actually registered with Peshawar, Swat or another board — common for families who moved between districts — search that board's page on this portal instead, since roll numbers only exist in the system of the board that issued them. And for students finishing intermediate with an eye on government employment, the KPPSC page on this portal explains the provincial application route.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Guides_Memorial%2C_Mardan_-_panoramio_%288%29.jpg/960px-Guides_Memorial%2C_Mardan_-_panoramio_%288%29.jpg",
      alt: "The Guides Memorial in Mardan",
      caption: "The Guides Memorial, Mardan — BISE Mardan covers Mardan, Nowshera and Swabi. Photo: GhazanfarAliKhan / Wikimedia Commons, CC BY 3.0.",
      width: 900,
      height: 675,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "Open the board's website at bisemdn.edu.pk.",
      "Use the result link on the board's website for the current exam.",
      "Enter your BISE Mardan roll number and submit to see your result.",
    ],
    stepsUr: [
      "Board ki website bisemdn.edu.pk kholein.",
      "Maujooda exam ke liye board ki website par result link istemal karein.",
      "Apna BISE Mardan roll number darj karein aur submit karein — natija nazar aaye ga.",
    ],
    inputs: ["Roll number"],
    warnings: [
      "bisemardan.edu.pk is NOT verified — use bisemdn.edu.pk only.",
    ],
    faqs: [
      {
        q: "How do I check my BISE Mardan result?",
        a: "On bisemdn.edu.pk: use the result link for the current exam and enter your roll number.",
      },
      {
        q: "Which districts does BISE Mardan cover?",
        a: "Mardan, Nowshera and Swabi.",
      },
      {
        q: "Is bisemardan.edu.pk the board's website?",
        a: "No — bisemardan.edu.pk is not verified. Use bisemdn.edu.pk only.",
      },
      {
        q: "What do I need to check my BISE Mardan result?",
        a: "Your BISE Mardan roll number only.",
      },
      {
        q: "What if my BISE Mardan roll number shows no result?",
        a: "Re-check the roll number against your roll number slip, and confirm you are on bisemdn.edu.pk.",
      },
    ],
    related: ["bise-peshawar-result", "bise-swat-result", "kppsc-jobs"],
    keywords: "BISE Mardan result roll number SSC HSSC",
    evidence: `${EVIDENCE}, K15 BISE Mardan row (INDEX)`,
  },
  {
    slug: "bise-swat-result",
    diagram: "roll-bise-swat",
    path: "/institution/bise-swat-result/",
    portal: "kpk",
    name: "BISE Swat — Result",
    shortName: "BISE Swat",
    dept: "Board of Intermediate & Secondary Education, Swat",
    category: "boards",
    mode: "B",
    officialUrl: "https://www.bisess.edu.pk",
    officialLabel: "bisess.edu.pk",
    isNew: true,
    indexVerified: true,
    blurb:
      "Check BISE Swat results by roll number — Swat, Shangla and Buner.",
    title: "BISE Swat Result by Roll Number — MyBillPak",
    description:
      "BISE Swat result: check by roll number, class, exam and year on bisess.edu.pk. Covers Swat, Shangla, Buner.",
    intro: [
      "The Board of Intermediate & Secondary Education, Swat covers Swat, Shangla and Buner. Results are checked by roll number, with the class, exam and year, on bisess.edu.pk.",
      "Note: bisesswat.edu.pk is not verified — use bisess.edu.pk only. No SMS result service is claimed here: the SMS code reported for this board rests on thin evidence and is omitted.",
      "Swat, Shangla and Buner make up BISE Swat's territory — three mountain districts whose students often check results far from the board office, on whatever connection is available at home. The board's search at bisess.edu.pk asks for a little more than most: roll number together with class, exam and year. That extra detail is a safeguard as much as a step, because it pins the search to one examination; choosing the wrong class or year is the usual reason a correct roll number returns nothing, so match those fields to the slip before concluding anything is wrong.",
      "Two cautions are specific to this board. The verified address is bisess.edu.pk — the similar bisesswat.edu.pk is not verified, however official a forwarded announcement makes it look. And no SMS result code is published on this page: a code reported for this board rests on thin evidence, so it is omitted rather than repeated. If a message or page offers your BISE Swat result by SMS or for a fee, treat it as unverified and go back to the board's own Results page, where checking costs nothing.",
      "When the result appears, keep a copy — screenshot or print — for admission and scholarship paperwork that tends to arrive quickly after intermediate results. The formal documents issued through your school or college remain the authoritative record. Students from neighbouring Malakand or Peshawar board areas will not be found in this system; each board publishes only its own candidates, and the related pages on this portal lead to the right search. For graduates looking beyond admission, the KPPSC page covers applying for Khyber Pakhtunkhwa government posts.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Beautiful_Mingora%2C_Swat_Valley.jpg/960px-Beautiful_Mingora%2C_Swat_Valley.jpg",
      alt: "Mingora in the Swat valley",
      caption: "Mingora, in the Swat valley — BISE Swat covers Swat, Shangla and Buner. Photo: Usman Sharif / Wikimedia Commons, CC BY-SA 3.0.",
      width: 900,
      height: 600,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Open the board's website at bisess.edu.pk.",
      "Go to the Results page.",
      "Enter your roll number with the class, exam and year, and submit to see your result.",
    ],
    stepsUr: [
      "Board ki website bisess.edu.pk kholein.",
      "Results page par jayein.",
      "Apna roll number class, exam aur saal ke saath darj karein aur submit karein — natija nazar aaye ga.",
    ],
    inputs: ["Roll number, class, exam and year"],
    warnings: [
      "bisesswat.edu.pk is NOT verified — use bisess.edu.pk only.",
      "No SMS result code is published on this page — any SMS code circulating for this board rests on thin evidence and is omitted.",
    ],
    faqs: [
      {
        q: "How do I check my BISE Swat result?",
        a: "On bisess.edu.pk: go to the Results page and enter your roll number with the class, exam and year.",
      },
      {
        q: "Which districts does BISE Swat cover?",
        a: "Swat, Shangla and Buner.",
      },
      {
        q: "Is bisesswat.edu.pk the board's website?",
        a: "No — bisesswat.edu.pk is not verified. Use bisess.edu.pk only.",
      },
      {
        q: "What do I need besides my roll number?",
        a: "The class, exam and year.",
      },
      {
        q: "What if my BISE Swat roll number shows no result?",
        a: "Re-check the roll number against your roll number slip, and confirm you are on bisess.edu.pk.",
      },
    ],
    related: ["bise-malakand-result", "bise-peshawar-result", "kppsc-jobs"],
    keywords: "BISE Swat result roll number SSC HSSC",
    evidence: `${EVIDENCE}, K16 BISE Swat row (INDEX)`,
  },
  {
    slug: "bise-bannu-result",
    diagram: "roll-bise-bannu",
    path: "/institution/bise-bannu-result/",
    portal: "kpk",
    name: "BISE Bannu — Result & DMC",
    shortName: "BISE Bannu",
    dept: "Board of Intermediate & Secondary Education, Bannu",
    category: "boards",
    mode: "B",
    officialUrl: "https://www.biseb.edu.pk",
    officialLabel: "biseb.edu.pk",
    isNew: true,
    indexVerified: true,
    blurb:
      "Check BISE Bannu results by roll number — or by name and father's name — Bannu, Lakki Marwat, North Waziristan.",
    title: "BISE Bannu Result by Roll Number — MyBillPak",
    description:
      "BISE Bannu result: check by roll number, or by name + father's name, on biseb.edu.pk. Covers Bannu, Lakki Marwat, North Waziristan.",
    intro: [
      "The Board of Intermediate & Secondary Education, Bannu covers Bannu, Lakki Marwat and North Waziristan. Results are checked by roll number — or by name and father's name — on biseb.edu.pk, and an online DMC search is available.",
      "BISE Bannu serves Bannu, Lakki Marwat and North Waziristan, and its result search at biseb.edu.pk has one feature families here genuinely use: if the roll number slip is lost or the number was never noted down, the result can also be found by name and father's name. On result day, when a slip may be at school, at a relative's house, or simply mislaid in the excitement, that second route turns a dead end into a search. An online DMC search is available on the same site, giving a document-style record once the result is found.",
      "Whichever route you use, accuracy decides what you see. With a roll number, copy it from the slip digit by digit; with the name search, spell the student's name and father's name as they were registered with the board, since a different spelling can hide the record. If nothing appears, re-check those details and give the site a little time under result-day load before assuming a problem with the result itself. Checking on the board's own site is free — no one needs to be paid to reveal a BISE Bannu result.",
      "Keep the DMC or a screenshot once you have it: college admissions and other paperwork repeatedly ask for the same marks in the weeks after results. The board's issued documents, received through your institution, remain the formal record behind the screen version. Candidates from Kohat or DI Khan board areas belong to those boards' systems, not this one, and the related pages on this portal point to each. For intermediate graduates thinking about provincial government jobs, the KPPSC page explains how applications work.",
    ],
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/b/bb/Bannu%2C_Pakistan.jpg",
      alt: "A street in Bannu",
      caption: "Bannu — its board covers Bannu, Lakki Marwat and North Waziristan, with a name search if the roll number is lost. Photo: Omer Wazir from Tucson, AZ, USA / Wikimedia Commons, CC BY-SA 2.0.",
      width: 900,
      height: 600,
      variant: "card",
      after: 2,
    },
    stepsEn: [
      "Open the board's website at biseb.edu.pk.",
      "Go to the Results page.",
      "Enter your roll number — or your name and father's name — and submit to see your result and DMC.",
    ],
    stepsUr: [
      "Board ki website biseb.edu.pk kholein.",
      "Results page par jayein.",
      "Apna roll number — ya naam aur walid ka naam — darj karein aur submit karein — natija aur DMC nazar aayein ge.",
    ],
    inputs: ["Roll number, or name and father's name"],
    warnings: [
    ],
    faqs: [
      {
        q: "How do I check my BISE Bannu result?",
        a: "On biseb.edu.pk: go to the Results page and enter your roll number — or your name and father's name.",
      },
      {
        q: "Which districts does BISE Bannu cover?",
        a: "Bannu, Lakki Marwat and North Waziristan.",
      },
      {
        q: "Can I get a DMC online?",
        a: "Yes — an online DMC search is available on the board's site.",
      },
      {
        q: "What if I don't know my roll number?",
        a: "You can search by your name and father's name instead.",
      },
      {
        q: "What if my BISE Bannu roll number shows no result?",
        a: "Re-check the roll number against your roll number slip, and confirm you are on biseb.edu.pk.",
      },
    ],
    related: ["bise-kohat-result", "bise-di-khan-result", "kppsc-jobs"],
    keywords: "BISE Bannu result roll number DMC SSC HSSC",
    evidence: `${EVIDENCE}, K17 BISE Bannu row (INDEX)`,
  },
  {
    slug: "bise-kohat-result",
    diagram: "roll-bise-kohat",
    path: "/institution/bise-kohat-result/",
    portal: "kpk",
    name: "BISE Kohat — Result",
    shortName: "BISE Kohat",
    dept: "Board of Intermediate & Secondary Education, Kohat",
    category: "boards",
    mode: "B",
    officialUrl: "https://www.bisekt.edu.pk",
    officialLabel: "bisekt.edu.pk",
    isNew: true,
    indexVerified: true,
    blurb:
      "Check BISE Kohat results by roll number and captcha — Kohat, Karak, Hangu, Orakzai, Kurram.",
    title: "BISE Kohat Result by Roll Number — MyBillPak",
    description:
      "BISE Kohat result: check by roll number + captcha on bisekt.edu.pk. Covers Kohat, Karak, Hangu, Orakzai, Kurram.",
    intro: [
      "The Board of Intermediate & Secondary Education, Kohat covers Kohat, Karak, Hangu, Orakzai and Kurram. Results are checked by roll number plus a captcha on bisekt.edu.pk.",
      "Kohat, Karak, Hangu, Orakzai and Kurram — BISE Kohat's five districts stretch from the settled Kohat valley into the merged tribal districts, and its result page at bisekt.edu.pk reflects a slightly more guarded approach than some boards: alongside the roll number, you complete a captcha before the result is shown. That small extra step is simply the board protecting its result system from automated abuse, and it is worth expecting so it does not read as an error. If the captcha is rejected, enter the new characters shown and submit again with the same roll number.",
      "The roll number itself should come from the slip, read carefully digit by digit. Most \"result not found\" moments on any board trace back to a transposed number, a number from a previous examination, or a candidate who actually belongs to a neighbouring board — Bannu and Peshawar are the usual neighbours here. Result-day traffic can also slow the page; a short wait and a fresh attempt on the official address serve better than turning to pages that promise the result for a fee, when the board publishes it free.",
      "Once your result is displayed, save a screenshot or printout for the admission and documentation requests that follow results, while remembering the board's formally issued documents are the lasting record. Families who have moved between districts should double-check which board their school is registered with, because a Kohat search cannot find a Bannu or Peshawar candidate. The related board pages on this portal cover those searches, and the KPPSC page is the next stop for graduates aiming at Khyber Pakhtunkhwa government posts. Parents checking on a child's behalf should keep the slip, not just the number, until admissions are settled: the same roll number is asked for again on forms, and having the original document prevents the small transcription errors that cause the most result-day distress.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Kohattanda.jpg/960px-Kohattanda.jpg",
      alt: "Kohat seen from the Tanda mountains",
      caption: "Kohat from the Tanda mountains — BISE Kohat covers Kohat, Karak, Hangu, Orakzai and Kurram. Photo: Aftabbanoori / Wikimedia Commons, CC BY-SA 4.0.",
      width: 900,
      height: 456,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Open the board's website at bisekt.edu.pk.",
      "Go to the Results page.",
      "Enter your roll number, complete the captcha, and submit to see your result.",
    ],
    stepsUr: [
      "Board ki website bisekt.edu.pk kholein.",
      "Results page par jayein.",
      "Apna roll number darj karein, captcha mukammal karein aur submit karein — natija nazar aaye ga.",
    ],
    inputs: ["Roll number and captcha"],
    warnings: [
    ],
    faqs: [
      {
        q: "How do I check my BISE Kohat result?",
        a: "On bisekt.edu.pk: go to the Results page, enter your roll number and complete the captcha.",
      },
      {
        q: "Which districts does BISE Kohat cover?",
        a: "Kohat, Karak, Hangu, Orakzai and Kurram.",
      },
      {
        q: "What do I need to check my BISE Kohat result?",
        a: "Your BISE Kohat roll number, plus the captcha on the page.",
      },
      {
        q: "What if my BISE Kohat roll number shows no result?",
        a: "Re-check the roll number against your roll number slip, and confirm you are on bisekt.edu.pk.",
      },
      {
        q: "Where do I check a different KP board's result instead of Kohat's?",
        a: "On that board's page on the KPK portal — BISE Kohat and the other KP boards each have their own result page.",
      },
    ],
    related: ["bise-bannu-result", "bise-peshawar-result", "kppsc-jobs"],
    keywords: "BISE Kohat result roll number captcha SSC HSSC",
    evidence: `${EVIDENCE}, K18 BISE Kohat row (INDEX)`,
  },
  {
    slug: "bise-malakand-result",
    diagram: "roll-bise-malakand",
    path: "/institution/bise-malakand-result/",
    portal: "kpk",
    name: "BISE Malakand — Result & eDMC",
    shortName: "BISE Malakand",
    dept: "Board of Intermediate & Secondary Education, Malakand",
    category: "boards",
    mode: "B",
    officialUrl: "https://www.bisemalakand.edu.pk",
    officialLabel: "bisemalakand.edu.pk",
    isNew: true,
    indexVerified: true,
    blurb:
      "Check BISE Malakand results by roll number, with eDMC — Malakand, Lower Dir, Upper Dir, Bajaur.",
    title: "BISE Malakand Result by Roll Number — MyBillPak",
    description:
      "BISE Malakand result: check by roll number on bisemalakand.edu.pk, with eDMC. Covers Malakand, Lower Dir, Upper Dir, Bajaur.",
    intro: [
      "The Board of Intermediate & Secondary Education, Malakand covers Malakand, Lower Dir, Upper Dir and Bajaur. Results are checked by roll number on bisemalakand.edu.pk, and the results page also offers eDMC, toppers and re-totalling.",
      "BISE Malakand looks after Malakand, Lower Dir, Upper Dir and Bajaur — a set of districts where many students travel a long way to sit examinations, and where checking the result from home carries real weight. The board's results page at bisemalakand.edu.pk does more than show marks: alongside the roll-number result it offers the eDMC, the toppers list and re-totalling. That combination makes it the page to return to after the first excited look — for the document copy, for seeing where the district's highest marks fell, and for the formal route if a total looks wrong.",
      "The search asks only for the roll number, so the slip is everything: copy the number exactly, and if nothing appears, check the digits before anything else, then allow for result-day slowness and try again on the same official address. Re-totalling, where a student believes marks were added incorrectly, is handled through the board's own facility on the results page rather than through any intermediary — and like the result check itself, looking at your result on the board's site costs nothing, whatever a third-party page may claim.",
      "Save the eDMC once you have it; admissions and scholarship applications ask for these numbers repeatedly, and having the document copy at hand beats searching again under deadline pressure. The board's issued certificate, received through your institution, remains the authoritative record. Candidates registered with Swat or Peshawar boards belong to those systems instead — the related pages on this portal route each search correctly — and intermediate graduates considering provincial government employment will find the application route on the KPPSC page. For Bajaur and Dir families especially, the eDMC also removes a journey: a document copy obtained at home can start an admission application while the printed record is still travelling through the institution, provided the college accepts the electronic copy for initial processing.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/View_from_Top_of_Malakand_Pass.jpg/960px-View_from_Top_of_Malakand_Pass.jpg",
      alt: "The view from the top of the Malakand Pass",
      caption: "From the top of the Malakand Pass — BISE Malakand covers Malakand, Lower Dir, Upper Dir and Bajaur. Photo: Drsaeed90 / Wikimedia Commons, CC BY-SA 4.0.",
      width: 900,
      height: 600,
      variant: "card",
      after: 1,
    },
    stepsEn: [
      "Open the board's website at bisemalakand.edu.pk.",
      "Go to the Results page.",
      "Enter your roll number and submit to see your result and eDMC.",
    ],
    stepsUr: [
      "Board ki website bisemalakand.edu.pk kholein.",
      "Results page par jayein.",
      "Apna roll number darj karein aur submit karein — natija aur eDMC nazar aayein ge.",
    ],
    inputs: ["Roll number"],
    warnings: [
    ],
    faqs: [
      {
        q: "How do I check my BISE Malakand result?",
        a: "On bisemalakand.edu.pk: go to the Results page and enter your roll number.",
      },
      {
        q: "Which districts does BISE Malakand cover?",
        a: "Malakand, Lower Dir, Upper Dir and Bajaur.",
      },
      {
        q: "Can I get an eDMC?",
        a: "Yes — the results page also offers eDMC, toppers and re-totalling.",
      },
      {
        q: "What do I need to check my BISE Malakand result?",
        a: "Your BISE Malakand roll number only.",
      },
      {
        q: "What if my BISE Malakand roll number shows no result?",
        a: "Re-check the roll number against your roll number slip, and confirm you are on bisemalakand.edu.pk.",
      },
    ],
    related: ["bise-swat-result", "bise-peshawar-result", "kppsc-jobs"],
    keywords: "BISE Malakand result roll number eDMC SSC HSSC",
    evidence: `${EVIDENCE}, K19 BISE Malakand row (INDEX)`,
  },
  {
    slug: "bise-di-khan-result",
    diagram: "roll-bise-dikhan",
    path: "/institution/bise-di-khan-result/",
    portal: "kpk",
    name: "BISE DI Khan — Result",
    shortName: "BISE DI Khan",
    dept: "Board of Intermediate & Secondary Education, Dera Ismail Khan",
    category: "boards",
    mode: "B",
    officialUrl: "https://www.bisedik.edu.pk",
    officialLabel: "bisedik.edu.pk",
    isNew: true,
    indexVerified: true,
    blurb:
      "Check BISE DI Khan results by roll number — DI Khan, Tank, Upper and Lower South Waziristan.",
    title: "BISE DI Khan Result by Roll Number — MyBillPak",
    description:
      "BISE DI Khan result: check by roll number on bisedik.edu.pk. Covers DI Khan, Tank, Upper/Lower South Waziristan.",
    intro: [
      "The Board of Intermediate & Secondary Education, Dera Ismail Khan covers Dera Ismail Khan, Tank and Upper and Lower South Waziristan. Results are checked by roll number on the current result page at bisedik.edu.pk.",
      "Dera Ismail Khan, Tank and Upper and Lower South Waziristan form BISE DI Khan's territory — the southernmost board in Khyber Pakhtunkhwa, serving districts where a trip to the board office is a serious journey. That is precisely why the online result matters here: the current result page at bisedik.edu.pk lets a candidate in Tank or Waziristan see the same announcement, at the same moment, as a student in DI Khan city, using nothing but the roll number from the slip. No intermediary, no fee, and no waiting for a list to be pasted up somewhere.",
      "Because the search is roll-number only, the slip deserves care: read the number digit by digit as printed, and if the page returns nothing, re-check the digits and confirm you are on the current result page for the right examination before worrying. Result announcements draw heavy traffic, so a slow page usually means wait a few minutes and retry on the official address — not that the result is missing, and certainly not a reason to pay anyone promising to fetch it privately.",
      "Keep a screenshot or printout of the result for admission paperwork, while treating the board's issued documents, received through your school or college, as the formal record. Students whose institutions fall under Bannu or Kohat boards are published by those boards instead, and the related pages on this portal lead to each search. For those finishing intermediate and looking toward provincial government service, the KPPSC page on this portal explains how to apply. Families in South Waziristan and Tank should note the result needs no visit to DI Khan city to discover: the announcement, the search and the copy you save all happen on the phone in your hand, on the board's own page.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Qureshi_Morr_Dera_Ismail_Khan.jpg/960px-Qureshi_Morr_Dera_Ismail_Khan.jpg",
      alt: "Qureshi Morr in Dera Ismail Khan",
      caption: "Qureshi Morr, Dera Ismail Khan — its board covers DI Khan, Tank and Upper and Lower South Waziristan. Photo: Amirk94391 / Wikimedia Commons, CC BY-SA 4.0.",
      width: 900,
      height: 675,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "Open the board's website at bisedik.edu.pk.",
      "Go to the current result page.",
      "Enter your BISE DI Khan roll number and submit to see your result.",
    ],
    stepsUr: [
      "Board ki website bisedik.edu.pk kholein.",
      "Maujooda result page par jayein.",
      "Apna BISE DI Khan roll number darj karein aur submit karein — natija nazar aaye ga.",
    ],
    inputs: ["Roll number"],
    warnings: [
    ],
    faqs: [
      {
        q: "How do I check my BISE DI Khan result?",
        a: "On bisedik.edu.pk: go to the current result page and enter your roll number.",
      },
      {
        q: "Which districts does BISE DI Khan cover?",
        a: "Dera Ismail Khan, Tank and Upper and Lower South Waziristan.",
      },
      {
        q: "What do I need to check my BISE DI Khan result?",
        a: "Your BISE DI Khan roll number only.",
      },
      {
        q: "What if my BISE DI Khan roll number shows no result?",
        a: "Re-check the roll number against your roll number slip, and confirm you are on bisedik.edu.pk.",
      },
      {
        q: "Where do I check a different KP board's result instead of DI Khan's?",
        a: "On that board's page on the KPK portal — BISE DI Khan and the other KP boards each have their own result page.",
      },
    ],
    related: ["bise-bannu-result", "bise-kohat-result", "kppsc-jobs"],
    keywords: "BISE DI Khan result roll number SSC HSSC",
    evidence: `${EVIDENCE}, K20 BISE Dera Ismail Khan row (INDEX)`,
  },
];

const LIVE_CARDS: HubCard[] = [
  {
    path: "/pesco-bill/",
    name: "PESCO — Electricity Bill",
    shortName: "PESCO",
    dept: "Peshawar Electric Supply Company",
    category: "utilities",
    mode: "A",
    blurb:
      "Check your PESCO duplicate bill live — 14-digit reference number and the official portal's security code.",
    keywords: "PESCO bill Peshawar electricity reference",
  },
  {
    path: "/tesco-bill/",
    name: "TESCO — Electricity Bill",
    shortName: "TESCO",
    dept: "Tribal Areas Electric Supply Company",
    category: "utilities",
    mode: "A",
    blurb:
      "Check your TESCO duplicate bill live — 14-digit reference number and the official portal's security code.",
    keywords: "TESCO bill tribal electricity reference",
  },
  {
    path: "/sngpl-bill/",
    name: "SNGPL — Gas Bill",
    shortName: "SNGPL",
    dept: "Sui Northern Gas Pipelines Limited",
    category: "utilities",
    mode: "B",
    blurb:
      "Check your SNGPL gas bill on the official portal — your consumer number from the bill.",
    keywords: "SNGPL gas bill consumer number Punjab KPK",
  },
];

export function buildHubRecords(): RouteRecord[] {
  const portal = getPortalMeta("kpk");
  const all: HubCard[] = [...INSTITUTIONS, ...V2_INSTITUTIONS, ...LIVE_CARDS];
  const cardsByPath = new Map(all.map((c) => [c.path, c]));
  return [
    buildPortalRecord(portal, all),
    ...[...INSTITUTIONS, ...V2_INSTITUTIONS].map((inst) =>
      buildInstitutionRecord(inst, portal, cardsByPath),
    ),
  ];
}

