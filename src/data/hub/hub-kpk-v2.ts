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
    category: "boards",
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
    category: "boards",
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
    category: "welfare",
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
    diagram: "cnic-card",
    path: "/institution/kp-zakat-sahara-card-widow-search/",
    portal: "kpk",
    name: "KP Zakat — Sahara Card (Widow) Search",
    shortName: "Sahara Card Search",
    dept: "Social Welfare, Special Education & Women Empowerment Department, Khyber Pakhtunkhwa",
    category: "welfare",
    mode: "B",
    officialUrl: "http://zmis.swkpk.gov.pk/zmis/ZakatWidowSearch/",
    officialLabel: "zmis.swkpk.gov.pk",
    isNew: true,
    blurb: "Check KP Sahara Card widow status by CNIC on ZMIS, see who aged 30+ can apply via Local Zakat Committee, documents needed and what the official form says.",
    title: "KP Sahara Card Widow Search by CNIC | ZMIS Status",
    description: "Check KP Sahara Card widow status by CNIC on ZMIS, see who aged 30+ can apply via Local Zakat Committee, documents needed and what the official form says.",
    h1: "KP Sahara Card Widow Search by CNIC",
    ctaLabel: "Search widow record on official ZMIS portal",
    ctaNote: "You are leaving MyBillPak for the official ZMIS Sahara Card (Widow) search. Enter the widow's CNIC only on that department address — registration itself is the free paper form, not an online application.",
    hideCtaUrl: true,
    ogImage: "/og-welfare-support.png",
    usesUrdu: true,
    lastUpdated: "2026-12-13",
    dateLabel: "Last updated",
    faqHeading: "KP Sahara Card widow search questions families ask",
    quickFacts: [
      { label: "Who it is for", value: "Widows in Khyber Pakhtunkhwa aged 30 or above who meet the Zakat conditions on the official form" },
      { label: "How to register", value: "Free paper registration form through your Local Zakat Committee — not an online application" },
      { label: "How to check", value: "Widow search on the Zakat Management Information System (ZMIS) by CNIC" },
      { label: "Form listed officially", value: "Sahara Card (Widow 2025-26)" },
      { label: "Amount", value: "The official form does not print an amount. Check the official portal for the latest figure" },
      { label: "Current deadline", value: "No current last date verified on the official downloads page. Check the official portal for the latest figure" },
    ],
    intro: [
      "The KP Sahara Card supports widows aged 30 or above who meet the Zakat conditions on the official form. Registration is a free paper form through your Local Zakat Committee; the online part is the ZMIS widow-record search by CNIC. This guide covers both, plus the compulsory documents and the fresh beneficiary scrutiny.",
    ],
    sections: [
      { type: "heading", level: 2, text: "Search your widow record first — that is the online part" },
      {
        type: "paragraph",
        text: "If you have already handed in a Sahara Card form, the part you can do from home is the record search. The department's Zakat beneficiary search portal has a dedicated Sahara Card (Widow) search on the Zakat Management Information System, known as ZMIS. The official registration form itself points applicants to that search address and says registration information can be obtained there about one month after the last date for submitting forms. So a blank or missing result in the first weeks after submission does not, on its own, prove rejection — the record may simply not have been entered yet.",
      },
      {
        type: "paragraph",
        text: "Use the official ZMIS address linked here and enter the widow's own CNIC details exactly as the portal asks. Do not enter a CNIC on a look-alike site sent by message: the genuine search sits on the department's swkpk.gov.pk domain. If no record appears long after the one-month point, go to your Local Zakat Committee chairman, then the District Zakat Committee — not to a new online form.",
      },
      { type: "heading", level: 2, text: "Who can register: age 30 or above, with Zakat conditions" },
      {
        type: "paragraph",
        text: "The current official form is the Sahara Card (Widow 2025-26) registration form, and its eligibility page sets the age line clearly: a widow must be 30 years or above at registration. Older launch reporting used a higher age, so judge your case by the form the department publishes now, not by a screenshot or video from the launch period. Age alone is not enough, because this is Zakat money and the form adds means conditions.",
      },
      {
        type: "paragraph",
        text: "A government employee, retired pensioner, or a widow receiving her late husband's pension is not eligible. Nor is a widow with an active business, a residential or commercial plot, a permanent income in her name, or one living in a welfare institution. Only one widow of a deceased husband can be registered, and if she dies, no other family member becomes eligible in her place.",
      },
      { type: "heading", level: 2, text: "Documents the form makes compulsory" },
      {
        type: "paragraph",
        text: "Three attachments are compulsory for every applicant: a copy of the widow's computerised CNIC, her verified NADRA Family Registration Certificate, and her late husband's death certificate. The form warns that an incomplete form, or a form submitted without the required documents, will not be put through scrutiny at all. That is the single most avoidable failure in this scheme: a missing death certificate or an unverified family certificate stops the case before anyone assesses need.",
      },
      {
        type: "paragraph",
        text: "Two further certificates apply only where relevant: a special CNIC or e-disability certificate for a widow with a disability, and an MBBS-doctor-verified certificate for chronic illness. The form asks detailed household questions — children, schooling, illness, house type, income, livestock, transport, utility bills — so answer from the family's real position. Inconsistent details are what later scrutiny catches.",
      },
      { type: "heading", level: 2, text: "How registration actually works, step by step" },
      {
        type: "paragraph",
        text: "Registration is paper-based. Get the free Sahara Card registration form from your Local Zakat Committee, or download the official Sahara Card (Widow 2025-26) form from the department's downloads page and print it. The form states that registration is free, so anyone charging for the form itself is not following the department's procedure. Complete the form, attach the compulsory documents, sign or thumbprint it, and submit it to your Local Zakat Committee chairman.",
      },
      {
        type: "paragraph",
        text: "From there, two different bodies do two different jobs. Entitlement — istehqaq — is determined by the Local Zakat chairman, who knows the locality. Document verification is done by the District Zakat Committee. Final selection of widows is then made on the basis of each district's quota, which means two equally deserving widows in different districts can have different outcomes in the same cycle simply because the district allocation differs. Keep a copy or a phone photograph of the completed form and every attachment before you hand it over; if the record search later shows nothing, that copy is your evidence of what was submitted and when.",
      },
      { type: "heading", level: 2, text: "Amount and payment: what the official form does and does not say" },
      {
        type: "paragraph",
        text: "The official registration form does not print a monthly amount, a payment date, or a bank or wallet route. Figures circulating on social media therefore cannot be confirmed from the department's own form, and this page does not present any of them as the current rate. Check the official portal for the latest figure, or ask your Local Zakat Committee chairman what has been sanctioned for your district and cycle.",
      },
      {
        type: "paragraph",
        text: "One payment rule the form does state concerns fingerprint verification. If a widow's fingerprints cannot be verified, the fund can be issued to another close relative with the widow's permission. That matters for elderly widows and widows whose fingerprints have worn through manual work: a failed fingerprint check is a problem the procedure anticipates, not an automatic end to the case — but it must be arranged through the committee, with the widow's consent, not through an agent offering to collect on her behalf. For a lost, blocked or damaged card, no replacement or PIN procedure was found on the official pages checked. Check the official portal for the latest figure and procedure, and raise it with your Local Zakat Committee rather than paying anyone who claims they can reissue a card.",
      },
      { type: "heading", level: 2, text: "Fresh scrutiny of beneficiaries — and why a name can disappear" },
      {
        type: "paragraph",
        text: "In November 2026 the Khyber Pakhtunkhwa government directed a fresh scrutiny of beneficiaries under the Sahara Card, alongside the Roshan Mustaqbil and Ehsaas Umeed Card programmes. The provincial information department's statement says the review is meant to ensure that genuinely deserving people are selected, that shortcomings in selection and distribution are addressed, and that Zakat funds are distributed without discrimination or political consideration. A scrutiny drive does not automatically mean every existing beneficiary loses support, but it does mean records are being re-examined against the eligibility conditions.",
      },
      {
        type: "paragraph",
        text: "A previously listed widow may therefore be asked for documents again, or find her record changed. Keep the CNIC, verified Family Registration Certificate and husband's death certificate together and current, and respond through your Local Zakat Committee if verification is requested.",
      },
      { type: "heading", level: 2, text: "Complaints and official contact route" },
      {
        type: "paragraph",
        text: "Start where your form started: the Local Zakat Committee chairman for submission and entitlement questions, and the District Zakat Committee / District Zakat Officer for document verification and selection questions. The department's downloads page also lists contact details for Local Zakat chairmen and District Zakat Officers, which is the safest way to find the right office for your district rather than relying on a number shared in a group chat.",
      },
      {
        type: "paragraph",
        text: "The department's published head office is Benevolent Fund Building, Peshawar Cantt, phone 091-9211937, email complaint.socialwelfare@gmail.com. Use those for a written complaint if the local route fails, including the widow's name, CNIC, district, committee and submission date. No separate Sahara helpline or SMS code was verified. Check the official portal for the latest figure before using any advertised number.",
      },
      { type: "heading", level: 2, text: "Roman Urdu mein mukhtasar rehnumai" },
      {
        type: "paragraph",
        text: "Sahara Card ki registration online nahi hoti. Bewa ko muft registration form apni Local Zakat Committee se lena hota hai, ya department ki website se download karna hota hai. Form ke sath apne computerised CNIC ki copy, tasdeeq shuda NADRA Family Registration Certificate aur marhoom shohar ka death certificate lazmi lagana hai. Form Local Zakat Committee ke chairman ko jama karayein. Jama karane ki aakhri tareekh ke taqreeban ek maah baad ZMIS ki widow search par apna record check karein. Agar record nazar na aaye to pehle chairman se, phir District Zakat Committee se rabta karein. Form par raqam darj nahi hai, is liye kisi ghair-mustanad number ya agent par bharosa na karein.",
      },
      { type: "heading", level: 2, text: "اردو میں مختصر رہنمائی", lang: "ur" },
      {
        type: "paragraph",
        lang: "ur",
        text: "سہارا کارڈ کی رجسٹریشن آن لائن نہیں ہوتی۔ بیوہ کو مفت رجسٹریشن فارم اپنی مقامی زکوٰۃ کمیٹی سے لینا ہوتا ہے۔ فارم کے ساتھ کمپیوٹرائزڈ شناختی کارڈ کی نقل، تصدیق شدہ خاندانی رجسٹریشن سرٹیفکیٹ اور مرحوم شوہر کا ڈیتھ سرٹیفکیٹ لازمی ہے۔",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "Related support for widows and households" },
      {
        type: "paragraph",
        text: "Compare these related guides before you apply:",
      },
      {
        type: "links",
        items: [
          { label: "Khyber Pakhtunkhwa portal hub for provincial services", href: "/kpk-portal/" },
          { label: "BISP 8171 eligibility and payment check", href: "/institution/bisp-8171-eligibility/" },
          { label: "Rehmat Card Punjab grant for widows and orphans", href: "/institution/rehmat-card-punjab/" },
          { label: "Pakistan Bait-ul-Mal financial assistance", href: "/institution/pakistan-bait-ul-mal-assistance/" },
          { label: "Punjab Zakat & Ushr assistance and guzara allowance", href: "/institution/punjab-zakat-assistance/" },
        ],
      },
    ],
    sources: [
      { label: "Social Welfare KP — Sahara Card (Widow 2025-26) registration form (PDF)", href: "https://swkpk.gov.pk/downloads/Sahara%20Card%20(Widow%202025-26).pdf" },
      { label: "Social Welfare KP — Zakat & Ushr downloads and istehqaq page", href: "https://swkpk.gov.pk/downloads.istehqaq.php" },
      { label: "ZMIS — Sahara Card (Widow) beneficiary search", href: "http://zmis.swkpk.gov.pk/zmis/ZakatWidowSearch/" },
      { label: "KP Information Department — fresh scrutiny of Sahara, Roshan and Umeed beneficiaries", href: "http://dgipr.kp.gov.pk/maulana-tayyab-qureshi-directs-scrutiny-of-beneficiaries-under-flagship-program-in-zakat-and-ushr-department/" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "Can I apply for the KP Sahara Card online?", a: "No. Registration is a free paper form submitted through your Local Zakat Committee. Only the record search is online, on the ZMIS widow search portal." },
      { q: "What is the minimum age for the Sahara Card?", a: "The official Sahara Card (Widow 2025-26) form says the widow must be 30 years or above at registration." },
      { q: "How do I check my Sahara Card status by CNIC?", a: "Open the official ZMIS Sahara Card (Widow) search linked on this page and enter the widow's CNIC as the portal asks. The form says registration information is available there about one month after the last date for submitting forms." },
      { q: "Which documents are compulsory?", a: "A copy of the widow's computerised CNIC, her verified NADRA Family Registration Certificate, and her late husband's death certificate. Incomplete forms, or forms without documents, are not scrutinised." },
      { q: "Is the registration form free?", a: "Yes. The official form states that registration is free. Do not pay anyone for the form itself." },
      { q: "How much money does the Sahara Card pay each month?", a: "The official form does not print an amount. Check the official portal for the latest figure, or confirm the sanctioned amount with your Local Zakat Committee." },
      { q: "I receive my late husband's pension. Can I still register?", a: "No. The form excludes a widow who is a government employee or pensioner, or who receives her deceased husband's pension. A business, plot or permanent income in her name also makes her ineligible." },
      { q: "Who decides whether I am selected?", a: "The Local Zakat chairman determines entitlement, the District Zakat Committee verifies documents, and final selection is made on the basis of each district's quota." },
      { q: "What if my fingerprints do not verify?", a: "The form allows the fund to be issued to another close relative with the widow's permission. Arrange this through your Local Zakat Committee, not through an agent." },
      { q: "My record does not appear in the widow search. What should I do?", a: "First check the timing — information is expected about one month after the submission deadline. If it is still missing after that, take your copy of the form to your Local Zakat Committee chairman, then to the District Zakat Committee." },
      { q: "Why are existing beneficiaries being checked again?", a: "In November 2026 the provincial government ordered fresh scrutiny of Sahara Card beneficiaries to ensure genuinely deserving widows are selected. Keep your documents current and respond through your committee if verification is requested." },
    ],
    related: ["kp-sehat-card-plus-eligibility", "kp-ehsaas-naujawan-loan", "kp-retp-youth-grant"],
    keywords: "KP Sahara Card widow search ZMIS Zakat beneficiary CNIC kp sahara card widow search by cnic",
    evidence: `${EVIDENCE}, K4 KP Zakat Sahara Card row | Content pack + facts 2026-12-13: mybill-batch-2026-12-13b/content/kp-zakat-sahara-card-widow-search.md, facts/kp-zakat-sahara-card-widow-search.facts.md (check-portal items worded as such; Last updated, not Last verified).`,
  },
  {
    slug: "kp-sehat-card-plus-eligibility",
    path: "/institution/kp-sehat-card-plus-eligibility/",
    portal: "kpk",
    name: "KP Sehat Card Plus — Eligibility Check",
    shortName: "Sehat Card Plus",
    dept: "Sehat Card Plus Programme, Khyber Pakhtunkhwa",
    category: "health",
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
    diagram: "loan-business-ehsaas",
    path: "/institution/kp-ehsaas-naujawan-loan/",
    portal: "kpk",
    name: "KP Ehsaas Naujawan Programme — Interest-Free Loan",
    shortName: "Ehsaas Naujawan Loan",
    dept: "Directorate of Youth Affairs, Khyber Pakhtunkhwa",
    category: "welfare",
    mode: "B",
    officialUrl: "https://kpyouthaffairs.gov.pk/",
    officialLabel: "kpyouthaffairs.gov.pk",
    isNew: true,
    blurb: "KP Ehsaas Naujawan interest-free youth loan: who aged 18-35 can apply, Bank of Khyber and Akhuwat routes, terms to confirm, and how to check status safely.",
    title: "KP Ehsaas Naujawan Loan Apply Online | MyBillPak",
    description: "KP Ehsaas Naujawan interest-free youth loan: who aged 18-35 can apply, Bank of Khyber and Akhuwat routes, terms to confirm, and how to check status safely.",
    h1: "KP Ehsaas Naujawan Programme — Interest-Free Loan",
    ctaLabel: "Check the Directorate of Youth Affairs KP website",
    ctaNote: "You are leaving MyBillPak for the Directorate of Youth Affairs KP website. Follow the application route linked there for your category — no dedicated application-portal address is published here.",
    hideCtaUrl: true,
    ogImage: "/og-welfare-support.png",
    lastUpdated: "2026-12-13",
    dateLabel: "Last updated",
    faqHeading: "KP Ehsaas Naujawan Loan questions young applicants ask",
    quickFacts: [
      { label: "What it is", value: "Interest-free loan scheme for youth of Khyber Pakhtunkhwa, to support employment and entrepreneurship" },
      { label: "Authority", value: "Directorate of Youth Affairs, Khyber Pakhtunkhwa" },
      { label: "Age band (official)", value: "18 to 35 years" },
      { label: "Launched", value: "7 November 2024" },
      { label: "Partners (official MoUs)", value: "Bank of Khyber; Akhuwat Foundation" },
      { label: "Loan amount / tenure / grace", value: "Check the official portal for the latest figure" },
      { label: "Application deadline / fee / helpline", value: "Check the official portal for the latest figure" },
    ],
    intro: [
      "The KP Ehsaas Naujawan Programme is Khyber Pakhtunkhwa's interest-free loan scheme for youth aged 18 to 35, run by the Directorate of Youth Affairs with the Bank of Khyber and Akhuwat Foundation as partners. This guide covers who can apply, how to reach the genuine application route, and which figures must be confirmed officially.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What KP Ehsaas Naujawan Programme gives you — youth interest-free loan application in KP" },
      {
        type: "paragraph",
        text: "The Ehsaas Naujawan Programme is a Khyber Pakhtunkhwa government interest-free loan scheme for young people of the province. The Directorate of Youth Affairs, which runs the programme under the Sports & Youth Affairs Department, launched it on 7 November 2024 to empower youth, create employment opportunities and support entrepreneurship in Khyber Pakhtunkhwa.",
      },
      {
        type: "paragraph",
        text: "The defining feature is in the name of the scheme as the Directorate presents it: an interest-free loans scheme. That separates it from ordinary bank business loans, where markup is the largest part of what a young borrower repays. It is still a loan, not a grant — money borrowed under the programme has to be repaid under whatever terms your sanction documents state.",
      },
      {
        type: "paragraph",
        text: "Delivery is through partners, not through the Directorate counter alone. The Directorate's own monthly report records MoU signings with the Bank of Khyber and with the Akhuwat Foundation for this programme. Which partner handles your case, and whether you apply online, at a bank, or at a partner branch, depends on the category you fall into — and that routing is exactly what you must confirm on the official Directorate website before handing your CNIC or business papers to anyone.",
      },
      {
        type: "paragraph",
        text: "One warning belongs at the top, because youth loan schemes attract copycat pages: many unofficial sites publish loan ranges, deadlines and \"apply now\" buttons for this programme. Figures repeated across blogs are not official figures. For the current amount, tenure and application route, check the official portal for the latest figure.",
      },
      { type: "heading", level: 2, text: "Who is eligible and who is not" },
      {
        type: "paragraph",
        text: "The eligibility fact confirmed on the official Directorate publication is the age band: interest-free loans for youth aged 18 to 35, aimed at the youth of Khyber Pakhtunkhwa. If you are outside that age band, or you are looking for a Punjab or federal scheme, this is not your programme — Punjab and federal youth/business loans are separate schemes with their own portals, linked below.",
      },
      {
        type: "paragraph",
        text: "Beyond age and province, the detailed conditions — whether you must apply as an individual or as a group/firm, residency and CNIC requirements, business-plan requirements, existing-loan or defaulter exclusions, quotas, and any education or income condition — could not be confirmed on an official page readable for this guide. Secondary guides disagree with each other on some of these points, which is itself a reason not to copy them. Check the official portal for the latest figure and the current eligibility list before spending money on registration, quotations or a business plan prepared for a category you may not fit.",
      },
      {
        type: "paragraph",
        text: "Practical self-check before you go further: you are 18–35, you belong to Khyber Pakhtunkhwa, and you want finance to start or grow work of your own rather than a personal or housing loan. If any of those three is not true, stop here and look at the sibling schemes below instead.",
      },
      { type: "heading", level: 2, text: "How to register or apply" },
      {
        type: "paragraph",
        text: "Apply only through the route the Directorate of Youth Affairs itself links to. Start from the Directorate's official website, kpyouthaffairs.gov.pk, find the Ehsaas Naujawan Programme information there, and follow its application instructions for the Bank of Khyber or Akhuwat route, whichever the Directorate assigns to your category.",
      },
      {
        type: "paragraph",
        text: "That may sound slower than clicking an \"apply online\" button on a blog, but it is the only safe sequence for this scheme right now, for three reasons. First, no dedicated application-portal address could be confirmed on a readable official page on 13 December 2026, so any portal address printed here as \"official\" would be a guess. Second, partner routing matters: applying to the wrong partner for the wrong category wastes the one thing applicants cannot recover, which is time in a funding round. Third, CNIC numbers and business documents are exactly what fake scheme pages harvest.",
      },
      {
        type: "paragraph",
        text: "While preparing, keep the basics ready and consistent: your CNIC, your contact number, and a clear written idea of the business or work the loan would fund — what it will buy, what it will sell or do, and how repayments will be made. The exact document checklist, any application fee, and whether submission is online or in person for your category are check-portal items: check the official portal for the latest figure.",
      },
      {
        type: "paragraph",
        text: "Never pay an agent, a \"processing fee\" to a personal account, or a charge for a beneficiary list. If a fee is ever officially payable, it will be stated on the official route, not demanded over WhatsApp.",
      },
      { type: "heading", level: 2, text: "Approval, balloting and disbursement timeline" },
      {
        type: "paragraph",
        text: "No approval timeline, balloting schedule, beneficiary-list date or disbursement calendar for this programme could be confirmed on an official page readable for this guide, so none is promised here. Youth loan rounds depend on budget release and partner appraisal, and a timeline copied from a secondary site can mislead you into turning down other work while waiting for a date nobody official announced.",
      },
      {
        type: "paragraph",
        text: "What you can control is the quality of your file: correct category, consistent CNIC and contact details, and a business idea described plainly enough for an appraiser to verify. Keep copies of everything you submit and any reference number you are given, and follow your case only through the official Directorate or partner channel that accepted your application.",
      },
      {
        type: "paragraph",
        text: "If you see a \"selected candidates list\" circulating on social media, verify it against the Directorate website before acting on it. Check the official portal for the latest figure and the latest list.",
      },
      { type: "heading", level: 2, text: "Terms, repayment or conditions to know" },
      {
        type: "paragraph",
        text: "The verified term is the important one: the loans are interest-free. Everything else that decides whether the loan suits you — maximum and minimum amount for your category, repayment tenure, any grace period before instalments start, instalment size, security or guarantee requirements, and what happens on late payment — must come from the official programme terms and your own sanction letter, not from a guide.",
      },
      {
        type: "paragraph",
        text: "This restraint is deliberate. The audit behind this page found loan ranges for this programme in secondary sources only, with no amounts on the official Youth Affairs page that could be read. Publishing a range here would risk a young person planning a business around money the programme may not offer them, in a category they may not qualify for. So: check the official portal for the latest figure, and read the repayment schedule in writing before accepting disbursement.",
      },
      {
        type: "paragraph",
        text: "Two questions to ask the partner in writing before you sign: what is the total amount I will repay over the full tenure, and what exactly happens if an instalment is late? An interest-free loan can still carry consequences for default, and those consequences belong in your decision, not in a surprise later.",
      },
      { type: "heading", level: 2, text: "Complaint, appeal and helpline" },
      {
        type: "paragraph",
        text: "No helpline number, complaint form or appeal deadline for this programme could be confirmed on an official page readable for this guide, so no number is printed here. Secondary sites publish differing numbers; dialling a number copied from a blog is how applicants reach the wrong desk — or a scammer.",
      },
      {
        type: "paragraph",
        text: "Use the contact route published on the Directorate of Youth Affairs official website, and keep your application reference, partner name and submission date ready. If your application was taken by a partner, raise the issue with that partner first and keep the response in writing; escalate to the Directorate with that record if it is not resolved. Check the official portal for the latest figure and contact details.",
      },
      { type: "heading", level: 2, text: "Roman Urdu summary" },
      {
        type: "paragraph",
        text: "Ehsaas Naujawan Programme Khyber Pakhtunkhwa ke naujawanon ke liye bila-sood qarz ki scheme hai, jo Directorate of Youth Affairs chalata hai. Sarkari maloomat ke mutabiq ye 18 se 35 saal ke naujawanon ke liye hai aur Bank of Khyber aur Akhuwat is ke partner hain. Qarz ki raqam, muddat aur apply karne ka sahi tareeqa sirf sarkari website kpyouthaffairs.gov.pk se confirm karein — kisi agent ko paisay na dein aur blog par likhi raqam par bharosa na karein.",
      },
      { type: "heading", level: 2, text: "Roman Urdu mein mukhtasar rehnumai" },
      {
        type: "paragraph",
        text: "Ehsaas Naujawan Programme Khyber Pakhtunkhwa ke naujawanon ke liye bila-sood qarz ki scheme hai, jo Directorate of Youth Affairs chalata hai. Sarkari maloomat ke mutabiq ye 18 se 35 saal ke naujawanon ke liye hai aur Bank of Khyber aur Akhuwat is ke partner hain. Qarz ki raqam, muddat aur apply karne ka sahi tareeqa sirf sarkari website kpyouthaffairs.gov.pk se confirm karein — kisi agent ko paisay na dein aur blog par likhi raqam par bharosa na karein.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "Compare other youth and business loans" },
      {
        type: "paragraph",
        text: "Compare these related guides before you apply:",
      },
      {
        type: "links",
        items: [
          { label: "Khyber Pakhtunkhwa government services hub", href: "/kpk-portal/" },
          { label: "PM Youth Business and Agriculture Loan federal scheme", href: "/institution/pm-youth-business-loan/" },
          { label: "KP-RETP youth grant through KP-TEVTA", href: "/institution/kp-retp-youth-grant/" },
          { label: "Asaan Karobar Card and Finance for Punjab applicants", href: "/institution/asaan-karobar-card-finance/" },
          { label: "Sindh Youth Card for Sindh youth", href: "/institution/sindh-youth-card/" },
        ],
      },
    ],
    sources: [
      { label: "Directorate of Youth Affairs KP — Monthly Progress Report, November 2024 (Ehsaas Naujawan launch, age 18–35, Bank of Khyber and Akhuwat MoUs)", href: "https://kpyouthaffairs.gov.pk/media/1686/mpr-nov-2024.pdf" },
      { label: "Directorate of Youth Affairs KP — official website (root domain of the publication above)", href: "https://kpyouthaffairs.gov.pk/" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    faqs: [
      { q: "What is the KP Ehsaas Naujawan Programme?", a: "A Khyber Pakhtunkhwa government interest-free loan scheme for youth, run by the Directorate of Youth Affairs to support employment and entrepreneurship. It was launched on 7 November 2024." },
      { q: "Who can apply for the Ehsaas Naujawan loan?", a: "Officially, youth aged 18 to 35 of Khyber Pakhtunkhwa. Detailed conditions for each category must be confirmed on the official Directorate website." },
      { q: "How do I apply online?", a: "Start from the Directorate of Youth Affairs official website, kpyouthaffairs.gov.pk, and follow the application route it links to for your category. No application-portal address is published here because none could be confirmed on a readable official page on 13 December 2026." },
      { q: "How much loan amount can I get?", a: "Check the official portal for the latest figure. Loan ranges on secondary sites could not be confirmed on an official page, so they are not stated here." },
      { q: "Is the loan really interest-free?", a: "Yes — the Directorate presents Ehsaas Naujawan as an interest-free loans scheme. Confirm the total repayable amount and late-payment conditions in your sanction documents before signing." },
      { q: "Which organisations deliver the loans?", a: "The Directorate's monthly report records MoUs with the Bank of Khyber and the Akhuwat Foundation for this programme. Which partner handles your category is confirmed through the official route." },
      { q: "How do I check my application status?", a: "Through the official Directorate or the partner channel that accepted your application, using your application reference. Do not trust status lists or codes circulating on social media." },
      { q: "Is there an application deadline or fee?", a: "Check the official portal for the latest figure. No deadline or fee could be confirmed officially for this guide, and no agent should be paid to submit your application." },
      { q: "I live in Punjab. Can I apply?", a: "No — this is a Khyber Pakhtunkhwa programme for KP youth. Punjab applicants should look at Punjab schemes such as Asaan Karobar, linked below." },
      { q: "Is this the same as the PM Youth Business Loan?", a: "No. The PM Youth Business & Agriculture Loan is a separate federal scheme. Ehsaas Naujawan is provincial, for Khyber Pakhtunkhwa." },
    ],
    related: ["kp-retp-youth-grant", "kp-zakat-sahara-card-widow-search", "dastak-kp-citizen-portal"],
    keywords: "KP Ehsaas Naujawan loan interest-free youth Bank of Khyber Akhuwat kp ehsaas naujawan loan apply online",
    evidence: `${EVIDENCE}, K7 KP Ehsaas Naujawan Programme row | Content pack + facts 2026-12-13: mybill-batch-2026-12-13b/content/kp-ehsaas-naujawan-loan.md, facts/kp-ehsaas-naujawan-loan.facts.md (check-portal items worded as such; Last updated, not Last verified).`,
  },
  {
    slug: "dastak-kp-citizen-portal",
    path: "/institution/dastak-kp-citizen-portal/",
    portal: "kpk",
    name: "Dastak KP — Citizen Portal",
    shortName: "Dastak KP",
    dept: "KP Digital Transformation Unit (Dastak)",
    category: "complaints",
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
