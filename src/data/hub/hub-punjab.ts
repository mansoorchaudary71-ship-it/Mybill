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
    officialUrl: "https://onlinefard.punjab-zameen.gov.pk",
    officialLabel: "onlinefard.punjab-zameen.gov.pk",
    isNew: true,
    blurb:
      "Get your Fard (record of rights) online from PLRA — district, tehsil and mauza plus Khasra or Khata number.",
    title: "PLRA Land Record & Online Fard Punjab — MyBillPak",
    description:
      "PLRA online Fard Punjab: get your land record by district, tehsil, mauza and Khasra/Khata number — or in person at 151 Arazi Record Centers.",
    intro: [
      "The Punjab Land Records Authority (PLRA) keeps the province's land record. Its Online Fard portal at onlinefard.punjab-zameen.gov.pk issues the Fard — the record of rights for a piece of land — and the main PLRA website is punjab-zameen.gov.pk, with the land-records MIS at lrmis.punjab.gov.pk.",
      "You need the district, tehsil and mauza, plus the Khasra or Khata number (or the owner name) for a Fard, and the mutation number, Khewat, Khasra or CNIC for a mutation check. There are 151 Arazi Record Centers across the province for in-person service, and the Punjab Zameen App as the mobile route. One guide notes there is no real-time mutation tracker — the reliable check is a fresh Fard. E-registration runs at eregistration.punjab-zameen.gov.pk, and the old Record of Rights archive is at rod.pulse.gop.pk.",
      "People usually come to the PLRA Online Fard portal at a practical moment: before buying or selling a plot, before a registry, or when a family needs to confirm whose name a Khata or Khasra stands in. A fresh Fard answers that question from the current record, which is why it is safer than relying on an old printout kept in a file. If the portal search returns nothing, re-check the district, tehsil and mauza first, then try the owner-name search, because one wrong mauza selection hides an otherwise correct Khasra number.",
      "For the next step after a Fard, Punjab's related services sit close by: PULSE holds the digitised Record of Rights archives and maps, e-Stamping Punjab generates the Challan 32-A for a deed, and the Board of Revenue Punjab oversees PLRA itself. Keeping the Fard, the mutation position and the stamp challan together makes a property file much easier to follow.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/A_busy_wheat_field_in_summer_%28Punjab%2C_Pakistan%29.jpg/960px-A_busy_wheat_field_in_summer_%28Punjab%2C_Pakistan%29.jpg",
      alt: "A wheat field in Punjab, Pakistan",
      caption: "A wheat field in Punjab, Pakistan. Photo: AishaSaleemkhan100, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 506,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Open the Online Fard portal at onlinefard.punjab-zameen.gov.pk (or punjab-zameen.gov.pk for the main PLRA site).",
      "Choose your district, tehsil and mauza.",
      "Enter the Khasra or Khata number — or search by owner name.",
      "Submit to view the Fard details, and follow the portal to download or print it.",
      "For a mutation, use the mutation number, Khewat, Khasra or CNIC on the same portal. For in-person service, visit your nearest Arazi Record Center (151 across Punjab).",
    ],
    stepsUr: [
      "Online Fard portal onlinefard.punjab-zameen.gov.pk kholein (ya PLRA ki main site punjab-zameen.gov.pk).",
      "Apna zila, tehsil aur mauza muntakhib karein.",
      "Khasra ya Khata number darj karein — ya malik ke naam se talash karein.",
      "Submit karein aur Fard ki tafseel dekhein, phir portal se download ya print karein.",
      "Mutation ke liye usi portal par mutation number, Khewat, Khasra ya CNIC istemal karein. In-person khidmat ke liye qareebi Arazi Record Center jayein (Punjab bhar mein 151 hain).",
    ],
    inputs: [
      "Fard: district, tehsil and mauza, plus Khasra or Khata number (or owner name)",
      "Mutation: mutation number, Khewat, Khasra or CNIC",
      "Mobile route: Punjab Zameen App",
    ],
    warnings: [
      "There is no real-time mutation tracker — if you need the current position, get a fresh Fard rather than relying on an old one.",
      "Only use the PLRA portals linked here. Anyone offering a Punjab Fard from a different website is not official.",
    ],
    helpline: "042-111-22-22-77",
    faqs: [
      {
        q: "How do I get a Fard online in Punjab?",
        a: "On the PLRA Online Fard portal at onlinefard.punjab-zameen.gov.pk: choose district, tehsil and mauza, then enter the Khasra or Khata number (or owner name) to view the Fard.",
      },
      {
        q: "What do I need for a mutation check?",
        a: "The mutation number, Khewat, Khasra or CNIC on the PLRA portal. There is no real-time mutation tracker — a fresh Fard is the reliable check.",
      },
      {
        q: "Can I get a Fard in person?",
        a: "Yes — at any of the 151 Arazi Record Centers across Punjab. The Punjab Zameen App is the mobile route.",
      },
      {
        q: "What is the PLRA helpline?",
        a: "042-111-22-22-77 is the published helpline.",
      },
      {
        q: "Where is e-registration for property?",
        a: "At eregistration.punjab-zameen.gov.pk. The old Record of Rights archive is at rod.pulse.gop.pk.",
      },
    ],
    related: [
      "pulse-land-verification",
      "e-stamp-paper-punjab",
      "board-of-revenue-punjab",
    ],
    keywords: "PLRA Fard land record Punjab Zameen Arazi Khasra Khata mutation",
    evidence: `${EVIDENCE}, PLRA / Arazi Record Center row`,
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
    blurb:
      "Verify urban land records and view digitised khasra maps on PULSE — the PLRA / Board of Revenue project at pulse.gop.pk.",
    title: "PULSE Punjab Land Verification & Maps — MyBillPak",
    description:
      "PULSE land verification Punjab: Record of Rights archives and digitised khasra maps at pulse.gop.pk — not pulse.punjab.gov.pk.",
    intro: [
      "PULSE — the Punjab Urban Land Systems Enhancement project, run by PLRA with the Board of Revenue — is the province's urban land digitisation programme. Its project site is pulse.gop.pk, the Record of Rights archives are at rod.pulse.gop.pk, and the digital maps are at lis.pulse.gop.pk. More than 133,000 khasra maps have been digitised.",
      "The correct domain is pulse.gop.pk — not pulse.punjab.gov.pk. PULSE overlaps PLRA (it is a PLRA / Board of Revenue project, and the Record of Rights portal is its public face), so the PLRA, PULSE and e-Stamping pages on this portal cross-link each other.",
      "PULSE matters most to buyers and owners in Punjab's urban areas, where a plot's paper history and its mapped parcel do not always tell the same story at first glance. The Record of Rights archives help you trace a registry or an earlier ownership entry, while the digital maps on lis.pulse.gop.pk let you see the parcel itself rather than only reading its number. Used together, the archive search and the map search give a fuller picture than either one alone before money changes hands.",
      "A common mistake is treating PULSE and PLRA as rival systems. They are parts of the same land-record family: PLRA issues the Fard through its Online Fard portal and Arazi Record Centers, PULSE digitises the urban record and maps, and e-Stamping Punjab handles the stamp challan for the deed. If a PULSE search asks for an account or an OTP, follow the portal's own prompts and never share that code with anyone offering to search for you.",
      "If you cannot find a parcel, work backwards from what you know for certain — the city and tehsil, a registry number, or the buyer or seller name — and change one search field at a time. Guessing several fields at once is the usual reason an urban land search comes back empty.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Aerial_View_Wazir_Khan_Mosque.jpg/960px-Aerial_View_Wazir_Khan_Mosque.jpg",
      alt: "Aerial view of Wazir Khan Mosque and the Walled City of Lahore",
      caption: "Aerial view of Wazir Khan Mosque and the Walled City of Lahore. Photo: Maaz Kamal, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 675,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "Open the PULSE project site at pulse.gop.pk.",
      "For Record of Rights archives, go to rod.pulse.gop.pk and search by city, tehsil, CNIC, buyer or seller name, or registry number.",
      "For digital maps, use lis.pulse.gop.pk and search by parcel.",
      "Follow the portal's own steps for account or OTP verification where it asks for them.",
    ],
    stepsUr: [
      "PULSE project site pulse.gop.pk kholein.",
      "Record of Rights archives ke liye rod.pulse.gop.pk par jayein aur sheher, tehsil, CNIC, kharidar ya farokht kunanda ke naam, ya registry number se talash karein.",
      "Digital maps ke liye lis.pulse.gop.pk istemal karein aur parcel se talash karein.",
      "Jahan portal account ya OTP verification mange, uski hidayat par amal karein.",
    ],
    inputs: [
      "Record of Rights: city, tehsil, CNIC, buyer/seller name, registry number (plus account/OTP where the portal asks)",
      "Digital maps: parcel search on lis.pulse.gop.pk",
    ],
    warnings: [
      "The correct domain is pulse.gop.pk — pulse.punjab.gov.pk is not the PULSE address.",
      "PULSE is a PLRA / Board of Revenue project — its Record of Rights portal is the public face of the same land record the PLRA page covers.",
    ],
    faqs: [
      {
        q: "What is the correct PULSE website?",
        a: "pulse.gop.pk. The Record of Rights archives are at rod.pulse.gop.pk and the digital maps at lis.pulse.gop.pk.",
      },
      {
        q: "What can I check on PULSE?",
        a: "Record of Rights archives (by city, tehsil, CNIC, buyer/seller name or registry number) and digitised khasra maps by parcel search. Over 133,000 khasra maps have been digitised.",
      },
      {
        q: "Is PULSE the same as PLRA?",
        a: "PULSE is a PLRA / Board of Revenue project — it overlaps PLRA, and the Record of Rights portal is its public face. Use the PLRA page for Fard and mutations.",
      },
      {
        q: "Is pulse.punjab.gov.pk the PULSE site?",
        a: "No — the correct domain is pulse.gop.pk.",
      },
      {
        q: "Do I need an account for the Record of Rights search?",
        a: "The portal may ask for account or OTP verification for some searches — follow the steps on rod.pulse.gop.pk itself.",
      },
    ],
    related: [
      "plra-land-record-fard",
      "e-stamp-paper-punjab",
      "board-of-revenue-punjab",
    ],
    keywords: "PULSE land verification RoD khasra map PLRA urban",
    evidence: `${EVIDENCE}, PULSE Punjab row`,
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
    isInfoOnly: true,
    blurb:
      "The Board of Revenue's administrative site — citizen land lookups live on PLRA portals, and this page routes you to them.",
    title: "Board of Revenue Punjab — Info & Links — MyBillPak",
    description:
      "Board of Revenue Punjab information page: the BoR site is administrative — Fard, mutation and e-stamp lookups live on PLRA portals.",
    intro: [
      "The Board of Revenue, Punjab is the parent body of the Punjab Land Records Authority, the PDMA, the Colonies Department and other revenue bodies. Its website at bor.punjab.gov.pk is administrative — revenue courts, departments and PLRA oversight.",
      "There is no citizen self-service lookup on the Board of Revenue site itself. If you need a Fard, a mutation check or an e-stamp, use the PLRA portals: the PLRA Online Fard portal, PULSE, and the e-Stamping portal — all linked from this portal's land pages.",
      "Most visitors arrive at the Board of Revenue Punjab website looking for a Fard, a mutation result or a stamp paper, and leave confused because none of those forms lives there. That is expected: the Board is the parent and oversight body, while the citizen-facing work is done by the bodies under it. Knowing that split saves a long search through administrative pages that were never built for a personal land lookup.",
      "So route yourself by task, not by department name. A record of rights belongs to PLRA's Online Fard portal or an Arazi Record Center, digitised urban archives and maps belong to PULSE, and a stamp challan belongs to e-Stamping Punjab. The Board of Revenue site itself is the place for its departments, revenue courts and PLRA oversight. If a website other than those official portals offers to sell you a Punjab Fard or mutation result, treat it as unofficial.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Tomb_of_Anarkali_Civil_Secretariat_Lahore.jpg/960px-Tomb_of_Anarkali_Civil_Secretariat_Lahore.jpg",
      alt: "The Tomb of Anarkali at the Civil Secretariat, Lahore",
      caption: "The Tomb of Anarkali at the Civil Secretariat, Lahore. Photo: Shahzaib Damn Cruze, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 506,
      variant: "card",
      after: 1,
    },
    stepsEn: [
      "For a Fard (record of rights), use the PLRA Online Fard portal — see the PLRA Land Record page on this portal.",
      "For Record of Rights archives and digitised maps, use PULSE — see the PULSE Land Verification page.",
      "For e-stamps, use the e-Stamping portal — see the e-Stamp Paper Punjab page.",
      "For Board of Revenue administration, revenue courts and departments, visit bor.punjab.gov.pk.",
    ],
    stepsUr: [
      "Fard ke liye PLRA Online Fard portal istemal karein — is portal par PLRA Land Record page dekhein.",
      "Record of Rights archives aur digitised maps ke liye PULSE istemal karein — PULSE Land Verification page dekhein.",
      "E-stamp ke liye e-Stamping portal istemal karein — e-Stamp Paper Punjab page dekhein.",
      "Board of Revenue ki administration, revenue courts aur departments ke liye bor.punjab.gov.pk visit karein.",
    ],
    inputs: [
      "No citizen lookup exists on bor.punjab.gov.pk — use the PLRA portals for Fard, mutation and e-stamp",
    ],
    warnings: [
      "Do not expect a lookup form on the Board of Revenue site — it is administrative. Citizen land lookups live on the PLRA portals linked from this portal.",
    ],
    faqs: [
      {
        q: "Can I check my land record on the Board of Revenue website?",
        a: "No. The BoR site at bor.punjab.gov.pk is administrative (revenue courts, departments, PLRA oversight). Citizen lookups — Fard, mutation, e-stamp — live on the PLRA portals.",
      },
      {
        q: "What is the Board of Revenue Punjab?",
        a: "The parent body of PLRA, PDMA, the Colonies Department and other revenue bodies in Punjab.",
      },
      {
        q: "Where do I get a Fard then?",
        a: "On the PLRA Online Fard portal — see the PLRA Land Record page on this portal for the steps.",
      },
      {
        q: "Where do I verify a Record of Rights entry?",
        a: "On PULSE (pulse.gop.pk) — see the PULSE Land Verification page on this portal.",
      },
      {
        q: "Where do I get an e-stamp?",
        a: "On the e-Stamping portal — see the e-Stamp Paper Punjab page on this portal.",
      },
    ],
    related: [
      "plra-land-record-fard",
      "pulse-land-verification",
      "e-stamp-paper-punjab",
    ],
    keywords: "Board of Revenue Punjab BoR PLRA revenue court",
    evidence: `${EVIDENCE}, Board of Revenue Punjab row`,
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
    blurb:
      "Generate e-stamp Challan 32-A, verify a 16-digit e-stamp number, or download a challan — on the current Punjab portal.",
    title: "e-Stamping Punjab — Challan 32-A & Verify — MyBillPak",
    description:
      "e-Stamping Punjab: generate Challan 32-A, verify a 16-digit e-stamp number or SMS to 8100, on es.punjab-zameen.gov.pk. Old domains are dead.",
    intro: [
      "E-Stamping Punjab is the PLRA / Board of Revenue system for stamp paper, built by PITB with the Bank of Punjab. The current portal is es.punjab-zameen.gov.pk — the old addresses es.punjab.gov.pk and estamp.punjab.gov.pk did not load in October 2026 and must not be used.",
      "You generate a Challan 32-A with your CNIC and mobile (OTP) plus the deed and property details, verify an issued stamp with its 16-digit e-stamp number on the web or by SMS (eStamp followed by the number, to 8100), and download a challan with the challan or PSID number plus OTP. Since 10 March 2026, stamps print on plain A4 paper — no yellow paper, and no bank visit for most stamps.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Writing-1209121_1920.jpg/960px-Writing-1209121_1920.jpg",
      alt: "A pen writing on a paper document",
      caption: "Writing on a paper document \u2014 e-Stamping replaces the physical stamp paper a deed is written on. Photo: Free-Photos, CC0, via Wikimedia Commons.",
      width: 900,
      height: 675,
      variant: "inset",
      after: 1,
    },
    stepsEn: [
      "Open the e-Stamping portal at es.punjab-zameen.gov.pk.",
      "To generate a stamp, choose Generate Challan 32-A and enter your CNIC and mobile number, verify with the OTP, and fill in the deed and property details.",
      "To verify an issued stamp, enter its 16-digit e-stamp number on the portal — or send an SMS with eStamp followed by the number to 8100.",
      "To download a challan, use the challan or PSID number with the OTP.",
      "Print the stamp on plain A4 paper — since 10 March 2026 no yellow paper is needed, and most stamps need no bank visit.",
    ],
    stepsUr: [
      "e-Stamping portal es.punjab-zameen.gov.pk kholein.",
      "Stamp banane ke liye Generate Challan 32-A muntakhib karein, apna CNIC aur mobile number darj karein, OTP se verify karein, aur deed aur property ki tafseel bhar dein.",
      "Jari shuda stamp verify karne ke liye portal par uska 16-digit e-stamp number darj karein — ya eStamp likh kar number 8100 par SMS karein.",
      "Challan download karne ke liye challan ya PSID number aur OTP istemal karein.",
      "Stamp plain A4 kagaz par print karein — 10 March 2026 se peela kagaz nahi chahiye, aur aksar stamps ke liye bank jane ki zaroorat nahi.",
    ],
    inputs: [
      "Generate Challan 32-A: CNIC and mobile (OTP), deed and property details",
      "Verify: 16-digit e-stamp number (web) or SMS eStamp followed by the number to 8100",
      "Download: challan or PSID number, plus OTP",
    ],
    warnings: [
      "The old addresses es.punjab.gov.pk and estamp.punjab.gov.pk are dead — use es.punjab-zameen.gov.pk only.",
      "Since 10 March 2026 stamps print on plain A4 — anyone selling you special yellow paper for an e-stamp is not following the current system.",
    ],
    helpline: "042-111-22-22-77",
    faqs: [
      {
        q: "What is the current e-Stamping Punjab website?",
        a: "es.punjab-zameen.gov.pk. The old es.punjab.gov.pk and estamp.punjab.gov.pk addresses did not load in October 2026.",
      },
      {
        q: "How do I generate an e-stamp Challan 32-A?",
        a: "On es.punjab-zameen.gov.pk, choose Generate Challan 32-A, enter your CNIC and mobile number, verify with the OTP, and fill in the deed and property details.",
      },
      {
        q: "How do I verify an e-stamp?",
        a: "Enter the 16-digit e-stamp number on the portal, or send an SMS with eStamp followed by the number to 8100.",
      },
      {
        q: "Do I still need yellow paper for e-stamps?",
        a: "No — since 10 March 2026 stamps print on plain A4 paper, and most stamps need no bank visit.",
      },
      {
        q: "How do I download a challan?",
        a: "On the portal, use the challan or PSID number with the OTP to download it.",
      },
    ],
    related: [
      "plra-land-record-fard",
      "pulse-land-verification",
      "board-of-revenue-punjab",
    ],
    keywords: "e-Stamp Punjab Challan 32-A stamp paper verify 8100",
    evidence: `${EVIDENCE}, e-Stamping Punjab row`,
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
    blurb:
      "Check whether a Lahore housing scheme is LDA-approved or illegal — 403 approved and 382 illegal schemes listed (1 Dec 2026).",
    title: "LDA Approved & Illegal Schemes Check — MyBillPak",
    description:
      "LDA Lahore scheme check: 403 approved and 382 illegal schemes listed (1 Dec 2026). Check by society name on lda.gop.pk — no login.",
    intro: [
      "The Lahore Development Authority publishes lists of approved and illegal housing schemes on lda.gop.pk. As of 1 December 2026 the lists showed 403 approved and 382 illegal schemes. Checking a Lahore scheme needs only the society name — the LDA lists ask for no login.",
      "The LDA One Window status page tracks an application with the Application Status Number from your receipt. Building-plan approval itself routes to eBiz Punjab — see the eBiz page on this portal.",
      "Lahore's housing market moves fast, and a scheme's advertising can look convincing long before its legal position is clear. That is exactly what the LDA approved and illegal scheme lists are for: a buyer, an overseas Pakistani sending money home, or a family comparing two societies can check the society name on lda.gop.pk before paying a booking amount. With 403 approved and 382 illegal schemes on the lists as of 1 December 2026, guessing from a brochure or a dealer's word is a real risk, not a formality.",
      "Check the exact society name as the seller writes it, and if it does not appear, try the spelling variations the scheme itself uses in its own documents before drawing a conclusion. A name on the illegal list is a stop sign, however attractive the instalment plan looks. A name on the approved list is the starting point for the next questions — the plot's own documents, a Fard from PLRA where land record is involved, and building-plan approval through eBiz Punjab when construction begins.",
      "The LDA One Window status page serves a different moment in the process: after an application has been filed, the Application Status Number on the receipt is what tracks it. Keep that receipt safe, because the scheme lists cannot tell you anything about a personal application.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Lahore_Skyline.png/960px-Lahore_Skyline.png",
      alt: "The Lahore skyline",
      caption: "The Lahore skyline. Photo: Ktownboy103, CC0, via Wikimedia Commons.",
      width: 900,
      height: 476,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "Open the LDA website at lda.gop.pk.",
      "Open the LDA approved schemes list or the LDA illegal schemes list.",
      "Search the LDA list by the society name to see whether it is approved or illegal.",
      "To track an LDA application, use the One Window status page with the Application Status Number from your receipt.",
    ],
    stepsUr: [
      "LDA ki website lda.gop.pk kholein.",
      "LDA ki approved schemes ki list ya illegal schemes ki list kholein.",
      "Society ke naam se LDA ki list mein talash karein ke woh approved hai ya illegal.",
      "LDA darkhwast track karne ke liye One Window status page par apni receipt ka Application Status Number istemal karein.",
    ],
    inputs: [
      "LDA scheme lists: society name only — no login",
      "One Window status: Application Status Number from the receipt",
    ],
    warnings: [
      "Never buy a plot in a scheme on the LDA illegal list — check the society name on lda.gop.pk before paying anything.",
      "Building-plan approval itself is handled through eBiz Punjab, not the LDA scheme lists.",
    ],
    helpline: "042-111-111-532",
    faqs: [
      {
        q: "How do I check if a Lahore housing scheme is LDA-approved?",
        a: "On lda.gop.pk, open the approved or illegal schemes list and search by the society name. As of 1 December 2026 there were 403 approved and 382 illegal schemes listed.",
      },
      {
        q: "Do I need an account to check an LDA scheme?",
        a: "No — the LDA scheme lists need only the society name, with no login.",
      },
      {
        q: "How do I track an LDA application?",
        a: "On the LDA One Window status page with the Application Status Number from your receipt.",
      },
      {
        q: "Where is building-plan approval done?",
        a: "Through eBiz Punjab — see the eBiz Punjab Building Plan page on this portal.",
      },
      {
        q: "What is the LDA helpline?",
        a: "042-111-111-532 is the published helpline.",
      },
    ],
    related: [
      "ebiz-punjab-building-plan",
      "fda-approval-check",
      "rda-approval-check",
    ],
    keywords: "LDA Lahore approved illegal scheme housing society check",
    evidence: `${EVIDENCE}, LDA row`,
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
    blurb:
      "Check whether a Faisalabad housing scheme is FDA-approved or illegal — 197 approved, 367 illegal, 229 under process (Oct 2026).",
    title: "FDA Approved & Illegal Schemes Check — MyBillPak",
    description:
      "FDA Faisalabad scheme check: 197 approved, 367 illegal and 229 under process (Oct 2026). Check by society name on fda.gov.pk — no login.",
    intro: [
      "The Faisalabad Development Authority publishes lists of approved, under-process and illegal housing schemes on fda.gov.pk. As of October 2026 the lists showed 197 approved, 367 illegal and 229 under-process schemes. Checking a Faisalabad scheme needs only the society name — the FDA lists ask for no login.",
      "The FDA gives no utilities in illegal or under-process schemes — one more reason to check the list before buying.",
      "Faisalabad's growth has produced a long tail of housing schemes, and the FDA lists show why a name check matters before any payment: as of October 2026 there were 197 approved schemes against 367 illegal and 229 under-process ones. In other words, an unfamiliar society name in Faisalabad is at least as likely to be unapproved as approved, and the list check on fda.gov.pk costs nothing but a minute.",
      "The three categories are not interchangeable. Approved is the only status a buyer should rely on. Under-process means the scheme has not completed approval, so treating it as approved because a file is moving is a gamble. Illegal means the FDA does not recognise the scheme at all — and the authority gives no utilities in illegal or under-process schemes, which can leave a built house without the services a family expects.",
      "Search the society name exactly as it appears on the seller's documents, and if the first search finds nothing, check spelling variations before assuming the scheme is missing from the lists. After the FDA check, the related Punjab services are the next layer: PLRA for the land record and Fard, e-Stamping Punjab for the deed's stamp challan, and eBiz Punjab when a building plan needs approval. The same approved-versus-illegal check exists for Lahore through LDA, Rawalpindi through RDA, Multan through MDA and Gujranwala through GDA, so a buyer comparing cities can repeat this routine in each one. Buyers paying in instalments should repeat the FDA list check if a scheme's status was under-process when they booked, because only a move to the approved list changes the risk they are carrying. Keeping a dated screenshot of the list entry with the booking documents also protects a buyer if a dispute about what was promised ever arises later.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Faisalabad_Railway_Station-Damn_Cruze_2018.jpg/960px-Faisalabad_Railway_Station-Damn_Cruze_2018.jpg",
      alt: "Faisalabad Railway Station",
      caption: "Faisalabad Railway Station. Photo: Shahzaib Damn Cruze, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 506,
      variant: "card",
      after: 1,
    },
    stepsEn: [
      "Open the FDA website at fda.gov.pk.",
      "Open the approved, under-process or illegal schemes list.",
      "Search the list by the society name to see its status.",
    ],
    stepsUr: [
      "FDA ki website fda.gov.pk kholein.",
      "Approved, under-process ya illegal schemes ki list kholein.",
      "Society ke naam se list mein talash karein ke uski status kya hai.",
    ],
    inputs: ["FDA scheme lists: society name only — no login"],
    warnings: [
      "The FDA gives no utilities in illegal or under-process schemes. Check the society name on fda.gov.pk before paying anything.",
    ],
    faqs: [
      {
        q: "How do I check if a Faisalabad housing scheme is FDA-approved?",
        a: "On fda.gov.pk, open the approved, under-process or illegal schemes list and search by the society name. As of October 2026 there were 197 approved, 367 illegal and 229 under-process schemes listed.",
      },
      {
        q: "Do I need an account to check an FDA scheme?",
        a: "No — the FDA scheme lists need only the society name, with no login.",
      },
      {
        q: "What happens if a scheme is illegal or under process?",
        a: "The FDA gives no utilities in illegal or under-process schemes — check the list before buying a plot.",
      },
      {
        q: "Where do I check a Lahore scheme instead of a Faisalabad one?",
        a: "On the LDA page on this portal — LDA covers Lahore; FDA covers Faisalabad.",
      },
      {
        q: "Are the FDA lists current?",
        a: "The counts on this page are from October 2026. The live lists on fda.gov.pk are the current source — check there before deciding.",
      },
    ],
    related: [
      "lda-approval-check",
      "rda-approval-check",
      "mda-approval-check",
    ],
    keywords: "FDA Faisalabad approved illegal scheme housing society check",
    evidence: `${EVIDENCE}, FDA row`,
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
    blurb:
      "Check whether a Rawalpindi housing scheme is RDA-approved or illegal — 78 approved and 610 illegal schemes listed (29 Nov 2026).",
    title: "RDA Approved & Illegal Schemes Check — MyBillPak",
    description:
      "RDA Rawalpindi scheme check: 78 approved and 610 illegal schemes listed (29 Nov 2026). Check by society name on rda.gop.pk — no login.",
    intro: [
      "The Rawalpindi Development Authority publishes approved and illegal housing-scheme lists on rda.gop.pk. As of 29 November 2026 the lists showed 78 approved and 610 illegal schemes. Checking a Rawalpindi scheme needs only the society name — the RDA lists ask for no login.",
      "Online complaints to the RDA are taken at cms.rda.gop.pk.",
      "Rawalpindi is the clearest warning in Punjab's development-authority lists: as of 29 November 2026 the RDA showed 78 approved schemes against 610 illegal ones. A buyer who skips the name check on rda.gop.pk is therefore relying on luck in a market where unapproved schemes outnumber approved ones many times over. The check needs only the society name and no login, so there is no reason to pay a booking amount first and verify later.",
      "Use the name exactly as the seller prints it, and be careful with schemes that borrow the name or branding of a well-known approved society while being a different project. If the name you were sold does not appear on the approved list, ask the seller to show where it appears; a vague answer is itself information. If it appears on the illegal list, walk away from the deal rather than hoping the position will change after payment.",
      "For problems after a purchase or with a scheme's conduct, the RDA takes online complaints at cms.rda.gop.pk. The surrounding Punjab services complete the picture: PLRA for the Fard and land record, e-Stamping Punjab for the stamp challan, and eBiz Punjab for building-plan approval. Buyers also looking at Lahore, Faisalabad, Multan or Gujranwala should run the same society-name check on the LDA, FDA, MDA or GDA lists for those cities. Overseas buyers are a particular target for unapproved Rawalpindi schemes, because they cannot visit the site or the RDA office easily. The online lists remove that excuse for a seller: a scheme that is genuinely approved can be shown on rda.gop.pk in seconds, and a seller who will not demonstrate that should not receive a transfer from abroad or from anywhere else.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Saddar_in_Rawalpindi.jpg/960px-Saddar_in_Rawalpindi.jpg",
      alt: "Saddar, Rawalpindi",
      caption: "Saddar, Rawalpindi. Photo: Idontknow1213, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 531,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Open the RDA website at rda.gop.pk.",
      "Open the RDA approved schemes list or the RDA illegal schemes list.",
      "Search the RDA list by the society name to see whether it is approved or illegal.",
      "To complain to the RDA, use the online complaints page at cms.rda.gop.pk.",
    ],
    stepsUr: [
      "RDA ki website rda.gop.pk kholein.",
      "RDA ki approved schemes ki list ya illegal schemes ki list kholein.",
      "Society ke naam se RDA ki list mein talash karein ke woh approved hai ya illegal.",
      "RDA ko shikayat ke liye cms.rda.gop.pk par online complaints page istemal karein.",
    ],
    inputs: [
      "RDA scheme lists: society name only — no login",
      "Online complaints: cms.rda.gop.pk",
    ],
    warnings: [
      "Check the society name on rda.gop.pk before paying anything for a plot in Rawalpindi — 610 schemes were on the illegal list in November 2026.",
    ],
    faqs: [
      {
        q: "How do I check if a Rawalpindi housing scheme is RDA-approved?",
        a: "On rda.gop.pk, open the approved or illegal schemes list and search by the society name. As of 29 November 2026 there were 78 approved and 610 illegal schemes listed.",
      },
      {
        q: "Do I need an account to check an RDA scheme?",
        a: "No — the RDA scheme lists need only the society name, with no login.",
      },
      {
        q: "How do I complain to the RDA?",
        a: "Online complaints are taken at cms.rda.gop.pk.",
      },
      {
        q: "Where do I check a Lahore scheme instead of a Rawalpindi one?",
        a: "On the LDA page on this portal — LDA covers Lahore; RDA covers Rawalpindi.",
      },
      {
        q: "Are the RDA lists current?",
        a: "The counts on this page are from 29 November 2026. The live lists on rda.gop.pk are the current source — check there before deciding.",
      },
    ],
    related: [
      "lda-approval-check",
      "fda-approval-check",
      "gda-approval-check",
    ],
    keywords: "RDA Rawalpindi approved illegal scheme housing society check",
    evidence: `${EVIDENCE}, RDA row`,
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
    officialUrl: "https://mda.punjab.gov.pk",
    officialLabel: "mda.punjab.gov.pk",
    isNew: true,
    blurb:
      "Check whether a Multan housing scheme is MDA-approved or illegal — 184 illegal schemes listed, plus land sub-divisions (Sep 2025).",
    title: "MDA Approved & Illegal Schemes Check — MyBillPak",
    description:
      "MDA Multan scheme check: 184 illegal schemes and land sub-divisions listed (Sep 2025). Check by society name on mda.punjab.gov.pk.",
    intro: [
      "The Multan Development Authority publishes approved, illegal and under-approval housing-scheme lists on mda.punjab.gov.pk. The September 2025 lists showed 184 illegal schemes plus land sub-divisions. Checking a Multan scheme needs only the society name — the MDA lists ask for no login.",
      "The MDA lists are published as scanned Urdu lists, so the check is reading the list for your society name rather than typing it into a search box.",
      "Multan buyers face a different kind of check from the other Punjab cities. The MDA publishes its approved, illegal and under-approval housing-scheme lists on mda.punjab.gov.pk as scanned Urdu lists, so there is no search box to type a society name into — you read the list itself. The September 2025 lists showed 184 illegal schemes plus land sub-divisions, which is reason enough to read carefully before paying anything for a plot in Multan.",
      "Because the lists are scanned, take your time: open the approved list and the illegal list, look for the society name in Urdu as the seller writes it, and check the under-approval list as well before deciding. Under-approval is not approval, and a scheme in that column has not finished the process. If a name is hard to read in the scan, comparing the seller's own documents with the list entry, letter by letter, is safer than assuming a similar-looking name is the same society.",
      "Once the MDA status is clear, the rest of a Multan purchase runs through the same Punjab services as elsewhere: PLRA for the Fard and mutation position, e-Stamping Punjab for the Challan 32-A on a deed, and eBiz Punjab for building-plan approval. Anyone also considering Lahore, Faisalabad, Rawalpindi or Gujranwala can repeat the society-name routine on the LDA, FDA, RDA and GDA lists — those cities publish searchable lists, unlike Multan's scanned Urdu pages. If reading the scanned Urdu list is difficult, ask a family member to read it with you rather than relying on the seller's summary of it — the seller is the one party whose interest is not neutral. A dated screenshot or print of the relevant list page, kept with the plot documents, is a sensible record of the status you relied on when paying.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Multan_Park.jpg/960px-Multan_Park.jpg",
      alt: "Multan Park, on the former Multan Fort area, looking towards Bab-e-Qasim",
      caption: "Multan Park, on the former Multan Fort area, looking towards Bab-e-Qasim. Photo: Syed Shabab Akbar Shah, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 675,
      variant: "card",
      after: 2,
    },
    stepsEn: [
      "Open the MDA website at mda.punjab.gov.pk.",
      "Open the approved, illegal or under-approval schemes list.",
      "Find your society name in the list to see its status.",
    ],
    stepsUr: [
      "MDA ki website mda.punjab.gov.pk kholein.",
      "Approved, illegal ya under-approval schemes ki list kholein.",
      "Apni society ka naam list mein talash karein.",
    ],
    inputs: ["MDA scheme lists: society name only — no login"],
    warnings: [
      "The MDA lists are scanned Urdu lists — read the list for your society name rather than expecting a search box.",
      "Check the society name on mda.punjab.gov.pk before paying anything for a plot in Multan.",
    ],
    faqs: [
      {
        q: "How do I check if a Multan housing scheme is MDA-approved?",
        a: "On mda.punjab.gov.pk, open the approved, illegal or under-approval schemes list and find your society name. The September 2025 lists showed 184 illegal schemes plus land sub-divisions.",
      },
      {
        q: "Do I need an account to check an MDA scheme?",
        a: "No — the MDA scheme lists need only the society name, with no login.",
      },
      {
        q: "Why can't I search the MDA list by typing?",
        a: "The MDA lists are published as scanned Urdu lists — you read the list for your society name.",
      },
      {
        q: "Where do I check a Lahore scheme instead of a Multan one?",
        a: "On the LDA page on this portal — LDA covers Lahore; MDA covers Multan.",
      },
      {
        q: "Are the MDA lists current?",
        a: "The counts on this page are from the September 2025 lists. The live lists on mda.punjab.gov.pk are the current source — check there before deciding.",
      },
    ],
    related: [
      "lda-approval-check",
      "fda-approval-check",
      "gda-approval-check",
    ],
    keywords: "MDA Multan approved illegal scheme housing society check",
    evidence: `${EVIDENCE}, MDA row`,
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
    officialUrl: "https://gda.punjab.gov.pk",
    officialLabel: "gda.punjab.gov.pk",
    isNew: true,
    blurb:
      "Check whether a Gujranwala or Wazirabad housing scheme is GDA-approved or illegal — 60 approved, 191 illegal (Nov 2026).",
    title: "GDA Approved & Illegal Schemes Check — MyBillPak",
    description:
      "GDA Gujranwala scheme check: 60 approved and 191 illegal schemes listed (Nov 2026). Check by society name on gda.punjab.gov.pk.",
    intro: [
      "The Gujranwala Development Authority publishes approved and illegal housing-scheme lists on gda.punjab.gov.pk. As of November 2026 the lists showed 60 approved and 191 illegal schemes. Checking a Gujranwala scheme needs only the society name — the GDA lists ask for no login.",
      "The GDA covers Gujranwala and Wazirabad.",
      "The Gujranwala Development Authority covers both Gujranwala and Wazirabad, and its lists are the first check for anyone offered a plot in either city. As of November 2026 the GDA showed 60 approved schemes against 191 illegal ones on gda.punjab.gov.pk, so an unapproved scheme is the more common outcome — checking the society name before paying is not a courtesy step, it is the step that protects the payment.",
      "Search the name exactly as the seller writes it on the booking form or brochure. If the scheme does not appear on the approved list, ask the seller to point to its entry; if it appears on the illegal list, do not pay and hope for regularisation later. Sellers sometimes market a scheme under a name close to a recognised society, so compare the full name, not just a familiar word in it.",
      "After the GDA check, a Gujranwala or Wazirabad purchase continues through Punjab's land services: PLRA for the Fard and land record, e-Stamping Punjab for the stamp challan on the deed, and eBiz Punjab when a building plan needs approval. The same approved-versus-illegal routine applies in the province's other development-authority cities — LDA for Lahore, FDA for Faisalabad, RDA for Rawalpindi and MDA for Multan — and each of those pages on this portal explains its own list. Families buying from outside Gujranwala or Wazirabad — including overseas Pakistanis relying on a relative or dealer on the ground — should ask for a screenshot of the scheme's entry on the GDA approved list before transferring any amount, because the list, not the seller's assurance, is the authority's own position. If the name cannot be found on the approved list at all, treat the scheme as unverified until the seller proves otherwise in writing.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Nizamabad%2C_Wazirabad%2C_Pakistan_-_panoramio_%282%29.jpg/960px-Nizamabad%2C_Wazirabad%2C_Pakistan_-_panoramio_%282%29.jpg",
      alt: "Nizamabad, Wazirabad",
      caption: "Nizamabad, Wazirabad. Photo: Naeem Subhani, CC BY 3.0, via Wikimedia Commons.",
      width: 900,
      height: 505,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Open the GDA website at gda.punjab.gov.pk.",
      "Open the GDA approved schemes list or the GDA illegal schemes list.",
      "Search the GDA list by the society name to see whether it is approved or illegal.",
    ],
    stepsUr: [
      "GDA ki website gda.punjab.gov.pk kholein.",
      "GDA ki approved schemes ki list ya illegal schemes ki list kholein.",
      "Society ke naam se GDA ki list mein talash karein ke woh approved hai ya illegal.",
    ],
    inputs: ["GDA scheme lists: society name only — no login"],
    warnings: [
      "Check the society name on gda.punjab.gov.pk before paying anything for a plot in Gujranwala or Wazirabad.",
    ],
    faqs: [
      {
        q: "How do I check if a Gujranwala housing scheme is GDA-approved?",
        a: "On gda.punjab.gov.pk, open the approved or illegal schemes list and search by the society name. As of November 2026 there were 60 approved and 191 illegal schemes listed.",
      },
      {
        q: "Does GDA cover Wazirabad too?",
        a: "Yes — the GDA covers Gujranwala and Wazirabad.",
      },
      {
        q: "Do I need an account to check a GDA scheme?",
        a: "No — the GDA scheme lists need only the society name, with no login.",
      },
      {
        q: "Where do I check a Lahore scheme instead of a Gujranwala one?",
        a: "On the LDA page on this portal — LDA covers Lahore; GDA covers Gujranwala and Wazirabad.",
      },
      {
        q: "Are the GDA lists current?",
        a: "The counts on this page are from November 2026. The live lists on gda.punjab.gov.pk are the current source — check there before deciding.",
      },
    ],
    related: [
      "lda-approval-check",
      "rda-approval-check",
      "mda-approval-check",
    ],
    keywords: "GDA Gujranwala Wazirabad approved illegal scheme housing society",
    evidence: `${EVIDENCE}, GDA row`,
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
    blurb:
      "Apply for building construction approval online on eBiz Punjab — the one-window platform with 150+ services.",
    title: "eBiz Punjab Building Plan Approval — MyBillPak",
    description:
      "eBiz Punjab building plan approval: apply online with CNIC, KML boundaries, building plan and title documents on ebiz.punjab.gov.pk.",
    intro: [
      "eBiz Punjab is the province's one-window business and regulatory platform (150+ services), and building construction approval is one of them. Citizens apply at ebiz.punjab.gov.pk — the crm-ebiz.punjab.gov.pk address is the staff/CRM side used by approving officers, not the citizen side.",
      "An account needs your CNIC, mobile number and email. A building construction application runs in 9 steps and needs KML site boundaries, your CNIC, the building plan, title documents (deed, Fard, allotment or lease, plus the lessor's NOC where applicable), and a power of attorney if a representative applies. Multi-storey buildings also need a PEC structural stability certificate. Residential approval is valid for 3 years, and the portal FAQ quotes 30–32 working days. Dastak facilitators can help for Rs 950 (November 2026).",
      "The most common eBiz Punjab mistake is starting on the wrong address: citizens apply at ebiz.punjab.gov.pk, while crm-ebiz.punjab.gov.pk is the staff side where approving officers work. Preparing the documents before opening the 9-step building construction application also saves repeated uploads — the KML site boundaries, building plan and title documents are the pieces applicants most often have to go back for.",
      "Where the title paper is a Fard, PLRA's Online Fard portal is the related service, and e-Stamping Punjab covers the stamp challan for a deed. Maryam Ki Dastak facilitators can help with the application for Rs 950, as noted in November 2026, for applicants who would rather not handle the upload themselves.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/General_Post_Office_%28GPO%29_next_to_construction_site_in_Lahore_-_Damn_Cruze.jpg/960px-General_Post_Office_%28GPO%29_next_to_construction_site_in_Lahore_-_Damn_Cruze.jpg",
      alt: "A construction site next to the General Post Office in Lahore",
      caption: "A construction site next to the General Post Office in Lahore. Photo: Shahzaib Damn Cruze, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 506,
      variant: "card",
      after: 1,
    },
    stepsEn: [
      "Open ebiz.punjab.gov.pk and create an account with your CNIC, mobile number and email.",
      "Start a Building Construction application (9 steps).",
      "Upload the KML site boundaries, your CNIC, the building plan and the title documents (deed, Fard, allotment or lease, plus the lessor's NOC where applicable).",
      "If a representative applies for you, attach a power of attorney. For a multi-storey building, attach the PEC structural stability certificate.",
      "Submit and track the application on the portal. Residential approval is valid for 3 years; the portal FAQ quotes 30–32 working days.",
    ],
    stepsUr: [
      "ebiz.punjab.gov.pk kholein aur CNIC, mobile number aur email se account banayein.",
      "Building Construction ki darkhwast shuru karein (9 steps).",
      "KML site boundaries, apna CNIC, building plan aur title documents (deed, Fard, allotment ya lease, aur jahan darkar ho lessor ka NOC) upload karein.",
      "Agar koi numainda darkhwast de raha ho to power of attorney attach karein. Multi-storey building ke liye PEC structural stability certificate darkar hai.",
      "Submit karein aur darkhwast portal par track karein. Residential approval 3 saal ke liye valid hai; portal FAQ ke mutabiq 30–32 working days lagte hain.",
    ],
    inputs: [
      "Account: CNIC, mobile number, email",
      "Application: KML site boundaries, CNIC, building plan, title documents (deed / Fard / allotment / lease + lessor NOC)",
      "Representative: power of attorney",
      "Multi-storey: PEC structural stability certificate",
    ],
    warnings: [
      "Citizens use ebiz.punjab.gov.pk. The crm-ebiz.punjab.gov.pk address is the staff/CRM side for approving officers — do not use it to apply.",
      "The portal FAQ quotes 30–32 working days for approval; residential approval is valid for 3 years.",
    ],
    faqs: [
      {
        q: "Where do I apply for building plan approval in Punjab?",
        a: "On eBiz Punjab at ebiz.punjab.gov.pk — the one-window platform (150+ services). Citizens use ebiz.punjab.gov.pk; crm-ebiz.punjab.gov.pk is the staff side.",
      },
      {
        q: "What documents does a building construction application need?",
        a: "KML site boundaries, your CNIC, the building plan, and title documents (deed, Fard, allotment or lease, plus the lessor's NOC where applicable). A representative needs a power of attorney, and a multi-storey building needs a PEC structural stability certificate.",
      },
      {
        q: "How long does building plan approval take?",
        a: "The portal FAQ quotes 30–32 working days. Residential approval is valid for 3 years.",
      },
      {
        q: "What is the eBiz Punjab account requirement?",
        a: "A CNIC, mobile number and email to create the account.",
      },
      {
        q: "Can someone help me file the application?",
        a: "Dastak facilitators can help for Rs 950 (November 2026). The application itself is filed on ebiz.punjab.gov.pk.",
      },
    ],
    related: [
      "lda-approval-check",
      "maryam-ki-dastak",
      "plra-land-record-fard",
    ],
    keywords: "eBiz Punjab building plan approval construction RLCO",
    evidence: `${EVIDENCE}, e-Construction & e-Biz Punjab row`,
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
    blurb:
      "Pay Punjab government dues online — token tax, traffic challan, property tax, domicile fee and dozens more — by PSID.",
    title: "e-Pay Punjab — Pay Government Dues Online — MyBillPak",
    description:
      "e-Pay Punjab: pay token tax, traffic challan, property tax and more online with a 17-digit PSID — ATM, banking, wallets or over the counter.",
    intro: [
      "e-Pay Punjab is the province's government payment aggregator — the first of its kind in Pakistan — run by PITB with the Punjab Finance Department. It collects token tax, traffic challans, property tax, domicile fees and dozens of other government dues in one place.",
      "You register and log in with your CNIC and mobile number. Each payment uses its own reference: a 17-digit PSID for most services, a PIN for property tax, or the vehicle or challan details for those services. Payment works through ATMs, internet and mobile banking, wallets, and over the counter.",
      "e-Pay Punjab is the payment layer behind many other Punjab services: the token tax, traffic challan, property tax or domicile fee you are asked to pay elsewhere in the province is collected through this one aggregator. That is why the reference matters more than the amount — a 17-digit PSID, a property-tax PIN, or the vehicle and challan details are what tie your money to the right record.",
      "If a payment does not reflect, the PSID and receipt are what you quote, so keep them until the service itself shows the payment. Related pages on this portal that lead into e-Pay include DLIMS driving licence services, the Punjab route permit, and the e-Khidmat domicile certificate. Registering with the CNIC and mobile number you actually use also matters, because payment records and confirmations are tied to that identity. If a reference number is mistyped, stop and correct it before paying rather than paying first and chasing a correction afterwards — a payment against the wrong PSID or PIN is far harder to unwind than a delayed one.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Nordea_payment_ATM.jpg/960px-Nordea_payment_ATM.jpg",
      alt: "A payment ATM",
      caption: "A payment ATM. Photo: Tiia Monto, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 1842,
      variant: "inset",
      after: 2,
    },
    stepsEn: [
      "Open epay.punjab.gov.pk and register or log in with your CNIC and mobile number.",
      "Choose the service you want to pay (token tax, traffic challan, property tax, domicile fee, or another).",
      "Enter the reference the service asks for — a 17-digit PSID, a PIN for property tax, or the vehicle or challan details.",
      "Pay through ATM, internet or mobile banking, a wallet, or over the counter, as the portal offers.",
      "Keep the payment receipt and the PSID for your record.",
    ],
    stepsUr: [
      "epay.punjab.gov.pk kholein aur CNIC aur mobile number se register ya login karein.",
      "Woh service muntakhib karein jis ki adaigi karni hai (token tax, traffic challan, property tax, domicile fee, ya koi aur).",
      "Woh reference darj karein jo service mange — 17-digit PSID, property tax ke liye PIN, ya vehicle ya challan ki tafseel.",
      "ATM, internet ya mobile banking, wallet, ya over the counter se adaigi karein.",
      "Payment ki receipt aur PSID mehfooz rakhein.",
    ],
    inputs: [
      "Register / login: CNIC and mobile number",
      "Per service: 17-digit PSID, or PIN (property tax), or vehicle/challan details",
    ],
    warnings: [
      "Pay only through the channels the portal itself offers. Never pay a government due to a personal Easypaisa or JazzCash number.",
      "Keep the PSID and receipt — the PSID is the proof of the payment.",
    ],
    faqs: [
      {
        q: "What can I pay on e-Pay Punjab?",
        a: "Token tax, traffic challans, property tax, domicile fees and dozens of other Punjab government dues — all through one aggregator at epay.punjab.gov.pk.",
      },
      {
        q: "What is a PSID?",
        a: "A 17-digit Payment Slip ID — the reference number for a government payment on e-Pay Punjab. You pay against the PSID through a bank, wallet or counter.",
      },
      {
        q: "How do I pay a traffic challan on e-Pay Punjab?",
        a: "Log in with your CNIC and mobile number, choose the traffic challan service, enter the challan details to get the PSID, and pay it through ATM, banking, a wallet or over the counter.",
      },
      {
        q: "Do I need an account?",
        a: "Yes — register and log in with your CNIC and mobile number.",
      },
      {
        q: "Can I pay property tax on e-Pay Punjab?",
        a: "Yes — property tax is paid with the PIN the service asks for, through the same e-Pay Punjab portal.",
      },
    ],
    related: [
      "dlims-driving-licence",
      "punjab-route-permit",
      "e-khidmat-domicile",
    ],
    keywords: "e-Pay Punjab PSID token tax challan property tax payment",
    evidence: `${EVIDENCE}, e-Pay Punjab row`,
  },
  {
    slug: "dlims-driving-licence",
    diagram: "licence-punjab",
    path: "/institution/dlims-driving-licence/",
    portal: "punjab",
    name: "DLIMS Punjab — Driving Licence Verification",
    shortName: "DLIMS Punjab",
    dept: "Punjab Traffic Police / PITB (Driving License Issuance & Management System)",
    category: "transport",
    mode: "B",
    officialUrl: "https://dlims.punjab.gov.pk/verify",
    officialLabel: "dlims.punjab.gov.pk",
    isNew: true,
    blurb:
      "Verify a Punjab driving licence and download your e-License on DLIMS — new applications and renewals moved to Dastak (Sep 2026).",
    title: "DLIMS Punjab Driving Licence Verification — MyBillPak",
    description:
      "Verify a Punjab driving licence on DLIMS: licence type, CNIC, licence number and captcha. e-License by CNIC and date of birth.",
    intro: [
      "DLIMS — the Driving License Issuance & Management System — is the Punjab Traffic Police / PITB system for driving licences. Verification, tracking and the e-License stay on DLIMS at dlims.punjab.gov.pk (verify, track and elicense pages).",
      "New licence applications, renewals and duplicates moved to Dastak (dastak.punjab.gov.pk) in September 2026 — DLIMS is now for verification and the e-License. Note that the City Traffic Police Lahore reported a temporary DLIMS suspension in late September 2026 during an upgrade, so check the live status on the portal if it does not open.",
      "Verification is the DLIMS task most people still need: an employer, a family member or the licence holder confirming that a Punjab driving licence is genuine and current. The verify page asks for the licence type, CNIC or passport number, licence number and a captcha sum, while the e-License route uses CNIC and date of birth and tracking uses CNIC alone.",
      "Since September 2026 the split of work is the thing to remember — DLIMS verifies and issues the e-License, while Maryam Ki Dastak handles new applications, renewals and duplicates. e-Pay Punjab is the related payment service for government dues, and the Punjab route permit page covers commercial-vehicle permits.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Compact_Learner_Car_Parked_in_UK_Park.jpg/960px-Compact_Learner_Car_Parked_in_UK_Park.jpg",
      alt: "A learner driver car",
      caption: "A learner driver car. Photo: TudorTulok, CC0, via Wikimedia Commons.",
      width: 900,
      height: 1200,
      variant: "card",
      after: 1,
    },
    stepsEn: [
      "Open the DLIMS verification page at dlims.punjab.gov.pk/verify.",
      "Choose the licence type and enter your CNIC or passport number, licence number and the captcha sum.",
      "Submit to see the licence verification result.",
      "For the e-License, use the e-License page with your CNIC and date of birth. To track an application, use the track page with your CNIC.",
      "For a new licence, renewal or duplicate, use Dastak at dastak.punjab.gov.pk — those services moved there in September 2026.",
    ],
    stepsUr: [
      "DLIMS verification page dlims.punjab.gov.pk/verify kholein.",
      "Licence ki qisam muntakhib karein aur CNIC ya passport number, licence number aur captcha sum darj karein.",
      "Submit karein — licence verification ka natija nazar aaye ga.",
      "e-License ke liye e-License page par CNIC aur date of birth istemal karein. Darkhwast track karne ke liye track page par CNIC darj karein.",
      "Naye licence, renewal ya duplicate ke liye Dastak dastak.punjab.gov.pk istemal karein — yeh services September 2026 mein wahan muntaqil ho gayi hain.",
    ],
    inputs: [
      "Verify: licence type, CNIC or passport number, licence number, captcha sum",
      "e-License: CNIC and date of birth",
      "Track: CNIC",
    ],
    warnings: [
      "New applications, renewals and duplicates moved to Dastak in September 2026 — DLIMS is now for verification and the e-License only.",
      "The City Traffic Police Lahore reported a temporary DLIMS suspension in late September 2026 during an upgrade — if the portal does not open, check its live status before assuming it is down.",
    ],
    helpline: "042-99202892",
    faqs: [
      {
        q: "How do I verify a Punjab driving licence?",
        a: "On dlims.punjab.gov.pk/verify: choose the licence type and enter your CNIC or passport number, licence number and the captcha sum.",
      },
      {
        q: "Where do I apply for a new licence or renewal now?",
        a: "On Dastak at dastak.punjab.gov.pk — new applications, renewals and duplicates moved there in September 2026. Licence verification and the e-License remain on the DLIMS portal.",
      },
      {
        q: "How do I download my e-License?",
        a: "On the DLIMS e-License page with your CNIC and date of birth.",
      },
      {
        q: "How do I track a licence application?",
        a: "On the DLIMS track page with your CNIC.",
      },
      {
        q: "What is the DLIMS helpline?",
        a: "042-99202892 is the published helpline.",
      },
    ],
    related: [
      "maryam-ki-dastak",
      "epay-punjab",
      "punjab-route-permit",
    ],
    keywords: "DLIMS Punjab driving licence verify e-License track",
    evidence: `${EVIDENCE}, DLIMS Punjab row`,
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
    officialUrl: "https://transport.punjab.gov.pk",
    officialLabel: "transport.punjab.gov.pk",
    isNew: true,
    blurb:
      "Route permits for commercial vehicles in Punjab — procedure and documents on the Transport Department site; new online system launched Nov 2026.",
    title: "Punjab Route Permit — Transport Dept — MyBillPak",
    description:
      "Punjab route permit: procedure and documents on transport.punjab.gov.pk. New online system launched 19 Nov 2026 — deep links held for live check.",
    intro: [
      "The Transport & Mass Transit Department, Punjab (through the District Regional Transport Authority and the Provincial Transport Authority) issues route permits for commercial vehicles. The procedure and documents are published on the official site at transport.punjab.gov.pk.",
      "A new online route-permit system launched on 19 November 2026 under Transport Vision 2030, with two portal addresses published — but the pages block automated readers and were not opened in verification, so no deep link is given here until a live check confirms them. Use the Transport Department site as the entry point. The renewal fee is Rs 650, with Rs 300 per month late. There is no public no-login status tracker — status is inside the applicant's account or at the DRTA office.",
      "Route permits matter to bus and commercial-vehicle operators whose vehicle cannot legally work a route without one, so the document set — registration papers, token tax proof, fitness certificate, third-party insurance and, for inter-city work, the passenger guarantee — is worth assembling before starting..",
      "Because there is no public no-login tracker, the applicant account and the DRTA office remain the two places a status question can be answered.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Decorated_bus.jpg/960px-Decorated_bus.jpg",
      alt: "A decorated bus in Pakistan",
      caption: "A decorated bus in Pakistan. Photo: Guilhem Vellut, CC BY-SA 2.0, via Wikimedia Commons.",
      width: 900,
      height: 483,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "Open the Transport Department website at transport.punjab.gov.pk and read the route-permit procedure.",
      "Prepare the documents: CNIC, vehicle registration documents, token tax proof, fitness certificate, third-party insurance, affidavit, and passenger guarantee (for inter-city).",
      "Apply through the route-permit system linked from the Transport Department site, in your account.",
      "Pay the renewal fee of Rs 650 (Rs 300 per month late, where applicable).",
      "Track the status inside your applicant account, or ask at the DRTA office — there is no public no-login tracker.",
    ],
    stepsUr: [
      "Transport Department ki website transport.punjab.gov.pk kholein aur route-permit ka procedure parhein.",
      "Documents tayyar karein: CNIC, vehicle registration documents, token tax proof, fitness certificate, third-party insurance, affidavit, aur inter-city ke liye passenger guarantee.",
      "Transport Department site se link kiye gaye route-permit system par apne account se darkhwast dein.",
      "Renewal fee Rs 650 ada karein (late hone par Rs 300 mahana).",
      "Status apne applicant account mein track karein ya DRTA office se maloom karein — koi public no-login tracker nahi hai.",
    ],
    inputs: [
      "Account-based application: CNIC",
      "Vehicle registration documents, token tax proof, fitness certificate",
      "Third-party insurance, affidavit, passenger guarantee (inter-city)",
      "Renewal fee Rs 650; late Rs 300 per month",
    ],
    warnings: [
      "The new online system's portal addresses were published on 19 November 2026 but have not been independently opened — this page links only transport.punjab.gov.pk until a live check confirms them.",
      "There is no public no-login status tracker for route permits — status is inside the applicant's account or at the DRTA office.",
    ],
    faqs: [
      {
        q: "Where do I apply for a Punjab route permit?",
        a: "Through the route-permit system linked from the Transport Department website at transport.punjab.gov.pk. The new online system launched on 19 November 2026.",
      },
      {
        q: "What documents does a route permit need?",
        a: "CNIC, vehicle registration documents, token tax proof, fitness certificate, third-party insurance, affidavit, and a passenger guarantee for inter-city permits.",
      },
      {
        q: "What is the route permit renewal fee?",
        a: "Rs 650 for renewal, with Rs 300 per month late.",
      },
      {
        q: "Can I track my route permit application online without logging in?",
        a: "No — there is no public no-login tracker. Status is inside the applicant's account or at the DRTA office.",
      },
      {
        q: "Why is there no direct link to the route-permit portal here?",
        a: "The two published portal addresses were reported on 19 November 2026 but could not be opened in verification. This page links only the Transport Department site until a live check confirms the portal.",
      },
    ],
    related: [
      "epay-punjab",
      "dlims-driving-licence",
      "maryam-ki-dastak",
    ],
    keywords: "Punjab route permit transport DRTA commercial vehicle",
    evidence: `${EVIDENCE}, Punjab Transport Dept / Route Permit row`,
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
    blurb:
      "Apply for a Punjab domicile at an e-Khidmat Markaz, track it by tracking ID, and verify an issued domicile by CNIC.",
    title: "e-Khidmat Domicile Certificate Punjab — MyBillPak",
    description:
      "Punjab domicile certificate: apply in person at an e-Khidmat Markaz, track by tracking ID, verify an issued domicile by CNIC.",
    intro: [
      "The domicile certificate is the flagship service of the e-Khidmat Markaz (run by PITB with the district administration). You apply in person at a Markaz with your CNIC, proof of residence, photographs and Form-P. Track the application on ekhidmat.punjab.gov.pk with the tracking ID from your receipt, and verify an issued domicile by CNIC on domicile.punjab.gov.pk (which covers domiciles issued from 15 January 2015).",
      "A new online domicile system is rolling out in phases (November 2026) through Dastak and the Government of Punjab dashboard. The fee is not listed on this page: published sources disagree — check the official portal for the current fee.",
      "A domicile certificate is usually needed at a deadline moment — a job application, an admission, a quota claim — which is why the tracking ID on the Markaz receipt matters: it is the only key to following the application on ekhidmat.punjab.gov.pk. Keep the receipt until the certificate is in hand, and use domicile.punjab.gov.pk with your CNIC to verify an issued domicile from 15 January 2015 onwards.",
      "As the online domicile system rolls out through Maryam Ki Dastak in phases, some applicants will be served at the doorstep while others still use the in-person Markaz route. The PPSC page on this portal is the related next step for many domicile holders applying for Punjab government posts, and e-Pay Punjab collects government fees of this kind.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Tollington_market%2C_Mall_Road%2C_Lahore%2C_Pakistan.jpg/960px-Tollington_market%2C_Mall_Road%2C_Lahore%2C_Pakistan.jpg",
      alt: "Tollington Market on Mall Road, Lahore",
      caption: "Tollington Market on Mall Road, Lahore. Photo: G mustafa, CC BY-SA 3.0, via Wikimedia Commons.",
      width: 900,
      height: 675,
      variant: "card",
      after: 1,
    },
    stepsEn: [
      "Go to your nearest e-Khidmat Markaz in person with your CNIC, proof of residence, photographs and Form-P.",
      "Submit the domicile application and keep the receipt with its tracking ID.",
      "Track the application on ekhidmat.punjab.gov.pk with the tracking ID.",
      "To verify an issued domicile, use domicile.punjab.gov.pk with your CNIC (covers domiciles issued from 15 January 2015).",
    ],
    stepsUr: [
      "Apne qareebi e-Khidmat Markaz in person jayein — CNIC, proof of residence, photographs aur Form-P sath le jayein.",
      "Domicile ki darkhwast dein aur receipt par likha tracking ID mehfooz rakhein.",
      "Darkhwast ko ekhidmat.punjab.gov.pk par tracking ID se track karein.",
      "Jari shuda domicile verify karne ke liye domicile.punjab.gov.pk par apna CNIC istemal karein (15 January 2015 se jari shuda domicile cover hote hain).",
    ],
    inputs: [
      "Apply (in person at Markaz): CNIC, proof of residence, photographs, Form-P",
      "Track: tracking ID from the receipt",
      "Verify issued domicile: CNIC (domiciles issued from 15 Jan 2015)",
    ],
    warnings: [
      "The domicile fee is not listed here: published sources disagree on the amount — check the official portal for the current fee.",
      "A new online domicile system is rolling out in phases (November 2026) through Dastak — until it reaches your district, the in-person Markaz route is the one to use.",
    ],
    helpline: "0800-09100",
    faqs: [
      {
        q: "How do I apply for a Punjab domicile?",
        a: "In person at an e-Khidmat Markaz with your CNIC, proof of residence, photographs and Form-P. A new online system is rolling out in phases (November 2026) through Dastak.",
      },
      {
        q: "How do I track my domicile application?",
        a: "On ekhidmat.punjab.gov.pk with the tracking ID from your receipt. One guide also mentions SMS tracking to 9100.",
      },
      {
        q: "How do I verify an issued domicile?",
        a: "On domicile.punjab.gov.pk with your CNIC. It covers domiciles issued from 15 January 2015.",
      },
      {
        q: "What is the domicile fee?",
        a: "Published sources disagree on the amount, so this page lists no figure — check the official portal for the current fee.",
      },
      {
        q: "What is the e-Khidmat Markaz helpline?",
        a: "0800-09100 (also listed as 1317) is the published helpline.",
      },
    ],
    related: [
      "maryam-ki-dastak",
      "epay-punjab",
      "ppsc-apply-merit-list",
    ],
    keywords: "e-Khidmat domicile certificate Markaz Punjab Form-P",
    evidence: `${EVIDENCE}, e-Khidmat Markaz Punjab row`,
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
    blurb:
      "Apply for Punjab government jobs and read PPSC final merit lists on the official commission website.",
    title: "PPSC Apply Online & Merit Lists — MyBillPak",
    description:
      "PPSC Punjab jobs: apply online with CNIC on ppsc.gop.pk and read final merit lists by case number — no login for lists.",
    intro: [
      "The Punjab Public Service Commission (PPSC) recruits for Punjab government posts. Applications are made online on ppsc.gop.pk with your CNIC, and the fee is paid through a PSID challan — the exact fee varies by post.",
      "Final merit lists are published as PDFs with no login: find your case number or post name on the merit-list page (ppsc.gop.pk/FinalResultMeritList.aspx — 787 PDFs, newest 26 November 2026, checked 2 December 2026). Do not confuse this PPSC with the Indian PPSC at ppsc.gov.in.",
      "PPSC is where Punjab government job hunting becomes formal: an advertisement on ppsc.gop.pk, an online application tied to your CNIC, a PSID challan for the fee, and eventually a merit list published as a PDF. Because the fee varies by post, the advertisement for your exact case is the document to follow, not a figure quoted for a different post or an earlier year.",
      "The merit-list stage confuses many candidates because there is no login and no personal dashboard result — you find your case number or post name among the PDFs and open the list. With 787 PDFs on the page when checked on 2 December 2026, searching by case number is far quicker than scrolling. Keep your application details and challan record until the process for your post is complete.",
      "Two related Punjab services often sit next to a PPSC application: the e-Khidmat domicile certificate, which candidates are commonly asked to produce, and Maryam Ki Dastak for doorstep help with citizen services. And the standing warning bears repeating — PPSC recruitment is by test and merit, so anyone promising a job or a merit-list place for money is running a scam.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Punjab_Assembly_Building_%40_Mall_Road_%40_Lahore_%2815507613899%29.jpg/960px-Punjab_Assembly_Building_%40_Mall_Road_%40_Lahore_%2815507613899%29.jpg",
      alt: "The Punjab Assembly Building on Mall Road, Lahore",
      caption: "The Punjab Assembly Building on Mall Road, Lahore. Photo: Guilhem Vellut, CC BY 2.0, via Wikimedia Commons.",
      width: 900,
      height: 675,
      variant: "card",
      after: 2,
    },
    stepsEn: [
      "Open the official PPSC website at ppsc.gop.pk and read the advertisement for the post you want.",
      "Apply online with your CNIC and pay the fee through the PSID challan as the advertisement directs (the fee varies by post).",
      "For the result, open the merit-list page and find your case number or post name to open the PDF list.",
    ],
    stepsUr: [
      "Official PPSC website ppsc.gop.pk kholein aur us post ka ishtehar parhein jis ke liye darkhwast deni hai.",
      "Apne CNIC se online darkhwast dein aur fee PSID challan se ada karein, jaisa ishtehar mein likha ho (fee har post ke liye mukhtalif hoti hai).",
      "Natije ke liye merit-list page kholein aur apna case number ya post ka naam talash karke PDF list kholein.",
    ],
    inputs: [
      "Apply: online application on ppsc.gop.pk (CNIC-based; fee via PSID challan, varies by post)",
      "Merit lists: case number or post name — PDF, no login",
    ],
    warnings: [
      "This is the Punjab Public Service Commission at ppsc.gop.pk — not the Indian PPSC at ppsc.gov.in.",
      "Never pay anyone who promises a PPSC job or a place on a merit list. PPSC recruitment is by test and merit only.",
    ],
    faqs: [
      {
        q: "How do I apply for a PPSC job?",
        a: "Online on ppsc.gop.pk with your CNIC. The fee is paid through a PSID challan and varies by post.",
      },
      {
        q: "How do I check a PPSC merit list?",
        a: "On the merit-list page (ppsc.gop.pk/FinalResultMeritList.aspx), find your case number or post name and open the PDF list — no login is needed.",
      },
      {
        q: "How many merit-list PDFs are published?",
        a: "787 PDFs were on the merit-list page, newest 26 November 2026 (checked 2 December 2026).",
      },
      {
        q: "Is ppsc.gov.in the same commission?",
        a: "No — ppsc.gov.in is the Indian PPSC. The Punjab Public Service Commission is ppsc.gop.pk.",
      },
      {
        q: "What does the PPSC fee depend on?",
        a: "The post — the exact fee varies by post and is paid through a PSID challan as the advertisement directs.",
      },
    ],
    related: [
      "e-khidmat-domicile",
      "maryam-ki-dastak",
      "bise-lahore-result",
    ],
    keywords: "PPSC Punjab jobs apply merit list case number",
    evidence: `${EVIDENCE}, PPSC row`,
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
      "Check BISE Lahore Matric and Inter results by roll number — or by SMS to 800291 — on the official board website.",
    title: "BISE Lahore Result Check by Roll Number — MyBillPak",
    description:
      "BISE Lahore result: enter your roll number on biselahore.com or result.biselahore.com, or SMS the roll number to 800291.",
    intro: [
      "The Board of Intermediate & Secondary Education, Lahore publishes Matric and Intermediate results on biselahore.com, with the result portal at result.biselahore.com. Check with your roll number and the captcha, selecting the exam and session. Matric 2nd Annual 2026 was announced on 8 December 2026 (29,521 of 63,645 passed).",
      "Result cards are available at resultcards.biselahore.com, and roll number slips at slips.biselahore.com. You can also check by SMS: send the roll number to 800291. For the 2nd Annual result, use the 2nd-annual roll number, not the annual one.",
      "Lahore board students have three official doors to the same result, and knowing which one you need saves confusion on result day. The result portal at result.biselahore.com is for checking marks by roll number, resultcards.biselahore.com is for the result card, and slips.biselahore.com is where roll number slips live. Parents checking for a Matric student and Intermediate students checking for themselves both start with the same two things: the correct roll number for that exam and session, and the captcha on the form.",
      "The session detail matters more in Lahore than students expect. For the Matric 2nd Annual 2026 result, announced on 8 December 2026 with 29,521 of 63,645 candidates passing, the board is explicit that the 2nd-annual roll number is the one to enter — the annual roll number belongs to a different attempt and will not produce the right result. Selecting the exam and session before typing the roll number prevents most failed searches.",
      "When the website is slow under result-day traffic, SMS is the board's own alternative: send the roll number to 800291. Keep a screenshot or print of the result for your record, and check the name and roll number on screen against the slip before celebrating or worrying. Students comparing boards can use the BISE Rawalpindi and BISE Gujranwala pages on this portal, and those moving toward Punjab government jobs will find the PPSC page the natural next step.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Government_College_University%2C_Lahore_Damn_Cruze_2018.jpg/960px-Government_College_University%2C_Lahore_Damn_Cruze_2018.jpg",
      alt: "Government College University in Lahore, Pakistan",
      caption: "Government College University, Lahore \u2014 the city whose board results BISE Lahore publishes. Photo: Shahzaib Damn Cruze, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 519,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Open biselahore.com (result portal: result.biselahore.com).",
      "Select the exam and session, then enter your roll number and the captcha.",
      "Submit to see your result. Result cards are at resultcards.biselahore.com.",
      "Alternatively, send your roll number by SMS to 800291.",
    ],
    stepsUr: [
      "biselahore.com kholein (result portal: result.biselahore.com).",
      "Exam aur session muntakhib karein, phir roll number aur captcha darj karein.",
      "Submit karein — natija nazar aaye ga. Result cards resultcards.biselahore.com par hain.",
      "Muthbadil ke tor par apna roll number SMS karke 800291 par bhej dein.",
    ],
    inputs: [
      "BISE Lahore roll number, plus captcha (select exam and session)",
      "SMS: roll number to 800291",
      "Slips: slips.biselahore.com; result cards: resultcards.biselahore.com",
    ],
    warnings: [
      "For the 2nd Annual result, use the 2nd-annual roll number — not the annual one.",
      "Only use biselahore.com and its official subdomains. Any other result website claiming BISE Lahore results is not the board.",
    ],
    faqs: [
      {
        q: "How do I check my BISE Lahore result?",
        a: "On biselahore.com (result portal: result.biselahore.com): select the exam and session, enter your roll number and the captcha, and submit. Or SMS your roll number to 800291.",
      },
      {
        q: "Where is my BISE Lahore result card?",
        a: "At resultcards.biselahore.com. Roll number slips are at slips.biselahore.com.",
      },
      {
        q: "Which roll number do I use for the 2nd Annual result?",
        a: "The 2nd-annual roll number — not the annual one.",
      },
      {
        q: "When was the Matric 2nd Annual 2026 result announced?",
        a: "On 8 December 2026 — 29,521 of 63,645 candidates passed.",
      },
      {
        q: "Can I check my BISE Lahore result by SMS?",
        a: "Yes — send your roll number by SMS to 800291.",
      },
    ],
    related: [
      "bise-rawalpindi-result",
      "bise-gujranwala-result",
      "ppsc-apply-merit-list",
    ],
    keywords: "BISE Lahore result roll number 800291 matric inter",
    evidence: `${EVIDENCE}, BISE Lahore row`,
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
    blurb:
      "Search Punjab public schools by district, level and EMIS code — the SIS itself is staff-facing, for teachers and school heads.",
    title: "School Education Punjab SIS & School Search — MyBillPak",
    description:
      "Punjab school search by district, level and EMIS code on schools.punjab.gov.pk. SIS is staff-facing — teacher e-transfer status explained.",
    intro: [
      "The School Education Department, Punjab (PMIU) runs the School Information System (SIS) at sis.punjab.gov.pk — but SIS is staff-facing, for teachers and school heads only, with a CNIC and department password. Parents do not get a SIS login.",
      "What the public can use is the school search on schools.punjab.gov.pk — search by district, level, gender or EMIS code — plus the teacher e-transfer status on sis.punjab.gov.pk (by district, tehsil and EMIS), and the PEF partner-school SIS at sis.pef.edu.pk. This page is built around those public routes, not around a citizen SIS login that does not exist.",
      "Parents usually arrive at SIS looking for a school, and teachers arrive looking for transfer information — the public routes serve both without a login. The school search on schools.punjab.gov.pk filters by district, level and gender, or jumps straight to a school with its EMIS code, which is the fastest route if a school has quoted that code to you.",
      "For teachers, the e-transfer status on sis.punjab.gov.pk works by district, tehsil and EMIS code, while PEF partner schools sit in their own system at sis.pef.edu.pk. The staff SIS login itself, with CNIC and department password, belongs to teachers and school heads. Related Punjab pages include the e-Khidmat domicile certificate and PPSC job applications. The EMIS code is worth asking a school for directly, because it identifies that exact school in department systems and removes the guesswork from searching by name, where similar school names in different districts are easy to confuse. For a parent comparing options, filtering the public search by district, level and gender first, then noting EMIS codes, gives a clean shortlist to visit in person.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/School_girls_in_a_classroom_%287970335706%29.jpg/960px-School_girls_in_a_classroom_%287970335706%29.jpg",
      alt: "School girls in a classroom in Pakistan",
      caption: "School girls in a classroom in Pakistan. Photo: USAID Pakistan, Public domain, via Wikimedia Commons.",
      width: 900,
      height: 600,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "To find a public school, open schools.punjab.gov.pk and search by district, level, gender or EMIS code.",
      "For teacher e-transfer status, use sis.punjab.gov.pk with the district, tehsil and EMIS code.",
      "For a PEF partner school, use the PEF SIS at sis.pef.edu.pk.",
      "Do not look for a parent login on SIS — it is staff-facing for teachers and school heads only.",
    ],
    stepsUr: [
      "Public school talash karne ke liye schools.punjab.gov.pk kholein aur zila, level, gender ya EMIS code se search karein.",
      "Teacher e-transfer status ke liye sis.punjab.gov.pk par zila, tehsil aur EMIS code istemal karein.",
      "PEF partner school ke liye PEF SIS sis.pef.edu.pk istemal karein.",
      "SIS par waldein ke liye login na talash karein — yeh sirf teachers aur school heads ke liye hai.",
    ],
    inputs: [
      "Public school search: district, level, gender or EMIS code",
      "Teacher e-transfer status: district, tehsil, EMIS code (sis.punjab.gov.pk)",
      "SIS login: staff only (CNIC + department password)",
    ],
    warnings: [
      "SIS is staff-facing, not a citizen self-service lookup — this page does not promise parents a login.",
      "Use schools.punjab.gov.pk for the public school search, sis.punjab.gov.pk for e-transfer status, and sis.pef.edu.pk for PEF partner schools.",
    ],
    faqs: [
      {
        q: "Can parents log in to the Punjab SIS?",
        a: "No. SIS at sis.punjab.gov.pk is staff-facing — teachers and school heads log in with a CNIC and department password. Parents use the public school search instead.",
      },
      {
        q: "How do I find a public school in Punjab?",
        a: "On schools.punjab.gov.pk, search by district, level, gender or EMIS code.",
      },
      {
        q: "How do I check a teacher's e-transfer status?",
        a: "On sis.punjab.gov.pk, with the district, tehsil and EMIS code.",
      },
      {
        q: "What is the PEF SIS?",
        a: "The Punjab Education Foundation's partner-school SIS at sis.pef.edu.pk — for PEF partner schools.",
      },
      {
        q: "Where is the School Education Department's website?",
        a: "schools.punjab.gov.pk — the department site with the public school search and SIS data.",
      },
    ],
    related: [
      "e-khidmat-domicile",
      "maryam-ki-dastak",
      "ppsc-apply-merit-list",
    ],
    keywords: "SED Punjab SIS school search EMIS PEF teacher transfer",
    evidence: `${EVIDENCE}, SED Punjab (SIS) row`,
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
    blurb:
      "Register for the Punjab Kissan Card by SMS to 8070 — interest-free seasonal loan up to Rs 30,000 per acre; balance via the digiBOP app.",
    title: "Punjab Kissan Card — Register & Check Status — MyBillPak",
    description:
      "Punjab Kissan Card: register by SMS PKC CNIC to 8070 or on agripunjab.gov.pk. Interest-free loan up to Rs 30,000/acre; balance in digiBOP app.",
    intro: [
      "The Punjab Kissan Card (the Agriculture Department, Punjab, with PITB; the card is issued by the Bank of Punjab) gives farmers an interest-free seasonal loan of up to Rs 30,000 per acre, for land of 1 to 12.5 acres, under Phase 5 (Rabi 2026–27). Registration and status checks work by SMS — send PKC followed by your CNIC to 8070 — or with your CNIC on agripunjab.gov.pk.",
      "There is no public balance-login portal for the Kissan Card — the balance is checked in the Bank of Punjab digiBOP app or at a BOP branch. No season-maximum loan figure is given here: published sources disagree on it. No helpline number is given either: published sources disagree on that too. Both spellings, \"Kisan\" and \"Kissan\", are used officially.",
      "For a farmer with 1 to 12.5 acres, the Kissan Card's interest-free seasonal loan of up to Rs 30,000 per acre is aimed at the input costs of a season — seed, fertiliser and the other expenses that arrive before a crop does. Registration and status run through the SMS code and the Agriculture Department site, while the card itself is a Bank of Punjab product used through digiBOP or a branch.",
      "The Punjab Irrigation page on this portal is the companion service for canal water and Warabandi complaints, and PLRA holds the land record behind a holding. Because published sources disagree on the season-maximum loan and the helpline, neither figure is stated here — the official Agriculture Department pages are the place to confirm them.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/A_wheat_field_in_Punjab%2C_Pakistan.jpg/960px-A_wheat_field_in_Punjab%2C_Pakistan.jpg",
      alt: "A wheat field in Punjab, Pakistan",
      caption: "A wheat field in Punjab, Pakistan. Photo: AishaSaleemkhan100, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 506,
      variant: "card",
      after: 2,
    },
    stepsEn: [
      "To register or check status, send an SMS with PKC followed by your CNIC to 8070.",
      "Alternatively, check with your CNIC on agripunjab.gov.pk (Kissan Card page).",
      "Use the card through the Bank of Punjab digiBOP app or at a BOP branch.",
      "To check the card balance, open the digiBOP app — there is no public balance-login portal on the web.",
    ],
    stepsUr: [
      "Register ya status check ke liye PKC likh kar apna CNIC 8070 par SMS karein.",
      "Muthbadil ke tor par agripunjab.gov.pk (Kissan Card page) par apne CNIC se check karein.",
      "Card Bank of Punjab ki digiBOP app ya BOP branch se istemal karein.",
      "Card ka balance check karne ke liye digiBOP app kholein — web par balance check karne ka koi public portal nahi hai.",
    ],
    inputs: [
      "Register / status: SMS PKC followed by CNIC to 8070, or CNIC on agripunjab.gov.pk",
      "Card use: digiBOP app or BOP branch",
      "Balance: digiBOP app only (no public web balance portal)",
      "Eligibility: land 1–12.5 acres; Phase 5 (Rabi 2026–27)",
    ],
    warnings: [
      "There is no public balance-login portal for the Kissan Card — the balance is only in the Bank of Punjab digiBOP app. Any website offering a Kissan Card balance check is not official.",
      "No helpline number is published here: sources disagree on it. Use the official Agriculture Department pages for contact details.",
      "The interest-free loan is up to Rs 30,000 per acre. No season-maximum figure is published here: sources disagree on it.",
    ],
    faqs: [
      {
        q: "How do I register for the Punjab Kissan Card?",
        a: "Send an SMS with PKC followed by your CNIC to 8070, or check with your CNIC on agripunjab.gov.pk.",
      },
      {
        q: "What is the Kissan Card loan amount?",
        a: "An interest-free seasonal loan of up to Rs 30,000 per acre, for land of 1 to 12.5 acres, under Phase 5 (Rabi 2026–27). No season-maximum figure is published here because sources disagree on it.",
      },
      {
        q: "How do I check my Kissan Card balance?",
        a: "In the Bank of Punjab digiBOP app (or at a BOP branch). There is no public balance-login portal on the web.",
      },
      {
        q: "Is it spelled Kisan Card or Kissan Card?",
        a: "Both spellings are used officially.",
      },
      {
        q: "Where is the official Kissan Card page?",
        a: "On the Agriculture Department site at agripunjab.gov.pk/kissan-card.",
      },
    ],
    related: [
      "punjab-irrigation-canal-water",
      "e-khidmat-domicile",
      "maryam-ki-dastak",
    ],
    keywords: "Kissan Card Punjab agriculture subsidy loan 8070 digiBOP",
    evidence: `${EVIDENCE}, Agriculture Department Punjab (Kissan Card) row`,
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
