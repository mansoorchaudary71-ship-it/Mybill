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
    isNew: true,
    isAppOnly: true,
    blurb:
      "Pay KP token tax, verify vehicles and pay property tax in the Zama KP app — there is no Zama KP website.",
    title: "Zama KP App — Token Tax & Vehicle Services — MyBillPak",
    description:
      "Zama KP is the KP Excise tax-payment app: token tax, vehicle verification and property tax. No website — get the app from your store.",
    intro: [
      "Zama KP is the Excise, Taxation & Narcotics Control Department's tax-payment app — not a general citizen portal and not a website. It covers token tax, vehicle verification, registration and transfer, and Urban Property Tax. It launched in March 2022 (Dawn, 9 March 2022) and was updated in October 2025.",
      "There is no Zama KP website: get the app from Google Play or the App Store, published by the Excise, Taxation & Narcotics Control Department. The general \"KP Citizen's Portal\" is a separate app (pmru.kp.gov.pk) — do not confuse the two.",
      "The searches that land here usually mix two different things up: people looking for a \"Zama KP website\" to pay token tax from a laptop, and people who have heard the name and assume it is Khyber Pakhtunkhwa's general citizen portal for every government service. Neither is right. Zama KP is the Excise department's own tax app, and the payment still finishes outside it — the app works out what is due and issues a PSID, which you then pay through 1Bill, a bank app or an ATM, so keep your banking route ready before you start.",
      "Before installing, check the publisher line in the store reads Excise, Taxation & Narcotics Control Department, KP — that one check separates the official app from lookalikes, and it matters because registration asks for your mobile number, an OTP and a PIN you set yourself. Vehicle work needs the district plus registration number, and property tax needs the property details, so have the registration book or property papers beside you. For complaints about general citizen services rather than excise taxes, the separate KP Citizen's Portal is the right destination, not Zama KP.",
    ],
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/9/93/Peshawar_traffic_road.jpg",
      alt: "Traffic on a main road in Peshawar",
      caption: "Traffic in Peshawar — Zama KP handles the excise side of vehicle ownership: token tax, verification, registration and transfer. Photo: Omer Wazir from Tucson, AZ, USA / Wikimedia Commons, CC BY-SA 2.0.",
      width: 900,
      height: 675,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Get the Zama KP app from Google Play or the App Store — check the publisher is the Excise, Taxation & Narcotics Control Department, KP.",
      "Register with your mobile number and the OTP, then set a PIN.",
      "For a vehicle: enter the district and registration number. For property: enter the property details.",
      "Pay the tax through the PSID it generates — via 1Bill, a bank app or an ATM.",
    ],
    stepsUr: [
      "Zama KP app Google Play ya App Store se lein — tasdeeq karein ke publisher Excise, Taxation & Narcotics Control Department, KP hai.",
      "Apne mobile number aur OTP se register karein, phir PIN set karein.",
      "Gaari ke liye zila aur registration number darj karein. Property ke liye property ki tafseel darj karein.",
      "PSID ke zariye tax ada karein — 1Bill, bank app ya ATM se.",
    ],
    inputs: [
      "Registration: mobile number + OTP, then a PIN",
      "Vehicle: district and registration number",
      "Property: property details",
    ],
    warnings: [
      "Zama KP is the Excise department's tax-payment app — not a general citizen portal. The general KP Citizen's Portal is a separate app (pmru.kp.gov.pk).",
      "There is no Zama KP website. Any website claiming to be Zama KP is not official.",
    ],
    faqs: [
      {
        q: "Is there a Zama KP website?",
        a: "No. Zama KP is a mobile app only (Google Play / App Store), published by the Excise, Taxation & Narcotics Control Department, KP.",
      },
      {
        q: "What can I do in the Zama KP app?",
        a: "Pay token tax, verify vehicles, handle registration and transfer, and pay Urban Property Tax.",
      },
      {
        q: "How do I register on Zama KP?",
        a: "With your mobile number and an OTP, then set a PIN. For a vehicle you need the district and registration number; for property, the property details.",
      },
      {
        q: "How do I pay after using the app?",
        a: "Through the PSID the app generates — via 1Bill, a bank app or an ATM.",
      },
      {
        q: "Is Zama KP the KP Citizen's Portal?",
        a: "No. Zama KP is the Excise department's tax app. The general KP Citizen's Portal is a separate app (pmru.kp.gov.pk).",
      },
    ],
    related: ["kp-vehicle-verification", "kp-land-record-efard", "wssp-peshawar-bill"],
    keywords: "Zama KP app token tax vehicle property excise",
    evidence: `${EVIDENCE}, K6 Zama KP row`,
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
    indexVerified: true,
    blurb:
      "Get your eFard online in KP — your own CNIC only — or book a Service Delivery Centre visit for Fard and mutation.",
    title: "KP Land Record & eFard — Online Fard — MyBillPak",
    description:
      "KP eFard: get your Fard online with your own CNIC and a NADRA thumbprint — or book a Service Delivery Centre. kplr.gkp.pk.",
    intro: [
      "Khyber Pakhtunkhwa's digital land records run on kplr.gkp.pk, with eFard at efard.kplr.gkp.pk — launched on 2 October 2026 by the Chief Minister. The eFard flow is a 9-step process: create an account (name, father's name, CNIC, mobile, email), complete a one-time NADRA e-Sahulat thumbprint to get a biometric tracking ID, search by your own name, father's name or CNIC, pay by PSID and download the PDF.",
      "The key limit: eFard finds records linked to your own CNIC only — a buyer cannot check someone else's land from home. For anything else, book a Service Delivery Centre (SDC): 50 SDCs in 18 districts, half-hour slots from 09:00 to 15:30, booking free, for Fard or Mutation. A printed Fard is also available at NADRA e-Sahulat (March 2026 SOP: original CNIC, property details and thumbprint, cashless fee). The no-login Find Land Records route takes district, tehsil and mauza plus CNIC or khewat number. The portal phone is 091-9219242. Note: both portals are confirmed by indexed guides that read the live pages — the direct fetch could not be completed — so this page is flagged for a live-browser re-check.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Wheat_Fields_Kohi_Barmol.jpg/960px-Wheat_Fields_Kohi_Barmol.jpg",
      alt: "Wheat fields at Kohi Barmol, Mardan district",
      caption: "Wheat fields at Kohi Barmol in Mardan district — KP land records now run through eFard and Service Delivery Centres. Photo: Afsarshehzad / Wikimedia Commons, CC BY-SA 4.0.",
      width: 900,
      height: 675,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "For eFard, open efard.kplr.gkp.pk and create an account with your name, father's name, CNIC, mobile number and email.",
      "Complete the one-time NADRA e-Sahulat thumbprint to get your biometric tracking ID.",
      "Search by your own name, father's name or CNIC — eFard finds records linked to your own CNIC only.",
      "Pay by PSID and download the Fard PDF.",
      "For a Service Delivery Centre visit, book on kplr.gkp.pk: choose Fard or Mutation, district, SDC and date, with your name, mobile and 13-digit CNIC. Booking is free; slots are half-hourly from 09:00 to 15:30.",
    ],
    stepsUr: [
      "eFard ke liye efard.kplr.gkp.pk kholein aur apna naam, walid ka naam, CNIC, mobile number aur email se account banayein.",
      "Ek dafa NADRA e-Sahulat thumbprint de kar apni biometric tracking ID lein.",
      "Apne naam, walid ke naam ya CNIC se talash karein — eFard sirf aapke apne CNIC se munsalik record dikhata hai.",
      "PSID se adaigi karein aur Fard PDF download karein.",
      "Service Delivery Centre ke liye kplr.gkp.pk par booking karein: Fard ya Mutation, zila, SDC aur tareekh muntakhib karein, apna naam, mobile aur 13-digit CNIC dein. Booking muft hai; slot aadhe ghante ke hain, subah 9 se dopahar 3:30 tak.",
    ],
    inputs: [
      "eFard account: name, father's name, CNIC, mobile, email",
      "One-time NADRA e-Sahulat thumbprint (biometric tracking ID)",
      "SDC booking: Fard or Mutation + district + SDC + date + name / mobile / 13-digit CNIC; booking free",
      "Find Land Records (no login): district + tehsil + mauza + CNIC or khewat number",
    ],
    warnings: [
      "eFard finds records linked to your own CNIC only — a buyer cannot check someone else's land from home.",
      "A printed Fard is also available at NADRA e-Sahulat (original CNIC, property details and thumbprint, cashless fee).",
      "Verification note: both portals are confirmed by indexed guides that read the live pages, but the direct fetch could not be completed — a live-browser re-check is recommended.",
    ],
    helpline: "091-9219242",
    faqs: [
      {
        q: "How do I get an eFard online in KP?",
        a: "On efard.kplr.gkp.pk: create an account, complete the one-time NADRA e-Sahulat thumbprint for a biometric tracking ID, search by your own name, father's name or CNIC, pay by PSID and download the PDF.",
      },
      {
        q: "Can I check someone else's land on eFard?",
        a: "No. eFard finds records linked to your own CNIC only.",
      },
      {
        q: "How do I book a Service Delivery Centre?",
        a: "On kplr.gkp.pk: choose Fard or Mutation, district, SDC and date, with your name, mobile and 13-digit CNIC. Booking is free; slots are half-hourly from 09:00 to 15:30. There are 50 SDCs in 18 districts.",
      },
      {
        q: "Can I get a printed Fard without the portal?",
        a: "Yes — at NADRA e-Sahulat with your original CNIC, property details and thumbprint (cashless fee).",
      },
      {
        q: "Is there a no-login land record search?",
        a: "Yes — Find Land Records on the portal takes district, tehsil and mauza plus CNIC or khewat number, with no login.",
      },
    ],
    related: ["zama-kp", "kp-vehicle-verification", "wssp-peshawar-bill"],
    keywords: "KP eFard land record KPLR SDC Fard mutation thumbprint",
    evidence: `${EVIDENCE}, K8 KP Revenue & Estate Dept. row (INDEX)`,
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
    indexVerified: true,
    blurb:
      "Verify a KP vehicle and pay token tax — use the Zama KP app: the Excise website's verification link is dead.",
    title: "KP Vehicle Verification & Token Tax — MyBillPak",
    description:
      "KP vehicle verification: the Excise website link is dead — use the Zama KP app (district + registration number). Token tax by PSID.",
    intro: [
      "The KP Excise & Taxation Department's site is kpexcise.gov.pk — the best-evidenced primary address (variant domains excise.kp.gov.pk and excise.gkp.pk also circulate). Verification needs the district and registration number; token tax is paid through the Zama KP app with a PSID, then 1Bill, a bank app or an ATM.",
      "Say this plainly: the website's own Vehicle Verification menu item was found dead on 24 October 2026 (it opens nothing, and other e-service items loop to the homepage). The working route is the Zama KP app. This page does not publish web verification steps as if they work.",
      "Buyers checking a used KP-registered car or motorcycle are the main audience here, along with owners who want to confirm their token tax position before it falls due. For both, the district matters as much as the registration number: KP registrations are district-based, so the same number plate series can exist under different districts, and entering the wrong district is the most common reason a genuine vehicle appears to have no record. Take both details straight from the registration book or the plate itself rather than from memory or a seller's message.",
      "Because the Excise website's own verification link is dead, anyone who finds a working \"KP vehicle verification\" form on an unfamiliar site should treat it with suspicion — the verified working route is the Zama KP app, published by the Excise, Taxation & Narcotics Control Department. Verification tells you what the excise record holds; it is not a substitute for physically matching the chassis and engine numbers on the vehicle against its documents before money changes hands. Token tax, when due, is settled the same way: a PSID from the app, paid through 1Bill, a bank app or an ATM.",
    ],
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/5/53/Peshawar_traffic.jpg",
      alt: "A rickshaw in Peshawar traffic",
      caption: "Peshawar traffic — KP vehicle verification runs through the Zama KP app with district and registration number. Photo: Omer Wazir from Tucson, AZ, USA / Wikimedia Commons, CC BY-SA 2.0.",
      width: 900,
      height: 675,
      variant: "card",
      after: 2,
    },
    stepsEn: [
      "For vehicle verification, use the Zama KP app — the Excise website's verification link is dead.",
      "In the app, enter the district and the registration number.",
      "For token tax, pay through the Zama KP app: it generates a PSID, which you pay via 1Bill, a bank app or an ATM.",
      "The department's website is kpexcise.gov.pk for other information.",
    ],
    stepsUr: [
      "Vehicle verification ke liye Zama KP app istemal karein — Excise website ka verification link kharab hai.",
      "App mein zila aur registration number darj karein.",
      "Token tax ke liye Zama KP app se adaigi karein: app PSID banaye gi, jo 1Bill, bank app ya ATM se ada karein.",
      "Department ki website kpexcise.gov.pk deegar maloomat ke liye hai.",
    ],
    inputs: [
      "Vehicle verification: district and registration number (in the Zama KP app)",
      "Token tax: via Zama KP app → PSID → 1Bill / bank app / ATM",
    ],
    warnings: [
      "The KP Excise website's Vehicle Verification link is dead (found 24 October 2026) — the working route is the Zama KP app. This page does not publish web steps as if they work.",
      "Variant domains excise.kp.gov.pk and excise.gkp.pk circulate — kpexcise.gov.pk is the best-evidenced primary address.",
      "Verification note: the portal is confirmed by indexed guides, but the direct fetch could not be completed — a live-browser re-check is recommended.",
    ],
    faqs: [
      {
        q: "How do I verify a KP-registered vehicle?",
        a: "Through the Zama KP app with the district and registration number. The Excise website's own verification link was found dead on 24 October 2026.",
      },
      {
        q: "How do I pay KP token tax?",
        a: "Through the Zama KP app: it generates a PSID, which you pay via 1Bill, a bank app or an ATM.",
      },
      {
        q: "What is the KP Excise website?",
        a: "kpexcise.gov.pk — the best-evidenced primary address. Variant domains excise.kp.gov.pk and excise.gkp.pk also circulate.",
      },
      {
        q: "Is the web verification really broken?",
        a: "Yes — the website's Vehicle Verification menu item was found dead on 24 October 2026 (it opens nothing). Use the Zama KP app instead.",
      },
      {
        q: "Where is the Zama KP app explained?",
        a: "On the Zama KP page on this portal.",
      },
    ],
    related: ["zama-kp", "kp-e-challan", "kp-driving-licence-verification"],
    keywords: "KP Excise vehicle verification token tax Zama",
    evidence: `${EVIDENCE}, K9 KP Excise & Taxation row (INDEX)`,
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
    indexVerified: true,
    blurb:
      "Verify a KP traffic challan with the challan number from your paper slip — no CNIC or plate search exists.",
    title: "KP e-Challan Verification by Challan Number — MyBillPak",
    description:
      "KP e-challan check: enter the challan number from your paper slip on ptpkp.gov.pk/challan-verification. Lost slip? Call 1915.",
    intro: [
      "The Peshawar Traffic Police challan verification page is ptpkp.gov.pk/challan-verification (the KP Police homepage links the same page). It takes the challan (ticket) number from the paper slip only — there is no CNIC search and no plate search.",
      "Enter the challan number and search (a security check screen comes first, and the page can be slow — allow time). If you lost the slip, there is no online route: call 1915 or the Peshawar control room on 091-9211475. The fine schedule (74 moving and 11 parking violations) is on the same site. Safe City camera e-challans run from March 2026, and the Raabta app also exists.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Khyber_Pakhtun_khwa_traffic_police_Fork_Lifter.jpg/960px-Khyber_Pakhtun_khwa_traffic_police_Fork_Lifter.jpg",
      alt: "A Khyber Pakhtunkhwa traffic police fork lifter in Peshawar",
      caption: "A KP Traffic Police fork lifter in Peshawar — challans are verified by ticket number on the traffic police portal. Photo: Xtreme o7 / Wikimedia Commons, CC BY-SA 4.0.",
      width: 900,
      height: 998,
      variant: "inset",
      after: 1,
    },
    stepsEn: [
      "Open the challan verification page at ptpkp.gov.pk/challan-verification.",
      "Enter the challan number from your paper slip — only the ticket number works (no CNIC, no plate search).",
      "Complete the security check screen first, and allow time on slow connections.",
      "Submit to see the challan details.",
      "If you lost the slip, call 1915 or the Peshawar control room on 091-9211475 — there is no online route without the number.",
    ],
    stepsUr: [
      "Challan verification page ptpkp.gov.pk/challan-verification kholein.",
      "Apni kagazi slip se challan number darj karein — sirf ticket number kaam karta hai (CNIC ya plate search nahi hai).",
      "Pehle security check screen mukammal karein, aur slow connection par waqt dein.",
      "Submit karein — challan ki tafseel nazar aaye gi.",
      "Agar slip gum ho gayi to 1915 ya Peshawar control room 091-9211475 par call karein — number ke baghair koi online rasta nahi hai.",
    ],
    inputs: [
      "Challan (ticket) number from the paper slip ONLY — no CNIC, no plate search",
      "Security check screen first; allow time on slow connections",
    ],
    warnings: [
      "Lost slip means no online route: call 1915 or the Peshawar control room on 091-9211475.",
      "Weaker sources claim other challan addresses (kptrafficpolice.gov.pk, kppolice.gov.pk/challan) — ptpkp.gov.pk is the evidenced route (KP Police link to it).",
      "Verification note: the page is confirmed by guides that read it live, but the direct fetch could not be completed — a live-browser re-check is recommended.",
    ],
    helpline: "1915",
    faqs: [
      {
        q: "How do I check a KP traffic challan?",
        a: "On ptpkp.gov.pk/challan-verification with the challan number from your paper slip. There is no CNIC or plate search.",
      },
      {
        q: "I lost my challan slip. What now?",
        a: "There is no online route without the number. Call 1915 or the Peshawar control room on 091-9211475.",
      },
      {
        q: "Where is the KP fine schedule?",
        a: "On the same site (ptpkp.gov.pk) — 74 moving and 11 parking violations.",
      },
      {
        q: "Does KP have camera e-challans?",
        a: "Yes — Safe City camera e-challans run from March 2026. The Raabta app also exists.",
      },
      {
        q: "What is the KP traffic helpline?",
        a: "1915 is the helpline; the Peshawar control room is 091-9211475.",
      },
    ],
    related: [
      "kp-driving-licence-verification",
      "kp-vehicle-verification",
      "zama-kp",
    ],
    keywords: "KP e-challan Peshawar traffic police challan verification 1915",
    evidence: `${EVIDENCE}, K10 KP Traffic Police e-Challan row (INDEX)`,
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
    officialUrl: "https://ptpkp.gov.pk",
    officialLabel: "ptpkp.gov.pk",
    isNew: true,
    indexVerified: true,
    blurb:
      "Verify a KP driving licence by CNIC on the Peshawar Traffic Police portal — or on the newer Dastak portal (ecitizen.kp.gov.pk).",
    title: "KP Driving Licence Verification by CNIC — MyBillPak",
    description:
      "Verify a KP driving licence by 13-digit CNIC on ptpkp.gov.pk, or on the Dastak portal ecitizen.kp.gov.pk. E-License by CNIC + DOB.",
    intro: [
      "KP driving-licence verification lives on the Peshawar Traffic Police portal, ptpkp.gov.pk (License Verification) — the same portal as the KP e-challan page, but a separate service. Verify with your 13-digit CNIC only (no dashes). The e-License download needs CNIC, licence number and date of birth.",
      "There is a newer route too: the Dastak portal at ecitizen.kp.gov.pk (Driving Licence), announced 30 November 2026. KP licensing moved to the Transport Department in 2026: learner licences and renewals go through the Dastak app, and digital licences carry a QR code from July 2026. The Transport Department's own License Authentication (transport.kp.gov.pk, licence number + CNIC) and the transport.kpdata.gov.pk verification portal are cited as secondary routes, not primary.",
    ],
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/7/7d/Peshawar_Main_Road.jpg",
      alt: "Traffic on University Road, Peshawar",
      caption: "University Road traffic in Peshawar — KP licences are verified by CNIC, with Dastak as the newer route. Photo: Junaidiq11 / Wikimedia Commons, CC BY-SA 4.0.",
      width: 900,
      height: 1600,
      variant: "inset",
      after: 2,
    },
    stepsEn: [
      "Open the Peshawar Traffic Police portal at ptpkp.gov.pk and go to License Verification.",
      "Enter your 13-digit CNIC only (no dashes) and submit.",
      "For the e-License download, use your CNIC, licence number and date of birth.",
      "Alternatively, use the newer Dastak portal at ecitizen.kp.gov.pk (Driving Licence) with your licence number and CNIC.",
      "For learner licences and renewals, use the Dastak app — licensing moved to the Transport Department in 2026.",
    ],
    stepsUr: [
      "Peshawar Traffic Police portal ptpkp.gov.pk kholein aur License Verification par jayein.",
      "Apna 13-digit CNIC darj karein (baghair dash) aur submit karein.",
      "e-License download ke liye CNIC, licence number aur date of birth istemal karein.",
      "Muthbadil ke tor par naya Dastak portal ecitizen.kp.gov.pk (Driving Licence) istemal karein — licence number aur CNIC se.",
      "Learner licence aur renewal ke liye Dastak app istemal karein — licensing 2026 mein Transport Department ko muntaqil ho gayi hai.",
    ],
    inputs: [
      "ptpkp verification: 13-digit CNIC only (no dashes)",
      "E-License download: CNIC + licence number + date of birth",
      "Dastak portal: licence number + CNIC",
    ],
    warnings: [
      "KP e-challan and KP driving-licence verification share ptpkp.gov.pk but are two separate services — use the License Verification section, not the challan one.",
      "Verification note: the pages are confirmed by guides that read them, but the direct fetch could not be completed — a live-browser re-check is recommended.",
    ],
    helpline: "1915",
    faqs: [
      {
        q: "How do I verify a KP driving licence?",
        a: "On ptpkp.gov.pk (License Verification) with your 13-digit CNIC only, no dashes. Or on the newer Dastak portal ecitizen.kp.gov.pk with licence number and CNIC.",
      },
      {
        q: "How do I download my KP e-License?",
        a: "With your CNIC, licence number and date of birth.",
      },
      {
        q: "Where do I apply for a learner licence or renewal in KP?",
        a: "Through the Dastak app — licensing moved to the Transport Department in 2026. Digital licences carry a QR code from July 2026.",
      },
      {
        q: "Is the KP licence check on the same site as the e-challan?",
        a: "Yes — both live on ptpkp.gov.pk (Peshawar Traffic Police), but they are two separate services on that portal.",
      },
      {
        q: "What is the KP licence helpline?",
        a: "1915 is the helpline; the licence branch is 091-9225365/66.",
      },
    ],
    related: [
      "kp-e-challan",
      "kp-vehicle-verification",
      "zama-kp",
    ],
    keywords: "KP driving licence verification CNIC e-License Dastak ecitizen",
    evidence: `${EVIDENCE}, K11 KP Driving Licence Verification row (INDEX)`,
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

