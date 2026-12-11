/**
 * Hub data — Sindh portal, v2 tranche (11 new institutions).
 *
 * Source: ~/workspace/mybill-delivery/hub-v2-audit-sindh-kpk-balochistan-2026-12-10.md
 * (Sindh table S1–S11; verified 10 Dec 2026). Every URL, step, input,
 * fee, helpline and warning below comes from that file's rows.
 * Index-verified rows (direct fetch failed, corroborated by indexed
 * official pages / recent guides) are flagged on their pages: SEF
 * Scholarship (apply URL), SPHF (platform URL), WWCS (/wwcs URL).
 * STEVTA does NOT get its own page — a short STEVTA section is folded
 * into the Sindh Trade Testing Board page (S2), per the audit.
 */

import type { HubInstitution } from "./hubTypes";

const EVIDENCE =
  "hub-v2-audit-sindh-kpk-balochistan-2026-12-10.md, Sindh table";

export const V2_INSTITUTIONS: HubInstitution[] = [
  {
    slug: "sbte-karachi-result",
    path: "/institution/sbte-karachi-result/",
    portal: "sindh",
    name: "Sindh Board of Technical Education — Result",
    shortName: "SBTE Result",
    dept: "Sindh Board of Technical Education",
    category: "jobs",
    mode: "B",
    officialUrl: "https://www.sbte.edu.pk/results",
    officialLabel: "sbte.edu.pk",
    isNew: true,
    blurb:
      "Check SBTE diploma, certificate and short-course results by roll number — DAE, DIT, D.Com and more.",
    title: "SBTE Karachi Result Check by Roll Number — MyBillPak",
    description:
      "Check your SBTE Karachi result by roll number at sbte.edu.pk/results — DAE, DIT, D.Com, DBA, DDM, DHO and TSC results as PDF announcements.",
    intro: [
      "The Sindh Board of Technical Education (SBTE) publishes results for diploma, certificate and short courses on its results page at sbte.edu.pk/results — 46 results were listed at audit time, covering DAE, DIT, D.Com, DBA, DDM, DHO and TSC. Results are published as PDF announcements, for example the DAE 3rd Year Annual 2026 result on 29 September 2026 and the DIT Semester-II result on 12 November 2026.",
      "You check a result by programme and year with your roll number. The board's portal is at portal.sbte.edu.pk — use the results page linked here, not a forwarded link.",
      "Technical-education students check results differently from Matric and Inter candidates, because SBTE organises its announcements by programme. The results page at sbte.edu.pk/results listed 46 results at audit time, spanning DAE, DIT, D.Com, DBA, DDM, DHO and TSC across diploma, certificate and short courses. Finding your result therefore starts with identifying your programme and year correctly — a DAE student and a DIT student whose exams ended in the same month still appear in different announcements, and opening the wrong programme's PDF is the technical-board equivalent of searching the wrong gazette.",
      "The announcements themselves show the board's cadence. The DAE 3rd Year Annual 2026 result was published on 29 September 2026 and the DIT Semester-II result on 12 November 2026, each as a PDF announcement on the results page. That dated, programme-by-programme publication means a result exists when its announcement appears, not when a neighbouring programme's does, so a student whose programme has not yet been listed is waiting on the board rather than failing a search. Your roll number is the input the page asks for, and it should be entered exactly as issued for your programme. First, there is no SMS result service: results are PDF announcements, and anyone offering an SBTE result by SMS or for a fee is not official.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/NED_University_Karachi.jpg/960px-NED_University_Karachi.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      alt: "NED University campus in Karachi",
      caption: "NED University in Karachi, a centre of technical education in the city. Photo: King Eliot, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 536,
      variant: "card",
      after: 2,
    },
    stepsEn: [
      "Open the SBTE results page at sbte.edu.pk/results.",
      "Find your programme and year — for example DAE 3rd Year Annual 2026 or DIT Semester-II.",
      "Enter your roll number as the page asks.",
      "Open the result PDF announcement to see your result.",
    ],
    stepsUr: [
      "SBTE results page sbte.edu.pk/results kholein.",
      "Apna programme aur saal talash karein — masalan DAE 3rd Year Annual 2026 ya DIT Semester-II.",
      "Apna roll number darj karein jaisa page poochta hai.",
      "Natija dekhne ke liye result ki PDF announcement kholein.",
    ],
    inputs: [
      "Roll number",
      "Programme and year (for example DAE, DIT, D.Com)",
    ],
    warnings: [
      "SBTE results are published as PDF announcements — there is no SMS result service. Anyone offering an SBTE result by SMS or for a fee is not official.",
      "Only use sbte.edu.pk. The Sindh board is SBTE — do not confuse it with the KP board (KPBTE) or the Balochistan board (BBTE).",
    ],
    faqs: [
      {
        q: "How do I check my SBTE Karachi result?",
        a: "On sbte.edu.pk/results: find your programme and year, enter your roll number, and open the result PDF announcement.",
      },
      {
        q: "Which courses does SBTE publish results for?",
        a: "Diploma, certificate and short courses — DAE, DIT, D.Com, DBA, DDM, DHO and TSC.",
      },
      {
        q: "Are SBTE results published as a list or by roll number?",
        a: "As PDF announcements by programme and year — you find your result in the announcement for your course.",
      },
      {
        q: "Is the SBTE result check free?",
        a: "Yes — checking your result on the board's own website is free. Never pay anyone for an SBTE result.",
      },
      {
        q: "Is SBTE the same as KPBTE or BBTE?",
        a: "No — SBTE is the Sindh board. KPBTE is the Khyber Pakhtunkhwa board and BBTE is the Balochistan board; each has its own page on this portal.",
      },
    ],
    related: [
      "sindh-trade-testing-board-result",
      "biek-karachi-result",
      "bsek-karachi-result",
    ],
    keywords: "SBTE Karachi result roll number DAE DIT diploma technical board",
    evidence: `${EVIDENCE}, S1 SBTE row`,
    diagram: "roll-sbte-karachi",
  },
  {
    slug: "sindh-trade-testing-board-result",
    path: "/institution/sindh-trade-testing-board-result/",
    portal: "sindh",
    name: "Sindh Trade Testing Board — Result",
    shortName: "Sindh TTB Result",
    dept: "Sindh Trade Testing Board (STEVTA)",
    category: "jobs",
    mode: "B",
    officialUrl: "https://sindhttb.gov.pk",
    officialLabel: "sindhttb.gov.pk",
    isNew: true,
    blurb:
      "Find Sindh Trade Testing Board result gazettes by centre and trade — short courses and one-year diplomas.",
    title: "Sindh Trade Testing Board Result Gazettes — MyBillPak",
    description:
      "Sindh Trade Testing Board results are published as gazette PDFs by centre and trade on sindhttb.gov.pk — short courses and one-year diplomas.",
    intro: [
      "The Sindh Trade Testing Board publishes its results as gazette PDFs by centre and trade on sindhttb.gov.pk. Recent gazettes include the 3-month short courses for March–May 2025 (915 appeared, 762 passed, published 4 June 2026) and the One Year Diploma Semester-I for January–June 2025 (5,895 appeared). There is no individual roll-number search form — you find your roll number in the gazette for your centre and trade.",
      "The board sits under STEVTA (Sindh Technical Education & Vocational Training Authority). STEVTA admission forms — DAE 2+1 and Matric Technical / TSC for 2025-26 — are downloadable and submitted in person at the institutes with attested documents; there is no online application portal. STEVTA head office: ST-19, Block-6, Gulshan-e-Iqbal, Karachi, +92 21 99244112-7, info@stevta.gos.pk.",
      "Trade-testing results reward a different search habit from board results. The Sindh Trade Testing Board publishes gazette PDFs by centre and trade on sindhttb.gov.pk, and there is no individual roll-number search form. Your centre and your trade therefore decide which document holds your result, and the roll number is what you look for inside it. A candidate who remembers the trade but not the centre, or the reverse, will struggle, so keeping both details from the examination period is the preparation that makes result day straightforward.",
      "Recent gazettes show the range of what the board certifies. The 3-month short courses for March–May 2025 recorded 915 appeared and 762 passed, published on 4 June 2026, while the One Year Diploma Semester-I for January–June 2025 recorded 5,895 appeared. Short courses and one-year diplomas thus sit in the same gazette system, separated by centre and trade, and the appeared-and-passed figures printed with each gazette tell a candidate how large their cohort was. Opening the gazette for your own centre and trade, then finding your roll number within it, is the complete method — any site offering a roll-number search for this board is not official.",
    ],
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/3/3b/Industrial_Area_Of_Karachi.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
      alt: "Industrial area in Karachi",
      caption: "An industrial area of Karachi, where many trade skills are put to work. Photo: Sidra Safdar Durrani, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 593,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Open the Sindh Trade Testing Board site at sindhttb.gov.pk.",
      "Find the result gazettes section.",
      "Choose your centre and trade, then open the gazette PDF.",
      "Find your roll number in the gazette to see your result.",
      "For STEVTA admissions, download the admission form, attach attested documents and submit it in person at the institute.",
    ],
    stepsUr: [
      "Sindh Trade Testing Board ki website sindhttb.gov.pk kholein.",
      "Result gazettes ka section talash karein.",
      "Apna centre aur trade muntakhib karein, phir gazette ki PDF kholein.",
      "Gazette mein apna roll number talash karke natija dekhein.",
      "STEVTA admission ke liye admission form download karein, attested documents lagayein aur institute mein khud jama karwayein.",
    ],
    inputs: [
      "Centre and trade (to find the right gazette)",
      "Roll number (to find your result in the gazette)",
      "STEVTA admission: attested documents, submitted in person",
    ],
    warnings: [
      "There is no individual roll-number search form for the Trade Testing Board — results are gazette PDFs by centre and trade. Any site offering a roll-number search for the Sindh Trade Testing Board is not official.",
      "STEVTA admissions are in person only. There is no online application portal — do not pay anyone who claims to apply online for you.",
    ],
    faqs: [
      {
        q: "How do I check a Sindh Trade Testing Board result?",
        a: "On sindhttb.gov.pk: open the result gazettes, choose your centre and trade, open the gazette PDF and find your roll number.",
      },
      {
        q: "Can I search my Sindh Trade Testing Board result by roll number on the board's site?",
        a: "No — the Sindh Trade Testing Board has no individual roll-number search form. Results are published as gazette PDFs by centre and trade.",
      },
      {
        q: "What courses do the gazettes cover?",
        a: "Short courses (for example 3-month courses) and one-year diplomas, by centre and trade.",
      },
      {
        q: "How do I apply for a STEVTA course?",
        a: "Download the admission form (DAE 2+1 or Matric Technical / TSC), attach attested documents and submit it in person at the institute. There is no online application portal for STEVTA courses.",
      },
      {
        q: "Where is the STEVTA head office?",
        a: "ST-19, Block-6, Gulshan-e-Iqbal, Karachi. Phone +92 21 99244112-7, email info@stevta.gos.pk.",
      },
    ],
    related: [
      "sbte-karachi-result",
      "biek-karachi-result",
      "spsc-jobs",
    ],
    keywords: "Sindh Trade Testing Board result gazette STEVTA admission centre trade",
    evidence: `${EVIDENCE}, S2 Sindh Trade Testing Board row`,
    diagram: "roll-sindh-ttb",
  },
  {
    slug: "sef-sindh-scholarship",
    path: "/institution/sef-sindh-scholarship/",
    portal: "sindh",
    name: "Sindh Education Foundation — Scholarship",
    shortName: "SEF Scholarship",
    dept: "Sindh Education Foundation",
    category: "municipal",
    mode: "B",
    officialUrl: "https://sef.org.pk/ssesp/apply",
    officialLabel: "sef.org.pk",
    isNew: true,
    indexVerified: true,
    blurb:
      "Apply for the Sindh School Education Scholarship Program 2026-27 — SEF's scholarship for Sindh students.",
    title: "SEF Sindh Scholarship 2026-27 — Apply Online — MyBillPak",
    description:
      "SEF Sindh School Education Scholarship Program 2026-27: apply online at sef.org.pk — queries to scholarship@sef.org.pk.",
    intro: [
      "The Sindh Education Foundation (SEF) runs the Sindh School Education Scholarship Program for academic year 2026-27. The “Apply Now” link is published on SEF's own News page, and scholarship queries go to scholarship@sef.org.pk.",
      "One caution: when checked on 10 December 2026, the apply page at sef.org.pk/ssesp/apply returned a hosting error page (twice). The link is still cited on SEF's own News page, so it is published here as index-verified — if the apply page does not open for you, use the News page on sef.org.pk or email scholarship@sef.org.pk instead.",
      "For a Sindh family weighing school costs, the Sindh Education Foundation's Sindh School Education Scholarship Program is the offer to examine for academic year 2026-27. SEF publishes the programme through its own website, with the \"Apply Now\" link carried on its News page at sef.org.pk and scholarship queries directed to scholarship@sef.org.pk. Starting from the foundation's News page, rather than from a forwarded link, ensures the application you open is the current cycle's form and not a leftover page from an earlier year.",
      "This page carries a practical warning that applicants deserve to hear before they begin. When checked on 10 December 2026, the apply page at sef.org.pk/ssesp/apply returned a hosting error page, and it did so twice. The link remains cited on SEF's own News page, so it is published here as index-verified rather than withdrawn, but an applicant who meets the error should not conclude the scholarship has closed. The News page on sef.org.pk and the scholarship@sef.org.pk inbox are the working alternatives while the apply page itself is unreliable.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Students_present_tabelo_on_Culture_Day_Program.jpg/960px-Students_present_tabelo_on_Culture_Day_Program.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      alt: "School students presenting a tableau for Sindhi Culture Day",
      caption: "School students presenting a tableau representing Sindhi culture. Photo: Laghariusif, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 675,
      variant: "card",
      after: 2,
    },
    stepsEn: [
      "Open the SEF website at sef.org.pk and go to the News page.",
      "Open the Sindh School Education Scholarship Program 2026-27 “Apply Now” link.",
      "Fill in the application form as it asks.",
      "For questions about the scholarship, email scholarship@sef.org.pk.",
    ],
    stepsUr: [
      "SEF ki website sef.org.pk kholein aur News page par jayein.",
      "Sindh School Education Scholarship Program 2026-27 ka “Apply Now” link kholein.",
      "Application form bhar dein jaisa woh poochta hai.",
      "Scholarship ke sawalat ke liye scholarship@sef.org.pk par email karein.",
    ],
    inputs: [
      "Application details as the apply form asks (the form was not reachable at audit time, so the exact fields are not listed here)",
    ],
    warnings: [
      "The apply page returned a hosting error page when checked on 10 December 2026. If it does not open, do not use a third-party “SEF apply” site — use the News page on sef.org.pk or email scholarship@sef.org.pk.",
      "A real scholarship never asks for a fee to apply. Never pay anyone for an SEF scholarship form.",
    ],
    faqs: [
      {
        q: "How do I apply for the SEF Sindh scholarship?",
        a: "Through the “Apply Now” link for the Sindh School Education Scholarship Program 2026-27 on SEF's News page at sef.org.pk.",
      },
      {
        q: "Which academic year is the SEF scholarship for?",
        a: "Academic year 2026-27.",
      },
      {
        q: "The SEF apply page is not opening — what do I do?",
        a: "It returned a hosting error page when checked on 10 December 2026. Use the News page on sef.org.pk or email scholarship@sef.org.pk — do not use a third-party apply site.",
      },
      {
        q: "Where do I send questions about the SEF scholarship?",
        a: "Email scholarship@sef.org.pk.",
      },
      {
        q: "Does the SEF scholarship cost anything to apply for?",
        a: "No — a real scholarship never asks for a fee to apply. Never pay anyone for an SEF scholarship form.",
      },
    ],
    related: [
      "sindh-youth-card",
      "sessi-benazir-mazdoor-card",
      "sbte-karachi-result",
    ],
    keywords: "SEF Sindh scholarship SSESP apply Sindh Education Foundation",
    evidence: `${EVIDENCE}, S3 SEF Scholarship row`,
    diagram: "scholarship-sef",
  },
  {
    slug: "sindh-zakat-guzara-allowance",
    path: "/institution/sindh-zakat-guzara-allowance/",
    portal: "sindh",
    name: "Sindh Zakat — Guzara Allowance",
    shortName: "Guzara Allowance",
    dept: "Auqaf, Religious Affairs, Zakat & Ushr Department, Sindh",
    category: "municipal",
    mode: "B",
    officialUrl: "https://arazud.sindh.gov.pk",
    officialLabel: "arazud.sindh.gov.pk",
    isNew: true,
    isGuideOnly: true,
    blurb:
      "Guzara Allowance of Rs 1,000 a month — how to apply through your Local Zakat & Ushr Committee in Sindh.",
    title: "Sindh Guzara Allowance Rs 1,000/Month — How to Apply",
    description:
      "Sindh Guzara Allowance: Rs 1,000 a month, paid Rs 6,000 every six months, via your Local Zakat & Ushr Committee — CNIC copy and istehqaq certificate.",
    intro: [
      "The Guzara Allowance is paid by the Auqaf, Religious Affairs, Zakat & Ushr Department, Sindh, through your Local Zakat & Ushr Committee. It is Rs 1,000 a month, paid as Rs 6,000 every six months. The department also pays a marriage grant of Rs 20,000.",
      "There is no online form and no SMS code for the Guzara Allowance — two independent guides agree on this. You apply in person with a written application, a copy of your CNIC and an istehqaq certificate. The beneficiary list is reviewed every year from 1 July to 15 August.",
      "The Guzara Allowance is Sindh's Zakat-funded support for people whose monthly means do not cover basic subsistence, administered by the Auqaf, Religious Affairs, Zakat & Ushr Department through Local Zakat & Ushr Committees. It pays Rs 1,000 a month, delivered as Rs 6,000 every six months. That six-monthly rhythm is worth planning around: the support arrives as a lump sum twice a year rather than as a monthly payment, and households budgeting on a monthly assumption will misread their own cash flow.",
      "Applying is an in-person, paper-based process, and this page states that plainly because so much else in government has moved online. There is no online form and no SMS code for the Guzara Allowance — two independent guides agree on this — so the route is a written application to your Local Zakat & Ushr Committee with a copy of your CNIC and an istehqaq certificate. The istehqaq certificate, attesting eligibility, is the document applicants most often lack on a first visit, so arranging it before going to the committee saves a wasted journey.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/PK_Thatta_asv2020-02_img01_Shah_Jahan_Mosque.jpg/960px-PK_Thatta_asv2020-02_img01_Shah_Jahan_Mosque.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      alt: "Courtyard of the Shah Jahan Mosque in Thatta, Sindh",
      caption: "The courtyard of the Shah Jahan Mosque in Thatta, Sindh. Photo: A.Savin, FAL, via Wikimedia Commons.",
      width: 900,
      height: 506,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Go to your Local Zakat & Ushr Committee.",
      "Submit a written application with a copy of your CNIC and your istehqaq certificate.",
      "The committee reviews the beneficiary list every year from 1 July to 15 August.",
      "The allowance is Rs 1,000 a month, paid as Rs 6,000 every six months.",
    ],
    stepsUr: [
      "Apni Local Zakat & Ushr Committee ke daftar jayein.",
      "Tehreeri darkhwast, CNIC ki copy aur istehqaq certificate jama karwayein.",
      "Committee har saal 1 July se 15 August tak mustahiqeen ki list ka jaiza leti hai.",
      "Allowance Rs 1,000 mahana hai, jo har chhe mahine mein Rs 6,000 ki soorat mein milta hai.",
    ],
    inputs: [
      "Written application",
      "Copy of your CNIC",
      "Istehqaq certificate",
    ],
    warnings: [
      "There is no online form and no SMS code for the Guzara Allowance. Anyone asking for money, an SMS code or your CNIC by phone for this allowance is not official.",
      "The allowance is applied for through your Local Zakat & Ushr Committee only — not through any website.",
    ],
    faqs: [
      {
        q: "How much is the Sindh Guzara Allowance?",
        a: "Rs 1,000 a month, paid as Rs 6,000 every six months.",
      },
      {
        q: "How do I apply for the Guzara Allowance?",
        a: "In person at your Local Zakat & Ushr Committee, with a written application, a copy of your CNIC and an istehqaq certificate.",
      },
      {
        q: "Can I apply for the Guzara Allowance online or by SMS?",
        a: "No — there is no online form and no SMS code. The application is in person at your Local Zakat & Ushr Committee.",
      },
      {
        q: "When is the beneficiary list reviewed?",
        a: "Every year from 1 July to 15 August.",
      },
      {
        q: "Does the Zakat department pay a marriage grant too?",
        a: "Yes — a marriage grant of Rs 20,000 is paid through the same department.",
      },
    ],
    related: [
      "sindh-worker-welfare-card",
      "sessi-benazir-mazdoor-card",
      "sindh-youth-card",
    ],
    keywords: "Sindh Guzara Allowance Zakat Ushr istehqaq Local Zakat Committee",
    evidence: `${EVIDENCE}, S4 Sindh Zakat Guzara Allowance row`,
  },
  {
    slug: "benazir-hari-card-sindh",
    path: "/institution/benazir-hari-card-sindh/",
    portal: "sindh",
    name: "Benazir Hari Card — Sindh Agriculture",
    shortName: "Benazir Hari Card",
    dept: "Agriculture Department, Government of Sindh",
    category: "municipal",
    mode: "B",
    officialUrl: "https://benazirharicard.gos.pk",
    officialLabel: "benazirharicard.gos.pk",
    isNew: true,
    blurb:
      "Benazir Hari Card for Sindh growers — subsidies, interest-free loans, bank accounts and ATM cards.",
    title: "Benazir Hari Card Sindh — Registration & Benefits",
    description:
      "Benazir Hari Card Sindh: subsidies on seeds and fertiliser, interest-free loans and ATM cards for growers — register on benazirharicard.gos.pk.",
    intro: [
      "The Benazir Hari Card is the Sindh Agriculture Department's card for growers. It brings subsidies on seeds and fertilisers, interest-free loans, bank accounts, ATM cards and biometric ID, with beneficiary verification — the goal is 1.4 million farmers registered. The online registration portal is reported as live.",
      "Registration is reported at cms.benazirharicard.gos.pk, and Sindh Bank logins for the scheme are at gosagri.sindhbank.com.pk. The first phase covers growers with 1 to 25 acres.",
      "For a Sindh grower, the Benazir Hari Card is best understood as a single identity for support that previously arrived through separate doors. Subsidies on seeds and fertilisers, interest-free loans, a bank account, an ATM card and biometric ID are bundled into one registration, with beneficiary verification behind it. That bundling is the point: once a grower is verified in the system, each form of assistance can recognise the same person instead of demanding fresh proof at every counter. The stated goal of 1.4 million farmers registered shows the scale the Agriculture Department is aiming at across the province.",
      "Eligibility in the first phase is drawn around landholding: growers with 1 to 25 acres. That boundary matters for expectations in a village where neighbours compare experiences — a grower inside the band belongs in the first phase, while a larger holding falls outside it for now. Registration is reported at cms.benazirharicard.gos.pk through the main portal at benazirharicard.gos.pk, with Sindh Bank logins for the scheme at gosagri.sindhbank.com.pk, and the online registration portal is reported as live. Biometric verification is part of the process, tying the card to the grower's own identity rather than to whoever filled in the form.",
      "Because the card carries money-linked benefits, it also attracts imitation. Registration belongs only on benazirharicard.gos.pk, and anyone offering a Hari Card for a fee, or through a different website, is not official — a genuine registration does not need a paid middleman. Growers should keep their CNIC details to the official portal, complete the biometric step themselves, and treat the issued card, bank account and ATM card as personal documents. For a small grower in the 1 to 25 acre band, that careful registration is the gateway to the subsidies and interest-free credit the scheme promises.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/A_farmers_lady_in_the_ploughing_field.jpg/960px-A_farmers_lady_in_the_ploughing_field.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      alt: "A woman farmer ploughing a field in Sindh",
      caption: "A farmer ploughing a field in agricultural Sindh. Photo: Baharwassan, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 600,
      variant: "card",
      after: 2,
    },
    stepsEn: [
      "Open the Benazir Hari Card portal at benazirharicard.gos.pk.",
      "Register with your grower details — the first phase covers 1 to 25 acres.",
      "Complete the biometric verification as the portal asks.",
      "Your card, bank account and ATM card are issued after verification.",
    ],
    stepsUr: [
      "Benazir Hari Card portal benazirharicard.gos.pk kholein.",
      "Apni kashtkar ki tafseel se register karein — pehla marhala 1 se 25 acre tak hai.",
      "Portal ki hidayat ke mutabiq biometric verification mukammal karein.",
      "Verification ke baad aapka card, bank account aur ATM card jari ho ga.",
    ],
    inputs: [
      "Grower details",
      "CNIC",
      "Land of 1 to 25 acres (first phase)",
    ],
    warnings: [
      "Only register on benazirharicard.gos.pk. Anyone offering a Hari Card for a fee, or from a different website, is not official.",
      "Registration is for growers — the first phase covers 1 to 25 acres.",
    ],
    faqs: [
      {
        q: "What is the Benazir Hari Card?",
        a: "The Sindh Agriculture Department's card for growers — subsidies on seeds and fertilisers, interest-free loans, bank accounts, ATM cards and biometric ID.",
      },
      {
        q: "How do I register for the Benazir Hari Card?",
        a: "On benazirharicard.gos.pk, with your grower details and biometric verification.",
      },
      {
        q: "Who can register in the first phase?",
        a: "Growers with 1 to 25 acres.",
      },
      {
        q: "How many farmers is the scheme meant to cover?",
        a: "The goal is 1.4 million farmers registered.",
      },
      {
        q: "Does Benazir Hari Card registration cost anything?",
        a: "No — register only on the official portal and never pay anyone for a Hari Card.",
      },
    ],
    related: [
      "sindh-youth-card",
      "sphf-sindh-housing-status",
      "sindh-worker-welfare-card",
    ],
    keywords: "Benazir Hari Card Sindh agriculture grower subsidy interest-free loan",
    evidence: `${EVIDENCE}, S5 Benazir Hari Card row`,
    diagram: "cnic-card",
  },
  {
    slug: "sphf-sindh-housing-status",
    path: "/institution/sphf-sindh-housing-status/",
    portal: "sindh",
    name: "Sindh Peoples Housing — Flood Affectees Status",
    shortName: "SPHF Housing Status",
    dept: "Sindh Peoples Housing for Flood Affectees (SPHF)",
    category: "municipal",
    mode: "B",
    officialUrl: "https://platform.sphf.gos.pk/#/",
    officialLabel: "platform.sphf.gos.pk",
    isNew: true,
    indexVerified: true,
    blurb:
      "Check your SPHF flood-housing beneficiary status — Rs 300,000 grant in construction-linked instalments.",
    title: "SPHF Sindh Housing Beneficiary Status Check",
    description:
      "SPHF Sindh flood-housing status: Rs 300,000 grant per beneficiary in four construction-linked instalments — check on the SPHF beneficiary portal.",
    intro: [
      "Sindh Peoples Housing for Flood Affectees (SPHF) is a Section 42 company set up after the 2022 floods, in which 2 million homes were damaged, to rebuild resilient housing. Each beneficiary gets a grant of Rs 300,000 in four construction-linked instalments (Rs 75,000, then Rs 100,000, and so on). The beneficiary and login portal is cited by guides as platform.sphf.gos.pk.",
      "One caution: no CNIC lookup form was visible on the SPHF homepage when it was fetched, and one guide states that a publicly accessible CNIC lookup form could not be confirmed. The platform address is published here as index-verified — if it does not open for you, start from the SPHF homepage at sphf.gos.pk.",
      "SPHF exists because of a specific disaster and a specific promise. After the 2022 floods, in which 2 million homes were damaged, Sindh Peoples Housing for Flood Affectees was set up as a Section 42 company to rebuild resilient housing for flood-affected families. Resilient is the operative word: the aim is not simply to replace a damaged house but to rebuild in a way that better withstands the next flood, which is why the programme is structured around construction stages rather than a single cash handout.",
      "The money follows that structure. Each beneficiary receives a grant of Rs 300,000 in four construction-linked instalments, beginning with Rs 75,000 and then Rs 100,000, with the sequence tied to building progress. Construction-linked payment protects both sides: the family receives funds as the house rises, and the programme can see each stage completed before the next instalment moves. For a beneficiary, knowing which instalment stage your house has reached is therefore the heart of any status check, because the next payment depends on the stage, not merely on time passing.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Flood_in_Sindh_2022.jpg/960px-Flood_in_Sindh_2022.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      alt: "A village in Qambar Shahdadkot district submerged in the 2022 Sindh floods",
      caption: "Village Umeed Ali Junejo in Qambar Shahdadkot district, submerged during the 2022 floods in Sindh. Photo: Ali Hyder Junejo, CC BY 2.0, via Wikimedia Commons.",
      width: 900,
      height: 506,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "Open the SPHF beneficiary portal at platform.sphf.gos.pk.",
      "Log in with your credentials as the portal asks.",
      "Check your beneficiary status and instalment record.",
      "If the platform does not open, start from the SPHF homepage at sphf.gos.pk.",
    ],
    stepsUr: [
      "SPHF beneficiary portal platform.sphf.gos.pk kholein.",
      "Apni credentials se login karein jaisa portal poochta hai.",
      "Apni beneficiary status aur instalment record check karein.",
      "Agar platform na khule to SPHF homepage sphf.gos.pk se shuru karein.",
    ],
    inputs: [
      "CNIC or login credentials (per guides)",
    ],
    warnings: [
      "No CNIC lookup form was visible on the SPHF homepage — do not trust a third-party site that claims to check your SPHF status by CNIC.",
      "Only use platform.sphf.gos.pk or sphf.gos.pk. Never pay anyone to check your SPHF status for you.",
    ],
    faqs: [
      {
        q: "How much is the SPHF housing grant?",
        a: "Rs 300,000 per beneficiary, paid in four construction-linked instalments (Rs 75,000, then Rs 100,000, and so on).",
      },
      {
        q: "Where do I check my SPHF beneficiary status?",
        a: "On the SPHF beneficiary portal at platform.sphf.gos.pk, with your login credentials.",
      },
      {
        q: "Can I check SPHF status by CNIC on the homepage?",
        a: "No CNIC lookup form was visible on the SPHF homepage — the status check is on the beneficiary portal.",
      },
      {
        q: "What is SPHF?",
        a: "Sindh Peoples Housing for Flood Affectees — a Section 42 company rebuilding resilient housing after the 2022 floods, in which 2 million homes were damaged.",
      },
      {
        q: "The SPHF platform does not open — what do I do?",
        a: "Start from the SPHF homepage at sphf.gos.pk. Do not use a third-party site that claims to check your SPHF status.",
      },
    ],
    related: [
      "benazir-hari-card-sindh",
      "sindh-youth-card",
      "kda-karachi-complaint",
    ],
    keywords: "SPHF Sindh housing flood affectees beneficiary status grant",
    evidence: `${EVIDENCE}, S6 SPHF row`,
  },
  {
    slug: "srb-sindh-sales-tax-efiling",
    path: "/institution/srb-sindh-sales-tax-efiling/",
    portal: "sindh",
    name: "Sindh Revenue Board — Sales Tax e-Filing",
    shortName: "SRB e-Filing",
    dept: "Sindh Revenue Board",
    category: "tax",
    mode: "B",
    officialUrl: "https://e.srb.gos.pk/",
    officialLabel: "e.srb.gos.pk",
    isNew: true,
    blurb:
      "File your Sindh sales tax return (SST-03) and generate a PSID on the SRB e-filing portal.",
    title: "SRB Sindh Sales Tax e-Filing & PSID — MyBillPak",
    description:
      "SRB Sindh sales tax e-filing: file SST-03 monthly returns and generate a PSID on e.srb.gos.pk — pay by the 15th, file by the 18th.",
    intro: [
      "The Sindh Revenue Board's e-filing portal at e.srb.gos.pk is where Sindh sales tax on services is filed. You file the SST-03 monthly return and generate a PSID to pay. The rule is: pay by the 15th of the month and file by the 18th — the late fee is Rs 100 per day.",
      "A PSID can be generated without logging in, using your NTN, FTN or SNTN — the SRB guide notes dummy NTNs 9999997-8 and 9999995-1 for no-login PSID generation. Agricultural Income Tax has its own portal at aitapp.srb.gos.pk, and the SRB homepage is at srb.gos.pk.",
      "Sindh sales tax on services runs on a monthly rhythm, and the SRB e-filing portal at e.srb.gos.pk is where that rhythm is kept. A registered business files the SST-03 return for the month and generates a PSID to pay the tax due. The calendar has two dates that structure the whole cycle: pay by the 15th and file by the 18th. Treating those as separate deadlines, rather than one, is the habit that keeps a filer compliant, because payment and filing are distinct acts in the system and finishing one does not automatically complete the other.",
      "The cost of slipping is explicit: a late fee of Rs 100 per day. That figure turns procrastination into arithmetic, and it is why experienced filers generate the PSID early in the month instead of on the deadline evening, when a portal slowdown or a banking delay can push payment past the 15th. A PSID can be generated without logging in, using your NTN, FTN or SNTN, and the SRB guide notes dummy NTNs 9999997-8 and 9999995-1 for no-login PSID generation — a detail worth knowing when the person paying is not the person who holds the portal login.",
      "Two neighbouring addresses complete the map. The SRB homepage sits at srb.gos.pk, while e-filing itself lives at e.srb.gos.pk, so bookmarking the e-filing address saves a step every month. Agricultural Income Tax is separate again, on its own portal at aitapp.srb.gos.pk, and filing it through the sales-tax portal, or the reverse, helps nobody. Keep the three addresses distinct, keep the 15th and 18th marked, and the monthly SST-03 cycle becomes routine rather than a recurring emergency.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Habib_Bank_Plaza%2C_Karachi.jpg/960px-Habib_Bank_Plaza%2C_Karachi.jpg",
      alt: "Habib Bank Plaza in Karachi",
      caption: "Habib Bank Plaza in Karachi, in the city's financial district. Photo: Furqanlw, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 600,
      variant: "inset",
      after: 1,
    },
    stepsEn: [
      "Open the SRB e-filing portal at e.srb.gos.pk.",
      "Log in with your NTN, FTN or SNTN — or generate a PSID without logging in.",
      "File your SST-03 monthly return.",
      "Pay by the 15th and file by the 18th to avoid the Rs 100 per day late fee.",
    ],
    stepsUr: [
      "SRB e-filing portal e.srb.gos.pk kholein.",
      "Apne NTN, FTN ya SNTN se login karein — ya baghair login ke PSID generate karein.",
      "Apna SST-03 monthly return file karein.",
      "Rs 100 rozana late fee se bachne ke liye 15 tareekh tak payment aur 18 tareekh tak filing karein.",
    ],
    inputs: [
      "NTN, FTN or SNTN",
      "SST-03 return details",
    ],
    warnings: [
      "Pay by the 15th and file by the 18th — the late fee is Rs 100 per day.",
      "Only use e.srb.gos.pk for e-filing. Agricultural Income Tax is filed separately at aitapp.srb.gos.pk.",
    ],
    faqs: [
      {
        q: "How do I file a Sindh sales tax return?",
        a: "On the SRB e-filing portal at e.srb.gos.pk: log in with your NTN, FTN or SNTN and file the SST-03 monthly return.",
      },
      {
        q: "Can I generate a PSID without logging in?",
        a: "Yes — the SRB guide notes no-login PSID generation with your NTN, FTN or SNTN.",
      },
      {
        q: "What are the SRB payment and filing deadlines?",
        a: "Pay by the 15th of the month and file by the 18th. The late fee is Rs 100 per day.",
      },
      {
        q: "Where do I file Agricultural Income Tax in Sindh?",
        a: "On the separate portal at aitapp.srb.gos.pk.",
      },
      {
        q: "What is the SRB homepage?",
        a: "srb.gos.pk — the e-filing portal itself is at e.srb.gos.pk.",
      },
    ],
    related: [
      "sindh-e-payments",
      "kda-karachi-complaint",
      "sindh-zameen-land-record",
    ],
    keywords: "SRB Sindh sales tax e-filing SST-03 PSID NTN",
    evidence: `${EVIDENCE}, S7 SRB e-Filing row`,
    diagram: "tax-sst03",
  },
  {
    slug: "kda-karachi-complaint",
    path: "/institution/kda-karachi-complaint/",
    portal: "sindh",
    name: "Karachi Development Authority — Complaint",
    shortName: "KDA Complaint",
    dept: "Karachi Development Authority",
    category: "land",
    mode: "B",
    officialUrl: "https://cc.kda.gos.pk",
    officialLabel: "cc.kda.gos.pk",
    isNew: true,
    blurb:
      "File a complaint with the Karachi Development Authority online with your CNIC and mobile number.",
    title: "KDA Karachi Complaint Portal — File Online",
    description:
      "KDA Karachi complaint portal: file a complaint online with CNIC and mobile and get a tracking number — cc.kda.gos.pk.",
    intro: [
      "The Karachi Development Authority (KDA) runs an online complaint portal at cc.kda.gos.pk. You file a complaint with your CNIC and mobile number and get a tracking number. Land forms are also downloadable from the KDA website at kda.gos.pk.",
      "One limit to know: there is no self-service allotment lookup — a guide verified this on 6 July 2026. One guide also notes the complaint subdomain is sometimes down; if it does not open, retry later or use kda.gos.pk.",
      "Karachi residents usually meet the Karachi Development Authority at a frustrating moment: a land matter that needs an answer, a file that is not moving, or a problem in a scheme area that nobody seems to own. The online complaint portal at cc.kda.gos.pk gives that frustration a formal channel. Filing with your CNIC and mobile number creates a recorded complaint and returns a tracking number, which turns a verbal grievance into something you can quote, follow up and escalate with a reference instead of starting the story again at every counter.",
      "Preparing the complaint well is worth a few minutes before you submit. Write down what happened, where the property or issue sits, and what outcome you are asking for, in plain order, because the officer reading it sees only what you type. Keep the mobile number you enter active, since that is the number tied to the complaint, and save the tracking number somewhere safer than a screenshot buried in a gallery — a note with the date of filing makes later follow-ups far easier. Land forms, separately, are downloadable from kda.gos.pk, so a form download does not need a complaint at all.",
      "Know the portal's limits before you rely on it. There is no self-service allotment lookup, a point a guide verified on 6 July 2026, so anyone claiming to display your KDA allotment online, or charging to reveal it, is not describing a real KDA service. The complaint subdomain is also sometimes down, according to one guide; if cc.kda.gos.pk does not open, retrying later or starting from kda.gos.pk is the sensible response rather than turning to an unofficial intermediary. A tracked complaint on the official portal, followed up with its number, remains the strongest route available to a Karachi resident dealing with the authority.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Clifton_Beach%2C_Karachi_-_Pakistan.jpg/960px-Clifton_Beach%2C_Karachi_-_Pakistan.jpg",
      alt: "Under-construction high-rises at Clifton Beach, Karachi",
      caption: "Under-construction high-rises at Clifton Beach, Karachi. Photo: Nomi887, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 454,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "Open the KDA complaint portal at cc.kda.gos.pk.",
      "Enter your CNIC and mobile number.",
      "Describe your complaint and submit it.",
      "Note the tracking number to follow up on your complaint.",
    ],
    stepsUr: [
      "KDA complaint portal cc.kda.gos.pk kholein.",
      "Apna CNIC aur mobile number darj karein.",
      "Apni shikayat likh kar submit karein.",
      "Shikayat ki peervi ke liye tracking number note kar lein.",
    ],
    inputs: [
      "CNIC",
      "Mobile number",
      "Complaint details",
    ],
    warnings: [
      "There is no self-service allotment lookup on the KDA portal — do not trust any site that claims to show your KDA allotment online.",
      "The complaint subdomain is sometimes down. If cc.kda.gos.pk does not open, retry later or use kda.gos.pk.",
    ],
    faqs: [
      {
        q: "How do I file a complaint with KDA?",
        a: "On the complaint portal at cc.kda.gos.pk, with your CNIC and mobile number — you get a tracking number.",
      },
      {
        q: "Can I check my KDA allotment online?",
        a: "No — there is no self-service allotment lookup. The portal takes complaints and offers downloadable land forms.",
      },
      {
        q: "What do I need to file a KDA complaint?",
        a: "Your CNIC, your mobile number and the details of your complaint.",
      },
      {
        q: "The KDA complaint portal is not opening — what do I do?",
        a: "The subdomain is sometimes down. Retry later, or use the KDA website at kda.gos.pk.",
      },
      {
        q: "Where do I get KDA land forms?",
        a: "They are downloadable from the KDA website at kda.gos.pk.",
      },
    ],
    related: [
      "sindh-zameen-land-record",
      "e-stamping-sindh",
      "sphf-sindh-housing-status",
    ],
    keywords: "KDA Karachi complaint portal allotment land forms tracking",
    evidence: `${EVIDENCE}, S8 KDA Complaint row`,
    diagram: "cnic-card",
  },
  {
    slug: "sindh-worker-welfare-card",
    path: "/institution/sindh-worker-welfare-card/",
    portal: "sindh",
    name: "Sindh Worker Welfare Card (WWCS)",
    shortName: "Worker Welfare Card",
    dept: "Sindh Workers Welfare Board",
    category: "municipal",
    mode: "B",
    officialUrl: "https://wwbs.gos.pk/wwcs",
    officialLabel: "wwbs.gos.pk",
    isNew: true,
    indexVerified: true,
    blurb:
      "Register for the Sindh digital Worker Welfare Card — cashless health insurance and grants for industrial workers.",
    title: "Sindh Worker Welfare Card (WWCS) — Register Online",
    description:
      "Sindh Worker Welfare Card: digital card for EOBI/SESSI-registered industrial workers — register online with CNIC and establishment details.",
    intro: [
      "The Sindh Workers Welfare Card (WWCS) is a digital card for about 3.4 million registered industrial workers who are EOBI or SESSI registered and aged 20 or above. It brings cashless accidental health insurance of up to Rs 700,000 a year at 250+ hospitals, plus death and marriage grants and scholarships. Registration is online with your CNIC and establishment details, verified through NADRA and EOBI.",
      "One caution: most guides cite wwbs.gos.pk/wwcs, but one guide (checked 21 October 2026) found it “page not found” and advises starting from wwbs.gos.pk. The /wwcs address is published here as index-verified — if it does not open, start from wwbs.gos.pk.",
      "The Sindh Worker Welfare Card is aimed at the province's industrial workforce at real scale: about 3.4 million registered industrial workers who are EOBI or SESSI registered and aged 20 or above. That eligibility frame is worth reading carefully. The card builds on existing registration rather than replacing it, so a worker already inside the EOBI or SESSI system is the person this digital card is designed for, and the age floor of 20 draws the lower boundary of the covered group.",
      "Its headline protection is cashless accidental health insurance of up to Rs 700,000 a year at 250+ hospitals, alongside death and marriage grants and scholarships. Cashless treatment after an accident is the benefit a family feels most directly, because it removes the deposit-and-reimbursement scramble at the hospital desk. Registration is online with your CNIC and establishment details, verified through NADRA and EOBI, which again ties the card to a verified identity and a real workplace rather than to a form anyone could submit.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/SITE_Karachi.jpg/960px-SITE_Karachi.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      alt: "Sindh Industrial and Trading Estate area in Karachi",
      caption: "The Sindh Industrial & Trading Estate (SITE) area in Karachi. Photo: Crosji, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 600,
      variant: "card",
      after: 1,
    },
    stepsEn: [
      "Start from the Sindh Workers Welfare Board site at wwbs.gos.pk.",
      "Open the Worker Welfare Card System (WWCS) at wwbs.gos.pk/wwcs.",
      "Register online with your CNIC and establishment details.",
      "Your registration is verified through NADRA and EOBI.",
    ],
    stepsUr: [
      "Sindh Workers Welfare Board ki website wwbs.gos.pk se shuru karein.",
      "Worker Welfare Card System (WWCS) wwbs.gos.pk/wwcs kholein.",
      "Apne CNIC aur establishment ki tafseel se online register karein.",
      "Aapki registration NADRA aur EOBI se verify ki jaye gi.",
    ],
    inputs: [
      "CNIC",
      "Establishment details",
    ],
    warnings: [
      "If wwbs.gos.pk/wwcs does not open, start from wwbs.gos.pk — one guide found the /wwcs address returning “page not found”.",
      "The card is for EOBI or SESSI registered industrial workers aged 20 or above. Never pay anyone to register you for the card.",
    ],
    faqs: [
      {
        q: "Who can get the Sindh Worker Welfare Card?",
        a: "Registered industrial workers who are EOBI or SESSI registered and aged 20 or above — about 3.4 million workers.",
      },
      {
        q: "How do I register for the Worker Welfare Card?",
        a: "Online at wwbs.gos.pk/wwcs, with your CNIC and establishment details, verified through NADRA and EOBI.",
      },
      {
        q: "What does the Worker Welfare Card cover?",
        a: "Cashless accidental health insurance of up to Rs 700,000 a year at 250+ hospitals, plus death and marriage grants and scholarships.",
      },
      {
        q: "The /wwcs page does not open — what do I do?",
        a: "Start from wwbs.gos.pk — one guide found the /wwcs address returning “page not found” and advises starting from the board's homepage.",
      },
      {
        q: "Does the card cost anything?",
        a: "No — register only on the official portal and never pay anyone for the card.",
      },
    ],
    related: [
      "sessi-benazir-mazdoor-card",
      "sindh-zakat-guzara-allowance",
      "sindh-youth-card",
    ],
    keywords: "Sindh Worker Welfare Card WWCS EOBI SESSI industrial worker",
    evidence: `${EVIDENCE}, S9 Sindh Worker Welfare Card row`,
    diagram: "cnic-card",
  },
  {
    slug: "sessi-benazir-mazdoor-card",
    path: "/institution/sessi-benazir-mazdoor-card/",
    portal: "sindh",
    name: "SESSI — Benazir Mazdoor Card",
    shortName: "Benazir Mazdoor Card",
    dept: "Sindh Employees' Social Security Institution (SESSI)",
    category: "municipal",
    mode: "B",
    officialUrl: "https://sessi.gov.pk",
    officialLabel: "sessi.gov.pk",
    isNew: true,
    isGuideOnly: true,
    blurb:
      "Benazir Mazdoor Card for Sindh workers — employer-registered through EHRMIS, with nine cash benefits.",
    title: "SESSI Benazir Mazdoor Card — How Workers Get It",
    description:
      "SESSI Benazir Mazdoor Card: employer-registered via EHRMIS with NADRA biometrics at a SESSI field office — card in about 14 working days.",
    intro: [
      "The Benazir Mazdoor Card is employer-led — there is no public worker self-registration form. Your employer registers the business through the Sindh Business Registration Portal, then registers you as a worker through EHRMIS (the employer portal at ehrmis.sessi.gov.pk/employer_login). You then give NADRA biometrics at a SESSI field office — this has been the process since January 2022 — and the card arrives in about 14 working days.",
      "The card carries nine cash benefits: sickness, injury, death grant, iddat, maternity, disablement gratuity and pension, survivors' pension, and ex-gratia. Business registration itself is at business.sindh.gov.pk.",
      "The Benazir Mazdoor Card reaches a worker through the workplace, not through a personal application, and understanding that single fact prevents most confusion around it. There is no public worker self-registration form. Instead the employer registers the business through the Sindh Business Registration Portal at business.sindh.gov.pk, then registers each worker through EHRMIS, the employer portal at ehrmis.sessi.gov.pk/employer_login. A worker asking where to apply online is therefore asking the wrong question; the right question is whether the employer has completed those two registrations.",
      "The worker's own part comes after the employer's: giving NADRA biometrics at a SESSI field office, which has been the process since January 2022. Biometrics tie the card to the worker's verified identity, so the card that arrives in about 14 working days belongs to that person rather than to a payroll entry. If weeks pass without a card, the chain to check runs backwards — biometrics given, worker registered on EHRMIS, business registered on the Sindh Business Registration Portal — and the break is usually at one of those three links.",
    ],
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/b/b0/Port_Of_Karachi_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
      alt: "Port of Karachi",
      caption: "The Port of Karachi. Photo: imzeeshankhan, CC BY-SA 3.0, via Wikimedia Commons.",
      width: 900,
      height: 675,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "Your employer registers the business on the Sindh Business Registration Portal at business.sindh.gov.pk.",
      "Your employer registers you as a worker through EHRMIS at ehrmis.sessi.gov.pk/employer_login.",
      "You give NADRA biometrics at a SESSI field office.",
      "The Benazir Mazdoor Card arrives in about 14 working days.",
    ],
    stepsUr: [
      "Aapka employer business Sindh Business Registration Portal business.sindh.gov.pk par register karein.",
      "Employer aapko EHRMIS ehrmis.sessi.gov.pk/employer_login par worker ke tor par register karein.",
      "Aap SESSI field office mein NADRA biometrics dein.",
      "Benazir Mazdoor Card taqreeban 14 working days mein mil jaye ga.",
    ],
    inputs: [
      "Employer business registration (Sindh Business Registration Portal)",
      "Worker registration by the employer (EHRMIS)",
      "Worker CNIC and NADRA biometrics at the SESSI field office",
    ],
    warnings: [
      "There is no public worker self-registration form — workers cannot apply for the card themselves online. The card comes through your employer.",
      "Never pay anyone who claims to issue a Benazir Mazdoor Card directly to a worker.",
    ],
    faqs: [
      {
        q: "How does a worker get the Benazir Mazdoor Card?",
        a: "Through the employer: the employer registers the business, then the worker on EHRMIS, and the worker gives NADRA biometrics at a SESSI field office. The card arrives in about 14 working days.",
      },
      {
        q: "Can a worker apply for the card online themselves?",
        a: "No — there is no public worker self-registration form. Registration is employer-led.",
      },
      {
        q: "What benefits does the Benazir Mazdoor Card carry?",
        a: "Nine cash benefits: sickness, injury, death grant, iddat, maternity, disablement gratuity and pension, survivors' pension, and ex-gratia.",
      },
      {
        q: "How long does the card take?",
        a: "About 14 working days after the employer registers the worker and biometrics are given.",
      },
      {
        q: "Where does the employer register?",
        a: "The business on the Sindh Business Registration Portal (business.sindh.gov.pk) and the worker on EHRMIS (ehrmis.sessi.gov.pk/employer_login).",
      },
    ],
    related: [
      "sindh-worker-welfare-card",
      "sindh-zakat-guzara-allowance",
      "spsc-jobs",
    ],
    keywords: "SESSI Benazir Mazdoor Card EHRMIS employer registration worker benefits",
    evidence: `${EVIDENCE}, S10 SESSI Benazir Mazdoor Card row`,
  },
  {
    slug: "sindh-youth-card",
    path: "/institution/sindh-youth-card/",
    portal: "sindh",
    name: "Sindh Youth Card",
    shortName: "Sindh Youth Card",
    dept: "Government of Sindh (Sindh Youth Card Programme)",
    category: "municipal",
    mode: "B",
    officialUrl: "https://sindhyouthcard.gos.pk",
    officialLabel: "sindhyouthcard.gos.pk",
    isNew: true,
    blurb:
      "Sindh Youth Card for ages 15–29 — portal and app via QR, NADRA biometric verification, Phase 1 in 30 districts.",
    title: "Sindh Youth Card — Apply Online (Age 15–29)",
    description:
      "Sindh Youth Card: launched 23 Nov 2026 for ages 15–29 with Sindh domicile — portal and app via QR, NADRA biometric, Phase 1 in 30 districts.",
    intro: [
      "The Sindh Youth Card was launched on 23 November 2026 at CM House, Karachi. It is for young people aged 15 to 29 with a Sindh domicile — Phase 1 covers 100,000 cards across 30 districts. You apply through the portal and app (via QR code) with NADRA BVS biometric verification. The card is issued with Zindigi by JS Bank.",
      "One thing to be clear about: the youth loan linked to the card is PROPOSED only. Figures of Rs 10,000 to Rs 500,000, at 0% effective or interest-subsidised rates over 6 to 36 months, have been reported — but there is no separate loan form or portal yet, and no final amount, form or deadline has been announced. Do not treat the loan as open.",
      "The Sindh Youth Card speaks to a specific generation: young people aged 15 to 29 holding a Sindh domicile. Launched on 23 November 2026 at CM House, Karachi, the programme's Phase 1 covers 100,000 cards across 30 districts, which makes it a phased rollout rather than an open-to-everyone scheme on day one. That phasing matters for expectations — being in the age band with a Sindh domicile puts you in the eligible group, while the district-by-district first phase decides how quickly cards reach each area. The card is issued with Zindigi by JS Bank, giving it a banking backbone from the start.",
      "Applying runs through the portal at sindhyouthcard.gos.pk and the app reached by QR code, with NADRA BVS biometric verification confirming that the applicant is who the CNIC says. Biometrics are the anti-imitation core of the design: a card tied to a verified identity cannot be quietly collected by someone else, and registration details should therefore only ever be entered on the official portal or app. Keep your CNIC and domicile details ready before starting, and complete the biometric step yourself rather than handing documents to an intermediary who offers to register on your behalf.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Frere_hall_karachi_3.jpg/960px-Frere_hall_karachi_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      alt: "Frere Hall in Karachi",
      caption: "Frere Hall in Karachi. Photo: Aliubair, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 600,
      variant: "inset",
      after: 1,
    },
    stepsEn: [
      "Open the Sindh Youth Card portal at sindhyouthcard.gos.pk, or scan the QR code for the app.",
      "Register with your CNIC and Sindh domicile details.",
      "Complete NADRA biometric verification.",
      "Your Youth Card is issued after verification.",
    ],
    stepsUr: [
      "Sindh Youth Card portal sindhyouthcard.gos.pk kholein ya app ke liye QR code scan karein.",
      "Apne CNIC aur Sindh domicile ki tafseel se register karein.",
      "NADRA biometric verification mukammal karein.",
      "Verification ke baad aapka Youth Card jari ho ga.",
    ],
    inputs: [
      "CNIC",
      "Sindh domicile",
      "NADRA biometric verification",
    ],
    warnings: [
      "The youth loan is proposed only — there is no loan form or portal yet. Anyone offering a Sindh Youth Card loan now, or asking for money for it, is not official.",
      "The card is for ages 15 to 29 with a Sindh domicile, in Phase 1 across 30 districts.",
    ],
    faqs: [
      {
        q: "Who can get the Sindh Youth Card?",
        a: "Young people aged 15 to 29 with a Sindh domicile. Phase 1 covers 100,000 cards across 30 districts.",
      },
      {
        q: "How do I apply for the Sindh Youth Card?",
        a: "Through the portal at sindhyouthcard.gos.pk or the app via QR code, with NADRA biometric verification.",
      },
      {
        q: "When was the Sindh Youth Card launched?",
        a: "On 23 November 2026, at CM House, Karachi.",
      },
      {
        q: "Is the Sindh Youth Card loan open yet?",
        a: "No — the loan is proposed only. No separate loan form or portal exists yet, and no final amount, form or deadline has been announced.",
      },
      {
        q: "Which bank issues the Sindh Youth Card?",
        a: "Zindigi by JS Bank.",
      },
    ],
    related: [
      "sef-sindh-scholarship",
      "benazir-hari-card-sindh",
      "sindh-worker-welfare-card",
    ],
    keywords: "Sindh Youth Card apply age 15-29 domicile NADRA biometric Zindigi",
    evidence: `${EVIDENCE}, S11 Sindh Youth Card row`,
    diagram: "cnic-card",
  },
];