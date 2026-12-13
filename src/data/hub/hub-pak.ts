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
    blurb:
      "Check whether your mobile phone's IMEI is registered and compliant on the PTA DIRBS system — free, no login needed.",
    title: "PTA DIRBS IMEI Check — MyBillPak",
    description:
      "Check your mobile IMEI status on PTA DIRBS: dial *#06# for the IMEI, then verify it free on dirbs.pta.gov.pk. Registration and SMS 8484 explained.",
    intro: [
      "DIRBS — the Device Identification, Registration and Blocking System — is the Pakistan Telecommunication Authority's system for checking whether a mobile phone's IMEI is registered and compliant for use in Pakistan. The status check itself needs no login: you enter the phone's 15-digit IMEI on the DIRBS portal and see the result.",
      "Every phone has an IMEI number — dial *#06# on the phone to see it. If you are buying a used phone, check its IMEI on DIRBS before paying: a non-compliant phone can be blocked from Pakistani networks. Registration of a device, where needed, happens on the same portal and needs the SIM to be in your own name.",
      "The DIRBS check earns its keep at the moment of purchase. A used phone can look perfect, ring on your SIM in the shop, and still be non-compliant in a way that gets it blocked from Pakistani networks later — after the seller has your money. Running the fifteen-digit IMEI through DIRBS before paying converts that risk into a one-minute check, and the same check serves anyone bringing a phone from abroad who needs to know where the device stands.",
      "Phone compliance sits among this portal's everyday federal checks with BISP 8171, the FBR filer check and the Pakistan Citizen Portal. The status itself is shown by dirbs.pta.gov.pk, linked above.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Smartphone-mobile-hand-technology-internet-finger.jpg/960px-Smartphone-mobile-hand-technology-internet-finger.jpg",
      alt: "A hand using a smartphone",
      caption: "A smartphone — the device whose IMEI the DIRBS check verifies. Photo: PxHere, CC0, via Wikimedia Commons.",
      width: 900,
      height: 600,
      variant: "inset",
      after: 1,
    },
    stepsEn: [
      "Dial *#06# on your mobile phone and note the 15-digit IMEI number shown on the screen.",
      "Open the official DIRBS portal at dirbs.pta.gov.pk.",
      "Enter the 15-digit IMEI number and submit it to see the device status.",
      "To register a device, use the registration section (dirbs.pta.gov.pk/drs) — the SIM must be in your own name and you will need all IMEIs of the device.",
      "As an alternative, you can send the IMEI by SMS to 8484 as the PTA directs.",
    ],
    stepsUr: [
      "Apne mobile se *#06# dial karein aur screen par nazar aane wala 15-digit IMEI number note kar lein.",
      "Official DIRBS portal dirbs.pta.gov.pk kholein.",
      "15-digit IMEI number darj karke submit karein aur device ki status dekhein.",
      "Device register karne ke liye registration section (dirbs.pta.gov.pk/drs) istemal karein — SIM aapke apne naam par honi chahiye aur device ke tamam IMEI darkar hon ge.",
      "Muthbadil ke tor par PTA ki hidayat ke mutabiq IMEI SMS karke 8484 par bhej sakte hain.",
    ],
    inputs: [
      "15-digit IMEI number (dial *#06# on the phone to see it)",
      "For registration: a SIM registered in your own name, plus all IMEIs of the device",
      "SMS alternative: IMEI sent to 8484",
    ],
    warnings: [
      "The DIRBS portal works for Pakistan only — the status it shows applies to Pakistani networks (per the PTA FAQ).",
      "Only use dirbs.pta.gov.pk. Other websites claiming to check IMEIs are not the PTA and may misuse the number.",
    ],
    helpline: "0800-55055",
    faqs: [
      {
        q: "How do I find my phone's IMEI number?",
        a: "Dial *#06# on the phone — the 15-digit IMEI appears on the screen. It is also printed on the phone's box and, on most phones, in the settings under About Phone.",
      },
      {
        q: "Do I need an account or login to check an IMEI?",
        a: "No. The DIRBS status check needs no login — just the 15-digit IMEI on dirbs.pta.gov.pk. Registration of a device is a separate step and needs a SIM in your own name.",
      },
      {
        q: "What does a non-compliant result mean?",
        a: "It means the device is not registered as compliant on DIRBS and can be blocked from Pakistani mobile networks. Check the IMEI before buying a used phone, and follow the registration steps on the DIRBS portal if your device needs registering.",
      },
      {
        q: "Can I check the IMEI by SMS?",
        a: "Yes — the PTA provides SMS 8484 for IMEI checks. Send the IMEI as the PTA directs; the portal check on dirbs.pta.gov.pk shows the same status.",
      },
      {
        q: "Is the IMEI check free?",
        a: "Yes. Checking a device's status on the official DIRBS portal is free, and no payment is asked for anywhere in the process.",
      },
    ],
    related: [
      "pakistan-citizen-portal",
      "fbr-atl-filer-check",
      "bisp-8171-eligibility",
    ],
    keywords: "PTA DIRBS IMEI check mobile phone verify *#06# 8484 compliant",
    evidence: `${EVIDENCE}, PTA DIRBS row`,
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
    blurb:
      "Check whether you are on FBR's Active Taxpayer List (ATL) with your CNIC or NTN — no login — or log in to IRIS for returns.",
    title: "FBR ATL Filer Check & IRIS — MyBillPak",
    description:
      "Check FBR Active Taxpayer List status free with CNIC or NTN on IRIS Online Verifications — no login. SMS ATL to 9966 also works.",
    intro: [
      "The Federal Board of Revenue's IRIS portal (IRIS 2.0) carries an Online Verifications panel where anyone can check the Active Taxpayer List — the ATL — with a CNIC or NTN and a captcha, without logging in. The same panel also offers NTN/STRN verification and Taxpayer Profile Inquiry.",
      "The ATL is refreshed weekly, and a new yearly list is published on 1 March. Filing income tax returns themselves needs an IRIS login with your CNIC or NTN and password. A quick alternative is SMS: send ATL followed by your CNIC to 9966.",
      "Timing explains most surprising results. The list refreshes weekly and a new yearly list appears on 1 March, so a return filed days ago may not be reflected yet, and a status that was correct last year is not a promise about this year's list. If the result disagrees with what you filed, re-check after the weekly refresh and confirm the return sits on the correct CNIC or NTN before assuming something is broken — and use the SMS check to 9966 when you need a quick second reading from your phone.",
      "The ATL sits in the tax and business cluster with the SECP company search, RAAST instant payments and National Savings Digital. NTN/STRN verification and Taxpayer Profile Inquiry live in the same IRIS Online Verifications panel, while filing itself needs the IRIS login. MyBillPak does not hold taxpayer data — the check runs on iris.fbr.gov.pk, and this page shows you where in that portal to click.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Kasuri_Tower%2C_Fane_Road%2C_Lahore_%28Sales_Tax_House%29_-_panoramio.jpg/960px-Kasuri_Tower%2C_Fane_Road%2C_Lahore_%28Sales_Tax_House%29_-_panoramio.jpg",
      alt: "Sales Tax House building on Fane Road, Lahore",
      caption: "Sales Tax House, Fane Road, Lahore. Photo: Sunni Person, CC BY-SA 3.0, via Wikimedia Commons.",
      width: 900,
      height: 670,
      variant: "card",
      after: 1,
    },
    stepsEn: [
      "Open the FBR IRIS portal at iris.fbr.gov.pk and go to Online Verifications.",
      "Choose the Active Taxpayer List (ATL) check.",
      "Enter your 13-digit CNIC or NTN and the captcha shown, then submit.",
      "The result shows whether you are on the Active Taxpayer List.",
      "For a quick check by phone, send an SMS with ATL followed by your CNIC to 9966.",
    ],
    stepsUr: [
      "FBR IRIS portal iris.fbr.gov.pk kholein aur Online Verifications par jayein.",
      "Active Taxpayer List (ATL) check muntakhib karein.",
      "Apna 13-digit CNIC ya NTN aur captcha darj karke submit karein.",
      "Natija bataye ga ke aap Active Taxpayer List mein hain ya nahi.",
      "Jaldi check ke liye SMS mein ATL likh kar apna CNIC 9966 par bhej dein.",
    ],
    inputs: [
      "ATL check (no login): 13-digit CNIC or NTN, plus captcha",
      "IRIS login (returns): CNIC or NTN and password",
      "SMS check: ATL followed by your CNIC, sent to 9966",
    ],
    warnings: [
      "Use only iris.fbr.gov.pk and fbr.gov.pk. Fake FBR sites ask for payments or passwords — the ATL check itself is free and needs no payment.",
      "Being on the ATL matters for tax rates (for example on bank transactions and property). Check your status after filing, and remember the list refreshes weekly.",
    ],
    faqs: [
      {
        q: "How do I check if I am a filer?",
        a: "Open iris.fbr.gov.pk, go to Online Verifications, choose the ATL check, and enter your 13-digit CNIC or NTN with the captcha. No login is needed. You can also SMS ATL followed by your CNIC to 9966.",
      },
      {
        q: "How often is the Active Taxpayer List updated?",
        a: "The ATL refreshes weekly, and a new yearly list is published on 1 March.",
      },
      {
        q: "What is the difference between ATL and IRIS login?",
        a: "The ATL check is a public, no-login verification of filer status. IRIS login (CNIC or NTN plus password) is for filing income tax returns and using the full taxpayer services.",
      },
      {
        q: "What else is in the Online Verifications panel?",
        a: "Besides the ATL, the panel offers NTN/STRN verification and Taxpayer Profile Inquiry on the same IRIS portal.",
      },
      {
        q: "I filed my return but I am not on the ATL. Why?",
        a: "The list refreshes weekly, so a very recent filing may not show yet. Check again after the weekly refresh, and confirm the return was filed on the correct CNIC or NTN.",
      },
    ],
    related: [
      "secp-company-search",
      "pakistan-citizen-portal",
      "raast-sbp",
    ],
    keywords: "FBR ATL filer check IRIS NTN CNIC 9966 active taxpayer",
    evidence: `${EVIDENCE}, FBR IRIS & ATL row`,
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
    officialLabel: "eservices.secp.gov.pk",
    isNew: true,
    blurb:
      "Search any registered company by name — free, no login — and see its status, registration number and date on SECP eServices.",
    title: "SECP Company Name Search — MyBillPak",
    description:
      "Search SECP-registered companies free by name or incorporation number — no login. See company status, CRO, registration number and date.",
    intro: [
      "The Securities & Exchange Commission of Pakistan's eServices portal offers a public company name search: enter at least 3 letters of a company name, or its incorporation number, and see the company's name, status, CRO, registration number and date of registration — free, with no login.",
      "The search shows company particulars only — not directors or shareholders. Filing documents with SECP needs an eServices account, which is verified against your CNIC through NADRA. Company-name search is also available from secp.gov.pk/company-name-search/.",
      "People search the SECP register before trusting a company: a supplier asking for an advance, a job offer from an unfamiliar firm, a housing scheme collecting booking money, or a business partner whose paperwork needs a first sanity check. The public name search answers the first question in each case — does this company exist on the register, what is its status, and when and where was it registered? That is a deliberately narrow answer, and knowing its limits is part of using it well.",
      "Read the result field by field. The status tells you the company's standing on the register, the CRO tells you which Company Registration Office holds its record, and the registration number and date anchor the exact legal entity you are dealing with when several firms share similar names. What the search will not give you is directors or shareholders, so a clean name search is a starting point for due diligence, not proof that a deal is safe.",
      "Company verification belongs with the FBR Active Taxpayer List, RAAST instant payments and National Savings Digital on this portal. Filings need a separate NADRA-verified eServices account; this free public search runs on SECP's own portal, linked above.",
    ],
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/9/94/Karachi_stock_exchange_%284729587341%29.jpg",
      alt: "Officials at the Karachi Stock Exchange trading floor",
      caption: "The Karachi Stock Exchange trading floor in 2010. Photo: Foreign and Commonwealth Office, OGL v1.0, via Wikimedia Commons.",
      width: 900,
      height: 600,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "Open the SECP public name search at eservices.secp.gov.pk/eServices/NameSearch.jsp.",
      "Type at least 3 letters of the company name, or its incorporation number.",
      "Submit the search and read the result: company name, status, CRO, registration number and date.",
      "For filings and other eServices, sign up at leap.secp.gov.pk — the account is verified against your CNIC through NADRA.",
    ],
    stepsUr: [
      "SECP public name search eservices.secp.gov.pk/eServices/NameSearch.jsp kholein.",
      "Company ke naam ke kam az kam 3 harf, ya uska incorporation number darj karein.",
      "Search submit karein — natije mein company ka naam, status, CRO, registration number aur tareekh nazar aaye gi.",
      "Filings aur deegar eServices ke liye leap.secp.gov.pk par sign up karein — account CNIC se NADRA ke zariye verify hota hai.",
    ],
    inputs: [
      "Name search: at least 3 letters of the company name, or the incorporation number — no login, free",
      "eServices account (filings): CNIC, verified through NADRA",
    ],
    warnings: [
      "The public search shows company name, status, CRO, registration number and date — it does not show directors or shareholders.",
      "Only use the SECP portals linked here. Anyone offering SECP company details for a fee is not SECP.",
    ],
    faqs: [
      {
        q: "Do I need an account to search a company on SECP?",
        a: "No. The public name search is free and needs no login — just 3 or more letters of the company name, or its incorporation number.",
      },
      {
        q: "What does the SECP company search show?",
        a: "The company's name, status, CRO (Company Registration Office), registration number and date of registration. It does not show directors or shareholders.",
      },
      {
        q: "How do I file documents with SECP?",
        a: "Filings need an eServices account, created at leap.secp.gov.pk and verified against your CNIC through NADRA.",
      },
      {
        q: "Can I search by incorporation number instead of name?",
        a: "Yes — the same public search accepts an incorporation number as well as a company name.",
      },
      {
        q: "Is there another way to reach the company search?",
        a: "Yes — SECP's own website also links the company name search at secp.gov.pk/company-name-search/.",
      },
    ],
    related: [
      "fbr-atl-filer-check",
      "raast-sbp",
      "national-savings-digital",
    ],
    keywords: "SECP company search name eServices incorporation CRO registration",
    evidence: `${EVIDENCE}, SECP eServices row`,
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
    blurb:
      "Open and manage a National Savings digital account online — CNIC and mobile verification — on the official CDNS portal.",
    title: "National Savings Digital Account — MyBillPak",
    description:
      "Open a National Savings digital account online with CNIC and mobile verification, or log in to the official account portal.",
    intro: [
      "National Savings Digital is the Central Directorate of National Savings' online channel for opening and managing a digital savings account. The official information page is on savings.gov.pk, and the account portal itself is account.nationalsavings.digital.",
      "Opening a digital account needs your CNIC and mobile number with verification, as the official page describes. Existing account holders log in through the portal or the app for internet banking. The steps inside the portal are login-gated, so this page covers the account-opening route and the official contacts.",
      "Savers search for National Savings Digital for two different reasons: opening an account without visiting a centre, or getting into an account they already hold. The distinction matters because the routes differ — a new digital account starts with CNIC and mobile verification on the account portal, while an existing holder simply logs in there or through the app for internet banking. Starting from the official information page first tells you which of those two journeys is yours before you enter any personal detail anywhere.",
      "Treat the account portal the way you would treat a bank login. Reach it from the official CDNS pages rather than from a forwarded link, check the address letter by letter, and never share a password or verification code with anyone who calls claiming to help you open or unblock an account. The published emails and helpline on this page exist precisely so that help comes from the directorate itself, not from an intermediary charging for access to a government service.",
      "National Savings sits in this portal's money cluster with the Prize Bond draw lists from the same directorate, RAAST instant payments, the SECP company search and the FBR filer check — different official pages for different saver questions, kept separate here.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Piggy-bank-968302.jpg/960px-Piggy-bank-968302.jpg",
      alt: "A glass savings jar filled with coins and notes",
      caption: "Savings in a jar — the habit National Savings accounts formalise. Photo: stevepb, CC0, via Wikimedia Commons.",
      width: 900,
      height: 600,
      variant: "inset",
      after: 2,
    },
    stepsEn: [
      "Open the National Savings Digital page on savings.gov.pk/national-savings-digital/ to read the official account-opening information.",
      "Go to the account portal at account.nationalsavings.digital.",
      "For a new digital account, provide your CNIC and mobile number and complete the verification as the portal directs.",
      "Existing holders log in on the same portal, or use the app, for internet banking.",
    ],
    stepsUr: [
      "National Savings Digital ki maloomat savings.gov.pk/national-savings-digital/ par parhein.",
      "Account portal account.nationalsavings.digital par jayein.",
      "Naye digital account ke liye apna CNIC aur mobile number dein aur portal ki hidayat ke mutabiq verification mukammal karein.",
      "Purane account holders usi portal ya app se login karke internet banking istemal karein.",
    ],
    inputs: [
      "Digital account opening: CNIC and mobile number, with verification",
      "Existing holders: app or internet banking login on the account portal",
    ],
    warnings: [
      "Only open an account through the official CDNS pages linked here. Anyone offering a National Savings account for a fee outside these pages is not official.",
    ],
    helpline: "051-111-728-464",
    faqs: [
      {
        q: "Where do I open a National Savings digital account?",
        a: "On the official account portal at account.nationalsavings.digital, with the information page at savings.gov.pk/national-savings-digital/. You need your CNIC and mobile number with verification.",
      },
      {
        q: "Can existing National Savings holders use the digital portal?",
        a: "Yes — existing holders log in on the account portal, or use the app, for internet banking.",
      },
      {
        q: "What email can I write to about a digital account?",
        a: "For digital account opening: nsdigitalaccount@savings.gov.pk. For app queries: digital@savings.gov.pk.",
      },
      {
        q: "Is there a phone number for help?",
        a: "Yes — 051-111-728-464 is published for app queries on the official page.",
      },
      {
        q: "Is opening a digital account free?",
        a: "The official page describes account opening with CNIC and mobile verification. It does not list an account-opening fee — check the official portal for the current terms.",
      },
    ],
    related: [
      "prize-bond-draw-search",
      "raast-sbp",
      "secp-company-search",
    ],
    keywords: "National Savings Digital account CDNS savings.gov.pk",
    evidence: `${EVIDENCE}, National Savings Digital row`,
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
    blurb:
      "Check Prize Bond draw results in the official downloadable draw lists — the online number search is switched off (Dec 2026).",
    title: "Prize Bond Draw Search & Lists — MyBillPak",
    description:
      "Prize Bond draw results: the online number search is off (Dec 2026) — check your number in the official downloadable draw lists on savings.gov.pk.",
    intro: [
      "Prize Bond draws are published by the Central Directorate of National Savings on savings.gov.pk, under Prize Bonds. As of December 2026 the online Number Search is switched off (the portal is in read-only mode over cyber threats), so the working route is the downloadable draw lists: choose the denomination and draw date, download the list, and find your 6-digit bond number in it.",
      "Premium Prize Bonds of Rs 25,000 and Rs 40,000 are registered bonds — their prizes are credited automatically, so they are not checked the same way. Regular prize bonds are bearer bonds checked against the draw lists.",
      "Prize bond holders search after every draw with the same hope and the same practical problem: one six-digit number to test against an official list. With the online number search switched off, the downloadable draw list is not a workaround but the official method itself, and using it correctly means matching three things exactly — the denomination of your bond, the date of the draw, and the number printed on the bond — before you conclude anything from not finding it.",
      "Prize bonds belong to the same directorate as National Savings Digital accounts, and together the two pages cover the saver's usual questions. MyBillPak does not publish draw results — the lists on savings.gov.pk are the only record trusted here.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/New_PrizeBond_market_%28new_Ruby_center%29_-_panoramio.jpg/960px-New_PrizeBond_market_%28new_Ruby_center%29_-_panoramio.jpg",
      alt: "New Prize Bond market building with shuttered shops",
      caption: "The New Prize Bond market building. Photo: khadim-un-nabi Rao, CC BY-SA 3.0, via Wikimedia Commons.",
      width: 900,
      height: 675,
      variant: "card",
      after: 1,
    },
    stepsEn: [
      "Open savings.gov.pk and go to Prize Bonds, then Draw Search / Download Draws.",
      "Choose the bond denomination and the draw date you want to check.",
      "Download the official draw list for that draw.",
      "Find your 6-digit bond number in the downloaded list to see if it won.",
      "Do not use the online Number Search — it is switched off (December 2026). The downloadable lists are the working route.",
    ],
    stepsUr: [
      "savings.gov.pk kholein aur Prize Bonds mein Draw Search / Download Draws par jayein.",
      "Bond ki denomination aur draw ki tareekh muntakhib karein.",
      "Us draw ki official draw list download karein.",
      "Download ki gayi list mein apna 6-digit bond number talash karein.",
      "Online Number Search istemal na karein — woh band hai (December 2026). Downloadable lists hi asal tariqa hain.",
    ],
    inputs: [
      "Bond denomination (for example Rs 100, Rs 750)",
      "Draw date",
      "Your 6-digit bond number, to find in the downloaded list",
    ],
    warnings: [
      "The online Prize Bond Number Search is switched off (December 2026). Any website offering a live number search right now is not the official portal.",
      "Premium bonds of Rs 25,000 and Rs 40,000 are registered — prizes are credited automatically and are not checked in the public lists.",
      "Never pay an agent to check or claim a prize bond for you. Claims follow the official procedure on savings.gov.pk.",
    ],
    faqs: [
      {
        q: "Why can't I search my prize bond number online?",
        a: "The online Number Search is switched off as of December 2026 (the portal is in read-only mode over cyber threats). The working route is the downloadable draw lists on savings.gov.pk.",
      },
      {
        q: "How do I check my prize bond in the draw list?",
        a: "On savings.gov.pk, go to Prize Bonds, then Download Draws. Choose the denomination and draw date, download the official list, and find your 6-digit bond number in it.",
      },
      {
        q: "What do I need to check a draw?",
        a: "The bond denomination, the draw date, and your 6-digit bond number.",
      },
      {
        q: "Are premium prize bonds checked the same way?",
        a: "No. Premium bonds of Rs 25,000 and Rs 40,000 are registered bonds — prizes are credited automatically, so they are not checked in the public draw lists.",
      },
      {
        q: "Where are the official draw lists published?",
        a: "On the Central Directorate of National Savings website, savings.gov.pk, under Prize Bonds — Draw Search / Download Draws.",
      },
    ],
    related: [
      "national-savings-digital",
      "raast-sbp",
      "bisp-8171-eligibility",
    ],
    keywords: "Prize Bond draw search list number denomination savings",
    evidence: `${EVIDENCE}, Prize Bond Draw Search row`,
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
    isInfoOnly: true,
    blurb:
      "Motorway travel advisory, licensing information and complaints — note: NHMP has no public online challan check.",
    title: "NHMP Motorway Police — Advisory & Info — MyBillPak",
    description:
      "NHMP motorway travel advisory, licensing info and complaints on nhmp.gov.pk. There is no public online motorway challan check.",
    intro: [
      "The National Highways & Motorway Police (NHMP) patrols Pakistan's motorways and national highways. Its official website, nhmp.gov.pk, carries the travel advisory — live fog and weather information, launched in December 2026 — plus licensing information and complaints.",
      "There is no public online e-challan check for the motorway. A check of every menu of nhmp.gov.pk found no challan search: motorway tickets are issued on the spot, the paper ticket is the record, and you pay as the ticket directs. This page is an information page — it does not offer a challan check, because none exists.",
      "Drivers search for an NHMP challan check because city e-challan systems have trained them to expect one. The motorway works differently: the ticket is issued on the spot, the paper slip is the record, and no public online lookup exists to check later. Knowing that before you travel changes behaviour at the roadside — read the ticket when it is handed to you, note how it says to pay, and keep the slip until the matter is closed.",
      "Road travel sits beside Pakistan Railways and the Pakistan Airports Authority in this portal's transport cluster. MyBillPak does not check challans, because no such check exists to link — this page points to the advisory and complaint routes that do.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Pakistan_Motorway_Police_2.JPG/960px-Pakistan_Motorway_Police_2.JPG",
      alt: "A National Highways and Motorway Police patrol car",
      caption: "A patrol car of Pakistan's National Highways and Motorway Police. Photo: Shameel, CC BY-SA 3.0, via Wikimedia Commons.",
      width: 900,
      height: 675,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Before travelling, open nhmp.gov.pk and read the travel advisory for fog and weather on your route.",
      "If you receive a challan on the motorway, read the paper ticket — it states the violation and how to pay. Keep the slip.",
      "To complain, contact the NHMP Complaint Cell on 051-9320290, or the helpline 130.",
      "For licence-related information, use the licensing section of nhmp.gov.pk.",
    ],
    stepsUr: [
      "Safar se pehle nhmp.gov.pk khol kar apne raste ki fog aur mausam ki travel advisory parh lein.",
      "Agar motorway par challan mile to kagazi ticket parhein — us par khilaf warzi aur adaigi ka tariqa likha hota hai. Slip mehfooz rakhein.",
      "Shikayat ke liye NHMP Complaint Cell 051-9320290 ya helpline 130 par rabta karein.",
      "Licence se mutaliq maloomat ke liye nhmp.gov.pk ka licensing section dekhein.",
    ],
    inputs: [
      "Travel advisory: no inputs — open nhmp.gov.pk and read it",
      "Challan: the paper ticket issued on the spot (no online lookup)",
      "Complaints: helpline 130 or Complaint Cell 051-9320290",
    ],
    warnings: [
      "NHMP has no public online challan lookup. Any website claiming to check your motorway challan online is not official.",
      "SMS messages with payment links for a motorway challan are fake. Pay only as the paper ticket directs.",
    ],
    helpline: "130",
    faqs: [
      {
        q: "Can I check my motorway challan online?",
        a: "No. NHMP has no public online challan check. Motorway tickets are issued on the spot and the paper ticket is the record — pay as the ticket directs and keep the slip.",
      },
      {
        q: "Where is the motorway travel advisory?",
        a: "On nhmp.gov.pk — the travel advisory with live fog and weather information launched in December 2026.",
      },
      {
        q: "How do I complain about the Motorway Police?",
        a: "Contact the NHMP Complaint Cell on 051-9320290, or the helpline 130.",
      },
      {
        q: "What is the NHMP helpline?",
        a: "130 is the NHMP helpline. The Complaint Cell number is 051-9320290.",
      },
      {
        q: "I got an SMS asking me to pay a motorway fine through a link. Is it real?",
        a: "No — SMS payment links for motorway challans are fake. Pay only as your paper ticket directs, and never click a payment link in a message.",
      },
    ],
    related: [
      "pakistan-citizen-portal",
      "wafaqi-mohtasib-complaint",
      "pakistan-railways-ticket",
    ],
    keywords: "NHMP motorway police challan travel advisory fog 130",
    evidence: `${EVIDENCE}, NHMP row`,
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
    blurb:
      "Airport and flight information from the Pakistan Airports Authority — the old CAA split into PCAA and PAA in August 2024.",
    title: "Pakistan Airports Authority & PCAA — MyBillPak",
    description:
      "Flight and airport information from the Pakistan Airports Authority (paa.gov.pk). PCAA regulates aviation at pcaa.gov.pk. Old CAA site outdated.",
    intro: [
      "The old Civil Aviation Authority no longer exists as one body. On 9 August 2024 it was split into the Pakistan Civil Aviation Authority (PCAA, at pcaa.gov.pk) for regulation and licensing, and the Pakistan Airports Authority (PAA, at paa.gov.pk) for airport operations. The old caapakistan.com.pk address is outdated and must not be used as the current site.",
      "For airport and flight information, use the Pakistan Airports Authority at paa.gov.pk — its flight-information service covers the airports it operates. Airlines remain the primary source for live departure and arrival times, and per-airport detail varies.",
      "Travellers still search for the old CAA name, which is why so many outdated pages keep ranking for airport information. The practical point is simple: the body that runs the airports and the body that regulates aviation are now two different authorities with two different websites. Flight and airport questions belong to the Pakistan Airports Authority, while licensing and regulation questions belong to the Pakistan Civil Aviation Authority, and sending either query to the wrong one wastes the time you were trying to save.",
      "For a flight, treat the sources in the right order. The airline operating your flight is the primary source for live departure and arrival times, because it controls the aircraft and the schedule change. The PAA flight-information service is the airport-side view of the same day. Checking both before leaving for the airport — rather than trusting a screenshot shared hours earlier — is the habit that prevents a wasted trip when a flight slips.",
      "Airport information sits alongside the other federal travel pages on this portal: Pakistan Railways for train booking and status, NHMP for motorway travel advisories, and Pakistan Post for parcel tracking. Each is an official-portal handoff — MyBillPak does not publish its own flight times or run any airport service, it explains which authority does what and links you to paa.gov.pk or pcaa.gov.pk as your question requires.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/PK_Karachi_Airport_asv2020-01.jpg/960px-PK_Karachi_Airport_asv2020-01.jpg",
      alt: "Jinnah International Airport terminal building in Karachi",
      caption: "The Jinnah International Airport terminal, Karachi. Photo: A.Savin, FAL, via Wikimedia Commons.",
      width: 900,
      height: 506,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Open the Pakistan Airports Authority website at paa.gov.pk.",
      "Use the flight-information service and choose the airport you are interested in.",
      "For live departure and arrival times, confirm with the airline operating the flight.",
      "For aviation regulation and licensing, use the Pakistan Civil Aviation Authority at pcaa.gov.pk.",
    ],
    stepsUr: [
      "Pakistan Airports Authority ki website paa.gov.pk kholein.",
      "Flight-information service istemal karein aur apna airport muntakhib karein.",
      "Live departure aur arrival times ke liye us airline se tasdeeq karein jo flight chala rahi hai.",
      "Aviation regulation aur licensing ke liye Pakistan Civil Aviation Authority pcaa.gov.pk istemal karein.",
    ],
    inputs: [
      "Flight information: no inputs — choose the airport on paa.gov.pk",
      "Regulation and licensing: PCAA website pcaa.gov.pk",
    ],
    warnings: [
      "Do not use caapakistan.com.pk as the current site — the old CAA was split on 9 August 2024 into PCAA (pcaa.gov.pk) and PAA (paa.gov.pk).",
      "Airlines are the primary source for live flight times; the PAA flight-information service is the airport-side source.",
    ],
    faqs: [
      {
        q: "What happened to the CAA?",
        a: "On 9 August 2024 the old Civil Aviation Authority was split into two bodies: the Pakistan Civil Aviation Authority (PCAA, regulator, at pcaa.gov.pk) and the Pakistan Airports Authority (PAA, airport operations, at paa.gov.pk).",
      },
      {
        q: "Where do I check flight information?",
        a: "On the Pakistan Airports Authority website at paa.gov.pk, through its flight-information service. Confirm live times with the airline as well.",
      },
      {
        q: "Where do I go for a pilot licence or aviation regulation?",
        a: "To the Pakistan Civil Aviation Authority at pcaa.gov.pk — PCAA handles regulation and licensing.",
      },
      {
        q: "Is caapakistan.com.pk still the official site?",
        a: "No. That was the old CAA address. Use paa.gov.pk for airports and pcaa.gov.pk for regulation.",
      },
      {
        q: "Does the PAA site show live flight times?",
        a: "It has a flight-information service, but per-airport detail varies and airlines are the primary source for live times.",
      },
    ],
    related: [
      "pakistan-railways-ticket",
      "nhmp-motorway-police",
      "fpsc-apply-result",
    ],
    keywords: "Pakistan Airports Authority PAA PCAA CAA flight airport",
    evidence: `${EVIDENCE}, CAA / Pakistan Airports Authority row`,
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
      "Check your BISP / Ehsaas eligibility and payment with your CNIC on the official 8171 portal — or by free SMS to 8171.",
    title: "BISP 8171 Eligibility & Payment Check — MyBillPak",
    description:
      "Check BISP 8171 eligibility and payment free with your CNIC on 8171.bisp.gov.pk or by SMS to 8171. Only the official portal is genuine.",
    intro: [
      "The Benazir Income Support Programme's official 8171 portal shows eligibility, the PMT score, and the payment amount and date. Check it with your 13-digit CNIC (without dashes) and a captcha — or send your CNIC by SMS to 8171, free.",
      "The current installment is Rs 14,500 per quarter (October–December 2026). The scam warning matters most here: many lookalike \"8171\" websites exist. Only 8171.bisp.gov.pk and SMS 8171 are genuine — never pay anyone to check.",
      "Searches for BISP 8171 usually mean one of three things: a family wants to know whether it qualifies, a beneficiary wants the payment amount and date, or someone has received a message and wants to know whether it is genuine. The official 8171 portal answers the first two together, because the same CNIC check that shows eligibility also shows the PMT score behind the decision and the payment details attached to the household.",
      "The PMT score is worth reading rather than skipping. It is the score the programme itself displays against your CNIC, so if your result is not what you expected, that score — not a shopkeeper's or agent's opinion — is the starting point for any follow-up through official BISP channels. Keep the CNIC entry exact: thirteen digits, no dashes, typed by you on the official address, because a single wrong digit returns somebody else's position or no result at all.",
      "BISP eligibility also connects to other welfare checks on this portal. Punjab's Sehat Sahulat cover is tied to BISP/NSER-identified families, so a household checking 8171 often needs the Sehat Sahulat SMS check next, while Pakistan Bait-ul-Mal handles separate paper-based assistance for education, medical and general need. MyBillPak cannot check your CNIC or release a payment — it explains the official route and links you to 8171.bisp.gov.pk or the free 8171 SMS.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Oliver_Mark_-_Benazir_Bhutto%2C_Dubai_2006_%28cropped%29.jpg/960px-Oliver_Mark_-_Benazir_Bhutto%2C_Dubai_2006_%28cropped%29.jpg",
      alt: "Portrait of Benazir Bhutto",
      caption: "Benazir Bhutto, after whom the Benazir Income Support Programme is named. Photo: Oliver Mark, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 1123,
      variant: "inset",
      after: 1,
    },
    stepsEn: [
      "Open the official portal at 8171.bisp.gov.pk.",
      "Enter your 13-digit CNIC without dashes, plus the captcha shown.",
      "Submit to see your eligibility, PMT score, and payment amount and date.",
      "Alternatively, send your CNIC by SMS to 8171 (free) and read the reply.",
    ],
    stepsUr: [
      "Official portal 8171.bisp.gov.pk kholein.",
      "Apna 13-digit CNIC baghair dash ke aur captcha darj karein.",
      "Submit karein — aapki eligibility, PMT score, aur payment ki raqam aur tareekh nazar aaye gi.",
      "Muthbadil ke tor par apna CNIC SMS karke 8171 par bhej dein (muft) aur jawab parh lein.",
    ],
    inputs: [
      "13-digit CNIC, without dashes, plus captcha",
      "SMS alternative: CNIC sent to 8171 (free)",
    ],
    warnings: [
      "Many lookalike \"8171\" websites exist. Only 8171.bisp.gov.pk and SMS 8171 are genuine — never pay to check your eligibility.",
      "No agent can increase your BISP payment or add your name for a fee. Anyone asking for money is running a scam.",
    ],
    helpline: "0800-26477",
    faqs: [
      {
        q: "How do I check my BISP eligibility?",
        a: "On 8171.bisp.gov.pk with your 13-digit CNIC (no dashes) and the captcha — or by sending your CNIC by SMS to 8171, free. The result shows eligibility, PMT score, and payment amount and date.",
      },
      {
        q: "What is the current BISP installment?",
        a: "Rs 14,500 per quarter (October–December 2026).",
      },
      {
        q: "Is the BISP check free?",
        a: "Yes — both the portal check and the SMS to 8171 are free. Never pay anyone to check it for you.",
      },
      {
        q: "How do I know the 8171 site is real?",
        a: "Only 8171.bisp.gov.pk is genuine. Lookalike \"8171\" websites are scams — check the address carefully before entering your CNIC.",
      },
      {
        q: "What is the BISP helpline?",
        a: "0800-26477 is the published BISP helpline.",
      },
    ],
    related: [
      "sehat-sahulat-eligibility",
      "pakistan-citizen-portal",
      "pta-dirbs-imei-check",
    ],
    keywords: "BISP 8171 Ehsaas eligibility payment CNIC PMT",
    evidence: `${EVIDENCE}, BISP / Ehsaas 8171 row`,
  },
  {
    slug: "sehat-sahulat-eligibility",
    diagram: "cnic-card",
    path: "/institution/sehat-sahulat-eligibility/",
    portal: "pak",
    name: "Sehat Sahulat Program — Eligibility",
    shortName: "Sehat Sahulat",
    dept: "Sehat Sahulat Program (State Life / Ministry of NHSR&C)",
    category: "health",
    mode: "B",
    officialUrl: "https://sehatsahulat.com.pk",
    officialLabel: "sehatsahulat.com.pk",
    isNew: true,
    blurb:
      "Check Sehat Sahulat health-card eligibility by SMS — CNIC to 8500 (or 9780 in KP) — and find panel hospitals on the site.",
    title: "Sehat Sahulat Eligibility Check — MyBillPak",
    description:
      "Check Sehat Sahulat eligibility by SMS: CNIC to 8500 (federal/Punjab) or 9780 (KP). Up to Rs 1,000,000 per family per year.",
    intro: [
      "The Sehat Sahulat Program gives inpatient hospital cover of up to Rs 1,000,000 per family per year. Eligibility is checked by SMS: send your 13-digit CNIC to 8500 (federal and Punjab) or to 9780 (KP Sehat Card Plus). The hospital list is on sehatsahulat.com.pk, and you show your CNIC at the hospital for treatment.",
      "Coverage varies by province: KP and Gilgit-Baltistan are universal, Punjab has narrowed since 2024 to BISP/NSER-identified families, and Sindh and Balochistan run their own variants. Punjab also has its own portal at psehatsahulat.punjab.gov.pk.",
      "Families usually check Sehat Sahulat eligibility in a hurry — an admission is being discussed, a relative is already in a ward, or a hospital desk has asked whether the patient is covered. That is why the SMS check matters: it needs nothing but the patient's CNIC and works from any phone, without an account, an app or a visit to an office. Knowing the correct code for your province before the emergency is the difference between a one-minute check and a stressful search at the hospital gate.",
      "Eligibility and treatment are two separate steps, and confusing them causes most of the disappointment around this programme. The SMS reply tells you whether the family is covered; the panel-hospital list then tells you where that cover can be used, and the CNIC is what you present at the hospital. A covered family that walks into a non-panel hospital, or a patient who arrives without the CNIC, can still face a bill — so check both the reply and the hospital list before travelling.",
      "Sehat Sahulat connects directly to BISP, since Punjab's narrowed cover follows BISP/NSER identification, making the 8171 check its natural companion; Pakistan Bait-ul-Mal is the related paper-based medical-assistance route.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/DHQ_Mirpur_Accident_and_Emegency_Ward.jpg/960px-DHQ_Mirpur_Accident_and_Emegency_Ward.jpg",
      alt: "Accident and Emergency entrance of DHQ Teaching Hospital Mirpur",
      caption: "The Accident & Emergency entrance of DHQ Teaching Hospital, Mirpur. Photo: Faheem Ahmed Chaudhry, Public domain, via Wikimedia Commons.",
      width: 900,
      height: 489,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "Send your 13-digit CNIC by SMS to 8500 (federal and Punjab) or to 9780 (KP Sehat Card Plus) to check eligibility.",
      "Read the SMS reply for your eligibility status.",
      "Find a panel hospital on sehatsahulat.com.pk.",
      "At the hospital, show your CNIC for treatment under the programme.",
    ],
    stepsUr: [
      "Eligibility check ke liye apna 13-digit CNIC SMS karke 8500 par bhej dein (federal aur Punjab) ya 9780 par (KP Sehat Card Plus).",
      "SMS jawab mein apni eligibility dekhein.",
      "Panel hospital sehatsahulat.com.pk par talash karein.",
      "Hospital mein ilaaj ke liye apna CNIC dikhayein.",
    ],
    inputs: [
      "Eligibility SMS: 13-digit CNIC to 8500 (federal/Punjab) or 9780 (KP)",
      "Treatment: CNIC at the panel hospital",
    ],
    warnings: [
      "Coverage varies by province — KP and Gilgit-Baltistan are universal, while Punjab has narrowed since 2024 to BISP/NSER-identified families. Check your own province's position before assuming cover.",
      "Never pay anyone for a Sehat Card. Eligibility is checked free by SMS.",
    ],
    helpline: "0800-09009",
    faqs: [
      {
        q: "How do I check Sehat Sahulat eligibility?",
        a: "Send your 13-digit CNIC by SMS to 8500 (federal and Punjab) or to 9780 (KP Sehat Card Plus) and read the reply.",
      },
      {
        q: "How much cover does Sehat Sahulat give?",
        a: "Up to Rs 1,000,000 per family per year for inpatient treatment.",
      },
      {
        q: "Does Sehat Sahulat cover everyone in Punjab?",
        a: "No — Punjab has narrowed since 2024 to BISP/NSER-identified families. KP and Gilgit-Baltistan remain universal, and Sindh and Balochistan run their own variants.",
      },
      {
        q: "How do I find a panel hospital?",
        a: "The hospital list is on sehatsahulat.com.pk. Show your CNIC at the hospital for treatment.",
      },
      {
        q: "What are the Sehat Sahulat helplines?",
        a: "0800-09009 for the federal programme and 0800-89898 for KP. Punjab also has its own portal at psehatsahulat.punjab.gov.pk.",
      },
    ],
    related: [
      "bisp-8171-eligibility",
      "pakistan-citizen-portal",
      "wafaqi-mohtasib-complaint",
    ],
    keywords: "Sehat Sahulat health card eligibility 8500 9780 hospital",
    evidence: `${EVIDENCE}, Sehat Sahulat Program row`,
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
