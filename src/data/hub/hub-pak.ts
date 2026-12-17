/**
 * Hub data — Pakistan portal (federal & nationwide).
 *
 * Source: ~/workspace/mybill-delivery/hub-verify-pak-punjab-2026-12-10.md
 * (PAK table, 22 institutions; verified 10 Dec 2026). Every URL, step,
 * input, fee, helpline and warning below comes from that file's rows.
 * Nothing was added from assumption. Omitted per the verify-first rule:
 * the NHMP e-challan CHECK page (no public lookup exists — info page
 * only), Pakistan Railways booking deep links (sources disagree — only
 * pakrail.gov.pk is linked), and the Wafaqi Mohtasib complaints
 * subdomain (one guide only — only mohtasib.gov.pk is linked).
 * Content+photo tranche 2026-12-11: every record's intro expanded
 * (facts only from the record + verification reports) and a verified
 * Wikimedia Commons photo added (credited in its caption). Report:
 * ~/workspace/mybill-delivery/thin-2026-12-11/hub-pak.md
 */

import type { RouteRecord } from "../../router/routes";
import {
  buildInstitutionRecord,
  buildPortalRecord,
  getPortalMeta,
  type HubCard,
  type HubInstitution,
} from "./hubTypes";
import { V2_INSTITUTIONS } from "./hub-pak-v2";

const EVIDENCE = "hub-verify-pak-punjab-2026-12-10.md, PAK table";

const INSTITUTIONS: HubInstitution[] = [
  {
    slug: "pta-dirbs-imei-check",
    diagram: "imei-phone",
    path: "/institution/pta-dirbs-imei-check/",
    portal: "pak",
    name: "PTA DIRBS — IMEI Check",
    shortName: "PTA DIRBS",
    dept: "Pakistan Telecommunication Authority",
    category: "services",
    mode: "B",
    officialUrl: "https://dirbs.pta.gov.pk",
    officialLabel: "dirbs.pta.gov.pk",
    isNew: true,
    blurb: "Do a PTA DIRBS IMEI check before you buy or register a phone: what compliant means, how verification works and what to do if a device is non-compliant.",
    title: "PTA DIRBS IMEI Check: Is Your Phone Compliant?",
    description: "Do a PTA DIRBS IMEI check before you buy or register a phone: what compliant means, how verification works and what to do if a device is non-compliant.",
    h1: "PTA DIRBS IMEI Check — How to Verify a Phone Before You Buy",
    ctaLabel: "Verify on the official DIRBS site",
    ctaNote: "Leaving MyBillPak opens PTA's DIRBS site, where device verification and registration guidance is published.",
    hideCtaUrl: true,
    ogImage: "/og-default.png",
    lastUpdated: "2026-12-17",
    dateLabel: "Last updated",
    faqHeading: "PTA DIRBS IMEI check FAQs — compliant status, registration and buying safely",
    quickFacts: [
      { label: "System", value: "DIRBS by PTA" },
      { label: "Full name", value: "Device Identification Registration and Blocking System" },
      { label: "IMEI", value: "15-digit device identity" },
      { label: "Compliant", value: "Valid unique IMEI and type approved" },
      { label: "Launched", value: "1 December 2018 per FBR" },
      { label: "Tax figure", value: "Check the official portal" },
    ],
    intro: [
      "A PTA DIRBS IMEI check tells you whether a phone is compliant for use on Pakistani mobile networks before you buy it or try to register it. DIRBS is PTA's Device Identification, Registration and Blocking System, and the official verification route starts at dirbs.pta.gov.pk. Check every IMEI on the device yourself, because a seller's word or a screenshot is not the system record.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What DIRBS is and why it exists" },
      {
        type: "paragraph",
        text: "PTA describes DIRBS as a system to ensure legal devices are used on mobile networks in Pakistan, improving service quality, protecting network resources, security and intellectual property. The regulations define DIRBS as a system capable of identification, registration and blocking of non-compliant SIM-based mobile devices.",
      },
      {
        type: "paragraph",
        text: "FBR's official DIRBS page says the system identifies non-compliant devices on local networks, automatically registers compliant devices operating on those networks, and eventually blocks non-compliant devices. It records DIRBS as launched with effect from 1 December 2018.",
      },
      {
        type: "paragraph",
        text: "That is why a phone can work on Wi-Fi yet fail with a local SIM. The question DIRBS answers is not whether the handset switches on; it is whether that device identity is allowed on Pakistani mobile networks.",
      },
      { type: "heading", level: 2, text: "IMEI and what compliant really means" },
      {
        type: "paragraph",
        text: "An IMEI is the International Mobile Equipment Identity issued through GSMA, and the regulations state it comprises fifteen digits. A device with more than one SIM slot or an eSIM can have more than one IMEI, so checking only the first number can leave the second slot unverified.",
      },
      {
        type: "paragraph",
        text: "Under the regulations, a compliant mobile device has a valid GSMA IMEI, a unique IMEI, is not on stolen or lost lists, and is type approved or holds the required certificate of compliance to PTA technical standards. Each part matters: a genuine-looking number that is duplicated, reported lost or stolen, or not type approved is not the same as compliant.",
      },
      {
        type: "paragraph",
        text: "When you verify, compare the result with the actual device in your hand. The model and every IMEI should match the phone, its box and its settings. If they do not match, stop and resolve the mismatch before money changes hands.",
      },
      { type: "heading", level: 2, text: "How to verify a device through official channels" },
      {
        type: "paragraph",
        text: "Start at dirbs.pta.gov.pk and follow the device verification guidance published there. The regulations describe a Device Verification System as a web interface and application for stakeholders to verify mobile device status, and FBR's page also directs readers to PTA's Device Verification System for further information.",
      },
      {
        type: "paragraph",
        text: "Roman Urdu mein: phone khareedne se pehle har IMEI khud official system par check karein. Enter each IMEI exactly as shown on the device, one at a time, and keep the result for your record. Do the check in the shop or before paying a private seller, not after you reach home.",
      },
      {
        type: "paragraph",
        text: "No SMS code, USSD code or helpline number is printed on this page because none was confirmed on an official page read today. Check the official portal for the latest verification channels and instructions, and use only PTA addresses rather than lookalike IMEI-check sites that collect device numbers.",
      },
      { type: "heading", level: 2, text: "If the phone is non-compliant or imported" },
      {
        type: "paragraph",
        text: "A non-compliant result is a warning, not a small formality. Under the regulations, non-compliant devices are placed on lists shared with mobile operators for blocking, and devices reported stolen or bearing duplicate or non-standard IMEIs are to be blocked from use in Pakistan. Do not buy such a phone on a promise that it will be fixed later.",
      },
      {
        type: "paragraph",
        text: "For a phone you personally imported or received from abroad, follow the registration procedure on the official DIRBS and FBR pages. FBR lists procedure documents for international passengers and importers, including its customs general order on regularisation of unregistered mobile devices, and duty information. Check the official portal for the latest figure for any duty or tax, the time limit that applies to your case, and the documents required; none of those figures was confirmed on an official page read today.",
      },
      {
        type: "paragraph",
        text: "Keep proof of purchase, travel or import documents and every payment receipt until the device shows as compliant. Re-verify after registration is complete, for every IMEI, before relying on the phone.",
      },
      { type: "heading", level: 2, text: "Mistakes, troubleshooting and limitations" },
      {
        type: "paragraph",
        text: "The commonest buying mistake is checking one IMEI on a dual-SIM phone and assuming the whole device is cleared. The second is trusting a compliant screenshot for a different handset. The third is paying first and checking later, when the seller has no reason to take the phone back.",
      },
      {
        type: "paragraph",
        text: "If verification shows a duplicate, lost or stolen status, do not try to work around it. That status protects the original owner and the network, and a device in that condition is not a bargain at any price. If your own legitimate device shows a wrong status, raise it through official PTA channels with your purchase and identity documents.",
      },
      {
        type: "paragraph",
        text: "This guide cannot check a specific IMEI, quote a tax amount, or register a device for you. Status, duty and registration are decided only by PTA and FBR systems under the procedure in force when you apply.",
      },
      { type: "heading", level: 2, text: "Buying a used or imported phone safely" },
      {
        type: "paragraph",
        text: "Ask the seller to let you verify the device in front of them. Check every IMEI, match the model, and keep the result with the sale receipt. If the seller refuses a check, rushes you, or offers a price that only makes sense if the phone is blocked, walk away.",
      },
      {
        type: "paragraph",
        text: "For an imported phone, price the whole cost before buying: handset, any duty or tax shown by the official system, and the risk that registration may not be possible for that device. A cheap non-compliant phone that cannot use a local SIM is not cheap.",
      },
      {
        type: "paragraph",
        text: "No PTA helpline number was verified on an official page read today, so none is printed here. Use contact details taken only from dirbs.pta.gov.pk or other official PTA pages, and browse the Pakistan portal hub for related federal services.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official sources listed in the SEO spec, read on 17 December 2026. MyBillPak is an independent information site, not a government department; verification channels, duty figures and registration rules change, so confirm the latest position on the official portal before acting.",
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
          { label: "Pakistan portal hub", href: "/pak-portal/" },
          { label: "FBR ATL filer check", href: "/institution/fbr-atl-filer-check/" },
          { label: "SECP company search", href: "/institution/secp-company-search/" },
          { label: "Pakistan Airports Authority", href: "/institution/pakistan-airports-authority/" },
          { label: "National Savings digital account", href: "/institution/national-savings-digital/" },
          { label: "Prize bond draw search", href: "/institution/prize-bond-draw-search/" },
        ],
      },
    ],
    sources: [
      { label: "PTA DIRBS about", href: "https://dirbs.pta.gov.pk" },
      { label: "FBR Mobile Devices Regularization DIRBS", href: "https://www.fbr.gov.pk/mobile-devices/51149/131261" },
      { label: "PTA DIRBS Regulations 2018", href: "https://www.tipp.gov.pk/site/display/151" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "What is a PTA DIRBS IMEI check?", a: "A check of a device IMEI against PTA's DIRBS record to see whether it is compliant for Pakistani networks." },
      { q: "What does DIRBS stand for?", a: "Device Identification, Registration and Blocking System." },
      { q: "How many digits is an IMEI?", a: "Fifteen digits, as stated in the PTA DIRBS regulations." },
      { q: "What does compliant mean?", a: "A valid, unique GSMA IMEI, not on lost or stolen lists, and type approved or holding the required compliance certificate." },
      { q: "Where do I verify a phone?", a: "Start at dirbs.pta.gov.pk and follow PTA's device verification guidance there." },
      { q: "Should I check both IMEIs on a dual-SIM phone?", a: "Yes. Check every IMEI on the device, not only the first." },
      { q: "What if the phone is non-compliant?", a: "Do not buy it on a promise; non-compliant devices can be blocked from local networks." },
      { q: "How much PTA tax will I pay on an imported phone?", a: "Check the official portal for the latest figure for your device; no amount was verified today." },
      { q: "Can a stolen or duplicate-IMEI phone be registered?", a: "Treat that status as a stop sign and do not buy the device." },
      { q: "What is the PTA DIRBS helpline?", a: "No helpline was verified today; use contact details from official PTA pages only." },
    ],
    related: ["fbr-atl-filer-check", "secp-company-search", "pakistan-airports-authority", "national-savings-digital"],
    keywords: "pta approved check, dirbs compliant meaning, imei verification pakistan, register imported phone pta, non-compliant device pakistan, pta dirbs, dirbs pta gov pk, pta dirbs login, pta dirbs registration online, pta dirbs imei check",
    evidence: "Content pack + facts 2026-12-17: mybill-batch-2026-12-17/content/pta-dirbs-imei-check.md, facts/pta-dirbs-imei-check.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
  },
  {
    slug: "pakistan-citizen-portal",
    path: "/institution/pakistan-citizen-portal/",
    portal: "pak",
    name: "Pakistan Citizen Portal — Complaints",
    shortName: "Pakistan Citizen Portal",
    dept: "Prime Minister's Performance Delivery Unit (PMDU)",
    category: "complaints",
    mode: "B",
    officialUrl: "https://citizenportal.gov.pk",
    officialLabel: "citizenportal.gov.pk",
    isNew: true,
    blurb:
      "File complaints and suggestions to federal and provincial departments through the Prime Minister's Citizen Portal — app or web.",
    title: "Pakistan Citizen Portal Complaints — MyBillPak",
    description:
      "File a complaint to any federal or provincial department on the Pakistan Citizen Portal: register with CNIC and mobile OTP, write the complaint and track it.",
    intro: [
      "The Pakistan Citizen Portal is the Prime Minister's Performance Delivery Unit's channel for citizens to file complaints and suggestions against federal and provincial government departments. It works through a mobile app and through the web at web.citizenportal.gov.pk, reached from citizenportal.gov.pk.",
      "This is a complaint and suggestion portal — not a bill check. You register with your CNIC and mobile number, write the complaint with supporting documents, and track it as the department responds.",
      "Citizens reach the Pakistan Citizen Portal after the ordinary route has failed: a department that does not respond, a service stuck without explanation, or a local problem that needs a federal or provincial department to act. Its value is not that it replaces the department, but that the complaint enters a tracked system attached to the Prime Minister's Performance Delivery Unit, with your CNIC-based registration and the department's response recorded against it rather than lost in a phone call.",
      "The quality of the complaint decides much of what happens next. Choose the department that actually owns the problem, describe the issue in plain sequence — what happened, where, and what you have already tried — and attach the documents that prove it, such as a bill copy, receipt or letter. A complaint that a dealing officer can act on without writing back for basics moves faster than a general expression of anger, however justified that anger may be.",
      "Some grievances have a specialist door instead: the Wafaqi Mohtasib for federal maladministration, NEPRA for electricity after the DISCO stage, and OGRA for gas after the company stage.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Prime_Minister_Secretariat_Islamabad.jpg/960px-Prime_Minister_Secretariat_Islamabad.jpg",
      alt: "Prime Minister's Secretariat building in Islamabad at night",
      caption: "The Prime Minister's Secretariat, Islamabad — the Citizen Portal is run by the Prime Minister's Performance Delivery Unit. Photo: Mhtoori, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 601,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Open citizenportal.gov.pk (or the Pakistan Citizen Portal app) and register with your CNIC and mobile number.",
      "Verify your mobile number with the SMS OTP sent to you.",
      "Choose the department your complaint or suggestion is about.",
      "Write the complaint clearly and attach any supporting documents.",
      "Submit it and keep the tracking details to follow the department's response.",
    ],
    stepsUr: [
      "citizenportal.gov.pk kholein (ya Pakistan Citizen Portal app) aur apne CNIC aur mobile number se register karein.",
      "SMS OTP se apna mobile number verify karein.",
      "Woh department muntakhib karein jis se aapki shikayat ya tajweez ka talluq hai.",
      "Shikayat wazeh tor par likhein aur mutaliqa documents attach karein.",
      "Submit karein aur department ke jawab ko track karne ke liye tracking details mehfooz rakhein.",
    ],
    inputs: [
      "CNIC number",
      "Mobile number (verified by SMS OTP)",
      "Complaint text and any supporting documents",
    ],
    warnings: [
      "The Citizen Portal takes complaints and suggestions — it does not check bills or pay any dues.",
      "Only register on citizenportal.gov.pk or the official app. Never share your OTP with anyone who calls claiming to be from the portal.",
    ],
    helpline: "051-9000111",
    faqs: [
      {
        q: "Can I use the Citizen Portal for a provincial department?",
        a: "Yes. The portal covers federal and provincial departments — you choose the department when you file the complaint.",
      },
      {
        q: "What do I need to register on the Pakistan Citizen Portal?",
        a: "Your CNIC and a mobile number you can receive an SMS OTP on. Registration works on the app and on the web at web.citizenportal.gov.pk.",
      },
      {
        q: "Can I attach documents to my complaint?",
        a: "Yes — the portal accepts supporting documents with the complaint text. Attach whatever proves the issue, such as a bill copy, receipt or letter.",
      },
      {
        q: "Is there a fee to file a complaint?",
        a: "No. Filing a complaint or suggestion on the Pakistan Citizen Portal is free.",
      },
      {
        q: "How do I follow up on my complaint?",
        a: "Track it through your portal account with the tracking details issued when you submitted it. The department's response appears there.",
      },
    ],
    related: [
      "wafaqi-mohtasib-complaint",
      "pta-dirbs-imei-check",
      "bisp-8171-eligibility",
    ],
    keywords: "Pakistan Citizen Portal complaint PMDU shikayat citizenportal",
    evidence: `${EVIDENCE}, Pakistan Citizen Portal row`,
  },
  {
    slug: "wafaqi-mohtasib-complaint",
    path: "/institution/wafaqi-mohtasib-complaint/",
    portal: "pak",
    name: "Wafaqi Mohtasib — Online Complaint",
    shortName: "Wafaqi Mohtasib",
    dept: "Office of the Wafaqi Mohtasib (Federal Ombudsman)",
    category: "complaints",
    mode: "B",
    officialUrl: "https://mohtasib.gov.pk",
    officialLabel: "mohtasib.gov.pk",
    isNew: true,
    blurb:
      "Complain free to the Federal Ombudsman about maladministration by a federal agency — no lawyer needed, decision within 60 days.",
    title: "Wafaqi Mohtasib Online Complaint — MyBillPak",
    description:
      "File a free online complaint to the Wafaqi Mohtasib (Federal Ombudsman) about a federal agency: CNIC, mobile OTP and documents — decision within 60 days.",
    intro: [
      "The Wafaqi Mohtasib — the Federal Ombudsman — hears complaints from citizens about maladministration by federal government agencies. Filing a complaint is free, needs no lawyer, and the law sets a 60-day limit for a decision.",
      "Complaints are filed online on mohtasib.gov.pk. You must file within 3 months of the matter, and you will need your CNIC copy, your address and phone number, and any reply the agency already gave you.",
      "The Wafaqi Mohtasib is for the citizen who has already been through the department's own door: the pension file that does not move, the service delayed without reason, the decision that ignores its own rules. It is a federal ombudsman, so its reach is federal agencies, and its strength is that a complaint costs nothing, needs no lawyer, and carries a statutory decision limit rather than an open-ended wait.",
      "Complaint routes on this portal divide by subject. The Pakistan Citizen Portal is the general tracked channel for federal and provincial departments, NEPRA hears electricity complaints after the DISCO stage, and OGRA hears gas complaints after the company stage. The Mohtasib is the maladministration route for federal agencies. MyBillPak does not file or pursue complaints — it explains the official form on mohtasib.gov.pk and the limits that apply to it.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Pak_Secretariat_buildings%2CIslamabad_by_Usman_Ghani.jpg/960px-Pak_Secretariat_buildings%2CIslamabad_by_Usman_Ghani.jpg",
      alt: "Pakistan Secretariat buildings in Islamabad below the Margalla Hills",
      caption: "Pakistan Secretariat buildings, Islamabad. Photo: Usman.pg, CC BY-SA 3.0, via Wikimedia Commons.",
      width: 900,
      height: 600,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "Open the official website mohtasib.gov.pk and go to the online complaint form.",
      "Verify your mobile number or email with the OTP sent to you.",
      "Fill in your details and attach a copy of your CNIC, your address and phone number, and any reply the agency already gave you.",
      "Submit the complaint within 3 months of the matter you are complaining about.",
      "Keep the complaint reference and follow the case as the Mohtasib's office processes it.",
    ],
    stepsUr: [
      "Official website mohtasib.gov.pk kholein aur online complaint form par jayein.",
      "OTP se apna mobile number ya email verify karein.",
      "Apni maloomat darj karein aur CNIC ki copy, pata aur phone number, aur agency ka pehle se mila hua jawab attach karein.",
      "Shikayat us mamle ke 3 mah ke andar submit karein jis ki shikayat kar rahe hain.",
      "Shikayat ka reference mehfooz rakhein aur case ki peervi karein.",
    ],
    inputs: [
      "Mobile number or email (OTP verification)",
      "CNIC copy",
      "Address and phone number",
      "Any reply the agency already gave you",
      "Complaint must be filed within 3 months",
    ],
    warnings: [
      "Filing a complaint with the Wafaqi Mohtasib is free — nobody may charge you for it.",
      "The 60-day decision limit is set by law. The online complaint form is on mohtasib.gov.pk itself — use the form there rather than any forwarded link.",
    ],
    helpline: "1055",
    faqs: [
      {
        q: "What can I complain about to the Wafaqi Mohtasib?",
        a: "Maladministration by a federal government agency — for example a delayed service, a wrong decision, or an official not doing their duty. The complaint must be filed within 3 months of the matter.",
      },
      {
        q: "Do I need a lawyer?",
        a: "No. Complaints to the Wafaqi Mohtasib are free and need no lawyer. You file online with your CNIC and documents.",
      },
      {
        q: "How long does a decision take?",
        a: "The law sets a 60-day statutory limit for a decision on your complaint.",
      },
      {
        q: "What is helpline 1055 for?",
        a: "1055 is the Wafaqi Mohtasib helpline. 1056 is the children's helpline. Both are published by the office itself.",
      },
      {
        q: "Can I complain about a provincial department here?",
        a: "The Wafaqi Mohtasib deals with federal agencies. Provincial departments have their own ombudsman offices — the Pakistan Citizen Portal also routes complaints to provincial departments.",
      },
    ],
    related: [
      "pakistan-citizen-portal",
      "fbr-atl-filer-check",
      "sehat-sahulat-eligibility",
    ],
    keywords: "Wafaqi Mohtasib Federal Ombudsman complaint maladministration 1055",
    evidence: `${EVIDENCE}, Federal Ombudsman row`,
  },
  {
  slug: "fbr-atl-filer-check",
    diagram: "tax-fbr-atl",
  path: "/institution/fbr-atl-filer-check/",
  portal: "pak",
  name: "FBR ATL & IRIS — Filer Status Check",
  shortName: "FBR ATL / IRIS",
  dept: "Federal Board of Revenue",
  category: "tax",
  mode: "B",
  officialUrl: "https://iris.fbr.gov.pk",
  officialLabel: "iris.fbr.gov.pk",
  isNew: true,
  blurb: "Check your FBR Active Taxpayer List (ATL) filer status by CNIC on IRIS or by SMS to 9966, become a filer, and see filer vs non-filer rates.",
  title: "FBR ATL Filer Check by CNIC & IRIS Guide | MyBillPak",
  description: "Check FBR Active Taxpayer List status free by CNIC on IRIS or SMS ATL to 9966. Become a filer, late-filer surcharge, Form ATL-U and 2026-27 rates explained.",
  h1: "FBR ATL Filer Status Check by CNIC — IRIS, SMS 9966 & How to Become a Filer",
  ctaLabel: "Check ATL status on FBR IRIS",
  ctaNote: "You are leaving MyBillPak and opening the Federal Board of Revenue's own IRIS portal in a new tab. The ATL check is free and needs no login.",
  hideCtaUrl: true,
  ogImage: "/og-tax-business.png",
  lastUpdated: "2026-12-13",
  dateLabel: "Last updated",
  faqHeading: "FBR filer and ATL questions, answered",
  quickFacts: [
    {
      label: "Check online",
      value: "iris.fbr.gov.pk — Online Verifications, CNIC/NTN, no login"
    },
    {
      label: "Check by SMS",
      value: "Type ATL, a space, then your 13-digit CNIC — send to 9966"
    },
    {
      label: "ATL updates",
      value: "Daily since October 2024; on-time filing lists you immediately"
    },
    {
      label: "Late-filer surcharge",
      value: "Rs 25,000 individual (Finance Act 2026) or Form ATL-U undertaking"
    },
    {
      label: "Registration",
      value: "IRIS online for individuals; your CNIC is your registration number"
    },
    {
      label: "Helpline",
      value: "051-111-772-772 · helpline@fbr.gov.pk"
    }
  ],
  intro: [
    "Your name on the Federal Board of Revenue's Active Taxpayer List — the ATL — is what makes you a \"filer\" in Pakistan, and it decides the withholding tax rate you pay on bank profit, property, vehicles and cash withdrawals. You can check your status free in under a minute, online on IRIS with your CNIC or by SMS to 9966. This guide covers the check, how to become a filer through IRIS, the current filer vs non-filer rates, and the new late-filer surcharge and Form ATL-U undertaking."
  ],
  sections: [
    {
      type: "heading",
      level: 2,
      text: "FBR ATL filer status check by CNIC"
    },
    {
      type: "paragraph",
      text: "There are two quick ways to check, and neither needs a login or a fee. Online: open iris.fbr.gov.pk, go to Online Verifications, choose the Active Taxpayer List check, and enter your 13-digit CNIC (or NTN) with the captcha. The result confirms whether you are on the list. The same panel also offers NTN/STRN verification and Taxpayer Profile Inquiry."
    },
    {
      type: "list",
      items: [
        "By SMS: type ATL, a space, then your 13-digit CNIC without dashes, and send it to 9966.",
        "For an association of persons or a company, type ATL, a space, then the 7-digit NTN, and send to 9966.",
        "For AJ&K, the format is AJKATL followed by the CNIC (or 11-digit NTN), sent to 9966."
      ]
    },
    {
      type: "paragraph",
      text: "Timing explains most surprising results. Since an October 2024 rule change the ATL is updated daily rather than weekly, and a return filed by the due date (or any extended date) puts you on the list immediately. So if you filed on time and still do not appear, check that the return was actually submitted — not left in draft — and filed against the correct CNIC, then re-check. A status from last year proves nothing about this year's list: the ATL follows the latest tax year's return."
    },
    {
      type: "heading",
      level: 2,
      text: "Become a filer — IRIS registration and return filing"
    },
    {
      type: "paragraph",
      text: "Registering alone does not make you a filer; filing a return does. Online registration on IRIS is available to individuals — associations of persons and companies register through a tax office. Before you start, you need a mobile SIM registered against your own CNIC and a personal email address, because verification codes go to both. For an individual, the 13-digit CNIC itself becomes the NTN or registration number used to log in to IRIS."
    },
    {
      type: "list",
      items: [
        "Open iris.fbr.gov.pk and choose the registration option for an unregistered person.",
        "Enter your CNIC, mobile number and email, and complete the verification codes sent to them.",
        "Set your password and complete your taxpayer profile — address, occupation and bank details where asked.",
        "File the income tax return (and wealth statement where required) for the latest tax year, and submit it — a saved draft does not count.",
        "Re-check your ATL status by CNIC or SMS 9966 to confirm your name is on the list."
      ],
      ordered: true
    },
    {
      type: "paragraph",
      text: "If you already have an NTN from the old system but no IRIS login, use the e-enrollment option for registered persons instead of registering again — a duplicate registration creates a mess that only a tax office can untangle. For Tax Year 2026, FBR Circular No. 3 of 2026-27 extended the filing deadline to 15 October 2026 — check the official FBR website for any further extension; a return filed after the due or extended date is a late return, with the consequences in the surcharge section below."
    },
    {
      type: "heading",
      level: 2,
      text: "Filer vs non-filer tax rates (Tax Year 2027)"
    },
    {
      type: "paragraph",
      text: "The practical difference is withholding tax. As a rule, a person not on the ATL pays double the filer rate on most withholding, and far more on property. The headline rates on FBR's withholding tax rate card for Tax Year 2027 (updated to 30 June 2026 under the Finance Act 2026) are:"
    },
    {
      type: "table",
      headers: [
        "Transaction",
        "On ATL (filer)",
        "Not on ATL (non-filer)"
      ],
      rows: [
        [
          "Profit on bank deposits (s.151)",
          "20%",
          "40%"
        ],
        [
          "Dividends (s.150)",
          "15%",
          "30%"
        ],
        [
          "Buying property (s.236K)",
          "1.25% flat",
          "10.5% to 18.5% by value"
        ],
        [
          "Selling property (s.236C)",
          "2.75% flat",
          "11.5% flat"
        ],
        [
          "Cash withdrawal over Rs 50,000/day (s.231AB)",
          "Nil",
          "0.8%"
        ]
      ]
    },
    {
      type: "paragraph",
      text: "The Finance Act 2026 also abolished the separate, higher \"late filer\" property rates: on the transaction date you are either on the ATL (filer rate) or not (non-filer rate). Confirm the current FBR rate card before a large transaction."
    },
    {
      type: "heading",
      level: 2,
      text: "ATL surcharge and late filer status — including Form ATL-U"
    },
    {
      type: "paragraph",
      text: "Filing late does not by itself put you on the ATL. Under section 182A of the Income Tax Ordinance, a person who files after the due date is included in the list only on paying a surcharge — and the Finance Act 2026 raised it sharply (Income Tax Ordinance as amended up to 30 June 2026):"
    },
    {
      type: "table",
      headers: [
        "Person",
        "Surcharge for ATL inclusion"
      ],
      rows: [
        [
          "Individual",
          "Rs 25,000"
        ],
        [
          "Association of persons",
          "Rs 50,000"
        ],
        [
          "Company",
          "Rs 100,000"
        ]
      ]
    },
    {
      type: "paragraph",
      text: "Individuals now have an alternative. Since 10 November 2026, an individual who has filed the latest tax year's return late can furnish Form ATL-U through IRIS — an undertaking not to purchase or acquire any property, or any beneficial interest in property, for six months from the date of the IRIS acknowledgement — and be included in the ATL without paying the surcharge. Breach the undertaking and the benefit is withdrawn, leaving the surcharge route. Companies and AOPs have no undertaking option. Note that the surcharge (or undertaking) deals only with ATL inclusion; any penalty for late filing under section 182 is a separate matter."
    },
    {
      type: "callout",
      tone: "warning",
      text: "Old guides still quote the Rs 1,000 individual surcharge. That amount ended on 30 June 2026 — anyone collecting Rs 1,000 from you today to \"restore filer status\" is not FBR."
    },
    {
      type: "heading",
      level: 2,
      text: "IRIS password and profile correction"
    },
    {
      type: "list",
      items: [
        "Forgot password: click Forgot Password on the IRIS login screen and enter the required details; codes are sent to your registered email and mobile number, after which you can set a new password.",
        "Changed password while logged in: use Change Password at the top right of IRIS.",
        "No access to the registered mobile or email: use the account recovery route on IRIS to update the mobile number registered against your CNIC, or visit your nearest tax office — FBR does not update contact details without verifying the taxpayer.",
        "Wrong particulars in your registration (name, address, business details): file a modification form of registration in IRIS. The Commissioner examines it and grants or refuses the change; a representation against a refusal can be filed within thirty days."
      ]
    },
    {
      type: "paragraph",
      text: "Never share your IRIS password or verification codes with anyone — including someone claiming to be from FBR. The ATL check itself never asks for a password or a payment."
    },
    {
      type: "heading",
      level: 2,
      text: "Federal vs provincial tax — FBR, PRA, SRB, KPRA and BRA"
    },
    {
      type: "paragraph",
      text: "FBR is the federal authority: income tax, the ATL and IRIS, and sales tax on goods. Sales tax on services belongs to the provinces, each with its own authority, registration and return — being on FBR's ATL does not register you for provincial services tax, and a provincial registration does not make you an income-tax filer. If you provide services, check the authority for the province where the service is provided:"
    },
    {
      type: "links",
      items: [
        {
          label: "PRA — Punjab Revenue Authority sales tax e-filing",
          href: "/institution/pra-sales-tax-efiling/"
        },
        {
          label: "SRB — Sindh Revenue Board sales tax e-filing",
          href: "/institution/srb-sindh-sales-tax-efiling/"
        },
        {
          label: "KPRA — KP Revenue Authority sales tax e-filing",
          href: "/institution/kpra-sales-tax-efiling/"
        },
        {
          label: "BRA — Balochistan Revenue Authority sales tax",
          href: "/institution/bra-balochistan-sales-tax/"
        }
      ]
    },
    {
      type: "heading",
      level: 2,
      text: "FBR helpline, tax office route and fraud warnings"
    },
    {
      type: "paragraph",
      text: "The FBR helpline is 051-111-772-772 (Monday to Friday, 8:00 a.m. to 11:30 p.m.), with an exclusive line for women on 051-9107025 during office hours, and email at helpline@fbr.gov.pk. For registration problems the helpline cannot fix — a duplicate NTN, a profile locked to someone else's mobile, an AOP or company registration — the route is your Regional Tax Office facilitation counter with your original CNIC."
    },
    {
      type: "list",
      items: [
        "Use only fbr.gov.pk and iris.fbr.gov.pk. Fake FBR sites and social-media pages ask for payments or passwords; the real ATL check is free.",
        "FBR does not restore filer status through Easypaisa or JazzCash transfers to a personal number. Surcharge payment goes through the official PSID system.",
        "If a bank or registrar still charges the non-filer rate after you appear on the ATL, show the dated check result and ask them to re-verify before processing."
      ]
    }
  ],
  afterFaq: [
    {
      type: "heading",
      level: 2,
      text: "More federal tax and business services"
    },
    {
      type: "richParagraph",
      segments: [
        {
          text: "Browse federal services on the "
        },
        {
          label: "Pakistan Portal hub",
          href: "/pak-portal/"
        },
        {
          text: ", including company verification and instant payments:"
        }
      ]
    },
    {
      type: "links",
      items: [
        {
          label: "SECP company name search — verify a registered company",
          href: "/institution/secp-company-search/"
        },
        {
          label: "RAAST instant payments (State Bank of Pakistan)",
          href: "/institution/raast-sbp/"
        }
      ]
    }
  ],
  sources: [
    {
      label: "FBR — Check Active Taxpayer Status (SMS 9966)",
      href: "https://www.fbr.gov.pk/categ/check-active-taxpayer-status/51147/30859/71169"
    },
    {
      label: "FBR IRIS portal",
      href: "https://iris.fbr.gov.pk"
    },
    {
      label: "FBR — Register for Income Tax",
      href: "https://fbr.gov.pk/categ/register-income-tax/51147/30846/%2071150"
    },
    {
      label: "FBR Circular No. 02 of 2026-27 (Finance Act 2026, s.182A)",
      href: "https://www.fbr.gov.pk/Downloads/?id=90590&Type=Docs"
    },
    {
      label: "FBR Withholding Tax Rates Card TY2027 (Finance Act 2026)",
      href: "https://download1.fbr.gov.pk/Docs/202681113864992WithholdingTaxRatesCard2027.pdf"
    },
    {
      label: "FBR Circular No. 3 of 2026-27 (TY2026 deadline to 15 Oct 2026)",
      href: "https://download1.fbr.gov.pk/Docs/2026930229176620Extension.pdf"
    },
    {
      label: "Income Tax Ordinance 2001 (amended to 30 Jun 2026, s.182A)",
      href: "https://download1.fbr.gov.pk/Docs/2026724177725705IncomeTaxOrdinanace2001.pdf"
    },
    {
      label: "FBR contact and helpline",
      href: "https://fbr.gov.pk/contact-us/142252/173964"
    }
  ],
  stepsEn: [],
  stepsUr: [],
  inputs: [],
  warnings: [],
  helpline: "051-111-772-772",
  faqs: [
    {
      q: "How do I check if I am a filer?",
      a: "Online: open iris.fbr.gov.pk, go to Online Verifications, choose the ATL check and enter your 13-digit CNIC with the captcha — no login needed. By phone: SMS ATL, a space, then your CNIC without dashes to 9966."
    },
    {
      q: "Does registering on IRIS make me a filer?",
      a: "No. Registration gives you an NTN or registration number and an IRIS login. You become a filer only when you file an income tax return and your name appears on the Active Taxpayer List."
    },
    {
      q: "How often is the Active Taxpayer List updated?",
      a: "Daily, since an October 2024 rule change replaced weekly updates. A return filed by the due or extended date puts you on the list immediately."
    },
    {
      q: "I filed my return but I am not on the ATL. Why?",
      a: "Check the return was submitted, not left in draft, and filed against the correct CNIC for the latest tax year. If you filed after the due date, you also need the section 182A surcharge — or, for individuals, the Form ATL-U undertaking — before inclusion."
    },
    {
      q: "How much is the ATL surcharge for a late filer now?",
      a: "Under the Finance Act 2026 (Ordinance amended up to 30 June 2026): Rs 25,000 for an individual, Rs 50,000 for an association of persons and Rs 100,000 for a company. The old Rs 1,000 individual amount no longer applies."
    },
    {
      q: "What is Form ATL-U?",
      a: "An undertaking an individual files through IRIS after a late return, promising not to acquire any property or beneficial interest in property for six months. In return, the person is included in the ATL without paying the surcharge. It was notified on 10 November 2026."
    },
    {
      q: "Is there still a separate late-filer tax rate on property?",
      a: "No. The Finance Act 2026 abolished the higher late-filer property rates. On the transaction date you either are on the ATL and pay the filer rate, or you are not and pay the non-filer rate."
    },
    {
      q: "What is the difference between ATL check and IRIS login?",
      a: "The ATL check is a public, no-login verification of filer status by CNIC or NTN. IRIS login, with your registration number and password, is for filing returns and managing your taxpayer profile."
    },
    {
      q: "I forgot my IRIS password and lost my registered mobile. What now?",
      a: "Use the account recovery route on IRIS to update the mobile number registered against your CNIC, or visit your nearest tax office. FBR will not update contact details without verifying you."
    },
    {
      q: "Does FBR filer status cover provincial sales tax on services?",
      a: "No. Services tax is provincial — PRA in Punjab, SRB in Sindh, KPRA in Khyber Pakhtunkhwa and BRA in Balochistan — with separate registration and returns."
    }
  ],
  related: [
    "secp-company-search",
    "raast-sbp",
    "pakistan-citizen-portal"
  ],
  keywords: "FBR ATL filer check CNIC IRIS 9966 active taxpayer list surcharge Form ATL-U non-filer rates",
  evidence: "Pilot rewrite 2026-12-13; verified against fbr.gov.pk ATL/SMS, registration and helpline pages and IRIS (crawled official, 2026-12-13), FBR Circular 02 of 2026-27 and SRO 2097(I)/2026; surcharge and Tax Year 2027 rates corroborated against Finance Act 2026 reporting — see fbr-atl-filer-check.facts.md"
},
  {
    slug: "secp-company-search",
    path: "/institution/secp-company-search/",
    portal: "pak",
    name: "SECP — Company Name Search",
    shortName: "SECP Company Search",
    dept: "Securities & Exchange Commission of Pakistan",
    category: "tax",
    mode: "B",
    officialUrl: "https://eservices.secp.gov.pk/eServices/NameSearch.jsp",
    officialLabel: "eservices.secp.gov.pk/eServices/NameSearch.jsp",
    isNew: true,
    blurb: "Search a SECP company name, reserve it on eServices, incorporate, verify company and director records, and keep annual filing and compliance on track.",
    title: "SECP Company Search, Name Reservation & Incorporation",
    description: "Search a SECP company name, reserve it on eServices, incorporate, verify company and director records, and keep annual filing and compliance on track.",
    h1: "SECP Company Name Search, Reservation and Incorporation Guide",
    ctaLabel: "Open SECP company name search",
    ctaNote: "Leaving MyBillPak opens the SECP eServices name search facility, where the proposed company name is checked with SECP itself.",
    hideCtaUrl: true,
    ogImage: "/og-tax-business.png",
    lastUpdated: "2026-12-16",
    dateLabel: "Last updated",
    faqHeading: "SECP company search FAQs — name reservation, incorporation and annual filing",
    quickFacts: [
      { label: "Authority", value: "Securities and Exchange Commission of Pakistan (SECP)" },
      { label: "First step", value: "Company name search, then reservation" },
      { label: "Portal", value: "SECP eServices" },
      { label: "Login", value: "CNIC/NICOP/POC/Passport with PIN" },
      { label: "Name decision", value: "Dealing Registrar, Company Registration Office" },
      { label: "Service desk", value: "UAN 111-117-327" },
    ],
    intro: [
      "A SECP company name search is the first step, not the approval. SECP's name search facility on eServices lets anyone check a proposed company name before applying, but SECP is clear that the search result is information, not confirmation of availability — the final decision rests with the dealing Registrar. This guide walks the correct order: search, reserve the name or combine reservation with incorporation, pay the challan, incorporate, then verify records and keep annual filing current.",
    ],
    sections: [
      { type: "heading", level: 2, text: "Search the name first — what the result does and does not prove" },
      {
        type: "paragraph",
        text: "Use the SECP name search facility to test your proposed name and close variants before you print letterheads, buy a domain or sign a lease in that name. A clear search result only means no identical barrier showed in that check; it does not reserve the name for you, and a similar existing name, a prohibited or restricted word, or the Registrar's reading of the Companies Act, 2017 can still stop it. Search spelling variants, singular and plural forms, and names in the same line of business, because confusion with an existing company is exactly what name control exists to prevent. Keep two or three genuine alternatives ready — SECP's process asks for proposed names with their significance, company kind and principal line of business. Roman Urdu mein: name search mein available ana manzoori nahi hai, asal faisla Registrar ka hota hai.",
      },
      { type: "heading", level: 2, text: "Reserve the name on eServices — PIN, form and challan" },
      {
        type: "paragraph",
        text: "SECP describes eServices as its round-the-clock portal for reservation of name, incorporation of companies and filing of specified forms, with lower fees than physical submission and no need to visit a Company Registration Office. The reservation route is: sign up and generate a PIN through user registration, log in with CNIC/NICOP/POC/Passport number and password, open the name reservation process, fill the data, save the automatically generated challan, sign the form with your PIN and submit the process to SECP. Then print the challan from Submitted Processes and pay it at the designated bank branch, or use the online payment or fund-transfer facility. Only after submission and payment verification is the case assigned to the concerned officer, and you receive an email stating whether it is accepted, rejected or further information is required. Fee amounts change, so check the official portal for the latest figure before paying.",
      },
      { type: "heading", level: 2, text: "Incorporation — combined process or after reservation" },
      {
        type: "paragraph",
        text: "You can reserve the name alone or, where eligible, use the combined name reservation and incorporation process so both are submitted together; SECP notes the combined facility is not available to foreign companies and companies needing prior approval of the Commission or another authority. Decide company kind and principal line of business before you start, because the system uses the kind to assign the company type, and the memorandum objects should match the business you will actually run. Incorporation fees depend on the company type and capital structure in the current schedule, so check the official portal for the latest figure rather than a package price quoted by an agent. After incorporation, protect the basics immediately: certificate, memorandum and articles, registered office address, director and shareholder record, and the login credentials of the person who filed. A company whose own directors cannot access its eServices record is already behind on compliance.",
      },
      { type: "heading", level: 2, text: "Verify a company and its directors before you deal" },
      {
        type: "paragraph",
        text: "Name search also serves due diligence: before paying a supplier, signing a distributor or joining as a director, check that the company name exists as claimed and ask for its incorporation certificate and current particulars. A name on an invoice proves nothing by itself. Ask who the directors and chief executive are, whether the registered office matches the address you are dealing with, and whether annual returns and financial statements are being filed. SECP's compliance material lists the recurring record: annual return on Form A, B, C or D as applicable, Form 28 and 29 for director and officer particulars, financial statements with auditors' and directors' reports, and Form 45 declaration on ultimate beneficial owners. If a counterparty cannot produce a coherent set, slow down. Check the official portal for the latest figure and current filing status route before a large advance.",
      },
      { type: "heading", level: 2, text: "Annual filing and compliance calendar" },
      {
        type: "paragraph",
        text: "Incorporation is the start of a filing calendar, not the end of paperwork. SECP reminds companies that an annual general meeting is required within sixteen months of incorporation and thereafter once in every calendar year within 120 days following the close of the financial year, for companies other than a single member company. After the AGM, the annual return, director and officer forms, financial statements and beneficial-ownership declaration fall due as applicable, with prescribed filing fees. Changes in directors, chief executive, auditors or registered office must be notified within the prescribed time rather than saved up for year-end. Build the calendar from your financial year-end and AGM date, assign one owner, and keep filed copies with challans. Late filing invites penal action under the Companies Act, 2017; exact additional fees change, so check the official portal for the latest figure.",
      },
      { type: "heading", level: 2, text: "Name rejected or more information asked — what next" },
      {
        type: "paragraph",
        text: "Rejection is usually fixable if you read the reason. SECP emails whether the case is accepted, rejected or further information is required, and name availability cases are processed at the concerned Company Registration Office. Common cures are choosing a genuinely distinct alternative name, removing a restricted word you are not entitled to use, correcting the company kind or principal line of business, or supplying the missing attachment or approval. Do not resubmit the identical name with cosmetic spacing and expect a different answer. If you believe the decision is wrong, use the review or appeal route SECP currently provides and keep the application, challan and email trail together. For eServices help, SECP lists helpdesk.eservices@secp.gov.pk and Service Desk UAN 111-117-327. Check the official portal for the latest figure if a fresh application fee applies.",
      },
      { type: "heading", level: 2, text: "Offices and where SECP fits beside FBR and provincial taxes" },
      {
        type: "paragraph",
        text: "Name availability cases are processed at Company Registration Offices, and SECP lists CROs in Karachi, Lahore, Islamabad, Peshawar, Faisalabad, Multan, Quetta, Sukkur and Gilgit on its reservation guidance page, with addresses and phone numbers to take from that page rather than from a directory site. Remember the boundary of SECP's role: incorporation creates the company, but it does not by itself complete FBR tax registration, provincial sales-tax registration for services in Punjab or Sindh, bank account opening or sector licences. New companies routinely stall by treating the incorporation certificate as the finish line. Sequence the rest immediately after incorporation — tax registrations for the taxes you will actually charge or deduct, then the compliance calendar above. Browse the Pakistan portal hub for the related federal and provincial services.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official sources listed in the SEO spec, read on 16 December 2026. MyBillPak is an independent information site, not a government department; fees and filing requirements change, so confirm the latest position on the official portal before acting.",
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
          { label: "Pakistan portal hub", href: "/pak-portal/" },
          { label: "FBR ATL filer check", href: "/institution/fbr-atl-filer-check/" },
          { label: "PRA Punjab sales tax e-filing", href: "/institution/pra-sales-tax-efiling/" },
          { label: "SRB Sindh sales tax e-filing", href: "/institution/srb-sindh-sales-tax-efiling/" },
          { label: "e-Pay Punjab PSID challan", href: "/institution/epay-punjab/" },
          { label: "Sindh e-payments", href: "/institution/sindh-e-payments/" },
        ],
      },
    ],
    sources: [
      { label: "SECP FAQs", href: "https://www.secp.gov.pk/faq/" },
      { label: "Reserve a company name using eServices", href: "https://www.secp.gov.pk/faq/how-can-we-reserve-name-for-a-new-company-by-using-eservices/" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    helpline: "UAN 111-117-327",
    faqs: [
      { q: "Does SECP name search confirm my company name?", a: "No — it is information only; the final availability decision rests with the dealing Registrar." },
      { q: "What do I need to reserve a name online?", a: "An eServices account with PIN, proposed names with significance, company kind, principal line of business and challan payment." },
      { q: "Can I reserve and incorporate together?", a: "Yes, through the combined process where eligible; it is not available to foreign companies or prior-approval cases." },
      { q: "How do I pay the SECP challan?", a: "Print it from Submitted Processes and pay at the designated bank branch, or use online payment or fund transfer." },
      { q: "How will I know the name decision?", a: "SECP emails whether the case is accepted, rejected or further information is required after payment verification." },
      { q: "What is the SECP name reservation fee?", a: "Fees change; check the official portal for the latest figure before applying." },
      { q: "How do I verify a company before dealing with it?", a: "Check the name, ask for the incorporation certificate, directors, registered office and recent annual filing record." },
      { q: "Which annual return form applies?", a: "Form A, B, C or D depending on the company, alongside officer forms and financial statements as applicable." },
      { q: "What if my proposed name is rejected?", a: "Read the reason, choose a distinct alternative or supply what is missing, and use SECP's current review route if needed." },
      { q: "What is the SECP eServices helpline?", a: "Service Desk UAN 111-117-327, and helpdesk.eservices@secp.gov.pk, per SECP's FAQs." },
    ],
    related: ["fbr-atl-filer-check", "pra-sales-tax-efiling", "srb-sindh-sales-tax-efiling", "epay-punjab"],
    keywords: "secp name reservation online, secp company incorporation eservices, secp company verification, secp annual return form a, secp director search, secp company name search",
    evidence: "Content pack + facts 2026-12-16: mybill-batch-2026-12-16/content/secp-company-search.md, facts/secp-company-search.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
  },
  {
    slug: "raast-sbp",
    path: "/institution/raast-sbp/",
    portal: "pak",
    name: "RAAST — Instant Payments (SBP)",
    shortName: "RAAST",
    dept: "State Bank of Pakistan",
    category: "services",
    mode: "B",
    officialUrl: "https://www.sbp.org.pk/raast",
    officialLabel: "sbp.org.pk/raast",
    isNew: true,
    isInfoOnly: true,
    blurb:
      "RAAST is Pakistan's instant payment system — but it has no login portal of its own. It lives inside your bank or wallet app.",
    title: "RAAST Instant Payments — SBP Guide — MyBillPak",
    description:
      "RAAST has no login portal: create your Raast ID inside your own bank or wallet app. Free P2P transfers, settled in 20 seconds or less.",
    intro: [
      "RAAST is the State Bank of Pakistan's instant payment system. It lets you send and receive money instantly using a Raast ID — usually your mobile number linked to your bank account (IBAN). Transfers between people are free, and the State Bank says they settle in 20 seconds or less.",
      "The important fact about RAAST is what it is not: there is no RAAST login portal, no RAAST app and no RAAST website where you sign in. Your Raast ID is created and used inside your own bank's mobile app or your wallet app. The State Bank's page at sbp.org.pk/raast is information only.",
      "Once your Raast ID exists, your mobile number linked to your IBAN becomes the address people pay — so double-check the number before sending, because an instant transfer to a mistyped ID cannot be stopped like a cheque. Free person-to-person transfers settling in seconds are what make RAAST the default for splitting bills and sending money home.",
      "RAAST belongs with National Savings Digital, the FBR filer check and the SECP company search in this portal's money cluster. MyBillPak does not move money — it links the State Bank's information page so you can read the official description first.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Old_building_of_State_Bank_of_Pakistan%2C_Now_its_known_as_State_Bank_Museum.jpg/960px-Old_building_of_State_Bank_of_Pakistan%2C_Now_its_known_as_State_Bank_Museum.jpg",
      alt: "Old State Bank of Pakistan building in Karachi, now the State Bank Museum",
      caption: "The old State Bank of Pakistan building in Karachi, now the State Bank Museum. Photo: Asim Iftikhar Nagi, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 498,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Open your own bank's mobile app or your wallet app — not a separate RAAST app, because none exists.",
      "Find the Raast section inside the app and create your Raast ID by linking your mobile number to your IBAN.",
      "To receive money, share your Raast ID (your mobile number). To send, enter the other person's Raast ID and the amount.",
      "Read the State Bank's information page at sbp.org.pk/raast if you want the official details first.",
    ],
    stepsUr: [
      "Apne bank ki mobile app ya apni wallet app kholein — alag se koi RAAST app nahi hai.",
      "App ke andar Raast section mein apna mobile number apne IBAN se link karke apni Raast ID banayein.",
      "Paise hasil karne ke liye apni Raast ID (apna mobile number) share karein; bhejne ke liye dosre shakhs ki Raast ID aur raqam darj karein.",
      "Official maloomat ke liye State Bank ka page sbp.org.pk/raast parh lein.",
    ],
    inputs: [
      "Your own bank or wallet app (RAAST lives inside it)",
      "Mobile number linked to your IBAN (becomes your Raast ID)",
      "No separate RAAST login or password exists",
    ],
    warnings: [
      "RAAST has no login portal and no separate app. Any website or app asking you to 'log in to RAAST' is fake — never enter your bank password or OTP there.",
      "P2P transfers on RAAST are free, and the State Bank says they settle in 20 seconds or less.",
    ],
    faqs: [
      {
        q: "Where do I log in to RAAST?",
        a: "Nowhere — RAAST has no login portal and no separate app. It works inside your own bank's mobile app or wallet app, where you create a Raast ID by linking your mobile number to your IBAN.",
      },
      {
        q: "What is a Raast ID?",
        a: "Your Raast ID is usually your mobile number linked to your bank account (IBAN). People send you money using that number instead of a long account number.",
      },
      {
        q: "Does RAAST charge a fee?",
        a: "Person-to-person transfers on RAAST are free, according to the State Bank of Pakistan.",
      },
      {
        q: "How fast is a RAAST transfer?",
        a: "The State Bank says RAAST transfers settle in 20 seconds or less.",
      },
      {
        q: "Where can I read the official information?",
        a: "On the State Bank's own page at sbp.org.pk/raast. That page is informational — it is not a login page.",
      },
    ],
    related: [
      "fbr-atl-filer-check",
      "national-savings-digital",
      "secp-company-search",
    ],
    keywords: "RAAST SBP instant payment Raast ID bank wallet IBAN",
    evidence: `${EVIDENCE}, SBP / RAAST row`,
  },
  {
    slug: "national-savings-digital",
    path: "/institution/national-savings-digital/",
    portal: "pak",
    name: "National Savings Digital Account",
    shortName: "National Savings Digital",
    dept: "Central Directorate of National Savings (CDNS)",
    category: "services",
    mode: "B",
    officialUrl: "https://account.nationalsavings.digital/",
    officialLabel: "account.nationalsavings.digital",
    isNew: true,
    blurb: "Open a National Savings digital account from home: Digital Saving, Sarwa Islamic and Micro Saving accounts, who they suit and how to apply safely online.",
    title: "National Savings Digital Account: Open Online in Pakistan",
    description: "Open a National Savings digital account from home: Digital Saving, Sarwa Islamic and Micro Saving accounts, who they suit and how to apply safely online.",
    h1: "National Savings Digital Account — Open Online Without a Centre Visit",
    ctaLabel: "Open a digital account on the official portal",
    ctaNote: "Leaving MyBillPak opens the National Savings digital account opening portal, where the application is submitted to National Savings itself.",
    hideCtaUrl: true,
    ogImage: "/og-default.png",
    lastUpdated: "2026-12-17",
    dateLabel: "Last updated",
    faqHeading: "National Savings digital account FAQs — opening online, account types and safety",
    quickFacts: [
      { label: "Portal", value: "account.nationalsavings.digital" },
      { label: "Account one", value: "Digital Saving Account" },
      { label: "Account two", value: "Digital Sarwa Islamic Saving Account" },
      { label: "Account three", value: "Digital Micro Saving Account" },
      { label: "Centre visit", value: "Not needed for these accounts" },
      { label: "Rates", value: "Check the official portal" },
    ],
    intro: [
      "You can open a National Savings digital account from home at account.nationalsavings.digital, without visiting a National Savings Centre. The official portal names three accounts you can open this way: the Digital Saving Account, the Digital Sarwa Islamic Saving Account and the Digital Micro Saving Account. This guide explains how to choose between them, what to check before you apply, and how to stay safe while opening an account online.",
    ],
    sections: [
      { type: "heading", level: 2, text: "The three digital accounts, in plain words" },
      {
        type: "paragraph",
        text: "The Digital Saving Account is the standard digital savings route named by National Savings. The Digital Sarwa Islamic Saving Account is the Shariah-compliant named option, for savers who want an Islamic account rather than a conventional one. The Digital Micro Saving Account, by its name, is aimed at very small savers starting with modest amounts.",
      },
      {
        type: "paragraph",
        text: "Those names tell you the direction, not the full terms. Profit or return basis, minimum opening amount, withdrawal rules, charges and eligibility for each account must be read on the official portal on the day you apply. Check the official portal for the latest figure for every rate and limit, because this page does not print a profit rate that was not confirmed on an official page read today.",
      },
      {
        type: "paragraph",
        text: "If you are choosing for a parent or spouse, choose by need first: Islamic or conventional, small regular saving or a larger lump sum, and how often money must be withdrawn. Then match that need to the account terms shown officially, rather than to a rate quoted in a video or forwarded message.",
      },
      { type: "heading", level: 2, text: "How to open the account online" },
      {
        type: "paragraph",
        text: "Start only from the official address, account.nationalsavings.digital, typed yourself or reached from savings.gov.pk. Choose the account type, read its terms on screen, and complete the application exactly as the portal asks. Keep your identity details consistent with your official documents, because a mismatch in name or identity number is a common reason applications stall.",
      },
      {
        type: "paragraph",
        text: "Roman Urdu mein: account sirf official portal se kholein, kisi ko apna code ya password na dein. Fill the form in one sitting on a private connection where possible, review every field before submitting, and save the confirmation, reference and screenshots of what you submitted.",
      },
      {
        type: "paragraph",
        text: "If the portal asks for a document upload, use a clear image of the correct document and check it is readable before sending. If a step fails, note the exact error message and retry from the official portal; do not move to a lookalike site or pay a person who offers to open the account for you.",
      },
      { type: "heading", level: 2, text: "Digital account or National Savings Centre?" },
      {
        type: "paragraph",
        text: "The digital route suits people who are comfortable applying online and managing savings through National Savings internet banking, which the official site promotes for accessing accounts and making transactions from home or on the go. It removes the centre visit for the three named digital accounts.",
      },
      {
        type: "paragraph",
        text: "A centre visit may still suit you if your case is not one of those three accounts, if your documents need in-person clarification, or if you prefer staff help. Some National Savings products are centre-based: for example, the official Pensioners Benefit Account page describes opening that account at a National Savings Centre with its application form and pension documents. Do not assume every National Savings product can be opened digitally.",
      },
      {
        type: "paragraph",
        text: "Before choosing, ask one question: is the exact product I want listed for digital opening on the official portal today? If it is not listed there, treat the centre route or official guidance as the route, not a third-party promise.",
      },
      { type: "heading", level: 2, text: "Rates, limits and what to verify before depositing" },
      {
        type: "paragraph",
        text: "Savers naturally ask for today's profit rate. Rates, minimum and maximum limits, withdrawal conditions and tax treatment change and differ by product, and none of those figures for the three digital accounts was confirmed on an official page read today. Check the official portal for the latest figure and read the full terms for the account you selected before depositing money.",
      },
      {
        type: "paragraph",
        text: "Look beyond a headline rate. Check how profit is calculated and paid, whether early withdrawal reduces return or attracts a charge, whether there is a deposit limit, and how you can close or move the account. A slightly lower rate with flexible withdrawals can suit a household emergency fund better than a higher rate that locks money away.",
      },
      {
        type: "paragraph",
        text: "Also confirm how you will access the account after opening, how statements are provided, and what happens if you change your mobile number. Write those answers down from the official terms, not from memory.",
      },
      { type: "heading", level: 2, text: "Mistakes, troubleshooting and limitations" },
      {
        type: "paragraph",
        text: "The biggest risk online is not the form; it is a fake page. Check the address carefully before entering identity or banking details, and never share a one-time code, password or PIN with anyone claiming to be from National Savings. An official process does not need you to reveal your secret code to a caller.",
      },
      {
        type: "paragraph",
        text: "If the portal does not load or rejects a field, stop, note the message, and retry later from the official address. Submitting duplicate applications with slightly different details can create more confusion than waiting. If money has left your bank but the account status is unclear, keep the transaction reference and raise it through official National Savings contact routes taken from savings.gov.pk.",
      },
      {
        type: "paragraph",
        text: "This guide cannot open an account for you, confirm eligibility, or quote a current rate. Eligibility, documents, limits and returns are decided by National Savings under the terms shown on its portal when you apply.",
      },
      { type: "heading", level: 2, text: "After opening: managing your savings safely" },
      {
        type: "paragraph",
        text: "Once the account is open, keep the confirmation and account details in a safe place and use only official National Savings channels to access it. Review statements regularly, keep your mobile number and contact details updated through the official process, and tell a trusted family member where the account record is kept.",
      },
      {
        type: "paragraph",
        text: "Review the account when your goal changes. Money for school fees next term, money for retirement and money kept for emergencies may belong in different products with different withdrawal rules. Re-read the official terms before moving a large amount, and check the official portal for the latest figure whenever rates are revised.",
      },
      {
        type: "paragraph",
        text: "No National Savings helpline number was verified on an official page read today, so none is printed here. Use contact details taken only from savings.gov.pk or the digital portal, and browse the Pakistan portal hub for related federal services such as prize bond checking and filer status.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official sources listed in the SEO spec, read on 17 December 2026. MyBillPak is an independent information site, not a government department; rates, limits and eligibility change, so confirm the latest position on the official portal before acting.",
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
          { label: "Pakistan portal hub", href: "/pak-portal/" },
          { label: "Prize bond draw search", href: "/institution/prize-bond-draw-search/" },
          { label: "FBR ATL filer check", href: "/institution/fbr-atl-filer-check/" },
          { label: "SECP company search", href: "/institution/secp-company-search/" },
          { label: "EOBI pension check", href: "/institution/eobi-pension-check/" },
          { label: "Raast SBP", href: "/institution/raast-sbp/" },
        ],
      },
    ],
    sources: [
      { label: "National Savings digital account opening", href: "https://account.nationalsavings.digital/" },
      { label: "National Savings Pakistan", href: "https://savings.gov.pk" },
      { label: "Pensioners Benefit Account example", href: "https://savings.gov.pk/pensioners-benefit-account/" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "Where do I open a National Savings digital account?", a: "At account.nationalsavings.digital, the official digital account opening portal." },
      { q: "Which accounts can be opened digitally?", a: "The portal names the Digital Saving Account, Digital Sarwa Islamic Saving Account and Digital Micro Saving Account." },
      { q: "Do I need to visit a National Savings Centre?", a: "Not for those three digital accounts; the portal says they can be opened from home without visiting a centre." },
      { q: "Which account is Islamic?", a: "The Digital Sarwa Islamic Saving Account is the Islamic-named option; read its terms on the official portal." },
      { q: "What profit rate will I get?", a: "Check the official portal for the latest figure for your account; no rate was verified today, so none is printed here." },
      { q: "What is the minimum opening amount?", a: "Check the official portal for the latest figure for the account you choose before depositing." },
      { q: "Can every National Savings product be opened online?", a: "No. Some products are centre-based, so check whether your exact product is listed for digital opening." },
      { q: "What if the portal rejects my application?", a: "Note the exact error, correct the detail to match your documents, and retry only on the official portal." },
      { q: "Should I share my code with a caller?", a: "Never. Do not share a one-time code, password or PIN with anyone." },
      { q: "What is the National Savings helpline?", a: "No helpline was verified today; use contact details from savings.gov.pk only." },
    ],
    related: ["prize-bond-draw-search", "fbr-atl-filer-check", "secp-company-search", "eobi-pension-check"],
    keywords: "open national savings account online, digital saving account pakistan, sarwa islamic saving account, digital micro saving account, account.nationalsavings.digital, national savings login, national savings internet banking, national savings digital account opening, national savings digital account",
    evidence: "Content pack + facts 2026-12-17: mybill-batch-2026-12-17/content/national-savings-digital.md, facts/national-savings-digital.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
  },
];

INSTITUTIONS.push(
  {
    slug: "prize-bond-draw-search",
    diagram: "prize-bond",
    path: "/institution/prize-bond-draw-search/",
    portal: "pak",
    name: "Prize Bond Draw Search & Lists",
    shortName: "Prize Bond Draws",
    dept: "Central Directorate of National Savings (CDNS)",
    category: "services",
    mode: "B",
    officialUrl: "https://savings.gov.pk",
    officialLabel: "savings.gov.pk",
    isNew: true,
    blurb: "Check your prize bond draw result on the official National Savings site: pick the denomination and draw, search the full bond number and claim safely.",
    title: "Prize Bond Draw Search: Check Your Bond Number Online",
    description: "Check your prize bond draw result on the official National Savings site: pick the denomination and draw, search the full bond number and claim safely.",
    h1: "Prize Bond Draw Search — Check Your Bond Number on National Savings",
    ctaLabel: "Check on the official National Savings site",
    ctaNote: "Leaving MyBillPak opens National Savings, the official site that publishes prize bond draw lists and results.",
    hideCtaUrl: true,
    ogImage: "/og-default.png",
    lastUpdated: "2026-12-17",
    dateLabel: "Last updated",
    faqHeading: "Prize bond draw search FAQs — results, lists and claims",
    quickFacts: [
      { label: "Authority", value: "National Savings Pakistan" },
      { label: "Official site", value: "savings.gov.pk" },
      { label: "You need", value: "Denomination and full bond number" },
      { label: "Result record", value: "Official draw list for that draw" },
      { label: "Search tip", value: "Include leading zeros" },
      { label: "Claim", value: "Check the official portal" },
    ],
    intro: [
      "To do a prize bond draw search, use the official National Savings site at savings.gov.pk, choose the denomination printed on your bond and the draw you want, then search that draw list for your full bond number. That official list is the record that counts. A forwarded screenshot, a social-media post or a third-party checker can help you look, but it cannot replace the National Savings list when money is at stake.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What you need before you search" },
      {
        type: "paragraph",
        text: "Keep the physical bond in front of you if you can. You need two things exactly as printed: the denomination, meaning the face value of the bond, and the complete bond number. Official draw lists print numbers in full, including leading zeros, so a short-looking number must be searched in its full printed form.",
      },
      {
        type: "paragraph",
        text: "Write the number down carefully and read it back digit by digit. Most false alarms and most missed wins start with one copied digit. If you hold several bonds, list each denomination separately, because each denomination has its own draw and its own result list.",
      },
      { type: "heading", level: 2, text: "How to check a prize bond result online" },
      {
        type: "paragraph",
        text: "Open savings.gov.pk and follow the prize bond or draw section shown on the official site. Select the denomination that matches your bond, then open the draw date you want to check. If the site offers a number search box, enter the full number there; if it offers a downloadable list, open that list and use find-in-page on your phone or computer.",
      },
      {
        type: "paragraph",
        text: "Roman Urdu mein: number hamesha official list mein check karein, screenshot par bharosa na karein. Search every prize level in the list, not only the first prize. Official lists are arranged by prize level, with first, second and then the long third-prize list, as the example official list in our sources shows.",
      },
      {
        type: "paragraph",
        text: "If the newest draw is not visible yet, wait and check the official site again rather than trusting a partial list circulating online. Check the official portal for the latest date and for when the complete list for that draw is published.",
      },
      { type: "heading", level: 2, text: "Checking an old draw or several bonds" },
      {
        type: "paragraph",
        text: "Old draws matter because a bond can win in a draw you never checked at the time. Work draw by draw: denomination first, then date, then number. Keep a simple note of which draws you have already checked for each bond so you do not repeat the same list and miss another.",
      },
      {
        type: "paragraph",
        text: "For a bundle of bonds, sort them by denomination before you start. Search one denomination completely, then move to the next. A range of consecutive numbers still needs each number checked against the list unless the official search tool itself accepts a range on the day you use it.",
      },
      {
        type: "paragraph",
        text: "Do not hand your bond numbers to a stranger who offers to check them for a fee. Checking the official list yourself is the safer route, and the bond itself should stay in your possession until an official claim process asks for it.",
      },
      { type: "heading", level: 2, text: "If your number is in the list" },
      {
        type: "paragraph",
        text: "First, re-check slowly. Confirm the denomination, the draw date and every digit, including leading zeros, in the official list. Save a copy or screenshot of the official list page for your own record, but keep the original bond safe and do not write on it.",
      },
      {
        type: "paragraph",
        text: "Next, follow the claim guidance on the official portal for that denomination and prize level. Check the official portal for the latest figure, the office or channel that handles the claim, the form and identity documents required, and any time limit. Those details were not confirmed on an official page read today, so this page does not print a claim office, form name or deadline.",
      },
      {
        type: "paragraph",
        text: "Never pay an agent who promises to release a prize faster. A genuine claim is settled through the official channel, with the original bond and your own identity documents, not through a personal account or a messaging-app link.",
      },
      { type: "heading", level: 2, text: "Mistakes, troubleshooting and limitations" },
      {
        type: "paragraph",
        text: "The commonest mistake is searching the wrong denomination list. A number can appear in one denomination's draw and mean nothing for a bond of another value. The second mistake is dropping leading zeros, which can hide a winning number in a long list.",
      },
      {
        type: "paragraph",
        text: "If a search box returns nothing, open the downloadable official list for the same draw and search inside it yourself. If a page will not load, retry from the savings.gov.pk home page rather than following a lookalike site with a similar name.",
      },
      {
        type: "paragraph",
        text: "This guide cannot tell you whether a specific number has won, and it does not publish current draw dates, prize amounts or claim deadlines. Check the official portal for the latest figure and date for your denomination before you act, especially if a forwarded message claims a result is final.",
      },
      { type: "heading", level: 2, text: "Prize bonds and National Savings accounts" },
      {
        type: "paragraph",
        text: "Prize bonds sit alongside National Savings accounts and certificates, but they work differently: a bond is checked against draw lists, while an account is managed through National Savings services, including its digital account opening route. National Savings describes itself as a long-standing savings institution and promotes thrift and financial inclusion for small savers.",
      },
      {
        type: "paragraph",
        text: "If you are moving from holding bonds to opening an account, read our National Savings digital account guide and compare the account types on the official site. Keep bond checking and account opening separate in your mind, and use only official National Savings addresses for both.",
      },
      {
        type: "paragraph",
        text: "No National Savings helpline number was verified on an official page read today, so none is printed here. Use contact details taken only from savings.gov.pk, and browse the Pakistan portal hub for related federal services.",
      },
      {
        type: "paragraph",
        text: "A final habit protects both winners and non-winners: keep a dated record of every check. Note the denomination, draw date and result for each bond, and store that note with the bonds themselves. If a family member later asks whether a particular draw was checked, you can answer from the record instead of searching again or guessing. If a bond is sold, gifted or encashed through an official channel, update the record at once so nobody checks a bond you no longer hold. This simple register also stops the most frustrating error of all, finding a winning number months later without knowing which draw it belonged to.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official sources listed in the SEO spec, read on 17 December 2026. MyBillPak is an independent information site, not a government department; draw dates, prize amounts and claim rules change, so confirm the latest position on the official portal before acting.",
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
          { label: "Pakistan portal hub", href: "/pak-portal/" },
          { label: "National Savings digital account", href: "/institution/national-savings-digital/" },
          { label: "FBR ATL filer check", href: "/institution/fbr-atl-filer-check/" },
          { label: "SECP company search", href: "/institution/secp-company-search/" },
          { label: "EOBI pension check", href: "/institution/eobi-pension-check/" },
          { label: "PTA DIRBS IMEI check", href: "/institution/pta-dirbs-imei-check/" },
        ],
      },
    ],
    sources: [
      { label: "National Savings Pakistan", href: "https://savings.gov.pk" },
      { label: "Example official draw result list", href: "https://savings.gov.pk/wp-content/uploads/2024/11/15-03-2022-Rs-200.txt" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "Where do I do a prize bond draw search?", a: "On savings.gov.pk, the official National Savings site, in the prize bond or draw section for your denomination." },
      { q: "What do I need to check a bond?", a: "The denomination printed on the bond, the full bond number including leading zeros, and the draw you want to check." },
      { q: "Why must I include leading zeros?", a: "Official lists print numbers in full form, so searching without the zeros can miss your number." },
      { q: "Can I check an old prize bond draw?", a: "Yes, work through the official list for that denomination and date, one draw at a time." },
      { q: "My number is in a forwarded screenshot. Is that final?", a: "No. Confirm it in the official National Savings list for the same denomination and draw." },
      { q: "What if the search box shows nothing?", a: "Open the official downloadable list for that draw and search inside it yourself." },
      { q: "How do I claim a prize?", a: "Follow the claim guidance on the official portal; check it for the current office, form, documents and time limit." },
      { q: "What prize amount will I get?", a: "Check the official portal for the latest figure for your denomination and prize level; none is printed here." },
      { q: "Should I pay someone to check or claim for me?", a: "No. Check the official list yourself and claim only through the official channel." },
      { q: "What is the National Savings helpline?", a: "No helpline was verified today; use contact details from savings.gov.pk only." },
    ],
    related: ["national-savings-digital", "fbr-atl-filer-check", "secp-company-search", "eobi-pension-check"],
    keywords: "prize bond result check online, national savings prize bond draw, check prize bond number, prize bond draw list download, savings.gov.pk prize bonds, prize bond check online, national savings draw search, draw list of prize bond, prize bond draw search",
    evidence: "Content pack + facts 2026-12-17: mybill-batch-2026-12-17/content/prize-bond-draw-search.md, facts/prize-bond-draw-search.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
  },
  {
    slug: "nhmp-motorway-police",
    path: "/institution/nhmp-motorway-police/",
    portal: "pak",
    name: "National Highways & Motorway Police (NHMP)",
    shortName: "NHMP Motorway Police",
    dept: "National Highways & Motorway Police",
    category: "transport",
    mode: "B",
    officialUrl: "https://nhmp.gov.pk",
    officialLabel: "nhmp.gov.pk",
    isNew: true,
    blurb: "NHMP motorway police guide: emergency help, travel advisory, challan and fine payment, speed limits, road safety checks and complaints on Pakistan motorways.",
    title: "NHMP Motorway Police: Helpline, Challan and Safety",
    description: "NHMP motorway police guide: emergency help, travel advisory, challan and fine payment, speed limits, road safety checks and complaints on Pakistan motorways.",
    h1: "NHMP Motorway Police — Emergency Help, Challan Payment and Road Safety",
    ctaLabel: "Visit the official NHMP website",
    ctaNote: "Leaving MyBillPak opens the official National Highways and Motorway Police website; take helpline, advisory and challan details only from there.",
    hideCtaUrl: true,
    ogImage: "/og-transport-vehicle.png",
    lastUpdated: "2026-12-16",
    dateLabel: "Last updated",
    faqHeading: "NHMP motorway police FAQs — helpline, challan, speed limits and complaints",
    quickFacts: [
      { label: "Authority", value: "National Highways and Motorway Police (NHMP)" },
      { label: "Jurisdiction", value: "Motorways and national highways" },
      { label: "Official site", value: "nhmp.gov.pk" },
      { label: "Main jobs", value: "Traffic enforcement, road safety, traveller help" },
      { label: "Not", value: "Provincial traffic police for city roads" },
      { label: "Helpline", value: "Take from official site — none verified today" },
    ],
    intro: [
      "The NHMP motorway police helpline is the number travellers look for first when a car breaks down, fog closes a section, or a challan needs checking — but it should be taken from nhmp.gov.pk itself, not from a forwarded message. NHMP is the National Highways and Motorway Police, the federal force for Pakistan's motorways and national highways. This guide explains what NHMP does, how emergency help and travel advisories work, how challan and fine payment should be approached, and how speed limits, fitness and licence checks and complaints fit together. Our check could not load the official NHMP site today, so no helpline, fine amount or speed figure is printed as fact here: check the official portal for the latest figure before you travel or pay.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What NHMP covers — and what it does not" },
      {
        type: "paragraph",
        text: "NHMP's jurisdiction is the motorway and national-highway network, not city streets. That distinction decides who you call and who can fine you. A violation inside Lahore, Karachi or Peshawar city traffic is a provincial or city traffic police matter; the same vehicle speeding on a motorway between cities is NHMP's beat. Provincial traffic police also run their own e-challan systems for city cameras, which is why a Sindh or KP e-challan is a different record from an NHMP challan issued on the highway. When you search for a fine, first ask where the violation was recorded: road name, direction and nearest interchange or kilometre marker tell you which authority holds the record. Paying the wrong portal does not clear the right challan, so match the authority to the road before paying anything.",
      },
      { type: "heading", level: 2, text: "Emergency help and travel advisory before you set off" },
      {
        type: "paragraph",
        text: "Treat the official travel advisory as part of trip planning, especially in winter fog, heavy rain or holiday rush. Check nhmp.gov.pk before departure for closures, diversions and weather warnings on your exact route, and re-check if your departure slips by hours, because fog closures can change section by section. Save the helpline exactly as shown on the official site in your phone before you leave, and note your route, direction and vehicle number so you can describe your location calmly. If you break down or witness a crash, move to the safest available place off the running lanes where possible, switch on hazard lights, warn approaching traffic without standing in danger, and give the operator road, direction, nearest interchange or marker, vehicle description and whether anyone is injured. Roman Urdu mein: safar se pehle advisory lazmi check karein, dhund mein motorway band ho sakti hai.",
      },
      { type: "heading", level: 2, text: "Challan and fine payment — pay only the official record" },
      {
        type: "paragraph",
        text: "If an NHMP officer stops you or you later learn of a fine, work from the challan itself: violation, vehicle number, date, place, amount and payment instructions printed or shown through the official channel. Fine schedules change by notification, and amounts quoted on social media or old articles may be stale, so check the official portal for the latest figure and pay the exact amount on your own record. Keep the paid receipt, screenshot or bank reference with the challan number until the record shows cleared. Never pay a personal account, a mobile wallet number sent by message, or an agent who promises to \"clear\" a fine for cash; genuine payment follows the route stated on the challan or official site. If the vehicle was sold, the plate was misread, or the violation belongs to another vehicle, preserve the challan and your evidence and use the complaint route below instead of ignoring it.",
      },
      { type: "heading", level: 2, text: "Speed limits and road safety discipline" },
      {
        type: "paragraph",
        text: "Motorway speed limits differ by vehicle type and can be lowered for a section, weather or roadworks, so the posted sign and current advisory override any general figure you remember. Because our official-site check failed today, this page deliberately does not print a km/h table: check the official portal for the latest figure for your vehicle class before a long drive. The safety habits behind enforcement are constant, though: keep lane discipline, overtake only where permitted, maintain a safe following distance, wear seatbelts in every seat, never use a hand-held phone while driving, and slow down early for fog, rain, toll plazas and merging traffic. Fatigue is a motorway killer — plan rest stops, share driving where possible, and stop rather than push through sleepiness. A fine is the smallest cost of a crash; arriving late is always cheaper than not arriving.",
      },
      { type: "heading", level: 2, text: "Fitness, licence and document checks" },
      {
        type: "paragraph",
        text: "NHMP officers may check driving licence, vehicle registration, fitness where applicable, number plates and the vehicle's roadworthy condition. Carry originals or officially accepted copies as required, keep the licence valid for the vehicle category you are driving, and fix defective lights, worn tyres, broken mirrors and obscured plates before a highway trip rather than arguing at the roadside. Commercial and public-service vehicles face stricter fitness expectations because passenger and load safety is at stake. If documents are retained or a vehicle is impounded under any procedure, ask politely for the written record, officer identification and the office or process for release, and note time and place. Do not offer money to avoid a challan; bribery converts a traffic matter into a far more serious one and undermines the record you may later need for a complaint.",
      },
      { type: "heading", level: 2, text: "Complaints about NHMP conduct or a wrong challan" },
      {
        type: "paragraph",
        text: "A complaint works best as a short, dated file: your name and contact, vehicle number, date, time, road and direction, challan or reference number if any, what happened in plain sequence, and copies of the challan, receipt, licence and any photos or dashcam stills. Submit it through the complaint channel shown on nhmp.gov.pk and keep the acknowledgement or reference number; check the official portal for the latest figure or contact route rather than trusting numbers in comments sections. Separate two kinds of case clearly: disputing the violation itself needs evidence about the driving or vehicle identity, while complaining about officer conduct needs facts about words, demands or procedure. Stay factual and avoid exaggeration, because the record, camera or patrol log will be compared with your account. If the matter involves a city e-challan instead, use that province's system linked below.",
      },
      { type: "heading", level: 2, text: "NHMP versus provincial traffic police — a quick decision guide" },
      {
        type: "paragraph",
        text: "Ask three questions. Where did it happen? Motorway or national highway points to NHMP; city road points to provincial or city traffic police. Who issued the paper or message? The issuing authority named on the challan owns the record and the payment route. What do you need now? Emergency help on the highway, a travel advisory and highway enforcement belong to NHMP; licence issuance, vehicle registration and city traffic fines belong to provincial departments and police. Keeping these lanes separate saves hours: travellers often search a city e-challan portal for a motorway fine, or call NHMP about a licence office matter, and conclude wrongly that no record exists. Start from the road and the issuing authority, verify on the official site, and keep every reference number until the matter is closed.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: The official NHMP site could not be loaded from our check on 16 December 2026, so unverified figures are omitted and check-portal wording is used; see the facts file. MyBillPak is an independent information site, not a government department; confirm the latest position on the official portal before acting.",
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
          { label: "Pakistan portal hub", href: "/pak-portal/" },
          { label: "Sindh e-Challan", href: "/institution/sindh-e-challan/" },
          { label: "KP e-Challan", href: "/institution/kp-e-challan/" },
          { label: "e-Pay Sindh", href: "/institution/sindh-e-payments/" },
          { label: "ePay Punjab", href: "/institution/epay-punjab/" },
          { label: "OGRA gas complaint", href: "/institution/ogra-gas-complaint/" },
        ],
      },
    ],
    sources: [
      { label: "NHMP official site (unreachable from our check today — see facts file)", href: "https://nhmp.gov.pk" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "What is the NHMP motorway police helpline?", a: "Take it only from nhmp.gov.pk — no helpline was verified on the official site today because the site could not be loaded in our check." },
      { q: "How do I pay an NHMP challan or fine?", a: "Follow the payment route printed on your challan or shown on the official site, pay the exact amount on your record, and keep the receipt reference." },
      { q: "What is the motorway speed limit in Pakistan?", a: "It varies by vehicle type and section and can be lowered by advisory; check the official portal for the latest figure and obey posted signs." },
      { q: "Where do I check fog or motorway closures?", a: "Check the NHMP travel advisory on nhmp.gov.pk before departure and again if your timing changes." },
      { q: "Is NHMP the same as provincial traffic police?", a: "No — NHMP covers motorways and national highways; city traffic and city e-challans belong to provincial or city traffic police." },
      { q: "What documents should I carry on the motorway?", a: "Driving licence for your vehicle category, vehicle registration and fitness documents where applicable, with readable number plates." },
      { q: "What if my challan is wrong or belongs to another vehicle?", a: "Preserve the challan and evidence and complain through the official NHMP channel with date, place and reference details." },
      { q: "Can I pay a fine to an officer's personal account?", a: "No — pay only through the official route on the challan or site, never a personal account or cash agent." },
      { q: "What should I tell the operator in an emergency?", a: "Road, direction, nearest interchange or kilometre marker, vehicle description, what happened and whether anyone is injured." },
      { q: "Why does this page not print fine amounts?", a: "Fine schedules change and the official site was unreachable in today's check, so check the official portal for the latest figure." },
    ],
    related: ["sindh-e-challan", "kp-e-challan", "sindh-e-payments", "epay-punjab"],
    keywords: "motorway police challan payment, nhmp travel advisory, motorway speed limit pakistan, motorway police complaint, nhmp fine check, nhmp motorway police helpline",
    evidence: "Content pack + facts 2026-12-16: mybill-batch-2026-12-16/content/nhmp-motorway-police.md, facts/nhmp-motorway-police.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
  },
  {
    slug: "pakistan-railways-ticket",
    path: "/institution/pakistan-railways-ticket/",
    portal: "pak",
    name: "Pakistan Railways — e-Ticket & Train Status",
    shortName: "Pakistan Railways",
    dept: "Pakistan Railways (Ministry of Railways)",
    category: "services",
    mode: "B",
    officialUrl: "https://www.pakrail.gov.pk",
    officialLabel: "pakrail.gov.pk",
    isNew: true,
    blurb:
      "Book train tickets and check train status on the official Pakistan Railways website — the only official address.",
    title: "Pakistan Railways e-Ticket & Train Status — MyBillPak",
    description:
      "Book Pakistan Railways tickets and check train status on pakrail.gov.pk — the sole official website. Beware lookalike booking sites.",
    intro: [
      "Pakistan Railways' sole official website is pakrail.gov.pk. Train status is available on the site, and booking is done through the e-ticketing link on that site. Booking needs an account with your name, CNIC, mobile number and email, and payment by JazzCash, Easypaisa or card.",
      "This page links only to pakrail.gov.pk. Published sources disagree about the booking subdomain, so no booking deep link is given here — use the booking link on the official website itself. Beware lookalike sites claiming to be the official Railways site.",
      "Most Railways searches are really two searches in one: booking a seat before it sells out, and checking whether the train is running to time on the day. Both begin at the same official address. Because published sources disagree about the booking subdomain, the safe habit is to start at pakrail.gov.pk every time and follow the e-ticketing link the official site itself presents, instead of bookmarking a booking address copied from a blog or a social-media post.",
      "Prepare the account details before you start choosing seats. The booking account is built on your name, CNIC, mobile number and email, and payment is taken through JazzCash, Easypaisa or card, so having the CNIC of the traveller and a working payment method beside you keeps the session from stalling halfway. Enter the traveller's own particulars carefully — correcting a name or CNIC after payment is far harder than typing it correctly the first time.",
      "Train travel connects naturally with the other federal transport pages here: NHMP for motorway advisories if part of the journey is by road, the Pakistan Airports Authority for flights, and Pakistan Post if a parcel is travelling instead of a person. MyBillPak does not sell tickets or hold seats — it explains the official booking route and sends you to pakrail.gov.pk to complete it.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Pakistan_Railways_ZCU-20_Locomotive.jpg/960px-Pakistan_Railways_ZCU-20_Locomotive.jpg",
      alt: "Pakistan Railways locomotive hauling the Jaffar Express at Attock Junction",
      caption: "Pakistan Railways locomotive with the Jaffar Express at Attock Junction. Photo: Mazahirshah, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 675,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "Open the official website www.pakrail.gov.pk.",
      "Use the e-ticketing / booking link on the official site itself.",
      "Create an account with your name, CNIC, mobile number and email.",
      "Choose your train and seats, then pay by JazzCash, Easypaisa or card.",
      "Check train status on pakrail.gov.pk before travelling.",
    ],
    stepsUr: [
      "Official website www.pakrail.gov.pk kholein.",
      "Official site par maujood e-ticketing / booking link istemal karein.",
      "Apna naam, CNIC, mobile number aur email de kar account banayein.",
      "Train aur seats muntakhib karein, phir JazzCash, Easypaisa ya card se adaigi karein.",
      "Safar se pehle pakrail.gov.pk par train ki status check karein.",
    ],
    inputs: [
      "Booking account: name, CNIC, mobile number, email",
      "Payment: JazzCash, Easypaisa or card",
      "Train status: no inputs — check on pakrail.gov.pk",
    ],
    warnings: [
      "Link only pakrail.gov.pk. Sources disagree on the booking subdomain, so this page gives no booking deep link — use the link on the official site itself.",
      "Beware lookalike sites claiming to be Pakistan Railways. The official website is pakrail.gov.pk.",
    ],
    helpline: "117",
    faqs: [
      {
        q: "What is the official Pakistan Railways website?",
        a: "www.pakrail.gov.pk — it is the sole official website, per multiple guides. Use the booking link on that site itself.",
      },
      {
        q: "What do I need to book a ticket online?",
        a: "An account with your name, CNIC, mobile number and email, and payment by JazzCash, Easypaisa or card.",
      },
      {
        q: "Can I check train status online?",
        a: "Yes — train status is available on pakrail.gov.pk.",
      },
      {
        q: "What is the Pakistan Railways helpline?",
        a: "117 is the published helpline.",
      },
      {
        q: "I found a different Railways booking website. Is it official?",
        a: "Only trust pakrail.gov.pk. Sources disagree about booking subdomains, and lookalike sites exist — book only through the link on the official website.",
      },
    ],
    related: [
      "nhmp-motorway-police",
      "pakistan-airports-authority",
      "pakistan-citizen-portal",
    ],
    keywords: "Pakistan Railways ticket booking train status pakrail 117",
    evidence: `${EVIDENCE}, Pakistan Railways row`,
  },
  {
    slug: "pakistan-airports-authority",
    path: "/institution/pakistan-airports-authority/",
    portal: "pak",
    name: "Pakistan Airports Authority & Civil Aviation",
    shortName: "Pakistan Airports Authority",
    dept: "Pakistan Airports Authority (PAA) + Pakistan Civil Aviation Authority (PCAA)",
    category: "services",
    mode: "B",
    officialUrl: "https://paa.gov.pk",
    officialLabel: "paa.gov.pk",
    isNew: true,
    blurb: "Pakistan Airports Authority guide: what PAA does, its Karachi headquarters, major airports named in official publications and where to check flight help.",
    title: "Pakistan Airports Authority (PAA): Airports and Services",
    description: "Pakistan Airports Authority guide: what PAA does, its Karachi headquarters, major airports named in official publications and where to check flight help.",
    h1: "Pakistan Airports Authority (PAA) — Airports, Services and Passenger Help",
    ctaLabel: "Visit the official PAA website",
    ctaNote: "Leaving MyBillPak opens the Pakistan Airports Authority website for official airport information and notices.",
    hideCtaUrl: true,
    ogImage: "/og-default.png",
    lastUpdated: "2026-12-17",
    dateLabel: "Last updated",
    faqHeading: "Pakistan Airports Authority FAQs — headquarters, airports and passenger help",
    quickFacts: [
      { label: "Authority", value: "Pakistan Airports Authority (PAA)" },
      { label: "Website", value: "paa.gov.pk" },
      { label: "Headquarters", value: "Terminal 1 Jinnah International Airport Karachi" },
      { label: "Publication", value: "Aeronautical Information Publication" },
      { label: "Named airports", value: "Karachi Lahore Islamabad Peshawar Gwadar" },
      { label: "Flight status", value: "Check the official portal and your airline" },
    ],
    intro: [
      "The Pakistan Airports Authority, PAA, is the authority behind Pakistan's airports, with its headquarters at Terminal 1, Jinnah International Airport, Karachi, and its official website at paa.gov.pk. The main PAA website did not load when read today, so this guide is built from PAA's official aeronautical publication and leaves flight times, charges and helplines to the live official portal and your airline.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What PAA does — and what it does not do" },
      {
        type: "paragraph",
        text: "PAA is the airports authority: its published aeronautical information covers airports, aerodromes and air navigation material used by the aviation system. Its official publication records the functional segregation of PAA and the Civil Aviation Authority, which is why older pages and documents may still carry the previous authority's name.",
      },
      {
        type: "paragraph",
        text: "That distinction helps passengers ask the right body the right question. Airport facilities, terminals and aerodrome information belong in the airports domain, while your ticket, baggage allowance, refund and flight change belong to your airline. Safety regulation questions belong to the regulator named in current official guidance, not to an airport help desk.",
      },
      {
        type: "paragraph",
        text: "Check the official portal for the latest statement of PAA's responsibilities and services. Do not rely on a copied profile page that lists services, airport counts or passenger figures without an official source and date.",
      },
      { type: "heading", level: 2, text: "Headquarters and official channels" },
      {
        type: "paragraph",
        text: "PAA's aeronautical publication gives its Aeronautical Information Management headquarters address as Terminal 1, Jinnah International Airport, Karachi, and names www.paa.gov.pk as the website. Use that address as your starting point for official notices, tenders, jobs and airport information when the site loads.",
      },
      {
        type: "paragraph",
        text: "Roman Urdu mein: flight ki maloomat hamesha airline aur official website se confirm karein. If paa.gov.pk does not load, retry later from the official address and check your airline for flight-specific information in the meantime. Do not pay a lookalike site for a PAA job application, tender document or airport pass.",
      },
      {
        type: "paragraph",
        text: "No passenger helpline number was verified on an official page read today, so none is printed here. Telephone numbers in aeronautical publications are for aeronautical information purposes and should not be presented as a general passenger helpline.",
      },
      { type: "heading", level: 2, text: "Major airports named in official PAA publication" },
      {
        type: "paragraph",
        text: "The PAA aeronautical amendment read today names, among others, Islamabad International Airport, Jinnah International Airport Karachi, Allama Iqbal International Airport Lahore, Bacha Khan International Airport Peshawar and Gwadar International Airport. Those names are useful when matching an airport on your ticket with the city and terminal you must reach.",
      },
      {
        type: "paragraph",
        text: "This page does not print a total number of PAA airports, because no total was confirmed on an official page read today. Check the official portal for the latest airport list, especially for smaller or regional airports where scheduled services can start, pause or change with little notice.",
      },
      {
        type: "paragraph",
        text: "Before travelling, confirm three things separately: the airport, the terminal if the airport has more than one, and the flight status with your airline. A correct airport with the wrong terminal, or a correct terminal on the wrong day, still means a missed flight.",
      },
      { type: "heading", level: 2, text: "Passengers: flights, baggage and airport help" },
      {
        type: "paragraph",
        text: "Your airline is the first source for departure and arrival times, delays, cancellations, check-in opening, baggage allowance and rebooking. Airport information can support that, but only the airline can change your booking or accept your baggage.",
      },
      {
        type: "paragraph",
        text: "Reach the airport with the documents your airline and destination require, and keep your ticket and identity documents accessible rather than packed away. For international travel, confirm passport, visa and destination entry requirements from official sources well before the travel day; airport staff cannot waive another country's entry rules.",
      },
      {
        type: "paragraph",
        text: "If something goes wrong at the airport, separate the problem: airline counter for ticket and baggage, airport help or information desk for terminal facilities and directions, and the relevant official agency for immigration, customs or security matters. Keeping that separation in mind gets you to the right queue faster.",
      },
      { type: "heading", level: 2, text: "Mistakes, troubleshooting and limitations" },
      {
        type: "paragraph",
        text: "The commonest passenger mistake is treating an airport authority page as a live flight board. Flight status changes by the hour and belongs to the airline operating the flight. The second mistake is using an old document or screenshot that still shows a previous authority name, old terminal arrangement or old contact detail.",
      },
      {
        type: "paragraph",
        text: "If the PAA website will not load, as it did not today, do not conclude that a notice does not exist. Retry the official address, check your airline, and for jobs or tenders confirm the notice on the official portal before paying any fee or sending documents.",
      },
      {
        type: "paragraph",
        text: "This guide cannot confirm today's flights, airport charges, parking rates, job vacancies or tender deadlines. Check the official portal for the latest figure and date, and confirm anything with a deadline on paa.gov.pk itself.",
      },
      { type: "heading", level: 2, text: "Jobs, tenders and business with PAA" },
      {
        type: "paragraph",
        text: "People also search for PAA because of jobs, tenders and airport business opportunities. Those notices carry strict deadlines, eligibility conditions and submission methods, so read the full notice on the official website rather than a summary on a jobs or tender aggregator.",
      },
      {
        type: "paragraph",
        text: "Check who the notice is issued by, where applications or bids must be submitted, and what fee, if any, the official notice itself specifies. Never send money to a personal account for a government job or tender, and keep copies of everything you submit with the date and reference.",
      },
      {
        type: "paragraph",
        text: "Browse the Pakistan portal hub for related federal services, and return to paa.gov.pk for the current notice list. If a notice cannot be found on the official site, treat a forwarded copy with caution until it can be matched there.",
      },
      {
        type: "paragraph",
        text: "Plan the journey to the airport as carefully as the flight itself. Confirm the route, allow for city traffic and security queues, and agree where family members will wait or meet you, because terminal access rules can limit who may enter. Keep a charged phone, your airline booking reference and the address of your destination or hotel ready for the forms and questions that travel can involve. If you are receiving someone, confirm the flight has landed with the airline before leaving home, and agree a clear meeting point outside the arrivals area in case mobile signals or crowds make contact difficult.",
      },
      {
        type: "paragraph",
        text: "Sources and disclaimer: Facts above are drawn from the official source listed in the SEO spec, read on 17 December 2026; the main paa.gov.pk site did not load today. MyBillPak is an independent information site, not a government department; airport services, notices and flight information change, so confirm the latest position on the official portal before acting.",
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
          { label: "Pakistan portal hub", href: "/pak-portal/" },
          { label: "PTA DIRBS IMEI check", href: "/institution/pta-dirbs-imei-check/" },
          { label: "NHMP Motorway Police", href: "/institution/nhmp-motorway-police/" },
          { label: "Pakistan Railways ticket", href: "/institution/pakistan-railways-ticket/" },
          { label: "Pakistan Post tracking", href: "/institution/pakistan-post-tracking/" },
          { label: "SECP company search", href: "/institution/secp-company-search/" },
        ],
      },
    ],
    sources: [
      { label: "PAA aeronautical publication main page", href: "https://paawebadmin.paa.gov.pk/media/eaip/02-25/eAIP/main.html" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "What is the Pakistan Airports Authority?", a: "PAA is Pakistan's airports authority, publishing aeronautical information and running airport functions." },
      { q: "What is the official PAA website?", a: "paa.gov.pk; retry the official address if it does not load." },
      { q: "Where is PAA headquarters?", a: "Terminal 1, Jinnah International Airport, Karachi, per its aeronautical publication." },
      { q: "Which major airports are named in PAA publication?", a: "Islamabad, Jinnah Karachi, Allama Iqbal Lahore, Bacha Khan Peshawar and Gwadar are named in the amendment read today." },
      { q: "How many airports does PAA run?", a: "No total was verified today; check the official portal for the latest airport list." },
      { q: "Where do I check my flight status?", a: "With your airline first; it controls delays, cancellations and rebooking." },
      { q: "Who handles baggage and refunds?", a: "Your airline, not the airport authority." },
      { q: "Why do old documents mention another authority?", a: "PAA publication records functional segregation of PAA and the Civil Aviation Authority." },
      { q: "Where are PAA jobs and tenders published?", a: "Read the full notice on paa.gov.pk and confirm deadlines there before applying." },
      { q: "What is the PAA helpline?", a: "No passenger helpline was verified today; use contact details from the official site only." },
    ],
    related: ["pta-dirbs-imei-check", "nhmp-motorway-police", "pakistan-railways-ticket", "pakistan-post-tracking"],
    keywords: "paa.gov.pk, pakistan airports authority headquarters, jinnah international airport karachi, allama iqbal international airport lahore, islamabad international airport paa, pakistan airports authority",
    evidence: "Content pack + facts 2026-12-17: mybill-batch-2026-12-17/content/pakistan-airports-authority.md, facts/pakistan-airports-authority.facts.md (verify-first; check-portal items worded as such; Last updated, not Last verified).",
  },
  {
    slug: "fpsc-apply-result",
    diagram: "psid-fpsc",
    path: "/institution/fpsc-apply-result/",
    portal: "pak",
    name: "FPSC — Apply Online & Results",
    shortName: "FPSC",
    dept: "Federal Public Service Commission",
    category: "jobs",
    mode: "B",
    officialUrl: "https://www.fpsc.gov.pk",
    officialLabel: "fpsc.gov.pk",
    isNew: true,
    blurb:
      "Apply for federal government jobs and check FPSC results and roll number slips on the official FPSC website.",
    title: "FPSC Apply Online & Results — MyBillPak",
    description:
      "Apply for FPSC federal jobs and check results and roll number slips on fpsc.gov.pk: CNIC-based application, PSID fee, tracking ID.",
    intro: [
      "The Federal Public Service Commission (FPSC) recruits for federal government posts. Applications are made online on fpsc.gov.pk, using your CNIC for each post — there is no permanent account; a tracking ID is issued for each application. The fee is paid through a 16-digit PSID challan (Rs 600 for BS-16/17 posts, per the September 2025 notice).",
      "Roll number slips are collected with your CNIC and tracking ID, and results are published as roll-number PDF lists on the FPSC website.",
      "Treat the advertisement as the contract. It states the post, the eligibility and how the fee is to be paid through the PSID challan, and applying against a post whose requirements you do not meet wastes the fee however carefully the form is filled. Keep the tracking ID and fee record together from the day you apply; when the slip or result stage arrives, that small file is what turns a panic into a two-minute download.",
      "Federal recruitment connects to the education and profession pages around it: HEC degree attestation for documents, HEC scholarships for further study, and PEC, PMDC and PNMC registration where a post demands a professional licence. MyBillPak does not accept applications or publish results — everything happens on fpsc.gov.pk, and this page maps the stages so you arrive at each one prepared.",
    ],
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/a/a1/Shahra-e-Dastoor%2C_Islamabad%2C_Pakistan.jpg",
      alt: "Shahra-e-Dastoor road in Islamabad with a government signboard",
      caption: "Shahra-e-Dastoor, Islamabad, the federal government district. Photo: Msirfankhalid, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 505,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "Open the official FPSC website at fpsc.gov.pk and read the advertisement for the post you want.",
      "Apply online with your CNIC — a tracking ID is issued for the application (there is no permanent account).",
      "Pay the fee through the 16-digit PSID challan as the advertisement directs.",
      "Download your roll number slip with your CNIC and tracking ID before the test.",
      "Check results on fpsc.gov.pk — results are published as roll-number PDF lists.",
    ],
    stepsUr: [
      "Official FPSC website fpsc.gov.pk kholein aur us post ka ishtehar parhein jis ke liye darkhwast deni hai.",
      "Apne CNIC se online darkhwast dein — har darkhwast par tracking ID jari hoti hai (koi mustaqil account nahi hota).",
      "Fee 16-digit PSID challan se ada karein, jaisa ishtehar mein likha ho.",
      "Test se pehle apna roll number slip CNIC aur tracking ID se download karein.",
      "Natija fpsc.gov.pk par check karein — natai roll number PDF lists ki shakal mein shaya hote hain.",
    ],
    inputs: [
      "Application: CNIC for each post (tracking ID is issued)",
      "Fee: 16-digit PSID challan (Rs 600 for BS-16/17, per Sep 2025 notice)",
      "Roll number slip: CNIC plus tracking ID",
      "Results: roll-number PDF lists on the FPSC website",
    ],
    warnings: [
      "Apply only through fpsc.gov.pk. Older sources cite other apply portals — use the official website as the entry point.",
      "Never pay anyone who promises an FPSC job or a guaranteed result. FPSC recruitment is by test and merit only.",
    ],
    helpline: "051-111-000-248",
    faqs: [
      {
        q: "Do I need an FPSC account to apply?",
        a: "No permanent account — you apply with your CNIC for each post, and a tracking ID is issued for that application.",
      },
      {
        q: "How do I pay the FPSC fee?",
        a: "Through a 16-digit PSID challan, as the advertisement directs. The fee is Rs 600 for BS-16/17 posts, per the September 2025 notice.",
      },
      {
        q: "How do I get my roll number slip?",
        a: "From fpsc.gov.pk with your CNIC and the tracking ID issued when you applied.",
      },
      {
        q: "How are FPSC results published?",
        a: "As roll-number PDF lists on the FPSC website — find your roll number in the list for your post.",
      },
      {
        q: "What is the FPSC helpline?",
        a: "051-111-000-248 is the published helpline.",
      },
    ],
    related: [
      "hec-degree-attestation",
      "pec-engineer-verification",
      "pakistan-citizen-portal",
    ],
    keywords: "FPSC apply result roll number slip jobs federal PSID",
    evidence: `${EVIDENCE}, FPSC row`,
  },
  {
    slug: "hec-degree-attestation",
    diagram: "degree-certificate",
    path: "/institution/hec-degree-attestation/",
    portal: "pak",
    name: "HEC — Degree Attestation & Equivalence",
    shortName: "HEC Attestation",
    dept: "Higher Education Commission",
    category: "verification",
    mode: "B",
    officialUrl: "https://eservices.hec.gov.pk",
    officialLabel: "eservices.hec.gov.pk",
    isNew: true,
    blurb:
      "Get your degree attested online from HEC — fully paperless since May 2026, with a blockchain-secured e-Attestation Certificate.",
    title: "HEC Degree Attestation Online — MyBillPak",
    description:
      "HEC degree attestation online at eservices.hec.gov.pk: CNIC signup, degree details, scans, Rs 3,000 per document — e-Attestation Certificate.",
    intro: [
      "The Higher Education Commission (HEC) attests degrees fully online and paperless since 11 May 2026, through eservices.hec.gov.pk. You create an account, enter the degree details, upload your CNIC and document scans, and pay the fee — then download the e-Attestation Certificate, which is blockchain-secured, from your account.",
      "The fee is Rs 3,000 per document, payable through 1-Link/1Bill. Foreign degrees need an equivalence letter first, and only then attestation. Degree verification is also available on the HEC website's verification page.",
      "Degree attestation is usually the last document standing between a graduate and a deadline: a job application, an admission file, a visa process or an employer's verification demand. The move to a fully online, paperless system changes the practical advice completely — there is no office queue to join and no agent who can shorten one. The work is now in your own hands: an account, accurate degree details, clean scans and the fee payment, all on the eServices portal.",
      "Most delays are self-inflicted at the data-entry stage. The level, title, session and registration or roll number you type must match the degree itself, and the CNIC and document scans must be legible PDFs, because the e-Attestation Certificate is issued against exactly what you submitted. Foreign-degree holders have one extra step in front: the equivalence letter comes first, and attestation follows it, so starting the equivalence early protects the deadline that made you search for this page.",
      "Attestation connects to HEC scholarships, FPSC applications and the PEC, PMDC and PNMC professional registers on this portal — the places attested documents are usually demanded next.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Jehanzeb_Hafeez.jpg/960px-Jehanzeb_Hafeez.jpg",
      alt: "Graduates in red gowns at a university convocation in Pakistan",
      caption: "Graduates at the UVAS Convocation 2018. Photo: Jehanzeb Hafeez, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 600,
      variant: "card",
      after: 1,
    },
    stepsEn: [
      "Open eservices.hec.gov.pk and create an account with your CNIC or passport.",
      "Enter the degree details: level, title, session and registration or roll number.",
      "Upload your CNIC and the document scans as PDF files.",
      "Pay the fee of Rs 3,000 per document through 1-Link/1Bill.",
      "Download the e-Attestation Certificate (blockchain-secured) from your account when it is issued.",
    ],
    stepsUr: [
      "eservices.hec.gov.pk kholein aur CNIC ya passport se account banayein.",
      "Degree ki maloomat darj karein: level, title, session aur registration ya roll number.",
      "Apna CNIC aur documents ke scans PDF mein upload karein.",
      "Har document ki Rs 3,000 fee 1-Link/1Bill se ada karein.",
      "Jab jari ho to apne account se e-Attestation Certificate (blockchain-secured) download karein.",
    ],
    inputs: [
      "Account signup: CNIC or passport",
      "Degree details: level, title, session, registration or roll number",
      "CNIC and document scans as PDF files",
      "Fee: Rs 3,000 per document, through 1-Link/1Bill",
    ],
    warnings: [
      "Attestation is fully online and paperless since 11 May 2026 — nobody needs to visit an office or pay an agent for it.",
      "Foreign degrees need an equivalence letter first, then attestation. Do not pay anyone who promises attestation without the documents.",
    ],
    helpline: "111-119-432",
    faqs: [
      {
        q: "How do I get my degree attested by HEC?",
        a: "Online at eservices.hec.gov.pk: create an account with your CNIC or passport, enter the degree details, upload your CNIC and document scans as PDFs, pay Rs 3,000 per document, and download the e-Attestation Certificate from your account.",
      },
      {
        q: "Is HEC attestation paperless now?",
        a: "Yes — degree attestation has been fully online and paperless since 11 May 2026.",
      },
      {
        q: "What is the HEC attestation fee?",
        a: "Rs 3,000 per document, payable through 1-Link/1Bill.",
      },
      {
        q: "What is the e-Attestation Certificate?",
        a: "A blockchain-secured attestation certificate you download from your HEC eServices account once attestation is complete.",
      },
      {
        q: "I have a foreign degree. What do I do first?",
        a: "Get an equivalence letter first, and then apply for attestation. The HEC website also has a degree verification page.",
      },
    ],
    related: [
      "fpsc-apply-result",
      "pec-engineer-verification",
      "pmdc-doctor-verification",
    ],
    keywords: "HEC degree attestation equivalence eServices e-Attestation",
    evidence: `${EVIDENCE}, HEC row`,
  },
  {
    slug: "pec-engineer-verification",
    path: "/institution/pec-engineer-verification/",
    portal: "pak",
    name: "PEC — Engineer Verification & Renewal",
    shortName: "PEC Verification",
    dept: "Pakistan Engineering Council",
    category: "verification",
    mode: "B",
    officialUrl: "https://my.pec.org.pk",
    officialLabel: "my.pec.org.pk",
    isNew: true,
    blurb:
      "Verify a PEC-registered engineer and renew registration on the new Smart PEC portal — the old verification portal closed in Nov 2026.",
    title: "PEC Engineer Verification & Renewal — MyBillPak",
    description:
      "Verify a PEC engineer by name or registration number on my.pec.org.pk — the new Smart PEC portal (old portal closed 23 Nov 2026).",
    intro: [
      "The Pakistan Engineering Council's portal moved on 23 November 2026: the old verification portal (verification.pec.org.pk) is closed, and the limited portal.pec.org.pk only finishes already-paid applications. Everyone else must use the new Smart PEC portal at my.pec.org.pk — verification is at my.pec.org.pk/verification.",
      "Engineers log in with the email and password from the old portal. Renewal needs the PEC number, documents and fee (Registered Engineer Rs 1,000 per year, plus Rs 500 per year of arrears). Plastic cards were replaced by the PEC e-Card on 1 December 2026, also available in the NADRA Pak ID app.",
      "For engineers, renewal is the recurring task behind most visits. Logging in with the old portal's email and password, submitting the PEC number and documents, and clearing any arrears years keeps the registration — and now the e-Card that replaced the plastic card — current. Letting years accumulate makes renewal heavier, so treating it as an annual habit rather than a rescue operation is the cheaper course in every sense.",
      "Engineer verification is one of the professional-register checks grouped on this portal with PMDC for doctors, PNMC for nurses and midwives, and the Pakistan Bar Council for advocates, while HEC attestation covers the degree documents behind them. MyBillPak does not verify engineers or renew registrations — the search and renewal happen on my.pec.org.pk, linked above.",
    ],
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/e/ea/Peclogo.jpg",
      alt: "Pakistan Engineering Council logo",
      caption: "The Pakistan Engineering Council logo. Photo: Laeq77, CC BY-SA 3.0, via Wikimedia Commons.",
      width: 900,
      height: 997,
      variant: "inset",
      after: 1,
    },
    stepsEn: [
      "Open the new Smart PEC portal at my.pec.org.pk.",
      "For verification, go to my.pec.org.pk/verification and search by name or registration number.",
      "To renew, log in with the email and password from the old portal.",
      "Submit the renewal with your PEC number and documents, and pay the fee (Registered Engineer Rs 1,000 per year, plus Rs 500 per year of arrears).",
      "Your PEC e-Card (which replaced plastic cards on 1 December 2026) is also available in the NADRA Pak ID app.",
    ],
    stepsUr: [
      "Naya Smart PEC portal my.pec.org.pk kholein.",
      "Verification ke liye my.pec.org.pk/verification par ja kar naam ya registration number se talash karein.",
      "Renewal ke liye purane portal wali email aur password se login karein.",
      "Apna PEC number aur documents ke sath renewal submit karein aur fee ada karein (Registered Engineer Rs 1,000 salana, aur baqaya har saal ke Rs 500).",
      "Aapka PEC e-Card (jo 1 December 2026 se plastic card ki jagah hai) NADRA Pak ID app mein bhi dastiyab hai.",
    ],
    inputs: [
      "Login: email and password from the old portal",
      "Renewal: PEC number, documents, fee (RE Rs 1,000/year + Rs 500/year arrears)",
      "Verification: name or registration number",
    ],
    warnings: [
      "The old portal verification.pec.org.pk is closed (23 Nov 2026). Use my.pec.org.pk only — any site still pointing to the old verification portal is outdated.",
      "Plastic PEC cards were replaced by the PEC e-Card on 1 December 2026.",
    ],
    helpline: "051-111-111-732",
    faqs: [
      {
        q: "Where do I verify a PEC engineer now?",
        a: "On the new Smart PEC portal at my.pec.org.pk/verification — search by name or registration number. The old verification.pec.org.pk closed on 23 November 2026.",
      },
      {
        q: "What happened to the old PEC portal?",
        a: "It was replaced on 23 November 2026 by my.pec.org.pk. The old portal.pec.org.pk only finishes already-paid applications.",
      },
      {
        q: "What is the PEC renewal fee?",
        a: "For a Registered Engineer, Rs 1,000 per year plus Rs 500 per year of arrears. Renewal needs your PEC number and documents.",
      },
      {
        q: "Do PEC plastic cards still exist?",
        a: "No — plastic cards were replaced by the PEC e-Card on 1 December 2026. The e-Card is also available in the NADRA Pak ID app.",
      },
      {
        q: "How do I log in to the new PEC portal?",
        a: "With the email and password from the old portal, at my.pec.org.pk.",
      },
    ],
    related: [
      "hec-degree-attestation",
      "pmdc-doctor-verification",
      "pnmc-nurse-verification",
    ],
    keywords: "PEC engineer verification renewal Smart PEC e-Card registration",
    evidence: `${EVIDENCE}, PEC row`,
  },
  {
    slug: "pmdc-doctor-verification",
    path: "/institution/pmdc-doctor-verification/",
    portal: "pak",
    name: "PMDC — Doctor Licence Verification",
    shortName: "PMDC Verification",
    dept: "Pakistan Medical & Dental Council",
    category: "verification",
    mode: "B",
    officialUrl: "https://pmdc.pk",
    officialLabel: "pmdc.pk",
    isNew: true,
    blurb:
      "Verify a doctor's PMDC licence free — by registration number, name or father's name — and check its validity and qualifications.",
    title: "PMDC Doctor Licence Verification — MyBillPak",
    description:
      "Verify a PMDC doctor licence free by registration number, name or father's name on pmdc.pk — check validity and registered qualifications.",
    intro: [
      "The Pakistan Medical & Dental Council's website, pmdc.pk, offers a free public search to verify a doctor's licence: enter the PMDC registration number, the full name, or the father's name — no login is needed. The result shows the licence validity (\"License Valid Upto\") and the registered qualifications.",
      "Practitioners renew through the practitioner login at portal.pmdc.pk. Inactive licences must be renewed by 8 February 2027, per the December 2026 notice.",
      "Patients usually search for PMDC verification at a moment of doubt: a new clinic, a name board with several degrees listed, or a practitioner recommended by someone else. The public search exists for exactly that moment. Because it needs no account and no fee, there is no reason to rely on a framed certificate on a wall — the register entry, with its validity date and registered qualifications, is the record that counts.",
      "Read the result in two parts. The \"License Valid Upto\" date tells you whether the licence is currently valid, while the qualifications list tells you what the council has actually registered against that name. A valid licence with no specialist qualification registered is a different picture from a valid licence with one, and the distinction matters before surgery, long-term treatment or any procedure where the claimed speciality is the reason you chose that doctor.",
      "Doctor verification belongs with the other health and professional registers on this portal: PNMC for nurses, midwives and LHVs, PEC for engineers and the Pakistan Bar Council for advocates. If your concern is hospital cover rather than the practitioner, the Sehat Sahulat eligibility check is the related page. MyBillPak does not verify any doctor itself — the check happens on pmdc.pk, and this page simply shows you how to run it and how to read what comes back.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Pims2.jpg/960px-Pims2.jpg",
      alt: "Main building of the Pakistan Institute of Medical Sciences in Islamabad",
      caption: "The main building of the Pakistan Institute of Medical Sciences (PIMS), Islamabad. Photo: Imran.doctor, CC0, via Wikimedia Commons.",
      width: 900,
      height: 489,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "Open the official PMDC website at pmdc.pk.",
      "Go to the public licence search.",
      "Enter the PMDC registration number, the doctor's full name, or the father's name.",
      "Submit and read the result: licence validity (\"License Valid Upto\") and registered qualifications.",
      "Practitioners renew through the practitioner login at portal.pmdc.pk.",
    ],
    stepsUr: [
      "Official PMDC website pmdc.pk kholein.",
      "Public licence search par jayein.",
      "PMDC registration number, doctor ka pura naam, ya walid ka naam darj karein.",
      "Submit karein — natije mein licence ki validity (\"License Valid Upto\") aur registered qualifications nazar aayen gi.",
      "Practitioners renewal ke liye portal.pmdc.pk par practitioner login istemal karein.",
    ],
    inputs: [
      "Public search: PMDC registration number, full name, or father's name — no login, free",
      "Practitioner login (renewal): portal.pmdc.pk",
    ],
    warnings: [
      "Check the licence validity (\"License Valid Upto\") before trusting any medical practitioner — the public search is free and needs no login.",
      "Inactive licences must be renewed by 8 February 2027, per the December 2026 notice.",
    ],
    helpline: "051-9190000",
    faqs: [
      {
        q: "How do I verify a doctor's PMDC licence?",
        a: "On pmdc.pk, use the public licence search with the PMDC registration number, the doctor's full name, or the father's name. No login is needed and it is free.",
      },
      {
        q: "What does the PMDC search show?",
        a: "The licence validity (\"License Valid Upto\") and the doctor's registered qualifications.",
      },
      {
        q: "Do I need an account to check a doctor?",
        a: "No — the public search is free and needs no login. Only practitioners logging in to renew use portal.pmdc.pk.",
      },
      {
        q: "What is the renewal deadline for inactive licences?",
        a: "Inactive licences must be renewed by 8 February 2027, per the December 2026 notice.",
      },
      {
        q: "What is the PMDC helpline?",
        a: "051-9190000 (extension 103 for the relevant desk).",
      },
    ],
    related: [
      "pnmc-nurse-verification",
      "pec-engineer-verification",
      "hec-degree-attestation",
    ],
    keywords: "PMDC doctor licence verification registration medical",
    evidence: `${EVIDENCE}, PMDC row`,
  },
  {
    slug: "pnmc-nurse-verification",
    path: "/institution/pnmc-nurse-verification/",
    portal: "pak",
    name: "PNMC — Nurse Licence Verification",
    shortName: "PNMC Verification",
    dept: "Pakistan Nursing & Midwifery Council (PNMC)",
    category: "verification",
    mode: "B",
    officialUrl: "https://pnmc.gov.pk",
    officialLabel: "pnmc.gov.pk",
    isNew: true,
    blurb:
      "Verify a nurse, midwife or LHV licence free with CNIC or passport on the Pakistan Nursing & Midwifery Council portal.",
    title: "PNMC Nurse Licence Verification — MyBillPak",
    description:
      "Verify a PNMC nurse licence free with CNIC or passport on pnmc.gov.pk — Track Nursing Professionals. PNC is now PNMC.",
    intro: [
      "The Pakistan Nursing Council is now the Pakistan Nursing & Midwifery Council (PNMC, under the amended Act 2023). Its official site is pnmc.gov.pk, with the online portal at online.pnmc.gov.pk. The old pnc.org.pk portal is legacy — use pnmc.gov.pk.",
      "The public licence check (\"Track Nursing Professionals\") is free and needs no login: enter a CNIC or passport number. It covers nurses, Lady Health Visitors (LHVs), midwives, community midwives and Certified Nursing Assistants (CNAs). A formal verification letter needs an application form, Rs 1,000 (local) or Rs 10,000 (foreign), plus the registration card and diplomas.",
      "Hospitals, clinics and families hiring home nursing care all face the same question: is this nurse, midwife or LHV actually registered? The PNMC public check answers it without an account or a fee, using the CNIC or passport number of the professional. Because the council's name changed from PNC to PNMC, older bookmarks and printed references may point at the legacy portal — the current register lives on pnmc.gov.pk, and that is the address this page links.",
      "Keep the two PNMC products separate in your mind. The free \"Track Nursing Professionals\" check is for a quick public confirmation before treatment or hiring. A formal verification letter is a different, document-based process with its own form, fee and attachments, typically needed where an employer or an overseas body requires written confirmation. Asking for the letter when a free check would do wastes money; relying on a screenshot of the free check where a formal letter is demanded wastes time.",
      "Nurse verification pairs with PMDC doctor verification on this portal, with PEC and Pakistan Bar Council checks covering engineers and advocates; for treatment cover rather than registration, see Sehat Sahulat eligibility.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Cowasjee_Foundation_for_Nurses..jpg/960px-Cowasjee_Foundation_for_Nurses..jpg",
      alt: "Cowasjee Foundation for Nurses building",
      caption: "The Cowasjee Foundation for Nurses building. Photo: Zunairaghaffar, CC BY-SA 3.0, via Wikimedia Commons.",
      width: 900,
      height: 532,
      variant: "card",
      after: 1,
    },
    stepsEn: [
      "Open the official PNMC website at pnmc.gov.pk.",
      "Go to the public licence check (\"Track Nursing Professionals\").",
      "Enter the CNIC or passport number and submit — the check is free and needs no login.",
      "For a formal verification letter, use the application form on the PNMC site with the registration card and diplomas (Rs 1,000 local / Rs 10,000 foreign).",
    ],
    stepsUr: [
      "Official PNMC website pnmc.gov.pk kholein.",
      "Public licence check (\"Track Nursing Professionals\") par jayein.",
      "CNIC ya passport number darj karke submit karein — check muft hai aur login ki zaroorat nahi.",
      "Formal verification letter ke liye PNMC site par application form, registration card aur diplomas ke sath darkhwast dein (Rs 1,000 local / Rs 10,000 foreign).",
    ],
    inputs: [
      "Public licence check: CNIC or passport number — free, no login",
      "Formal verification letter: application form + Rs 1,000 (local) / Rs 10,000 (foreign) + registration card + diplomas",
    ],
    warnings: [
      "PNC is now PNMC — the old pnc.org.pk portal is legacy. Use pnmc.gov.pk and online.pnmc.gov.pk only.",
      "The public check covers nurses, LHVs, midwives, community midwives and CNAs.",
    ],
    faqs: [
      {
        q: "How do I verify a nurse's licence?",
        a: "On pnmc.gov.pk, use \"Track Nursing Professionals\" with the CNIC or passport number. The check is free and needs no login.",
      },
      {
        q: "Is the Pakistan Nursing Council now called PNMC?",
        a: "Yes — it is now the Pakistan Nursing & Midwifery Council (PNMC, amended Act 2023). The official site is pnmc.gov.pk; pnc.org.pk is legacy.",
      },
      {
        q: "Who does the PNMC check cover?",
        a: "Nurses, Lady Health Visitors (LHVs), midwives, community midwives and Certified Nursing Assistants (CNAs).",
      },
      {
        q: "How do I get a formal verification letter?",
        a: "Apply on the PNMC site with the application form, your registration card and diplomas. The fee is Rs 1,000 for local verification and Rs 10,000 for foreign verification.",
      },
      {
        q: "What is the PNMC online portal?",
        a: "online.pnmc.gov.pk — reached from the main PNMC website at pnmc.gov.pk.",
      },
    ],
    related: [
      "pmdc-doctor-verification",
      "pec-engineer-verification",
      "pakistan-bar-council-verification",
    ],
    keywords: "PNMC nurse licence verification PNC midwife LHV CNA",
    evidence: `${EVIDENCE}, PNC (PNMC) row`,
  },
  {
    slug: "pakistan-bar-council-verification",
    path: "/institution/pakistan-bar-council-verification/",
    portal: "pak",
    name: "Pakistan Bar Council — Advocate Verification",
    shortName: "Pakistan Bar Council",
    dept: "Pakistan Bar Council",
    category: "verification",
    mode: "B",
    officialUrl: "https://pakistanbarcouncil.org",
    officialLabel: "pakistanbarcouncil.org",
    isNew: true,
    blurb:
      "Verify a Supreme Court advocate by name on the Pakistan Bar Council site — provincial lawyers are checked on provincial councils.",
    title: "Pakistan Bar Council Advocate Verification — MyBillPak",
    description:
      "Verify a Supreme Court advocate by name on pakistanbarcouncil.org. PBC covers Supreme Court advocates only — provincial checks routed here.",
    intro: [
      "The Pakistan Bar Council's website, pakistanbarcouncil.org, offers a name search for Supreme Court advocates — about 6,550 were listed in October 2026. That is the limit of what PBC itself covers.",
      "Provincial advocates are verified on their provincial bar councils, not on the PBC site: Punjab on portal.pbbarcouncil.com (by CNIC or mobile), Islamabad on ibc.org.pk (by name), and Sindh on advocates.sindhbarcouncil.org. This page routes you correctly instead of pretending one search covers every lawyer in Pakistan.",
      "Most people land on this page with one practical question: is the advocate in front of me really enrolled, and with which council? The answer depends on where that advocate practises. A name that does not appear in the Pakistan Bar Council search is not automatically a fake lawyer — it may simply belong to a provincial roll, which is exactly why this guide separates the Supreme Court list from the Punjab, Islamabad and Sindh routes instead of treating one search box as a national register.",
      "Before you hand over a brief or a fee, match the search to the court. Ask the advocate which council enrolled them and in which courts they appear, then check that council's own portal using the input it asks for — a name for Supreme Court and Islamabad advocates, a CNIC or mobile number in Punjab. If the details you were given do not match what the council shows, pause and ask for the enrolment particulars in writing rather than relying on a visiting card or a forwarded screenshot.",
      "Advocate verification sits in the same family of professional checks as the PMDC doctor licence search, the PNMC nurse check and PEC engineer verification on this portal: each regulator keeps its own register, and each register answers only for its own profession. MyBillPak does not verify any advocate itself — it explains which official register applies and sends you to that council's website to run the check.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Supreme_Court_of_Pakistan%2C_Islamabad_by_Usman_Ghani.jpg/960px-Supreme_Court_of_Pakistan%2C_Islamabad_by_Usman_Ghani.jpg",
      alt: "Supreme Court of Pakistan building in Islamabad",
      caption: "The Supreme Court of Pakistan, Islamabad — the Pakistan Bar Council register covers Supreme Court advocates. Photo: Usman.pg, CC BY-SA 3.0, via Wikimedia Commons.",
      width: 900,
      height: 605,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Open the Pakistan Bar Council website at pakistanbarcouncil.org.",
      "Use the advocate name search to check a Supreme Court advocate.",
      "For a Punjab advocate, use the Punjab Bar Council portal at portal.pbbarcouncil.com (search by CNIC or mobile).",
      "For an Islamabad advocate, use ibc.org.pk (search by name). For a Sindh advocate, use advocates.sindhbarcouncil.org.",
    ],
    stepsUr: [
      "Pakistan Bar Council ki website pakistanbarcouncil.org kholein.",
      "Supreme Court advocate ko check karne ke liye advocate name search istemal karein.",
      "Punjab ke advocate ke liye Punjab Bar Council portal portal.pbbarcouncil.com istemal karein (CNIC ya mobile se search).",
      "Islamabad ke advocate ke liye ibc.org.pk (naam se), aur Sindh ke advocate ke liye advocates.sindhbarcouncil.org istemal karein.",
    ],
    inputs: [
      "Supreme Court advocates: name search on pakistanbarcouncil.org",
      "Punjab advocates: CNIC or mobile on portal.pbbarcouncil.com",
      "Islamabad advocates: name on ibc.org.pk",
      "Sindh advocates: advocates.sindhbarcouncil.org",
    ],
    warnings: [
      "The Pakistan Bar Council covers Supreme Court advocates only. A lawyer who practises in a province is verified on that province's bar council, not here.",
    ],
    faqs: [
      {
        q: "How do I verify a Supreme Court advocate?",
        a: "By name search on pakistanbarcouncil.org — about 6,550 Supreme Court advocates were listed in October 2026.",
      },
      {
        q: "Can I verify a Punjab lawyer on the PBC site?",
        a: "No. Punjab advocates are verified on the Punjab Bar Council portal at portal.pbbarcouncil.com, by CNIC or mobile.",
      },
      {
        q: "Where do I verify an Islamabad advocate?",
        a: "On the Islamabad Bar Council website, ibc.org.pk, by name.",
      },
      {
        q: "Where do I verify a Sindh advocate?",
        a: "On the Sindh Bar Council advocates portal at advocates.sindhbarcouncil.org.",
      },
      {
        q: "Does the PBC site list every lawyer in Pakistan?",
        a: "No — it lists Supreme Court advocates only. Provincial lawyers are on their provincial councils' portals.",
      },
    ],
    related: [
      "pnmc-nurse-verification",
      "pmdc-doctor-verification",
      "pec-engineer-verification",
    ],
    keywords: "Pakistan Bar Council advocate verification Supreme Court lawyer",
    evidence: `${EVIDENCE}, PBC row`,
  },
  {
    slug: "bisp-8171-eligibility",
    diagram: "cnic-card",
    path: "/institution/bisp-8171-eligibility/",
    portal: "pak",
    name: "BISP 8171 — Eligibility & Payment Check",
    shortName: "BISP 8171",
    dept: "Benazir Income Support Programme",
    category: "welfare",
    mode: "B",
    officialUrl: "https://8171.bisp.gov.pk",
    officialLabel: "8171.bisp.gov.pk",
    isNew: true,
    blurb:
      "Check BISP Kafalat eligibility and payment status free on the official 8171 portal or by SMS — current amount Rs 14,500 per quarter.",
    title: "BISP 8171 Eligibility & Payment Check 2026 — Rs 14,500",
    description:
      "Check BISP 8171 eligibility and Kafalat payment status free by CNIC or SMS. Current quarterly amount Rs 14,500, digital wallet and helpline 0800-26477.",
    h1: "BISP 8171 — Eligibility, Payment Status & Rs 14,500 Kafalat",
    ctaLabel: "Check eligibility on the official 8171 portal",
    ctaNote:
      "You are leaving MyBillPak for BISP's own website; enter your CNIC only there, never on a lookalike page.",
    hideCtaUrl: true,
    ogImage: "/og-welfare-support.png",
    lastUpdated: "2026-12-13",
    dateLabel: "Last verified",
    faqHeading: "BISP 8171 questions beneficiaries ask most",
    quickFacts: [
      { label: "Quarterly Kafalat amount", value: "Rs 14,500 (raised March 2026)" },
      { label: "Eligibility check", value: "8171.bisp.gov.pk or SMS CNIC to 8171" },
      { label: "Only official BISP number", value: "8171" },
      { label: "Helpline", value: "0800-26477" },
      { label: "Payment route", value: "Digital wallet on free Benazir SIM" },
      { label: "Registration", value: "Free survey at BISP tehsil centres" },
    ],
    intro: [
      "BISP's 8171 service answers the two questions beneficiary families ask most: are we eligible for Benazir Kafalat, and has the quarterly payment been released? The check is free on the official portal at 8171.bisp.gov.pk, where you enter the woman's CNIC number and the code shown in the image, or by sending the CNIC by SMS to 8171. BISP states that 8171 is its only official number and that messages from any other number are fake, so treat every other “8171” website or sender with suspicion.",
    ],
    sections: [
      { type: "heading", level: 2, text: "Checking payment and eligibility status" },
      {
        type: "list",
        ordered: true,
        items: [
          "Open 8171.bisp.gov.pk by typing the address yourself.",
          "Enter the beneficiary's CNIC number and the code shown in the image, then submit.",
          "Read the household eligibility result shown for that CNIC.",
          "Without internet, send the CNIC by SMS to 8171 and read the reply; BISP services, including registration, are free.",
        ],
      },
      {
        type: "table",
        headers: ["Channel", "What you need", "Use it for"],
        rows: [
          ["8171.bisp.gov.pk portal", "CNIC number + image code", "Household eligibility result"],
          ["SMS to 8171", "CNIC sent from your phone", "Eligibility reply without internet"],
          ["Digital wallet SMS", "Free Benazir SIM in your phone", "Payment credited and withdrawal confirmation"],
          ["Helpline 0800-26477", "CNIC details for the call", "Deductions, complaints and guidance"],
          ["BISP tehsil office", "Original CNIC", "Survey, SIM collection and unresolved cases"],
        ],
      },
      { type: "heading", level: 2, text: "How much Kafalat pays, and when" },
      {
        type: "paragraph",
        text: "In its official release of 10 March 2026, BISP raised the Benazir Kafalat quarterly stipend from Rs 13,500 to Rs 14,500 for eligible women, with disbursement of the new instalment starting that day; Benazir Taleemi Wazaif and Benazir Nashonuma stipends were also raised by Rs 500 each. Payments follow the quarterly cycle rather than a fixed date for every family, so the wallet SMS and the 8171 check — not a date circulating on social media — tell you whether your household's instalment has actually been released.",
      },
      { type: "heading", level: 2, text: "Collecting the payment through the digital wallet" },
      {
        type: "paragraph",
        text: "BISP has moved Kafalat payments to a digital wallet linked to a free Benazir SIM, and announced that from July 2026 all payments would be made through these wallets. Collect the SIM only from a BISP office, taking your original CNIC and your own mobile phone so staff can insert and activate it. Once money is credited you receive an SMS, the funds stay safely in the wallet until you withdraw, and authorised bank retailers or agents can pay it out after biometric verification with your original CNIC.",
      },
      {
        type: "list",
        items: [
          "Never hand your mobile phone or SIM to a retailer or agent; only your original CNIC and biometric verification are needed.",
          "Count the cash against the SMS amount before leaving, and keep the confirmation SMS as proof.",
          "If fingerprints cannot be verified, BISP advises obtaining a facial recognition certificate from NADRA.",
          "A SIM bought from a shop is not the official Benazir SIM — replace it at a BISP office.",
        ],
      },
      { type: "heading", level: 2, text: "Eligibility rules in brief" },
      {
        type: "paragraph",
        text: "Kafalat beneficiaries are identified through the Proxy Means Test (PMT) using the National Socio-Economic Registry (NSER) survey, which scores household welfare from 0 to 100. BISP's programme page records a PMT cut-off of 32 approved by its board in September 2021, with a cut-off of 37 for families with a differently abled person, and relaxed cut-off restrictions for transgender persons who complete the survey with a CNIC showing their gender. Because cut-offs are set by the BISP board against available funds, the 8171 result for your own CNIC is the answer that counts for your household.",
      },
      { type: "heading", level: 2, text: "Registration for new applicants" },
      {
        type: "paragraph",
        text: "New and missed households enter through the NSER dynamic registry: registration centres at tehsil level keep enrolment open on demand, so a family whose circumstances change can register or update its information instead of waiting for a one-off census. BISP repeatedly states there is no registration form and no fee — the survey is completely free. Take the woman's original CNIC to the nearest BISP tehsil office, complete the survey there, and then use 8171 to follow the eligibility result; anyone charging for a form or a place in the survey is not acting for BISP.",
      },
      { type: "heading", level: 2, text: "Payment stopped, short or deducted — what to do" },
      {
        type: "list",
        items: [
          "No wallet SMS yet: confirm eligibility on 8171 first; the instalment may not have been released for your household.",
          "No Benazir SIM collected: visit the nearest BISP office with original CNIC and phone — payments go to the wallet linked to the official SIM.",
          "Agent paid less than the SMS amount: demand the full amount on the spot, then report the deduction to BISP staff or on 0800-26477.",
          "Biometric failure: ask the BISP office about the NADRA facial recognition certificate route instead of paying an intermediary.",
          "Eligibility changed after a survey update: re-check on 8171 and raise the case at the tehsil office with your CNIC.",
        ],
      },
      {
        type: "richParagraph",
        segments: [
          { text: "Punjab households often compare federal Kafalat with provincial support such as the " },
          { label: "Punjab Rashan Card for registered workers", href: "/institution/punjab-rashan-card/" },
          { text: " and the " },
          { label: "Himmat Card Punjab disability payment", href: "/institution/himmat-card-punjab/" },
          { text: ". Health cover is separate again: read the " },
          { label: "Sehat Sahulat eligibility check", href: "/institution/sehat-sahulat-eligibility/" },
          { text: " before assuming a Kafalat result also settles hospital cover." },
        ],
      },
      { type: "heading", level: 2, text: "Fraud warnings for 8171" },
      {
        type: "list",
        items: [
          "8171 is the only official BISP number; eligibility or payment messages from any other number are fake.",
          "Lookalike “8171 check” websites harvest CNICs — the genuine portal is 8171.bisp.gov.pk.",
          "Registration, the survey and the Benazir SIM are free; never pay for enrolment, a SIM or faster payment.",
          "No agent can raise your PMT-based result or increase the Rs 14,500 instalment for a fee.",
        ],
      },
      { type: "heading", level: 2, text: "Roman Urdu mein rehnumai" },
      {
        type: "paragraph",
        text: "Eligibility jaanchne ke liye sirf 8171.bisp.gov.pk kholein ya apna CNIC SMS karke 8171 par bhejein; kisi aur number se aane wala message jaali samjhein. Kafalat ki sah-mahi qist ab Rs 14,500 hai aur raqam muft Benazir SIM se jure digital wallet mein aati hai. SIM sirf BISP office se asal CNIC aur apne mobile ke saath lein, phone agent ko hargiz na dein, aur katoti ho to foran 0800-26477 par shikayat karein.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "Related federal and provincial support" },
      {
        type: "richParagraph",
        segments: [
          { text: "More nationwide services are listed on the " },
          { label: "Pakistan Portal hub of federal services", href: "/pak-portal/" },
          { text: ". Families checking Kafalat often need these pages next:" },
        ],
      },
      {
        type: "links",
        items: [
          { label: "Pakistan Bait-ul-Mal — individual financial assistance", href: "/institution/pakistan-bait-ul-mal-assistance/" },
          { label: "Sehat Sahulat — health cover eligibility", href: "/institution/sehat-sahulat-eligibility/" },
          { label: "Punjab Rashan Card — provincial worker support", href: "/institution/punjab-rashan-card/" },
        ],
      },
    ],
    sources: [
      { label: "BISP press release 10 March 2026 — Kafalat raised to Rs 14,500; 8171 only official number", href: "https://www.bisp.gov.pk/SiteImage/Misc/files/20(1).pdf" },
      { label: "BISP digital wallet release, July 2026 — Benazir SIM and retailer withdrawal", href: "https://bisp.gov.pk/SiteImage/Misc/files/56%281%29.pdf" },
      { label: "BISP Benazir Kafalat programme — PMT eligibility criteria", href: "https://www.bisp.gov.pk/Detail/YTgzNjkxM2YtN2ViMC00MjA5LWI0MDMtNzM4ZWJmMGVlNzc5" },
      { label: "BISP NSER dynamic registry", href: "https://www.bisp.gov.pk/Detail/NzI5YTMyYTMtYjE1My00NGUwLTgwYTItZWUwYTZkYWZjYmNj" },
      { label: "Official 8171 eligibility portal", href: "https://8171.bisp.gov.pk" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    helpline: "0800-26477",
    faqs: [
      { q: "How do I check BISP eligibility by CNIC?", a: "Enter the CNIC number and the image code on 8171.bisp.gov.pk, or send the CNIC by SMS to 8171. Both routes are free." },
      { q: "What is the current Benazir Kafalat amount?", a: "Rs 14,500 per quarter. BISP raised it from Rs 13,500 in its official release of 10 March 2026." },
      { q: "Is 8171 the only official BISP number?", a: "Yes. BISP states 8171 is its only official number and messages from any other number should be treated as fake." },
      { q: "What PMT score qualifies for Kafalat?", a: "BISP's programme page records a cut-off of 32, and 37 for families with a differently abled person. Your own 8171 result is the deciding answer for your household." },
      { q: "How do new families register?", a: "Through the NSER dynamic registry survey at BISP tehsil registration centres. There is no form and no fee; take the woman's original CNIC." },
      { q: "Where do I collect my payment now?", a: "Payments go to the digital wallet linked to your free Benazir SIM. After the credit SMS, withdraw from an authorised bank retailer or agent with your original CNIC and biometric verification." },
      { q: "I have not collected a Benazir SIM. What happens?", a: "Visit the nearest BISP office with your original CNIC and personal mobile phone to collect and activate the free official SIM, since payments are transferred to its wallet." },
      { q: "An agent deducted money from my payment. What should I do?", a: "Demand the full amount shown in the SMS, then report the deduction to BISP staff or the helpline 0800-26477 immediately." },
      { q: "My fingerprints do not verify. Is there another way?", a: "BISP advises women with biometric difficulties to obtain a facial recognition certificate from NADRA and to seek help at the BISP office rather than paying an intermediary." },
      { q: "Can someone increase my payment or add my name for a fee?", a: "No. Eligibility follows the NSER PMT survey, all BISP services are free, and anyone charging for enrolment or a higher amount is running a scam." },
      { q: "What is the BISP helpline for complaints?", a: "0800-26477. You can also visit the nearest BISP tehsil office for deductions, survey and SIM problems." },
    ],
    related: ["sehat-sahulat-eligibility", "pakistan-bait-ul-mal-assistance"],
    keywords: "BISP 8171 eligibility check payment status Benazir Kafalat 14500 CNIC SMS dynamic registry",
    evidence: "Verified 2026-12-13 against bisp.gov.pk official releases (crawled official copies): 10 Mar 2026 Kafalat Rs 14,500, 8171 only official number, helpline 0800-26477, free services; Jul–Aug 2026 digital wallet/Benazir SIM releases; Kafalat PMT criteria and NSER dynamic registry programme pages; 8171.bisp.gov.pk portal fields via crawled copy dated 2026-12-13.",
    governmentService: {
      serviceType: "Benazir Kafalat eligibility and payment check",
      areaServed: "Pakistan",
      providerUrl: "https://www.bisp.gov.pk",
    },
  },
  {
    slug: "sehat-sahulat-eligibility",
    diagram: "cnic-card",
    path: "/institution/sehat-sahulat-eligibility/",
    portal: "pak",
    name: "Sehat Sahulat Program — Federal Eligibility",
    shortName: "Sehat Sahulat",
    dept: "Federal Sehat Sahulat Program (Ministry of NHSR&C; administered by State Life Insurance Corporation)",
    category: "health",
    mode: "B",
    officialUrl: "https://www.statehealth.com.pk/social-plans/",
    officialLabel: "statehealth.com.pk",
    isNew: true,
    blurb:
      "Federal Sehat Sahulat covers permanent-resident families of Islamabad, AJK and Gilgit-Baltistan — check eligibility by SMS to 8500 and find an empanelled hospital.",
    title: "Sehat Sahulat Eligibility Check by CNIC — MyBillPak",
    description:
      "Federal Sehat Sahulat eligibility for Islamabad, AJK and Gilgit-Baltistan: SMS your CNIC to 8500, find empanelled hospitals and use free inpatient treatment.",
    h1: "Sehat Sahulat Eligibility — Federal Programme, SMS 8500 & Empanelled Hospitals",
    ctaLabel: "Open State Life social health programmes",
    ctaNote:
      "State Life Insurance Corporation administers the programme; its State Health site lists the federal, KP and Balochistan programmes. MyBillPak does not check your CNIC.",
    hideCtaUrl: true,
    ogImage: "/og-health-cover.png",
    usesUrdu: true,
    lastUpdated: "2026-12-13",
    dateLabel: "Last updated",
    faqHeading: "Sehat Sahulat questions families ask at the hospital gate",
    quickFacts: [
      { label: "Federal areas", value: "Islamabad (ICT), Azad Jammu & Kashmir, Gilgit-Baltistan" },
      { label: "Eligibility check", value: "SMS 13-digit CNIC to 8500 (federal programme only)" },
      { label: "At the hospital", value: "Original CNIC; B-Form for children" },
      { label: "Treatment", value: "Cashless inpatient care at empanelled hospitals" },
      { label: "Federal helpline", value: "0800-09009" },
      { label: "KP check instead", value: "SMS CNIC to 9780; helpline 0800-89898" },
    ],
    intro: [
      "The federal Sehat Sahulat Program gives free, cashless inpatient hospital treatment to permanent-resident families of Islamabad Capital Territory, Azad Jammu & Kashmir and Gilgit-Baltistan. There is no application form and no card to buy: eligibility follows your family's NADRA record, you confirm it by sending your 13-digit CNIC by SMS to 8500, and at an empanelled hospital your CNIC itself is presented at the programme counter. Punjab, KP, Sindh and Balochistan run separate provincial arrangements, so the first step is always identifying which programme your permanent address belongs to.",
    ],
    sections: [
      { type: "heading", level: 2, text: "Which Sehat programme covers you? Federal, KP or Balochistan" },
      {
        type: "paragraph",
        text: "Health cover in Pakistan is no longer one nationwide card. The federal programme was restored for Islamabad, AJK and Gilgit-Baltistan from 16 January 2026, with funding approved to 30 June 2027, while provinces run their own schemes. Sending an SMS to the wrong code, or arriving at a hospital panelled for a different programme, is the commonest reason a covered family is turned away — so route yourself by permanent address first.",
      },
      {
        type: "table",
        headers: ["Programme", "Who it covers", "Eligibility check", "Helpline"],
        rows: [
          ["Federal Sehat Sahulat / PM National Health Program", "Permanent-resident families of ICT, AJK and Gilgit-Baltistan", "SMS CNIC to 8500", "0800-09009"],
          ["Sehat Card Plus KP", "Permanent residents of Khyber Pakhtunkhwa; children through a parent's B-Form", "SMS CNIC to 9780", "0800-89898"],
          ["Balochistan Health Card", "Population with a permanent address in Balochistan, family unit including spouse and unmarried children", "Verified at the panel-hospital counter with CNIC or B-Form — check the official programme page", "Check the official programme page"],
          ["Punjab / Sindh residents", "Separate provincial arrangements, not the federal programme", "Do not rely on 8500 for Punjab — check the official provincial portal", "Check the official provincial portal"],
        ],
      },
      {
        type: "richParagraph",
        segments: [
          { text: "KP residents should use the dedicated " },
          { label: "KP Sehat Card Plus eligibility guide", href: "/institution/kp-sehat-card-plus-eligibility/" },
          { text: " and Balochistan residents the " },
          { label: "Balochistan Health Card guide", href: "/institution/balochistan-health-card/" },
          { text: "; both programmes are administered by State Life alongside the federal one, which is why their counters and helplines differ." },
        ],
      },
      { type: "heading", level: 2, text: "Federal eligibility: permanent-resident families, no income test stated" },
      {
        type: "paragraph",
        text: "The January 2026 restoration decision covers all permanent-resident families of ICT, AJK and Gilgit-Baltistan under a universal health coverage model — eligibility is tied to the permanent address on the NADRA family record, not to a poverty score or a separate registration queue. That also means a family that has moved to Islamabad for work but whose permanent address remains in a province is not brought under the federal programme by residence alone; its home province's arrangement is the one to check.",
      },
      {
        type: "list",
        items: [
          "Permanent address in ICT, AJK or Gilgit-Baltistan on the NADRA record",
          "Valid CNIC for the patient; children are covered through the family record and B-Form",
          "Treatment must be inpatient care at a hospital empanelled for the programme",
          "No premium, registration fee or purchased card is part of the federal route",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Older guides quote cover of up to Rs 1,000,000 per family per year. That figure comes from a December 2021 announcement and is not stated as the current federal limit on the official programme pages checked for this guide, so do not plan treatment around it — confirm your remaining cover through the SMS reply, the hospital counter or helpline 0800-09009.",
      },
      { type: "heading", level: 2, text: "Check eligibility by SMS: CNIC to 8500 (federal only)" },
      {
        type: "list",
        ordered: true,
        items: [
          "Type the patient's 13-digit CNIC number, without dashes, in a new SMS.",
          "Send it to 8500 and wait for the programme's reply on eligibility status.",
          "If the reply says the family is not found, re-check the CNIC digits and the permanent address on the NADRA record before travelling.",
          "Keep the reply on your phone, but remember the hospital counter verifies eligibility again in its own system.",
        ],
      },
      {
        type: "paragraph",
        text: "8500 is the federal programme's code. It is not the KP code — KP uses 9780 — and official Punjab material checked in our audit did not confirm a current 8500 route for Punjab, so Punjab families should not treat an 8500 reply, or the absence of one, as their provincial position. A missing SMS reply also proves little on its own: network delays happen, and the empanelled hospital's counter performs a live eligibility lookup from the CNIC.",
      },
      { type: "heading", level: 2, text: "Empanelled hospitals: how cashless treatment actually starts" },
      {
        type: "paragraph",
        text: "State Life, the administering insurer, describes the same flow across its social programmes: present the original CNIC or B-Form at the designated panel-hospital counter, the desk officer runs a real-time NADRA-based eligibility lookup, the medical officer assesses the case, and the hospital logs a cashless admission request for pre-authorisation before treatment proceeds without an upfront deposit. Find empanelled hospitals through State Life's programme pages or app and confirm the hospital is panelled for your programme before a planned admission; in an emergency, go to the nearest suitable hospital first and raise cover at the counter.",
      },
      {
        type: "list",
        items: [
          "Carry the patient's original CNIC — a photocopy or a relative's card can stall verification",
          "For a child, carry the B-Form linking the child to the family record",
          "Ask the counter to confirm pre-authorisation before a planned procedure, not after discharge",
          "Keep discharge papers and any bill the hospital issues, in case a charge is later disputed",
        ],
      },
      { type: "heading", level: 2, text: "What the cover pays for — and what to confirm before admission" },
      {
        type: "paragraph",
        text: "The federal programme is a hospitalisation framework: free secondary and tertiary inpatient care at empanelled public and private hospitals, with indoor medical services, surgical procedures and essential medicines handled through the programme rather than paid by the family at the counter. Routine outpatient visits are a different matter — KP, for example, describes OPD only as a pilot in selected districts — so do not assume a clinic consultation or pharmacy purchase outside an admission is covered. Exact treatment packages and any remaining family limit are confirmed by the hospital's pre-authorisation, which is why a planned admission should always start with that check.",
      },
      { type: "heading", level: 2, text: "If a hospital turns you away: complaint and failure routes" },
      {
        type: "list",
        items: [
          "Ask the counter which programme it checked and whether the hospital is empanelled for that programme — a panel mismatch is fixable by moving to a listed hospital",
          "Call the federal helpline 0800-09009 from the hospital and note the time, hospital name and the reason given",
          "KP families call 0800-89898 instead; using the federal number for a KP case wastes the critical hour",
          "If the NADRA record itself is wrong — old permanent address, missing spouse or child — the correction route is NADRA's family record, after which eligibility should be re-checked",
          "Never pay an agent, broker or hospital tout to 'activate' a Sehat card; eligibility checking by SMS is free and no activation fee exists in the official route",
        ],
      },
      {
        type: "richParagraph",
        segments: [
          { text: "Families whose cover has lapsed or who fall outside every programme sometimes look at cash support instead: the " },
          { label: "BISP 8171 eligibility check", href: "/institution/bisp-8171-eligibility/" },
          { text: " covers the federal cash programme, and Punjab patients disputing a facility's conduct can read the " },
          { label: "Punjab Healthcare Commission guide", href: "/institution/punjab-healthcare-commission/" },
          { text: ". Workers should also check whether employer social security applies through the " },
          { label: "EOBI pension and registration guide", href: "/institution/eobi-pension-check/" },
          { text: "." },
        ],
      },
      { type: "heading", level: 2, text: "Roman Urdu guide — sehat card check karne ka tareeqa" },
      {
        type: "paragraph",
        text: "Agar aapke CNIC par mustaqil pata Islamabad, Azad Kashmir ya Gilgit-Baltistan ka hai to aap wafaqi Sehat Sahulat programme ke tehat aate hain: apna 13-digit CNIC baghair dash ke SMS karke 8500 par bhej dein aur jawab ka intezar karein. KP ke rehne walon ke liye code 9780 hai, 8500 nahi. Hospital jate waqt mareez ka asal CNIC aur bachon ke liye B-Form lazmi saath rakhein, aur pehle tasdeeq kar lein ke hospital programme ke panel par hai. Kisi agent ko card banwane ya activate karwane ke paise hargiz na dein.",
      },
      { type: "heading", level: 3, text: "صحت سہولت اہلیت کی جانچ", lang: "ur" },
      {
        type: "paragraph",
        text: "وفاقی پروگرام اسلام آباد، آزاد کشمیر اور گلگت بلتستان کے مستقل رہائشی خاندانوں کے لیے ہے۔ اہلیت جانچنے کے لیے اپنا شناختی کارڈ نمبر 8500 پر ایس ایم ایس کریں، جبکہ خیبر پختونخوا کے لیے کوڈ 9780 ہے۔",
        lang: "ur",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "Related federal services" },
      {
        type: "richParagraph",
        segments: [
          { text: "This page sits in the " },
          { label: "Pakistan federal services portal", href: "/pak-portal/" },
          { text: " alongside other nationwide checks. While a family member is admitted, the household bills still arrive — the " },
          { label: "electricity bill guides", href: "/electricity-bills/" },
          { text: " explain how to check and understand a DISCO bill from home." },
        ],
      },
    ],
    sources: [
      { label: "State Life — social health programmes (administering insurer)", href: "https://www.statehealth.com.pk/social-plans/" },
      { label: "State Life — Sehat Card Plus KP", href: "https://www.statehealth.com.pk/sehat-card-plus-kp/" },
      { label: "State Life — Balochistan Health Card programme", href: "https://statehealth.com.pk/balochistan-health-card-program.php" },
      { label: "Press Information Department — Sehat Sahulat SMS 8500 and helpline", href: "https://pid.gov.pk/site/press_detail/11242" },
    ],
    stepsEn: [
      "Confirm your permanent address is in ICT, AJK or Gilgit-Baltistan for the federal programme (KP: 9780; Balochistan: its own card).",
      "SMS the patient's 13-digit CNIC, without dashes, to 8500 and read the eligibility reply.",
      "Choose a hospital empanelled for the federal programme and confirm it before a planned admission.",
      "At the hospital counter, present the original CNIC (B-Form for children) for the live eligibility lookup and pre-authorisation.",
      "If refused, call 0800-09009 from the hospital and record the reason given.",
    ],
    stepsUr: [
      "Pehle tasdeeq karein ke mustaqil pata ICT, AJK ya Gilgit-Baltistan ka hai (KP ke liye 9780, Balochistan ka apna card hai).",
      "Mareez ka 13-digit CNIC baghair dash ke 8500 par SMS karein aur jawab parhein.",
      "Wafaqi programme ke panel hospital ka intikhab karein aur dakhlay se pehle tasdeeq kar lein.",
      "Hospital counter par asal CNIC (bachon ke liye B-Form) dikhayein taake eligibility aur pre-authorisation ho sake.",
      "Inkaar ki surat mein hospital se hi 0800-09009 par call karein aur wajah note kar lein.",
    ],
    inputs: [
      "Patient's original CNIC (13 digits, no dashes for the SMS)",
      "B-Form for a child patient",
      "Permanent address in ICT, AJK or Gilgit-Baltistan on the NADRA record",
      "Name of an empanelled hospital for the federal programme",
    ],
    warnings: [
      "8500 is the federal code only — KP uses 9780, and a current 8500 route for Punjab was not confirmed in official Punjab material.",
      "The Rs 1,000,000 per family figure is from 2021 and is not confirmed as the current federal limit; confirm remaining cover at the counter or on 0800-09009.",
      "Never pay anyone to make or activate a Sehat card — the SMS check is free.",
    ],
    helpline: "0800-09009",
    faqs: [
      {
        q: "Who is eligible for the federal Sehat Sahulat Program?",
        a: "Permanent-resident families of Islamabad Capital Territory, Azad Jammu & Kashmir and Gilgit-Baltistan, under the programme restored from 16 January 2026 with funding approved to 30 June 2027. Eligibility follows the permanent address on the NADRA family record.",
      },
      {
        q: "How do I check Sehat Sahulat eligibility by CNIC?",
        a: "Send the patient's 13-digit CNIC number, without dashes, by SMS to 8500 for the federal programme and read the reply. KP residents use 9780 instead.",
      },
      {
        q: "Does 8500 work for Punjab or KP?",
        a: "No. 8500 is the federal code. KP Sehat Card Plus uses SMS to 9780 with helpline 0800-89898, and official Punjab material checked for this guide did not confirm a current 8500 route for Punjab — check the official provincial portal.",
      },
      {
        q: "How much cover does the federal programme give?",
        a: "The official programme pages checked describe free secondary and tertiary hospitalisation without stating a current per-family rupee limit. The widely quoted Rs 1,000,000 figure dates from December 2021, so confirm your remaining cover through the hospital counter or helpline 0800-09009 rather than relying on it.",
      },
      {
        q: "Do I need a physical Sehat card?",
        a: "The official flow verifies you at the panel-hospital counter from your original CNIC, or B-Form for children, with a live NADRA-based lookup. Nobody needs to sell or activate a card for you.",
      },
      {
        q: "How do I find an empanelled hospital?",
        a: "Through State Life's programme pages or its Health Plus app, which lists empanelled hospitals. Confirm the hospital is panelled for your programme — federal, KP or Balochistan — before a planned admission.",
      },
      {
        q: "What happens at the hospital counter?",
        a: "The desk officer verifies eligibility in real time, a medical officer assesses the case, and the hospital logs a cashless admission request for pre-authorisation. Once approved, covered inpatient treatment proceeds without an upfront deposit.",
      },
      {
        q: "Are outpatient visits and medicines covered?",
        a: "The programme is built around inpatient hospitalisation. Outpatient cover is not the general rule — KP describes OPD only as a pilot in selected districts — so confirm with the counter before assuming a clinic visit is covered.",
      },
      {
        q: "The SMS says we are not eligible. What next?",
        a: "Re-check the CNIC digits and the permanent address on the NADRA record, try the hospital counter's live lookup, and call 0800-09009. If the family record itself is outdated, correct it through NADRA and then re-check.",
      },
      {
        q: "Which helpline do I call to complain?",
        a: "0800-09009 for the federal programme and 0800-89898 for Sehat Card Plus KP. Call from the hospital if you can, and note the hospital name, time and reason given for any refusal.",
      },
    ],
    related: ["bisp-8171-eligibility", "eobi-pension-check", "pakistan-citizen-portal"],
    keywords:
      "sehat sahulat eligibility check CNIC 8500 federal Islamabad AJK Gilgit Baltistan empanelled hospital sehat card",
    governmentService: {
      serviceType: "Federal health insurance / cashless inpatient treatment",
      areaServed: "Islamabad Capital Territory, Azad Jammu & Kashmir and Gilgit-Baltistan",
      providerUrl: "https://www.statehealth.com.pk/social-plans/",
    },
    evidence:
      "Pilot rewrite 2026-12-13; claim-by-claim sources in sehat-sahulat-eligibility.facts.md (State Life programme pages, PID).",
  },
);

/** Already-live pages in this portal (linked, NOT rebuilt). */
const LIVE_CARDS: HubCard[] = [
  {
    name: "PTCL — Duplicate Bill",
    shortName: "PTCL",
    dept: "Pakistan Telecommunication Company Ltd",
    category: "utilities",
    mode: "B",
    path: "/ptcl-bill/",
    blurb:
      "Check your PTCL landline duplicate bill — area code and phone number, or the 10-digit Account ID.",
    keywords: "PTCL bill landline duplicate dbill telephone",
  },
  {
    name: "Nayatel — Customer Portal",
    shortName: "Nayatel",
    dept: "Nayatel (Pvt) Ltd",
    category: "utilities",
    mode: "B",
    path: "/nayatel-bill/",
    blurb:
      "Nayatel bills on the customer portal — User ID and password, or a no-login bill view with User ID and NTL number.",
    keywords: "Nayatel bill customer portal NTL internet",
  },
  {
    name: "StormFiber — My Account",
    shortName: "StormFiber",
    dept: "StormFiber (Cybernet)",
    category: "utilities",
    mode: "B",
    path: "/stormfiber-bill/",
    blurb:
      "StormFiber paperless billing — invoices by email and on the my.stormfiber.com portal (login required).",
    keywords: "StormFiber bill my account internet cybernet",
  },
];

export function buildHubRecords(): RouteRecord[] {
  const portal = getPortalMeta("pak");
  const all: HubCard[] = [...INSTITUTIONS, ...V2_INSTITUTIONS, ...LIVE_CARDS];
  const cardsByPath = new Map(all.map((c) => [c.path, c]));
  return [
    buildPortalRecord(portal, all),
    ...[...INSTITUTIONS, ...V2_INSTITUTIONS].map((inst) =>
      buildInstitutionRecord(inst, portal, cardsByPath),
    ),
  ];
}
