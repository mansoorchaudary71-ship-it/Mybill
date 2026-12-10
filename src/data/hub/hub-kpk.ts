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

const EVIDENCE = "hub-verify-sindh-kpk-balochistan-2026-12-10.md, KPK table";

const INSTITUTIONS: HubInstitution[] = [
  {
    slug: "wssp-peshawar-bill",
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
    ],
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
    ],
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
    category: "excise",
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
    ],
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
    path: "/institution/kp-vehicle-verification/",
    portal: "kpk",
    name: "KP Excise — Vehicle Verification & Token Tax",
    shortName: "KP Excise Vehicle Check",
    dept: "KP Excise & Taxation Department",
    category: "excise",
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
    ],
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
    path: "/institution/kp-e-challan/",
    portal: "kpk",
    name: "KP Traffic Police — e-Challan Verification",
    shortName: "KP e-Challan",
    dept: "Peshawar Traffic Police (KP Traffic Police)",
    category: "excise",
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
    path: "/institution/kp-driving-licence-verification/",
    portal: "kpk",
    name: "KP Driving Licence Verification",
    shortName: "KP Driving Licence",
    dept: "Peshawar Traffic Police + Directorate of Transport (Dastak)",
    category: "excise",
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
    indexVerified: true,
    blurb:
      "Apply for KP government jobs on the KPPSC portal — online applications only, fee Rs 500 via 1Bill.",
    title: "KPPSC Jobs — Apply Online — MyBillPak",
    description:
      "KPPSC jobs: apply online only on kppsc.gov.pk / apply.kppsc.gov.pk — CNIC account, fee Rs 500 via 1Bill. No documents at submission.",
    intro: [
      "The Khyber Pakhtunkhwa Public Service Commission (KPPSC) recruits for KP government posts. Applications are online only — \"Applications other than online will not be accepted\" (Ad 10/2026). Apply on kppsc.gov.pk, with the apply portal at apply.kppsc.gov.pk.",
      "A candidate account needs your CNIC and password. Each advertisement needs the education and domicile details for that post, and the fee is Rs 500 via 1Bill (bank apps, JazzCash, Easypaisa or UPaisa). No documents are needed at submission. The office is at 2 Fort Road, Peshawar Cantt.",
    ],
    stepsEn: [
      "Open kppsc.gov.pk and read the advertisement for the post you want.",
      "Create a candidate account with your CNIC and password (apply portal: apply.kppsc.gov.pk).",
      "Select the advertisement and serial, fill in the education and domicile details, and submit before 5pm on the closing date.",
      "Pay the fee of Rs 500 via 1Bill — bank apps, JazzCash, Easypaisa or UPaisa.",
    ],
    stepsUr: [
      "kppsc.gov.pk kholein aur us post ka ishtehar parhein jis ke liye darkhwast deni hai.",
      "CNIC aur password se candidate account banayein (apply portal: apply.kppsc.gov.pk).",
      "Ishtehar aur serial muntakhib karein, taleem aur domicile ki tafseel bhar dein, aur closing date ko shaam 5 baje se pehle submit karein.",
      "Rs 500 fee 1Bill se ada karein — bank apps, JazzCash, Easypaisa ya UPaisa se.",
    ],
    inputs: [
      "Candidate account: CNIC and password",
      "Per advertisement: education and domicile details",
      "Fee: Rs 500 via 1Bill (bank apps, JazzCash, Easypaisa, UPaisa)",
      "No documents at submission",
    ],
    warnings: [
      "Applications other than online will not be accepted (Ad 10/2026).",
      "Submit before 5pm on the closing date.",
      "Verification note: the portal is confirmed by indexed official advertisement text, but the direct fetch could not be completed — a live-browser re-check is recommended.",
    ],
    helpline: "091-9214131",
    faqs: [
      {
        q: "How do I apply for a KPPSC job?",
        a: "Online only, on kppsc.gov.pk (apply portal: apply.kppsc.gov.pk). Create a candidate account with your CNIC and password, select the advertisement, fill in the education and domicile details, and pay Rs 500 via 1Bill.",
      },
      {
        q: "What is the KPPSC application fee?",
        a: "Rs 500 via 1Bill — bank apps, JazzCash, Easypaisa or UPaisa.",
      },
      {
        q: "Do I need documents when I apply?",
        a: "No documents are needed at submission — just the education and domicile details for the post.",
      },
      {
        q: "Where is the KPPSC office?",
        a: "2 Fort Road, Peshawar Cantt. Phones: 091-9214131, 9212897, 9213563, 9213750 (extensions 143/105).",
      },
      {
        q: "Can I apply on paper?",
        a: "No — applications other than online will not be accepted (Ad 10/2026).",
      },
    ],
    related: [
      "bise-peshawar-result",
      "kp-land-record-efard",
      "zama-kp",
    ],
    keywords: "KPPSC jobs apply Peshawar advertisement 1Bill",
    evidence: `${EVIDENCE}, K12 KPPSC row (INDEX)`,
  },
  {
    slug: "bise-peshawar-result",
    path: "/institution/bise-peshawar-result/",
    portal: "kpk",
    name: "BISE Peshawar — Result & Gazette",
    shortName: "BISE Peshawar",
    dept: "Board of Intermediate & Secondary Education, Peshawar",
    category: "jobs",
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
    ],
    stepsEn: [
      "Open the board's website at bisep.edu.pk.",
      "Go to the Results page.",
      "Enter your roll number and submit to see your result.",
    ],
    stepsUr: [
      "Board ki website bisep.edu.pk kholein.",
      "Results page par jayein.",
      "Apna roll number darj karein aur submit karein — natija nazar aaye ga.",
    ],
    inputs: ["Roll number"],
    warnings: [
      "bisep.com.pk is NOT verified — use bisep.edu.pk only.",
      "Verification note: the portal is confirmed by indexed official pages, but the direct fetch could not be completed — a live-browser re-check is recommended.",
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
        q: "What if my roll number shows no result?",
        a: "Re-check the roll number against your roll number slip, and confirm you are on bisep.edu.pk.",
      },
    ],
    related: ["bise-mardan-result", "bise-swat-result", "kppsc-jobs"],
    keywords: "BISE Peshawar result roll number SSC HSSC",
    evidence: `${EVIDENCE}, K13 BISE Peshawar row (INDEX)`,
  },
  {
    slug: "bise-abbottabad-result",
    path: "/institution/bise-abbottabad-result/",
    portal: "kpk",
    name: "BISE Abbottabad — Result & e-DMC",
    shortName: "BISE Abbottabad",
    dept: "Board of Intermediate & Secondary Education, Abbottabad",
    category: "jobs",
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
    ],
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
      "Verification note: the portal is confirmed by indexed official pages, but the direct fetch could not be completed — a live-browser re-check is recommended.",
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
        q: "What do I need to check my result?",
        a: "Your roll number only.",
      },
      {
        q: "What if my roll number shows no result?",
        a: "Re-check the roll number against your roll number slip, and confirm you are on biseatd.edu.pk.",
      },
    ],
    related: ["bise-peshawar-result", "bise-mardan-result", "kppsc-jobs"],
    keywords: "BISE Abbottabad result roll number e-DMC SSC HSSC",
    evidence: `${EVIDENCE}, K14 BISE Abbottabad row (INDEX)`,
  },
  {
    slug: "bise-mardan-result",
    path: "/institution/bise-mardan-result/",
    portal: "kpk",
    name: "BISE Mardan — Result",
    shortName: "BISE Mardan",
    dept: "Board of Intermediate & Secondary Education, Mardan",
    category: "jobs",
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
    ],
    stepsEn: [
      "Open the board's website at bisemdn.edu.pk.",
      "Use the result link on the board's website for the current exam.",
      "Enter your roll number and submit to see your result.",
    ],
    stepsUr: [
      "Board ki website bisemdn.edu.pk kholein.",
      "Maujooda exam ke liye board ki website par result link istemal karein.",
      "Apna roll number darj karein aur submit karein — natija nazar aaye ga.",
    ],
    inputs: ["Roll number"],
    warnings: [
      "bisemardan.edu.pk is NOT verified — use bisemdn.edu.pk only.",
      "Verification note: the portal is confirmed by indexed official pages, but the direct fetch could not be completed — a live-browser re-check is recommended.",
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
        q: "What do I need to check my result?",
        a: "Your roll number only.",
      },
      {
        q: "What if my roll number shows no result?",
        a: "Re-check the roll number against your roll number slip, and confirm you are on bisemdn.edu.pk.",
      },
    ],
    related: ["bise-peshawar-result", "bise-swat-result", "kppsc-jobs"],
    keywords: "BISE Mardan result roll number SSC HSSC",
    evidence: `${EVIDENCE}, K15 BISE Mardan row (INDEX)`,
  },
  {
    slug: "bise-swat-result",
    path: "/institution/bise-swat-result/",
    portal: "kpk",
    name: "BISE Swat — Result",
    shortName: "BISE Swat",
    dept: "Board of Intermediate & Secondary Education, Swat",
    category: "jobs",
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
    ],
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
      "Verification note: the portal is confirmed by indexed official pages, but the direct fetch could not be completed — a live-browser re-check is recommended.",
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
        q: "What if my roll number shows no result?",
        a: "Re-check the roll number against your roll number slip, and confirm you are on bisess.edu.pk.",
      },
    ],
    related: ["bise-malakand-result", "bise-peshawar-result", "kppsc-jobs"],
    keywords: "BISE Swat result roll number SSC HSSC",
    evidence: `${EVIDENCE}, K16 BISE Swat row (INDEX)`,
  },
  {
    slug: "bise-bannu-result",
    path: "/institution/bise-bannu-result/",
    portal: "kpk",
    name: "BISE Bannu — Result & DMC",
    shortName: "BISE Bannu",
    dept: "Board of Intermediate & Secondary Education, Bannu",
    category: "jobs",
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
    ],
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
      "Verification note: the portal is confirmed by indexed official pages, but the direct fetch could not be completed — a live-browser re-check is recommended.",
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
        q: "What if my roll number shows no result?",
        a: "Re-check the roll number against your roll number slip, and confirm you are on biseb.edu.pk.",
      },
    ],
    related: ["bise-kohat-result", "bise-di-khan-result", "kppsc-jobs"],
    keywords: "BISE Bannu result roll number DMC SSC HSSC",
    evidence: `${EVIDENCE}, K17 BISE Bannu row (INDEX)`,
  },
  {
    slug: "bise-kohat-result",
    path: "/institution/bise-kohat-result/",
    portal: "kpk",
    name: "BISE Kohat — Result",
    shortName: "BISE Kohat",
    dept: "Board of Intermediate & Secondary Education, Kohat",
    category: "jobs",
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
    ],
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
      "Verification note: the portal is confirmed by indexed official pages, but the direct fetch could not be completed — a live-browser re-check is recommended.",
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
        q: "What do I need to check my result?",
        a: "Your roll number, plus the captcha on the page.",
      },
      {
        q: "What if my roll number shows no result?",
        a: "Re-check the roll number against your roll number slip, and confirm you are on bisekt.edu.pk.",
      },
      {
        q: "Where do I check a different KP board's result?",
        a: "On that board's page on the KPK portal — each KP board has its own result page.",
      },
    ],
    related: ["bise-bannu-result", "bise-peshawar-result", "kppsc-jobs"],
    keywords: "BISE Kohat result roll number captcha SSC HSSC",
    evidence: `${EVIDENCE}, K18 BISE Kohat row (INDEX)`,
  },
  {
    slug: "bise-malakand-result",
    path: "/institution/bise-malakand-result/",
    portal: "kpk",
    name: "BISE Malakand — Result & eDMC",
    shortName: "BISE Malakand",
    dept: "Board of Intermediate & Secondary Education, Malakand",
    category: "jobs",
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
    ],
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
      "Verification note: the portal is confirmed by indexed official pages, but the direct fetch could not be completed — a live-browser re-check is recommended.",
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
        q: "What do I need to check my result?",
        a: "Your roll number only.",
      },
      {
        q: "What if my roll number shows no result?",
        a: "Re-check the roll number against your roll number slip, and confirm you are on bisemalakand.edu.pk.",
      },
    ],
    related: ["bise-swat-result", "bise-peshawar-result", "kppsc-jobs"],
    keywords: "BISE Malakand result roll number eDMC SSC HSSC",
    evidence: `${EVIDENCE}, K19 BISE Malakand row (INDEX)`,
  },
  {
    slug: "bise-di-khan-result",
    path: "/institution/bise-di-khan-result/",
    portal: "kpk",
    name: "BISE DI Khan — Result",
    shortName: "BISE DI Khan",
    dept: "Board of Intermediate & Secondary Education, Dera Ismail Khan",
    category: "jobs",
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
    ],
    stepsEn: [
      "Open the board's website at bisedik.edu.pk.",
      "Go to the current result page.",
      "Enter your roll number and submit to see your result.",
    ],
    stepsUr: [
      "Board ki website bisedik.edu.pk kholein.",
      "Maujooda result page par jayein.",
      "Apna roll number darj karein aur submit karein — natija nazar aaye ga.",
    ],
    inputs: ["Roll number"],
    warnings: [
      "Verification note: the portal is confirmed by indexed official pages, but the direct fetch could not be completed — a live-browser re-check is recommended.",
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
        q: "What do I need to check my result?",
        a: "Your roll number only.",
      },
      {
        q: "What if my roll number shows no result?",
        a: "Re-check the roll number against your roll number slip, and confirm you are on bisedik.edu.pk.",
      },
      {
        q: "Where do I check a different KP board's result?",
        a: "On that board's page on the KPK portal — each KP board has its own result page.",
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
  const all: HubCard[] = [...INSTITUTIONS, ...LIVE_CARDS];
  const cardsByPath = new Map(all.map((c) => [c.path, c]));
  return [
    buildPortalRecord(portal, all),
    ...INSTITUTIONS.map((inst) =>
      buildInstitutionRecord(inst, portal, cardsByPath),
    ),
  ];
}

