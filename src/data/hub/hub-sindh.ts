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
    blurb:
      "Search Sindh land records by owner name or CNIC — Village Forms VII-A, VII-B and II — across 29 districts.",
    title: "Sindh Zameen Land Record Search — MyBillPak",
    description:
      "Sindh Zameen land record: search by owner name or 13-digit CNIC on sindhzameen.gos.pk — Village Forms VII-A, VII-B, II. 29 districts.",
    intro: [
      "Sindh Zameen is the Board of Revenue, Sindh's land-record platform (LARMIS) at sindhzameen.gos.pk. You can search by name — choosing district, taluka and deh, then the owner name — or by 13-digit CNIC, with a security code. The result shows the Village Form VII-A, VII-B or II, from more than 5 million digitised records across 29 districts.",
      "The online result is not legally valid. A certified copy costs Rs 150 per entry from a Revenue Service Centre at the Deputy Commissioner's office.",
      "Most people reach Sindh Zameen with a practical question behind the search: who owns this plot, what does the record show for our family's land, or does the seller's name match the official record before money changes hands? The platform answers that first look from home. Searching by name means narrowing through district, taluka and deh before entering the owner name, which mirrors how the underlying revenue record is organised, while searching by 13-digit CNIC suits owners checking records linked to their own identity card. Choosing the right route at the start matters, because a name search with the wrong deh selected can miss a record that exists under the correct one.",
      "The result itself is a Village Form — VII-A, VII-B or II — drawn from more than 5 million digitised records across 29 districts. Reading it as a preview is the right mindset: it lets a family confirm names, shares and entries, spot a spelling difference between the record and a CNIC, or decide whether a trip to the revenue office is needed at all. That preview value is real even though the online result is not legally valid, and it is exactly what saves an unnecessary journey or prepares you for a necessary one.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Sindh%2C_Pakistan_ESA24022130.jpeg/960px-Sindh%2C_Pakistan_ESA24022130.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      alt: "Satellite view of farmland and settlements in Sindh",
      caption: "Farmland and settlements in Sindh seen by the Copernicus Sentinel-2 satellite. Photo: European Space Agency, Attribution, via Wikimedia Commons.",
      width: 900,
      height: 674,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "Open the Sindh Zameen platform at sindhzameen.gos.pk.",
      "Search by name: choose the district, taluka and deh, then enter the owner name — or search by 13-digit CNIC.",
      "Enter the security code shown and submit.",
      "Read the result: Village Form VII-A, VII-B or II for the record.",
      "For a legally valid copy, get a certified copy for Rs 150 per entry from a Revenue Service Centre at the Deputy Commissioner's office.",
    ],
    stepsUr: [
      "Sindh Zameen platform sindhzameen.gos.pk kholein.",
      "Naam se talash karein: zila, taluka aur deh muntakhib karein, phir malik ka naam darj karein — ya 13-digit CNIC se talash karein.",
      "Security code darj karke submit karein.",
      "Natija parhein: record ke liye Village Form VII-A, VII-B ya II.",
      "Qanooni tor par valid copy ke liye Deputy Commissioner ke daftar mein Revenue Service Centre se Rs 150 fi entry par certified copy lein.",
    ],
    inputs: [
      "Search by name: district, taluka, deh and owner name",
      "Or search by 13-digit CNIC",
      "Security code shown on the portal",
    ],
    warnings: [
      "The online result is not legally valid — a certified copy (Rs 150 per entry) from a Revenue Service Centre is the valid document.",
      "Only use sindhzameen.gos.pk. Anyone offering a Sindh land record from a different website is not official.",
    ],
    faqs: [
      {
        q: "How do I search a Sindh land record online?",
        a: "On sindhzameen.gos.pk: search by name (district, taluka and deh, then owner name) or by 13-digit CNIC, with the security code.",
      },
      {
        q: "What does the Sindh Zameen result show?",
        a: "The Village Form VII-A, VII-B or II for the record, from more than 5 million digitised records across 29 districts.",
      },
      {
        q: "Is the online result legally valid?",
        a: "No. The online result is not legally valid — get a certified copy for Rs 150 per entry from a Revenue Service Centre at the Deputy Commissioner's office.",
      },
      {
        q: "How many districts does Sindh Zameen cover?",
        a: "29 districts of Sindh.",
      },
      {
        q: "Can I search by CNIC instead of name?",
        a: "Yes — the portal accepts a 13-digit CNIC search as well as the name search.",
      },
    ],
    related: [
      "e-stamping-sindh",
      "sindh-e-challan",
      "spsc-jobs",
    ],
    keywords: "Sindh Zameen land record LARMIS Fard VII-A deh",
    evidence: `${EVIDENCE}, S6 Sindh Zameen row`,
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
    officialUrl: "https://estamps.gos.pk",
    officialLabel: "estamps.gos.pk",
    isNew: true,
    indexVerified: true,
    blurb:
      "Generate e-stamp Challan 32-A online in Sindh and verify stamps by web or SMS — stamps of Rs 500 and above.",
    title: "e-Stamping Sindh — Challan 32-A & Verify — MyBillPak",
    description:
      "e-Stamping Sindh: generate Challan 32-A online at estamps.gos.pk, pay at NBP, Sindh Bank or Bank of Punjab — verify by web or SMS.",
    intro: [
      "The e-Stamping Citizen Portal of the Board of Revenue, Sindh is at estamps.gos.pk. You generate a Challan 32-A online with the buyer, seller and applicant CNICs, the district, taluka, deed type and property details — no login is needed for citizens. Print the challan, pay at the National Bank of Pakistan, Sindh Bank or Bank of Punjab, and the bank prints the certificate on yellow security paper.",
      "Stamps of Rs 500 and above go through the portal; stamps below Rs 500 come from stamp vendors. The portal says to use a laptop or PC, not a mobile. Verification works on the web and by SMS. Note: the portal's address is confirmed by indexed official pages and guides that read its FAQ and valuation tool — the direct fetch returned HTTP 403 (bot protection), so this page is flagged for a live-browser re-check.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/PK_Karachi_asv2020-02_img34_Sindh_High_Court.jpg/960px-PK_Karachi_asv2020-02_img34_Sindh_High_Court.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      alt: "Sindh High Court building in Karachi",
      caption: "The Sindh High Court building in Karachi. Photo: A.Savin, FAL, via Wikimedia Commons.",
      width: 900,
      height: 506,
      variant: "card",
      after: 1,
    },
    stepsEn: [
      "Open the e-Stamping portal at estamps.gos.pk on a laptop or PC (the portal says not to use a mobile).",
      "Generate Challan 32-A: enter the buyer, seller and applicant CNICs, the district, taluka, deed type and property details.",
      "Print the challan and pay it at the National Bank of Pakistan, Sindh Bank or Bank of Punjab.",
      "The bank prints the certificate on yellow security paper.",
      "Verify an issued stamp on the portal's web verification or by SMS as the portal directs.",
    ],
    stepsUr: [
      "e-Stamping portal estamps.gos.pk laptop ya PC par kholein (portal kehta hai mobile istemal na karein).",
      "Challan 32-A banayein: kharidar, farokht kunanda aur darkhwast guzar ke CNIC, zila, taluka, deed ki qisam aur property ki tafseel darj karein.",
      "Challan print karein aur National Bank of Pakistan, Sindh Bank ya Bank of Punjab mein ada karein.",
      "Bank certificate peele security kagaz par print kare ga.",
      "Jari shuda stamp portal ki web verification ya SMS se verify karein, jaisa portal bataye.",
    ],
    inputs: [
      "Challan 32-A: buyer, seller and applicant CNICs; district, taluka, deed type, property details",
      "No login for citizens",
      "Payment: NBP, Sindh Bank or Bank of Punjab (bank prints the certificate on yellow security paper)",
    ],
    warnings: [
      "Stamps of Rs 500 and above go through the portal; stamps below Rs 500 come from stamp vendors.",
      "The portal says to use a laptop or PC, not a mobile.",
      "Verification note: this portal's address is confirmed by indexed official pages and guides, but the direct fetch was blocked (HTTP 403) — a live-browser re-check is recommended.",
    ],
    helpline: "021-38892347",
    faqs: [
      {
        q: "How do I generate an e-stamp Challan 32-A in Sindh?",
        a: "On estamps.gos.pk: enter the buyer, seller and applicant CNICs, district, taluka, deed type and property details. No login is needed for citizens.",
      },
      {
        q: "Where do I pay the Sindh e-stamp challan?",
        a: "At the National Bank of Pakistan, Sindh Bank or Bank of Punjab. The bank prints the certificate on yellow security paper.",
      },
      {
        q: "Which stamps go through the portal?",
        a: "Stamps of Rs 500 and above. Stamps below Rs 500 come from stamp vendors.",
      },
      {
        q: "Can I use the Sindh e-Stamping portal on my phone?",
        a: "The portal says to use a laptop or PC, not a mobile.",
      },
      {
        q: "How do I verify an issued Sindh e-stamp?",
        a: "On the portal's web verification or by SMS, as the portal directs.",
      },
    ],
    related: [
      "sindh-zameen-land-record",
      "sindh-e-payments",
      "sindh-vehicle-verification",
    ],
    keywords: "e-Stamp Sindh Challan 32-A estamps stamp paper verify",
    evidence: `${EVIDENCE}, S7 e-Stamping Sindh row (INDEX — HTTP 403)`,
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
