/**
 * Hub data — KPK portal, v2 tranche (10 new institutions).
 *
 * Source: ~/workspace/mybill-delivery/hub-v2-audit-sindh-kpk-balochistan-2026-12-10.md
 * (KPK table K1–K10; verified 10 Dec 2026). Every URL, step, input,
 * fee, helpline and warning below comes from that file's rows.
 * Index-verified rows (direct fetch failed, corroborated by indexed
 * official pages / recent guides) are flagged on their pages: Sehat
 * Card Plus (homepage), Ehsaas Naujawan (portal).
 * Resolved URL conflicts per the audit: KPBTE is kpbte.edu.pk (NOT
 * kbte.edu.pk); KP e-Stamping is estamping.kp.gov.pk (NOT
 * estamp.kp.gov.pk); Dastak KP primary is ecitizen.kp.gov.pk.
 * Dastak KP (K8) is built as its own citizen-portal hub page: the v1
 * KP licence page covers verification and one learner/renewal line,
 * while K8 adds the full learner-permit flow, fees, duplicate and
 * tracking, plus other Dastak services — overlap well under 60%.
 */

import type { HubInstitution } from "./hubTypes";

const EVIDENCE =
  "hub-v2-audit-sindh-kpk-balochistan-2026-12-10.md, KPK table";

export const V2_INSTITUTIONS: HubInstitution[] = [
  {
    slug: "kpbte-peshawar-result",
    path: "/institution/kpbte-peshawar-result/",
    portal: "kpk",
    name: "KP Board of Technical Education — Result",
    shortName: "KPBTE Result",
    dept: "Khyber Pakhtunkhwa Board of Technical & Commerce Education",
    category: "jobs",
    mode: "B",
    officialUrl: "https://www.kpbte.edu.pk/Pages/Result.aspx",
    officialLabel: "kpbte.edu.pk",
    isNew: true,
    blurb:
      "Check KPBTE results by roll number — DAE and other technical exams for KP, Islamabad, AJK and Gilgit-Baltistan.",
    title: "KPBTE Peshawar Result by Roll Number — MyBillPak",
    description:
      "KPBTE result check by roll number at kpbte.edu.pk — DAE Annual Examination 2026 and gazettes for KP, Islamabad, AJK and Gilgit-Baltistan.",
    intro: [
      "The Khyber Pakhtunkhwa Board of Technical & Commerce Education (KPBTE) publishes its examination results on its result page at kpbte.edu.pk/Pages/Result.aspx. The page has an examination list, a “Search by Roll No.” option and a Gazette — the DAE Annual Examination 2026 is listed. The board covers Khyber Pakhtunkhwa, Islamabad, Azad Jammu & Kashmir and Gilgit-Baltistan.",
      "The board office is at Plot 22, Sector B-1, Phase-V, Hayatabad, Peshawar — phone 091-9217410, email contact@kpbte.edu.pk. Note: kbte.edu.pk is NOT the board's address — use kpbte.edu.pk only.",
      "Technical students search for this result differently from school-board candidates. A DAE student, or a candidate in another technical or commerce examination, needs the right examination first and the roll number second — the KPBTE result page at kpbte.edu.pk/Pages/Result.aspx is organised as an examination list with a \"Search by Roll No.\" option and a Gazette, so picking the correct examination, such as the DAE Annual Examination 2026, is what makes the roll number meaningful. The same roll number under the wrong examination heading will tell you nothing.",
      "The board's reach also surprises people: KPBTE covers Khyber Pakhtunkhwa, Islamabad, Azad Jammu & Kashmir and Gilgit-Baltistan, so candidates well outside Peshawar belong in this system, while a technical student from Sindh or Balochistan belongs to SBTE or BBTE respectively. That is also why the address matters — kpbte.edu.pk is the board, and kbte.edu.pk is not. If the individual search leaves any doubt, the Gazette on the same page carries the full result list for the examination, letting you cross-check your entry in the published record.",
      "Save the result or Gazette entry once found; technical admissions, apprenticeships and job applications ask for these marks repeatedly, and the board's issued documents remain the formal record behind the screen. The office at Plot 22, Sector B-1, Phase-V, Hayatabad, Peshawar — phone 091-9217410 — is the fallback for record problems the page cannot settle. Checking is free on the board's own site, and the related pages on this portal cover the KP Trade Testing Board and BISE Peshawar for candidates whose examinations sit with those bodies instead.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Hayatabad_Pesh.jpg/960px-Hayatabad_Pesh.jpg",
      alt: "Hayatabad, Peshawar",
      caption: "Hayatabad, Peshawar — the KPBTE office is in Phase-V, Hayatabad, and results are searched by roll number. Photo: Drsaeed90 / Wikimedia Commons, CC BY-SA 4.0.",
      width: 900,
      height: 507,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Open the KPBTE result page at kpbte.edu.pk/Pages/Result.aspx.",
      "Find your examination in the list — for example DAE Annual Examination 2026.",
      "Search by your roll number.",
      "Open the Gazette for the full result list if you need it.",
    ],
    stepsUr: [
      "KPBTE result page kpbte.edu.pk/Pages/Result.aspx kholein.",
      "List mein apna examination talash karein — masalan DAE Annual Examination 2026.",
      "Apne roll number se talash karein.",
      "Mukammal result list ke liye Gazette kholein.",
    ],
    inputs: [
      "Roll number",
    ],
    warnings: [
      "kbte.edu.pk is NOT the board's address — use kpbte.edu.pk only. The KP board is KPBTE; do not confuse it with the Sindh board (SBTE) or the Balochistan board (BBTE).",
      "Only use the board's own website. Never pay anyone for a KPBTE result.",
    ],
    helpline: "091-9217410",
    faqs: [
      {
        q: "How do I check my KPBTE result?",
        a: "On kpbte.edu.pk/Pages/Result.aspx: find your examination in the list and search by your roll number.",
      },
      {
        q: "Which areas does KPBTE cover?",
        a: "Khyber Pakhtunkhwa, Islamabad, Azad Jammu & Kashmir and Gilgit-Baltistan.",
      },
      {
        q: "Is kbte.edu.pk the KPBTE website?",
        a: "No — kbte.edu.pk is NOT the board's address. Use kpbte.edu.pk only.",
      },
      {
        q: "Can I see the full result Gazette?",
        a: "Yes — the result page also publishes the Gazette for each examination.",
      },
      {
        q: "Where is the KPBTE office?",
        a: "Plot 22, Sector B-1, Phase-V, Hayatabad, Peshawar. Phone 091-9217410, email contact@kpbte.edu.pk.",
      },
    ],
    related: [
      "kp-trade-testing-board-result",
      "bise-peshawar-result",
      "kppsc-jobs",
    ],
    keywords: "KPBTE Peshawar result roll number DAE technical board Hayatabad",
    evidence: `${EVIDENCE}, K1 KPBTE row`,
    diagram: "roll-kpbte",
  },
  {
    slug: "kp-trade-testing-board-result",
    path: "/institution/kp-trade-testing-board-result/",
    portal: "kpk",
    name: "KP Trade Testing Board — Result",
    shortName: "KP TTB Result",
    dept: "Khyber Pakhtunkhwa Trade Testing Board",
    category: "jobs",
    mode: "B",
    officialUrl: "https://www.kpttb.gov.pk/results/",
    officialLabel: "kpttb.gov.pk",
    isNew: true,
    blurb:
      "KP Trade Testing Board results — gazette-style lists by institute with roll number, marks and Pass/Fail.",
    title: "KP Trade Testing Board Result — Gazette Lists",
    description:
      "KP Trade Testing Board results on kpttb.gov.pk — gazette-style lists by institute with roll number, name, marks and Pass/Fail.",
    intro: [
      "The Khyber Pakhtunkhwa Trade Testing Board (KP-TTB) runs trade tests and issues certificates. It was established in 1994 under the National Training Ordinance 1980 and reconstituted by the KP Trade Testing Board Act 2025, notified on 19 May 2025.",
      "Results are published on the results page at kpttb.gov.pk/results/ as gazette-style lists by institute, showing roll number, name, father's name, registration number, marks and Pass/Fail. No individual roll-number search form was evidenced — you find your result in your institute's list. DIT registration and results also go through the institutes.",
      "The first thing to understand about a KP Trade Testing Board result is what does not exist: there is no individual roll-number search box. Results at kpttb.gov.pk/results/ are published as gazette-style lists organised by institute, so the search runs institute first, then your roll number within that list, where your name, father's name, registration number, marks and Pass/Fail appear together. Anyone who arrives expecting a single search form — or finds a third-party site offering one — should recalibrate: the institute list is the official publication.",
      "That structure follows from how the board works. Established in 1994 under the National Training Ordinance 1980 and reconstituted by the KP Trade Testing Board Act 2025, notified on 19 May 2025, the board runs trade tests and issues certificates for candidates who come through institutes — and DIT registration and results likewise go through the institutes. So if your name is missing from a list, or a detail beside it is wrong, your institute is the first port of call, because it is the channel through which your registration reached the board.",
      "When you find your entry, keep a copy of the list page showing your roll number, marks and Pass/Fail; employers and further-training applications ask for the outcome, and the certificate issued through the board's process is the formal document behind the list. Checking the published lists costs nothing. Candidates whose examination belongs to KPBTE — DAE and technical board exams — should use that board's page on this portal instead, and those looking at startup support after qualifying will find the KP-RETP youth grant page relevant.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/TEVTA.jpg/960px-TEVTA.jpg",
      alt: "A TEVTA institute building in Sangla Hill, Punjab",
      caption: "A TEVTA vocational institute — KP Trade Testing Board results are published as lists by institute, not by individual search. Photo: Brother1341 / Wikimedia Commons, CC BY-SA 3.0.",
      width: 900,
      height: 675,
      variant: "card",
      after: 2,
    },
    stepsEn: [
      "Open the KP Trade Testing Board results page at kpttb.gov.pk/results/.",
      "Find your institute's result list.",
      "Find your roll number in the list to see your name, marks and Pass/Fail.",
      "For DIT registration and results, contact your institute.",
    ],
    stepsUr: [
      "KP Trade Testing Board results page kpttb.gov.pk/results/ kholein.",
      "Apne institute ki result list talash karein.",
      "List mein apna roll number talash karke apna naam, marks aur Pass/Fail dekhein.",
      "DIT registration aur results ke liye apne institute se rabta karein.",
    ],
    inputs: [
      "Institute name (to find the right list)",
      "Roll number (to find your result in the list)",
    ],
    warnings: [
      "There is no individual roll-number search form for the KP Trade Testing Board — results are lists by institute. Any site offering a roll-number search for the KP Trade Testing Board is not official.",
      "DIT registration and results go through the institutes, not through an online search.",
    ],
    faqs: [
      {
        q: "How do I check a KP Trade Testing Board result?",
        a: "On kpttb.gov.pk/results/: find your institute's result list and look up your roll number, name, marks and Pass/Fail.",
      },
      {
        q: "Can I search my KP Trade Testing Board result by roll number on the board's site?",
        a: "No — the KP Trade Testing Board has no individual roll-number search form. Results are published as gazette-style lists by institute.",
      },
      {
        q: "What does the result list show?",
        a: "Roll number, name, father's name, registration number, marks and Pass/Fail, by institute.",
      },
      {
        q: "How do I get my DIT result?",
        a: "DIT registration and results go through your institute — contact the institute directly.",
      },
      {
        q: "When was the KP Trade Testing Board reconstituted?",
        a: "By the KP Trade Testing Board Act 2025, notified on 19 May 2025. The board was first established in 1994.",
      },
    ],
    related: [
      "kpbte-peshawar-result",
      "bise-peshawar-result",
      "kp-retp-youth-grant",
    ],
    keywords: "KP Trade Testing Board result gazette institute DIT KPTTB",
    evidence: `${EVIDENCE}, K2 KP Trade Testing Board row`,
    diagram: "roll-kpttb",
  },
  {
    slug: "kp-retp-youth-grant",
    path: "/institution/kp-retp-youth-grant/",
    portal: "kpk",
    name: "KP-RETP Youth Grant — KP-TEVTA",
    shortName: "KP-RETP Youth Grant",
    dept: "Khyber Pakhtunkhwa Technical Education & Vocational Training Authority (KP-TEVTA)",
    category: "municipal",
    mode: "B",
    officialUrl: "https://retp.kptevta.gov.pk",
    officialLabel: "retp.kptevta.gov.pk",
    isNew: true,
    blurb:
      "Rs 73,000 startup grant for KP technical graduates — apply online only via the RETP portal.",
    title: "KP-RETP Youth Grant Rs 73,000 — Apply Online",
    description:
      "KP-RETP Youth Grant: Rs 73,000 startup grant for technical graduates with KP domicile — register online at retp.kptevta.gov.pk.",
    intro: [
      "The KP Rural Economic Transformation Project (KP-RETP), with KP-TEVTA, offers a Rs 73,000 startup grant for technical graduates. The amount is per the KP-RETP monitoring report — the portal itself does not state it. Applications are online only, through retp.kptevta.gov.pk.",
      "You are eligible with a KP domicile and a valid CNIC, if you are male aged 18 to 29 or female aged 18 to 35, and hold a recognised technical qualification — degree, B.Tech, DAE, DIT or certificate — completed in 2023 or later. You register with your name, father's name, date of birth, CNIC, mobile and email, and upload your certificate or diploma and CNIC. No closing date is confirmed — some institutes cite 31 December 2026, so no deadline is published here.",
      "This grant speaks to a specific moment: a young technical graduate in Khyber Pakhtunkhwa with a qualification in hand — a degree, B.Tech, DAE, DIT or certificate completed in 2023 or later — who wants to start something of their own and needs seed money rather than a loan. The Rs 73,000 startup grant under the KP Rural Economic Transformation Project, run with KP-TEVTA, is aimed exactly there, and applications are online only through retp.kptevta.gov.pk. Note the figure's source honestly: it comes from the project monitoring report, not from the portal itself.",
      "Eligibility is checked against a short list, and it is worth testing yourself against it before registering: KP domicile, a valid CNIC, male aged 18 to 29 or female aged 18 to 35, and the recognised technical qualification in the right years. Registration then asks for name, father's name, date of birth, CNIC, mobile and email, with your certificate or diploma and CNIC uploaded — so scan or photograph those documents clearly before you begin, since an unreadable upload is an avoidable reason for delay.",
      "The deadline question deserves the caution this page gives it: no closing date is confirmed, whatever an institute notice or a third-party post may claim, so the portal itself is the only authority on whether applications are open. Apply only on retp.kptevta.gov.pk and never pay anyone to submit for you — an online-only grant needs no agent. Graduates who need larger, repayable finance instead will find the Ehsaas Naujawan interest-free loan page on this portal the natural comparison.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Pathan_cobbler_in_Lahore.jpg/960px-Pathan_cobbler_in_Lahore.jpg",
      alt: "A cobbler at his street-side shop",
      caption: "A street-side tradesman at work — the RETP grant helps young KP technical graduates start their own venture. Photo: rjaffri / Wikimedia Commons, CC BY-SA 3.0.",
      width: 900,
      height: 672,
      variant: "card",
      after: 1,
    },
    stepsEn: [
      "Open the RETP portal at retp.kptevta.gov.pk.",
      "Register with your name, father's name, date of birth, CNIC, mobile and email.",
      "Upload your certificate or diploma and your CNIC.",
      "Submit your application on the portal.",
    ],
    stepsUr: [
      "RETP portal retp.kptevta.gov.pk kholein.",
      "Apna naam, walid ka naam, date of birth, CNIC, mobile aur email se register karein.",
      "Apna certificate ya diploma aur CNIC upload karein.",
      "Portal par apni application submit karein.",
    ],
    inputs: [
      "Name, father's name and date of birth",
      "CNIC",
      "Mobile number and email",
      "Certificate or diploma upload",
    ],
    warnings: [
      "No closing date is confirmed for the RETP grant — do not trust a deadline from a third-party site.",
      "Apply only on retp.kptevta.gov.pk. Never pay anyone to apply for the grant for you.",
      "The Rs 73,000 figure comes from the project monitoring report, not from the portal itself.",
    ],
    faqs: [
      {
        q: "Who can apply for the KP-RETP Youth Grant?",
        a: "KP domicile holders with a valid CNIC — males aged 18 to 29 or females aged 18 to 35 — with a recognised technical qualification (degree, B.Tech, DAE, DIT or certificate) completed in 2023 or later.",
      },
      {
        q: "How much is the RETP grant?",
        a: "Rs 73,000 as a startup grant, per the KP-RETP monitoring report. The portal itself does not state the amount.",
      },
      {
        q: "How do I apply for the RETP grant?",
        a: "Online only, at retp.kptevta.gov.pk — register, then upload your certificate or diploma and CNIC.",
      },
      {
        q: "What is the last date to apply for the KP-RETP Youth Grant?",
        a: "No closing date is confirmed. Some institutes cite 31 December 2026, so no deadline is published here — check the portal.",
      },
      {
        q: "Which project is the grant part of?",
        a: "The KP Rural Economic Transformation Project (KP-RETP), run with KP-TEVTA. The project site is kpretp.gov.pk and KP-TEVTA is at kptevta.gov.pk.",
      },
    ],
    related: [
      "kp-trade-testing-board-result",
      "kp-ehsaas-naujawan-loan",
      "kpbte-peshawar-result",
    ],
    keywords: "KP RETP youth grant KP-TEVTA startup grant technical graduates",
    evidence: `${EVIDENCE}, K3 KP-RETP Youth Grant row`,
  },
  {
    slug: "kp-zakat-sahara-card-widow-search",
    path: "/institution/kp-zakat-sahara-card-widow-search/",
    portal: "kpk",
    name: "KP Zakat — Sahara Card (Widow) Search",
    shortName: "Sahara Card Search",
    dept: "Social Welfare, Special Education & Women Empowerment Department, Khyber Pakhtunkhwa",
    category: "municipal",
    mode: "B",
    officialUrl: "http://zmis.swkpk.gov.pk/zmis/ZakatWidowSearch/",
    officialLabel: "zmis.swkpk.gov.pk",
    isNew: true,
    blurb:
      "Search the KP Zakat beneficiary list for the Sahara Card (widow) by CNIC on the ZMIS portal.",
    title: "KP Sahara Card Widow Search by CNIC — ZMIS",
    description:
      "KP Sahara Card (widow) beneficiary search by CNIC on the Zakat Management Information System — zmis.swkpk.gov.pk.",
    intro: [
      "The Zakat Management Information System (ZMIS) runs a beneficiary search portal for the Sahara Card (Widow) at zmis.swkpk.gov.pk/zmis/ZakatWidowSearch/. The portal's own heading reads “WELCOME TO ZAKAT BENEFICIARY SEARCH PORTAL — SAHARA CARD (WIDOW)”. You search with a CNIC.",
      "The department's other programmes are Marriage Assistance, Educational Stipends, General Health Care / Treatment Grant, Deeni Madaris Students Allowance, Special Health Care, the Ehsaas Umeed Card for persons with disabilities (2025-26), the Roshan Mustaqbil Card for orphans (2025-26) and the Sahara Card for widows (2025-26). The Sahara Card form itself is a paper PDF (swkpk.gov.pk/downloads/Sahara Card.pdf) — it is NOT an online registration. A fresh scrutiny of Sahara, Roshan and Umeed beneficiaries was directed on 25 November 2026.",
      "The search on this page answers one precise question for a family: is a widow's name on the Sahara Card beneficiary list? The Zakat Management Information System portal at zmis.swkpk.gov.pk runs that check by CNIC under its own heading, \"WELCOME TO ZAKAT BENEFICIARY SEARCH PORTAL — SAHARA CARD (WIDOW)\". It is a beneficiary-list search, not an application — a distinction that matters because the Sahara Card form itself is a paper PDF from the department's site, submitted as the department directs, and anyone offering online Sahara Card registration is not official.",
      "Context helps families who find a name missing. The Sahara Card for widows sits within a wider set of Zakat programmes run by the Social Welfare, Special Education & Women Empowerment Department — Marriage Assistance, Educational Stipends, health care grants, the Deeni Madaris Students Allowance, the Ehsaas Umeed Card for persons with disabilities and the Roshan Mustaqbil Card for orphans. A fresh scrutiny of Sahara, Roshan and Umeed beneficiaries was directed on 25 November 2026, so lists can change as verification proceeds; a search result should be read as the current list, and the department remains the authority on inclusion.",
      "Handle the CNIC with care: enter it only on the official ZMIS address, and do not hand it to anyone who offers to \"check and fix\" the list for a fee. If the search shows no record, the paper form route and the department are the next steps, not a paid intermediary. Related support on this portal — Sehat Card Plus for treatment cover and the Ehsaas Naujawan loan for younger family members — may help the same household from a different direction.",
    ],
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/4/49/A_village_lady_weaving_cotton_in_Pakistan.jpg",
      alt: "A woman weaving cotton in a Pakistani village",
      caption: "Weaving cotton at home — the Sahara Card supports widows, and its beneficiary list is searched by CNIC. Photo: Shirjeel Imran Malik / Wikimedia Commons, CC BY-SA 4.0.",
      width: 900,
      height: 636,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "Open the ZMIS Sahara Card search at zmis.swkpk.gov.pk/zmis/ZakatWidowSearch/.",
      "Enter the CNIC and search the beneficiary list.",
      "For a new Sahara Card application, download the paper form from swkpk.gov.pk/downloads/Sahara Card.pdf and submit it as the department directs.",
    ],
    stepsUr: [
      "ZMIS Sahara Card search zmis.swkpk.gov.pk/zmis/ZakatWidowSearch/ kholein.",
      "CNIC darj karke beneficiary list mein talash karein.",
      "Nayi Sahara Card darkhwast ke liye kagazi form swkpk.gov.pk/downloads/Sahara Card.pdf se download karein aur department ki hidayat ke mutabiq jama karwayein.",
    ],
    inputs: [
      "CNIC (for the widow beneficiary search)",
      "Paper Sahara Card form (for new applications)",
    ],
    warnings: [
      "The Sahara Card form is a paper PDF, not an online registration — anyone offering online Sahara Card registration is not official.",
      "The search portal covers the Sahara Card (widow) beneficiary list only.",
    ],
    faqs: [
      {
        q: "How do I check if a widow is on the KP Sahara Card list?",
        a: "On the ZMIS portal at zmis.swkpk.gov.pk/zmis/ZakatWidowSearch/ — search with the CNIC.",
      },
      {
        q: "Can I apply for the Sahara Card online?",
        a: "No — the Sahara Card form is a paper PDF from swkpk.gov.pk. It is not an online registration.",
      },
      {
        q: "What other Zakat cards does KP run?",
        a: "The Ehsaas Umeed Card for persons with disabilities and the Roshan Mustaqbil Card for orphans, alongside the Sahara Card for widows.",
      },
      {
        q: "What other help does the KP Zakat department give?",
        a: "Marriage Assistance, Educational Stipends, General Health Care / Treatment Grant, Deeni Madaris Students Allowance and Special Health Care.",
      },
      {
        q: "Who runs the ZMIS portal?",
        a: "The Social Welfare, Special Education & Women Empowerment Department, Khyber Pakhtunkhwa, at swkpk.gov.pk.",
      },
    ],
    related: [
      "kp-sehat-card-plus-eligibility",
      "kp-ehsaas-naujawan-loan",
      "kp-retp-youth-grant",
    ],
    keywords: "KP Sahara Card widow search ZMIS Zakat beneficiary CNIC",
    evidence: `${EVIDENCE}, K4 KP Zakat Sahara Card row`,
    diagram: "cnic-card",
  },
  {
    slug: "kp-sehat-card-plus-eligibility",
    path: "/institution/kp-sehat-card-plus-eligibility/",
    portal: "kpk",
    name: "KP Sehat Card Plus — Eligibility Check",
    shortName: "Sehat Card Plus",
    dept: "Sehat Card Plus Programme, Khyber Pakhtunkhwa",
    category: "municipal",
    mode: "B",
    officialUrl: "https://sehatcardplus.gov.pk",
    officialLabel: "sehatcardplus.gov.pk",
    isNew: true,
    indexVerified: true,
    blurb:
      "Check Sehat Card Plus eligibility by CNIC online or by SMS — all permanent KP residents are covered.",
    title: "KP Sehat Card Plus Eligibility Check by CNIC",
    description:
      "KP Sehat Card Plus eligibility: check by CNIC online or SMS your CNIC to 8500 or 9780 — all permanent KP residents are covered.",
    intro: [
      "All permanent residents of Khyber Pakhtunkhwa who are registered with NADRA are covered by Sehat Card Plus automatically — your CNIC is the card. Check your eligibility online with your CNIC and a captcha, or by SMS: send your 13-digit CNIC, without dashes, to 8500 or 9780. The cover is for inpatient treatment only, not OPD.",
      "One caution: the coverage limit is reported differently by different sources — older guides say up to Rs 1,000,000 per family per year, while a correction dated 25 October 2026 says the scheme was restructured from 1 July 2026 to Rs 40,000 per member for secondary care plus Rs 400,000 per family for tertiary care. No single limit figure is published here — check the portal for the current limit.",
      "The reassuring fact at the centre of Sehat Card Plus is that there is nothing to apply for: every permanent resident of Khyber Pakhtunkhwa registered with NADRA is covered automatically, and the CNIC itself is the card. The eligibility check — online with CNIC and captcha, or by SMS with the 13-digit CNIC, without dashes, to 8500 or 9780 — exists to confirm that automatic cover before a hospital visit, not to grant it. Families often check at the worst moment, outside an emergency ward, which is why confirming in a calm moment, for each family member, is worth the two minutes it takes.",
      "Know the shape of the cover before relying on it. It is for inpatient treatment only, not OPD, so a clinic consultation or medicines bought outside admission are not what this card pays for. And the coverage limit is genuinely unsettled in published sources — older guides cite up to Rs 1,000,000 per family per year, while a correction dated 25 October 2026 describes a restructured limit from 1 July 2026 — so this page publishes no single figure and directs you to the portal for the current one. The helpline 0800-89898 is the human route when the check or a hospital desk leaves doubt.",
    ],
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/2/24/Lady_Reading_Hospital_Peshawar.JPG",
      alt: "Lady Reading Hospital, Peshawar",
      caption: "Lady Reading Hospital, Peshawar — Sehat Card Plus covers inpatient treatment for all permanent KP residents. Photo: Khalid Mahmood / Wikimedia Commons, CC BY-SA 3.0.",
      width: 900,
      height: 675,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "By SMS: send your 13-digit CNIC, without dashes, to 8500 or 9780.",
      "Online: open sehatcardplus.gov.pk and go to Check Eligibility.",
      "Enter your CNIC and the captcha, then submit.",
    ],
    stepsUr: [
      "SMS se: apna 13-digit CNIC baghair dash ke 8500 ya 9780 par bhejein.",
      "Online: sehatcardplus.gov.pk kholein aur Check Eligibility par jayein.",
      "Apna CNIC aur captcha darj karke submit karein.",
    ],
    inputs: [
      "13-digit CNIC (no dashes)",
      "Captcha (online check only)",
    ],
    warnings: [
      "Coverage limits are reported differently by different sources — check the portal for the current limit. No single limit figure is published here.",
      "Sehat Card Plus covers inpatient treatment only, not OPD.",
      "Only use sehatcardplus.gov.pk or the SMS numbers 8500 and 9780. Never share your CNIC with a stranger offering to check eligibility for you.",
    ],
    helpline: "0800-89898",
    faqs: [
      {
        q: "How do I check Sehat Card Plus eligibility?",
        a: "Online at sehatcardplus.gov.pk (CNIC + captcha), or by SMS — send your 13-digit CNIC without dashes to 8500 or 9780.",
      },
      {
        q: "Who is covered by Sehat Card Plus?",
        a: "All permanent KP residents registered with NADRA are covered automatically. Your CNIC is the card.",
      },
      {
        q: "Does Sehat Card Plus cover OPD?",
        a: "No — the cover is for inpatient treatment only, not OPD.",
      },
      {
        q: "What is the coverage limit?",
        a: "Sources disagree — older guides say up to Rs 1,000,000 per family per year, while a later correction cites a restructured limit from 1 July 2026. Check the portal for the current limit.",
      },
      {
        q: "What is the Sehat Card Plus helpline?",
        a: "0800-89898.",
      },
    ],
    related: [
      "kp-zakat-sahara-card-widow-search",
      "kp-ehsaas-naujawan-loan",
      "dastak-kp-citizen-portal",
    ],
    keywords: "KP Sehat Card Plus eligibility CNIC SMS 8500 9780 health card",
    evidence: `${EVIDENCE}, K5 KP Sehat Card Plus row`,
    diagram: "cnic-card",
  },
  {
    slug: "kp-e-stamping-eregistry",
    path: "/institution/kp-e-stamping-eregistry/",
    portal: "kpk",
    name: "KP e-Stamping & e-Registry",
    shortName: "KP e-Stamping",
    dept: "Board of Revenue, Khyber Pakhtunkhwa",
    category: "land",
    mode: "B",
    officialUrl: "https://estamping.kp.gov.pk",
    officialLabel: "estamping.kp.gov.pk",
    isNew: true,
    blurb:
      "KP e-Stamping: Challan 32-A online, stamp verification, DC valuation and e-Registry in 19 districts.",
    title: "KP e-Stamping & e-Registry — Challan 32-A Online",
    description:
      "KP e-Stamping: Challan 32-A online, E-Verify by stamp number, SMS verification to 8100 and e-Registry in 19 districts — estamping.kp.gov.pk.",
    intro: [
      "KP e-Stamping, run by the Board of Revenue, Khyber Pakhtunkhwa (software by KPITB), lets you generate a Challan 32-A online, pay it at a Bank of Khyber branch — the bank prints the paper — and verify a stamp by number on the portal or by SMS to 8100. The Valuation Calculator gives the DC rate per marla on the 2026-27 table, with no login. Papers of Rs 1,001 and above go through the portal; below that, get them from vendors.",
      "E-Registry runs in 8 screens: a valid e-stamp number and district, the parties and two witnesses and the deed text, upload of the fard, payment of the KPITB challan through Bank of Khyber or PayMir, and then a visit to the Sub-Registrar. E-Registry Status is checked by stamp tracking number. As of 15 November 2026, e-registry is listed in 19 districts: Abbottabad, Bannu, Battagram, Buner, Charsadda, DI Khan, Hangu, Haripur, Kohat, Lakki Marwat, Mansehra, Mardan, North Waziristan, Nowshera, Peshawar, Shangla, Swabi, Swat and Tank.",
      "Stamp duty is where property deals quietly succeed or stall, and KP e-Stamping moves the paper chase online: generate Challan 32-A on estamping.kp.gov.pk, pay at a Bank of Khyber branch which prints the paper, and verify any stamp by number through E-Verify or by SMS to 8100.",
      "The threshold matters — papers of Rs 1,001 and above go through the portal, smaller ones still come from vendors — and the no-login Valuation Calculator gives the DC rate per marla on the 2026-27 table, so buyer and seller can see the official valuation before arguing about it.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/India_pakistan_kalat_state_4anna_court_fee_revenue_fiscal_stamp-1_85.jpg/960px-India_pakistan_kalat_state_4anna_court_fee_revenue_fiscal_stamp-1_85.jpg",
      alt: "A historic court-fee revenue stamp",
      caption: "A 1919 court-fee revenue stamp — KP stamp papers of Rs 1,001 and above are now generated through e-Stamping. Photo: The government of the Khanate of Kalat / Wikimedia Commons, Public domain.",
      width: 900,
      height: 555,
      variant: "inset",
      after: 2,
    },
    stepsEn: [
      "Open the KP e-Stamping portal at estamping.kp.gov.pk.",
      "Generate your Challan 32-A online.",
      "Pay the challan at a Bank of Khyber branch — the bank prints the paper.",
      "Verify a stamp with E-Verify by stamp number, or by SMS to 8100.",
      "For e-Registry: start with a valid e-stamp number and district, add the parties, two witnesses and deed text, upload the fard, pay the KPITB challan through Bank of Khyber or PayMir, then visit the Sub-Registrar.",
      "Check E-Registry Status by your stamp tracking number.",
    ],
    stepsUr: [
      "KP e-Stamping portal estamping.kp.gov.pk kholein.",
      "Online Challan 32-A generate karein.",
      "Challan Bank of Khyber ki branch mein ada karein — bank paper print kare ga.",
      "Stamp ki verification E-Verify se stamp number se karein, ya 8100 par SMS bhejein.",
      "e-Registry ke liye: valid e-stamp number aur zila se shuru karein, fareeqain, do gawah aur deed text shamil karein, fard upload karein, KPITB challan Bank of Khyber ya PayMir se ada karein, phir Sub-Registrar ke paas jayein.",
      "E-Registry Status apne stamp tracking number se check karein.",
    ],
    inputs: [
      "Stamp number or tracking number (verification and status)",
      "E-Registry: e-stamp number, district, parties, two witnesses, deed text, fard upload",
    ],
    warnings: [
      "The old address estamp.kp.gov.pk shows a certificate error — use estamping.kp.gov.pk only.",
      "Papers below Rs 1,001 come from vendors, not from the portal.",
      "E-Registry is listed in 19 districts — check the portal for your district before starting.",
    ],
    faqs: [
      {
        q: "How do I generate a KP e-stamp challan?",
        a: "On estamping.kp.gov.pk: generate Challan 32-A online, then pay it at a Bank of Khyber branch — the bank prints the paper.",
      },
      {
        q: "How do I verify a KP stamp?",
        a: "With E-Verify by stamp number on the portal, or by SMS to 8100.",
      },
      {
        q: "What is KP e-Registry?",
        a: "An 8-screen online registry flow: e-stamp number and district, parties, two witnesses and deed text, fard upload, KPITB challan payment through Bank of Khyber or PayMir, then a visit to the Sub-Registrar.",
      },
      {
        q: "Which districts have KP e-Registry?",
        a: "19 districts as of 15 November 2026: Abbottabad, Bannu, Battagram, Buner, Charsadda, DI Khan, Hangu, Haripur, Kohat, Lakki Marwat, Mansehra, Mardan, North Waziristan, Nowshera, Peshawar, Shangla, Swabi, Swat and Tank.",
      },
      {
        q: "Can I get a stamp paper below Rs 1,001 from the portal?",
        a: "No — papers of Rs 1,001 and above go through the portal; below that, get them from vendors.",
      },
    ],
    related: [
      "kp-land-record-efard",
      "kp-e-challan",
      "dastak-kp-citizen-portal",
    ],
    keywords: "KP e-Stamping e-Registry Challan 32-A stamp verification Bank of Khyber",
    evidence: `${EVIDENCE}, K6 KP e-Stamping + e-Registry row`,
    diagram: "challan-32a-kp",
  },
  {
    slug: "kp-ehsaas-naujawan-loan",
    path: "/institution/kp-ehsaas-naujawan-loan/",
    portal: "kpk",
    name: "KP Ehsaas Naujawan Programme — Interest-Free Loan",
    shortName: "Ehsaas Naujawan Loan",
    dept: "Directorate of Youth Affairs, Khyber Pakhtunkhwa",
    category: "municipal",
    mode: "B",
    officialUrl: "https://ehsaasnaujawan.bok.com.pk",
    officialLabel: "ehsaasnaujawan.bok.com.pk",
    isNew: true,
    indexVerified: true,
    blurb:
      "Interest-free youth loans in KP, age 18–35 — Akhuwat Rs 100,000–500,000 and Bank of Khyber Rs 1,000,000–5,000,000.",
    title: "KP Ehsaas Naujawan Loan — Interest-Free, Age 18–35",
    description:
      "KP Ehsaas Naujawan interest-free loans for ages 18–35: Akhuwat Rs 100,000–500,000 at branches, Bank of Khyber Rs 1,000,000–5,000,000 online.",
    intro: [
      "The Ehsaas Naujawan Programme, run by the Directorate of Youth Affairs, Khyber Pakhtunkhwa with the Bank of Khyber and Akhuwat, gives interest-free loans to young people aged 18 to 35. It is a 3-year programme with a Rs 3 billion budget, and the first cheques were distributed at CM House, Peshawar.",
      "There are two routes. Akhuwat loans of Rs 100,000 to Rs 500,000 are taken by visiting your nearest Akhuwat branch in KP with your CNIC. Bank of Khyber loans of Rs 1,000,000 to Rs 5,000,000 go through the portal at ehsaasnaujawan.bok.com.pk — register with your CNIC and mobile, fill in your personal and business plan, and upload quotations. One guide (25 October 2026) could not load the portal and could not verify a live open or closed notice or a deadline — so no deadline is published here and the portal address is flagged index-verified.",
      "Two doors, two loan sizes: that is the shape of Ehsaas Naujawan, and choosing the right door first saves a wasted journey. Smaller interest-free loans of Rs 100,000 to Rs 500,000 run through Akhuwat branches in KP, taken in person with your CNIC. Larger loans of Rs 1,000,000 to Rs 5,000,000 run through the Bank of Khyber portal, where the application is a business case — personal details, a business plan and quotations — rather than a formality.",
      "A young applicant aged 18 to 35 should size the idea honestly first, then pick the route that matches it.",
    ],
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Bank_of_Khyber_logo.png",
      alt: "The Bank of Khyber logo",
      caption: "The Bank of Khyber — its portal handles Ehsaas Naujawan loans of Rs 1,000,000 to Rs 5,000,000. Photo: Bank of Khyber / Wikimedia Commons, Public domain.",
      width: 900,
      height: 191,
      variant: "inset",
      after: 1,
    },
    stepsEn: [
      "Bank of Khyber route: open the portal at ehsaasnaujawan.bok.com.pk.",
      "Register with your CNIC and mobile number.",
      "Fill in your personal details and business plan, and upload your quotations.",
      "Akhuwat route: visit your nearest Akhuwat branch in KP with your CNIC for a loan of Rs 100,000 to Rs 500,000.",
    ],
    stepsUr: [
      "Bank of Khyber route: portal ehsaasnaujawan.bok.com.pk kholein.",
      "Apne CNIC aur mobile number se register karein.",
      "Apni personal tafseel aur business plan bharein aur quotations upload karein.",
      "Akhuwat route: Rs 100,000 se Rs 500,000 ke loan ke liye apne qareebi Akhuwat branch KP mein apne CNIC ke saath jayein.",
    ],
    inputs: [
      "CNIC and mobile number",
      "Business plan and quotations (Bank of Khyber route)",
      "CNIC at the branch (Akhuwat route)",
    ],
    warnings: [
      "No deadline is confirmed for Ehsaas Naujawan — do not trust a closing date from a third-party site.",
      "Never pay anyone to apply for an Ehsaas Naujawan loan for you. The Bank of Khyber route is online; the Akhuwat route is at a branch.",
    ],
    helpline: "091-9219668",
    faqs: [
      {
        q: "Who can get an Ehsaas Naujawan loan?",
        a: "Young people in KP aged 18 to 35, under the Directorate of Youth Affairs programme with the Bank of Khyber and Akhuwat.",
      },
      {
        q: "How much can I borrow?",
        a: "Akhuwat: Rs 100,000 to Rs 500,000 at a branch. Bank of Khyber: Rs 1,000,000 to Rs 5,000,000 through the portal.",
      },
      {
        q: "How do I apply for the Bank of Khyber loan?",
        a: "On ehsaasnaujawan.bok.com.pk: register with your CNIC and mobile, fill in your personal and business plan, and upload quotations.",
      },
      {
        q: "What is the last date to apply for the Ehsaas Naujawan loan?",
        a: "No deadline is confirmed — one guide could not verify a live open or closed notice or a deadline, so none is published here.",
      },
      {
        q: "What is the Ehsaas Naujawan helpline?",
        a: "091-9219668.",
      },
    ],
    related: [
      "kp-retp-youth-grant",
      "kp-zakat-sahara-card-widow-search",
      "dastak-kp-citizen-portal",
    ],
    keywords: "KP Ehsaas Naujawan loan interest-free youth Bank of Khyber Akhuwat",
    evidence: `${EVIDENCE}, K7 KP Ehsaas Naujawan Programme row`,
    diagram: "loan-business-ehsaas",
  },
  {
    slug: "dastak-kp-citizen-portal",
    path: "/institution/dastak-kp-citizen-portal/",
    portal: "kpk",
    name: "Dastak KP — Citizen Portal",
    shortName: "Dastak KP",
    dept: "KP Digital Transformation Unit (Dastak)",
    category: "municipal",
    mode: "B",
    officialUrl: "https://ecitizen.kp.gov.pk",
    officialLabel: "ecitizen.kp.gov.pk",
    isNew: true,
    blurb:
      "Dastak KP citizen portal — learner permits, licence renewal and duplicate, tracking and verification in one app.",
    title: "Dastak KP Citizen Portal — Licence & Services",
    description:
      "Dastak KP citizen portal at ecitizen.kp.gov.pk — learner permit, licence renewal, duplicate, tracking and verification, plus other citizen services.",
    intro: [
      "Dastak KP is Khyber Pakhtunkhwa's citizen portal (the Dastak App), run by the KP Digital Transformation Unit — it is not Punjab's Dastak. Its driving licence services cover the learner permit, a new permanent licence, renewal, duplicate, tracking and verification. Licence verification was added on 30 November 2026: open Driving Licence, enter your licence number and CNIC, and it shows your name, father's name, CNIC, address, licence number, issue and expiry dates, category, and all licences against your CNIC.",
      "For a learner permit, register with your CNIC and mobile, upload a copy of your CNIC, complete NADRA verification (through a challan or the Pak ID app biometric), pay through One Bill, Easypaisa or a bank app, and download your permit. The fees per the KP Transport Department (14 November 2026) are: learner Rs 1,000, medical Rs 150, test Rs 500, and licence card Rs 2,000 for 5 years. A learner permit matures in 45 days. One guide cites an alternative domain, dastakappecitizenkp.pk — use ecitizen.kp.gov.pk as the primary address.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Balahisar-peshawar.jpg/960px-Balahisar-peshawar.jpg",
      alt: "Bala Hisar Fort, Peshawar",
      caption: "Bala Hisar Fort, Peshawar — Dastak KP is the province's citizen portal for licence and other services. Photo: Marwatt at en.wikipedia / Wikimedia Commons, Public domain.",
      width: 900,
      height: 361,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Open the Dastak KP portal at ecitizen.kp.gov.pk (or the Dastak App).",
      "Learner permit: register with your CNIC and mobile, upload a copy of your CNIC, and complete NADRA verification through a challan or the Pak ID app biometric.",
      "Pay through One Bill, Easypaisa or a bank app, then download your learner permit.",
      "Licence verification: open Driving Licence, enter your licence number and CNIC.",
      "For renewal, duplicate or tracking, use the Driving Licence section of the portal.",
    ],
    stepsUr: [
      "Dastak KP portal ecitizen.kp.gov.pk kholein (ya Dastak App).",
      "Learner permit: apne CNIC aur mobile se register karein, CNIC ki copy upload karein, aur challan ya Pak ID app biometric se NADRA verification mukammal karein.",
      "One Bill, Easypaisa ya bank app se payment karein, phir learner permit download karein.",
      "Licence verification: Driving Licence kholein, apna licence number aur CNIC darj karein.",
      "Renewal, duplicate ya tracking ke liye portal ke Driving Licence section ka istemal karein.",
    ],
    inputs: [
      "CNIC and mobile number (registration)",
      "CNIC copy upload (learner permit)",
      "Licence number and CNIC (verification)",
    ],
    warnings: [
      "Use ecitizen.kp.gov.pk as the primary address — one guide cites an alternative domain, dastakappecitizenkp.pk, which is not the primary.",
      "KP Dastak is not Punjab's Dastak — do not use a Punjab Dastak link for KP services.",
      "Learner permit fees (14 November 2026): learner Rs 1,000, medical Rs 150, test Rs 500, licence card Rs 2,000 for 5 years. A learner permit matures in 45 days.",
      "Licence verification alone is also covered on the KP driving licence page (ptpkp.gov.pk) — this page is the Dastak portal hub for all licence services and other citizen services.",
    ],
    faqs: [
      {
        q: "What is Dastak KP?",
        a: "Khyber Pakhtunkhwa's citizen portal (the Dastak App) at ecitizen.kp.gov.pk, run by the KP Digital Transformation Unit. It is not Punjab's Dastak.",
      },
      {
        q: "How do I get a learner permit on Dastak KP?",
        a: "Register with your CNIC and mobile, upload a CNIC copy, complete NADRA verification (challan or Pak ID app biometric), pay through One Bill, Easypaisa or a bank app, and download the permit.",
      },
      {
        q: "What are the KP licence fees?",
        a: "Per the KP Transport Department (14 November 2026): learner Rs 1,000, medical Rs 150, test Rs 500, licence card Rs 2,000 for 5 years.",
      },
      {
        q: "How long does a learner permit take to mature?",
        a: "45 days.",
      },
      {
        q: "How do I verify a KP licence on Dastak?",
        a: "Open Driving Licence on the portal, enter your licence number and CNIC — it shows your name, father's name, CNIC, address, licence number, issue and expiry dates, category, and all licences against your CNIC.",
      },
    ],
    related: [
      "kp-driving-licence-verification",
      "kp-e-challan",
      "kp-vehicle-verification",
    ],
    keywords: "Dastak KP citizen portal ecitizen learner permit licence renewal duplicate",
    evidence: `${EVIDENCE}, K8 Dastak KP Citizen Portal row`,
    diagram: "cnic-card",
  },
  {
    slug: "pda-peshawar-housing-schemes",
    path: "/institution/pda-peshawar-housing-schemes/",
    portal: "kpk",
    name: "Peshawar Development Authority — Housing Schemes",
    shortName: "PDA Housing Schemes",
    dept: "Peshawar Development Authority",
    category: "land",
    mode: "B",
    officialUrl: "https://www.pda.kp.gov.pk/",
    officialLabel: "pda.kp.gov.pk",
    isNew: true,
    blurb:
      "Check PDA's approved and illegal housing societies before you pay — plus tenders, auctions and projects.",
    title: "PDA Peshawar Housing Schemes — Approved List",
    description:
      "PDA Peshawar housing schemes: check the approved and un-approved (illegal) society lists on pda.kp.gov.pk before paying for a plot.",
    intro: [
      "The Peshawar Development Authority (PDA) publishes an Approved Housing Societies list and an Un-approved / Illegal list — check a society on these lists before you pay for a plot. The site also has a contact form by directorate (CNIC), tenders, auctions and projects.",
      "One guide claims an “e-PDA one-window” (building plan, transfer, possession, NOC, CNIC and mobile registration, online fee) — but the same guide notes the portal is “not reachable” or geo-restricted at times. E-PDA is therefore NOT presented here as a working online service. Three domains circulate for PDA: pda.kp.gov.pk is current, with wce.pda.kp.gov.pk and the older pda.gkp.pk also cited.",
      "A plot in Peshawar is often a family's largest purchase, and the Peshawar Development Authority's two lists — Approved Housing Societies and the Un-approved / Illegal list — are the cheapest protection available before paying anything. The check takes minutes on pda.kp.gov.pk: find the society you are being sold, confirm it sits on the approved list, and confirm it does not sit on the illegal one. A society marketed with glossy brochures and easy instalments but absent from the approved list is exactly the risk this page exists to flag, because money paid into an illegal scheme is far harder to recover than a deposit withheld.",
      "Be equally clear about what is not on offer. An \"e-PDA one-window\" for building plans, transfers, possession and NOCs is claimed by one guide, but the same guide notes the portal is not reachable or geo-restricted at times, so it is not presented here as a working online service — plan on the authority's published routes instead: the society lists, tenders, auctions and projects on the site, and the contact form by directorate using your CNIC. Use pda.kp.gov.pk as the current address among the domains that circulate, and the helpline 091-9217026 when a society's status needs a human answer.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Road_in_Hayatabad%2C_Peshawar.JPG/960px-Road_in_Hayatabad%2C_Peshawar.JPG",
      alt: "A residential road in Hayatabad, Peshawar",
      caption: "A residential road in Hayatabad, Peshawar — check any housing society on PDA's approved list before paying. Photo: Leena Arshad / Wikimedia Commons, CC BY-SA 3.0.",
      width: 900,
      height: 900,
      variant: "card",
      after: 2,
    },
    stepsEn: [
      "Open the PDA website at pda.kp.gov.pk.",
      "Check the Approved Housing Societies list for the society you are considering.",
      "Check the Un-approved / Illegal list too — never pay for a plot in a society on it.",
      "To contact PDA, use the contact form for the relevant directorate with your CNIC.",
    ],
    stepsUr: [
      "PDA ki website pda.kp.gov.pk kholein.",
      "Approved Housing Societies list mein woh society check karein jis par aap ghaur kar rahe hain.",
      "Un-approved / Illegal list bhi check karein — us mein shamil society ke plot ke liye kabhi payment na karein.",
      "PDA se rabte ke liye mutaliqa directorate ka contact form apne CNIC ke saath istemal karein.",
    ],
    inputs: [
      "CNIC (for the contact form)",
      "Society name (to check the lists)",
    ],
    warnings: [
      "Verify a society on the PDA lists before paying — illegal societies are published on the Un-approved list.",
      "E-PDA one-window is NOT presented as a working online service — one guide notes it is not reachable or geo-restricted at times.",
      "Use pda.kp.gov.pk — two other domains (wce.pda.kp.gov.pk and pda.gkp.pk) also circulate.",
    ],
    helpline: "091-9217026",
    faqs: [
      {
        q: "How do I check if a Peshawar housing society is approved?",
        a: "On pda.kp.gov.pk: check the Approved Housing Societies list — and the Un-approved / Illegal list — before you pay for a plot.",
      },
      {
        q: "Is e-PDA one-window working online?",
        a: "It is not presented here as a working online service — one guide notes the portal is not reachable or geo-restricted at times.",
      },
      {
        q: "What else is on the PDA website?",
        a: "A contact form by directorate (CNIC), tenders, auctions and projects.",
      },
      {
        q: "Which PDA website address is current?",
        a: "pda.kp.gov.pk. Two other domains — wce.pda.kp.gov.pk and the older pda.gkp.pk — also circulate.",
      },
      {
        q: "What is the PDA helpline?",
        a: "091-9217026, email info.pda@kp.gov.pk.",
      },
    ],
    related: [
      "kp-land-record-efard",
      "kp-e-stamping-eregistry",
      "zama-kp",
    ],
    keywords: "PDA Peshawar housing schemes approved illegal societies plots",
    evidence: `${EVIDENCE}, K9 PDA Housing Schemes row`,
  },
  {
    slug: "kpra-sales-tax-efiling",
    path: "/institution/kpra-sales-tax-efiling/",
    portal: "kpk",
    name: "KP Revenue Authority — Sales Tax e-Filing",
    shortName: "KPRA e-Filing",
    dept: "Khyber Pakhtunkhwa Revenue Authority",
    category: "tax",
    mode: "B",
    officialUrl: "https://kpra.kp.gov.pk/",
    officialLabel: "kpra.kp.gov.pk",
    isNew: true,
    blurb:
      "File KP sales tax on services (KST-03), e-register and pay by PSID on the KPRA taxpayer portal.",
    title: "KPRA Sales Tax e-Filing — KST-03 Return Online",
    description:
      "KPRA sales tax e-filing: e-registration, KST-03 returns and e-payment by PSID on kpra.kp.gov.pk — plus no-login taxpayer search.",
    intro: [
      "The Khyber Pakhtunkhwa Revenue Authority's taxpayer portal at kpra.kp.gov.pk offers e-registration (NTN, KNTN), e-enrolment, the sales tax on services return (KST-03), e-payment through PSID, and an Online Taxpayer Search that needs no login. The authority's homepage is at kpra.gov.pk.",
      "One caution: some KPRA manuals are dated June 2013, so screens may have changed since the guides were written — use the current portal. The KPRA head office is near the Railway track, Phase-3 Chowk, Hayatabad, Peshawar, phone 091-9219202.",
      "Businesses providing services in Khyber Pakhtunkhwa meet the KP Revenue Authority at three points: registering, filing, and paying. The taxpayer portal at kpra.kp.gov.pk holds all three — e-registration with NTN or KNTN, e-enrolment, the KST-03 sales tax on services return, and e-payment through PSID. Keeping those steps in order matters: enrolment problems discovered at filing time, against a return deadline, are the avoidable stress this page is meant to prevent, so a new service business should complete registration and enrolment well before its first return is due.",
      "The portal also serves people who are not filing at all. The Online Taxpayer Search needs no login, which lets a customer or a contracting party confirm a service provider's registration before paying an invoice that carries KP sales tax — a small check that protects the payer as much as the authority. Two cautions ride along: some KPRA manuals date from June 2013, so screenshots in old guides may not match today's screens, and the addresses split between kpra.kp.gov.pk for the taxpayer portal and kpra.gov.pk for the authority's homepage.",
      "For help, the UAN 091-111-577-577 and esupport@kpra.kp.gov.pk are the published routes, with the head office near the Railway track, Phase-3 Chowk, Hayatabad, Peshawar. Pay only through the PSID the portal generates — a tax payment handed to an intermediary is a payment you may have to make twice. Businesses also buying property or registering deeds will find the KP e-Stamping and land record pages on this portal cover the neighbouring obligations.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Phase_3_Chowk%2C_Hayatabad.jpg/960px-Phase_3_Chowk%2C_Hayatabad.jpg",
      alt: "Phase 3 Chowk in Hayatabad, Peshawar",
      caption: "Phase 3 Chowk, Hayatabad, Peshawar \u2014 KPRA's head office is near this chowk. Photo: Drsaeed90 / Wikimedia Commons, CC BY-SA 4.0.",
      width: 900,
      height: 506,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "Open the KPRA taxpayer portal at kpra.kp.gov.pk.",
      "E-register with your NTN or KNTN and complete e-enrolment.",
      "File your sales tax on services return (KST-03).",
      "Pay through PSID e-payment.",
      "To look a taxpayer up without logging in, use the Online Taxpayer Search.",
    ],
    stepsUr: [
      "KPRA taxpayer portal kpra.kp.gov.pk kholein.",
      "Apne NTN ya KNTN se e-register karein aur e-enrolment mukammal karein.",
      "Apna sales tax on services return (KST-03) file karein.",
      "PSID e-payment se payment karein.",
      "Baghair login ke taxpayer talash karne ke liye Online Taxpayer Search istemal karein.",
    ],
    inputs: [
      "NTN or KNTN",
      "KST-03 return details",
    ],
    warnings: [
      "Some KPRA manuals are dated June 2013 — screens may have changed. Use the current portal at kpra.kp.gov.pk.",
      "Only use kpra.kp.gov.pk for the taxpayer portal and kpra.gov.pk for the authority's homepage.",
    ],
    helpline: "091-111-577-577",
    faqs: [
      {
        q: "How do I file a KP sales tax return?",
        a: "On the KPRA taxpayer portal at kpra.kp.gov.pk: e-register with your NTN or KNTN, file the KST-03 return and pay through PSID.",
      },
      {
        q: "Can I search a KP taxpayer without logging in?",
        a: "Yes — the Online Taxpayer Search on the KPRA portal needs no login.",
      },
      {
        q: "What is the KPRA UAN?",
        a: "091-111-577-577. Support email is esupport@kpra.kp.gov.pk.",
      },
      {
        q: "Where is the KPRA head office?",
        a: "Near the Railway track, Phase-3 Chowk, Hayatabad, Peshawar. Phone 091-9219202.",
      },
      {
        q: "Are the KPRA guides up to date?",
        a: "Some manuals are dated June 2013, so screens may have changed — use the current portal.",
      },
    ],
    related: [
      "kp-e-stamping-eregistry",
      "kp-land-record-efard",
      "zama-kp",
    ],
    keywords: "KPRA sales tax e-filing KST-03 PSID NTN KNTN taxpayer search",
    evidence: `${EVIDENCE}, K10 KPRA e-Filing row`,
    diagram: "tax-kst03",
  },
];
