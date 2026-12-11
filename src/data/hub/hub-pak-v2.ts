/**
 * Hub data — Pakistan portal, v2 tranche (13 institutions).
 *
 * Source: ~/workspace/mybill-delivery/hub-v2-audit-pak-punjab-2026-12-10.md
 * (PAK table, P1–P13; verified 10 Dec 2026). Every URL, step, input,
 * fee, helpline and warning below comes from that file's rows.
 * Nothing was added from assumption. Omitted per the verify-first rule:
 * the PMYB&ALS single-source Tier 5 claim (omitted entirely), and the
 * Pakistan Bait-ul-Mal amounts (conflicting across sources — flagged
 * in a warning instead). NOT built: Kamyab Pakistan Programme and
 * NAPHDA (no verified live portal / winding up — see the audit §2).
 *
 * This file only exports the institution array. The parent agent wires
 * it into the portal records and search index.
 * Content+photo tranche 2026-12-11: every record's intro expanded
 * (facts only from the record + audit report) and a verified
 * Wikimedia Commons photo added (credited in its caption). Report:
 * ~/workspace/mybill-delivery/thin-2026-12-11/hub-pak.md
 */

import type { HubInstitution } from "./hubTypes";

const EVIDENCE = "hub-v2-audit-pak-punjab-2026-12-10.md, PAK table";

export const V2_INSTITUTIONS: HubInstitution[] = [
  {
    slug: "pm-youth-business-loan",
    path: "/institution/pm-youth-business-loan/",
    portal: "pak",
    name: "PM Youth Business & Agriculture Loan Scheme (PMYB&ALS)",
    shortName: "PM Youth Business Loan",
    dept: "Prime Minister's Youth Programme (PMYP)",
    category: "municipal",
    mode: "B",
    officialUrl: "https://pmyp.gov.pk",
    officialLabel: "pmyp.gov.pk",
    isNew: true,
    blurb:
      "Apply online for the PM Youth Business & Agriculture Loan — up to Rs 25 million in four tiers — and track your application on the Digital Youth Hub.",
    title: "PM Youth Business & Agriculture Loan — MyBillPak",
    description:
      "PM Youth Business & Agriculture Loan (PMYB&ALS): apply online via the Digital Youth Hub at pmyp.gov.pk — tiers up to Rs 25m, age 21–45, free with no agent.",
    intro: [
      "The Prime Minister's Youth Business & Agriculture Loan Scheme (PMYB&ALS) gives young Pakistanis business and agriculture loans through partner banks, applied for online only. The old loan portal at pmybals.pmyp.gov.pk now directs applicants to apply through the Digital Youth Hub at pmyp.gov.pk, and applications can be tracked at pmyp.gov.pk/static/TrackApplication.",
      "The scheme has four tiers: Tier 1 up to Rs 0.5 million at 0% markup, Tier 2 up to Rs 1.5 million at 5%, Tier 3 up to Rs 7.5 million at 7%, and Tier 4 up to Rs 25 million at 8%, approved by the ECC on 4 November 2026. Applicants must be aged 21 to 45 (18 and above for IT and e-commerce businesses). Applying is free — no agent or fee is needed, and anyone asking for payment to apply is not genuine.",
      "You apply with your CNIC and its NADRA-verified issue date, a business plan and a bank of your choice. Applying is free — no agent or fee is needed, and anyone asking for payment to apply is not genuine.",
      "Young founders and farmers search PMYB&ALS with a business idea and a financing gap — stock, equipment, farm inputs or first capital for an online store. The tiered structure is the defining feature, so the first decision is which tier your plan genuinely needs and can service.",
      "Business credit sits beside Akhuwat interest-free loans, the Apna Ghar housing loan and BISP 8171 household support on this portal. MyBillPak does not lend or approve — it explains the tiers and links the official hub.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Qissa_Khwani_Bazaar%2C_Peshawar%2C_Pakistan_-_panoramio.jpg/960px-Qissa_Khwani_Bazaar%2C_Peshawar%2C_Pakistan_-_panoramio.jpg",
      alt: "Old bazaar buildings and shops in Qissa Khwani Bazaar, Peshawar",
      caption: "Qissa Khwani Bazaar, Peshawar — small businesses of the kind the loan scheme finances. Photo: franek2, CC BY-SA 3.0, via Wikimedia Commons.",
      width: 900,
      height: 678,
      variant: "card",
      after: 1,
    },
    stepsEn: [
      "Open the Digital Youth Hub at pmyp.gov.pk and go to the PM Youth Business & Agriculture Loan application.",
      "Register or log in with your CNIC and its NADRA-verified issue date.",
      "Fill in your business plan details and choose your preferred bank.",
      "Submit the application and keep the tracking details.",
      "Track your application at pmyp.gov.pk/static/TrackApplication.",
    ],
    stepsUr: [
      "Digital Youth Hub pmyp.gov.pk kholein aur PM Youth Business & Agriculture Loan ki application par jayein.",
      "Apne CNIC aur uski NADRA-verified issue date se register ya log in karein.",
      "Apne business plan ki tafseel darj karein aur pasandida bank muntakhib karein.",
      "Application submit karein aur tracking details mehfooz rakhein.",
      "Apni application pmyp.gov.pk/static/TrackApplication par track karein.",
    ],
    inputs: [
      "CNIC number and its NADRA-verified issue date",
      "Business plan details",
      "Bank of your choice from the partner banks",
      "Age 21–45 (18+ for IT and e-commerce businesses)",
    ],
    warnings: [
      "Applying for the PMYB&ALS loan is free — never pay an agent or anyone who promises approval for a fee.",
      "Apply only through the Digital Youth Hub at pmyp.gov.pk. The old pmybals.pmyp.gov.pk address now redirects applicants there.",
    ],
    faqs: [
      {
        q: "Where do I apply for the PM Youth Business & Agriculture Loan?",
        a: "Online only, through the Digital Youth Hub at pmyp.gov.pk. The old pmybals.pmyp.gov.pk address now tells applicants to visit the Digital Youth Hub.",
      },
      {
        q: "What are the loan tiers?",
        a: "Tier 1 up to Rs 0.5 million at 0% markup, Tier 2 up to Rs 1.5 million at 5%, Tier 3 up to Rs 7.5 million at 7%, and Tier 4 up to Rs 25 million at 8% (approved by the ECC on 4 November 2026).",
      },
      {
        q: "What is the age limit?",
        a: "Applicants must be aged 21 to 45. For IT and e-commerce businesses the minimum age is 18.",
      },
      {
        q: "How do I track my application?",
        a: "At pmyp.gov.pk/static/TrackApplication, using the tracking details issued when you applied.",
      },
      {
        q: "Is there any fee to apply?",
        a: "No. Applying is free and needs no agent. Anyone asking for payment to apply or to guarantee approval is not genuine.",
      },
    ],
    related: [
      "akhuwat-interest-free-loan",
      "apna-ghar-housing-loan",
      "bisp-8171-eligibility",
    ],
    keywords:
      "PM Youth Business Loan PMYB&ALS Digital Youth Hub pmyp business loan agriculture loan",
    diagram: "loan-business-pmyb",
    evidence: `${EVIDENCE}, P1 PMYB&ALS row`,
  },
  {
    slug: "akhuwat-interest-free-loan",
    path: "/institution/akhuwat-interest-free-loan/",
    portal: "pak",
    name: "Akhuwat Interest-Free Loans (Qarz-e-Hasna)",
    shortName: "Akhuwat Loan",
    dept: "Akhuwat",
    category: "municipal",
    mode: "B",
    officialUrl: "https://akhuwat.org.pk",
    officialLabel: "akhuwat.org.pk",
    isNew: true,
    blurb:
      "Akhuwat's interest-free Qarz-e-Hasna loans have no online application — find your nearest of 890+ branches and apply in person with your CNIC and two guarantors.",
    title: "Akhuwat Interest-Free Loan (Qarz-e-Hasna) — MyBillPak",
    description:
      "Akhuwat interest-free Qarz-e-Hasna loan: no online application — visit one of 890+ branches with your CNIC and two non-family guarantors. Official site only.",
    intro: [
      "Akhuwat gives interest-free loans (Qarz-e-Hasna) through more than 890 branches in over 440 cities across Pakistan. Its website states explicitly that there is no online application — you apply by visiting a branch in person.",
      "To apply you need your CNIC, you must be aged 18 to 62, and you need two guarantors who are not family members. The branch finder on akhuwat.org.pk/branch-network shows the nearest branch, and the loan process is explained at akhuwat.org.pk/programs/loan/process.",
      "Akhuwat's loans are interest-free. Anyone asking for a fee, an advance or an online payment to process an Akhuwat loan is not genuine.",
      "People search for an Akhuwat loan when interest is the obstacle: a small business that cannot carry markup, a household expense that a bank loan would make heavier, a borrower who wants credit without riba. The model is deliberately branch-based and community-anchored — more than 890 branches, an in-person application, and two guarantors from outside the family who vouch for the borrower. That structure is the scheme, not an inconvenience around it.",
      "Interest-free and subsidised credit routes sit together on this portal: the PM Youth Business & Agriculture Loan for larger tiered business borrowing, Pakistan Bait-ul-Mal for grant-based assistance, and BISP 8171 for household income support. Choosing between a loan you repay and assistance you do not is the first decision. MyBillPak does not lend or take applications — it explains the branch route and links akhuwat.org.pk.",
    ],
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/2/2d/Akhuwat_College_University.jpg",
      alt: "Main building of Akhuwat College University near Kasur",
      caption: "The main building of Akhuwat College University, on the Lahore to Kasur Road. Photo: Jugni, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 498,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "Find your nearest Akhuwat branch on the branch finder at akhuwat.org.pk/branch-network.",
      "Read the loan process at akhuwat.org.pk/programs/loan/process so you know what the branch will ask for.",
      "Visit the branch in person with your CNIC and the details of two non-family guarantors.",
      "Complete the branch's application process — there is no online form to fill.",
      "Follow the branch's instructions for disbursement and repayment.",
    ],
    stepsUr: [
      "Branch finder akhuwat.org.pk/branch-network par apne qareeb tareen Akhuwat branch talash karein.",
      "Loan process akhuwat.org.pk/programs/loan/process par parh lein taake maloom ho ke branch kya mange gi.",
      "Apna CNIC aur do ghair-khandani guarantors ki maloomat ke saath branch khud jayein.",
      "Branch ka application process mukammal karein — koi online form nahi hai.",
      "Disbursement aur repayment ke liye branch ki hidayat par amal karein.",
    ],
    inputs: [
      "CNIC (age 18–62)",
      "Two guarantors who are not family members",
      "Branch visit in person — no online application exists",
    ],
    warnings: [
      "akhuwatfoundation.pk is NOT the official Akhuwat website. The official site is akhuwat.org.pk only.",
      "There is no online application for an Akhuwat loan. Anyone offering to apply online for you, or asking for a fee or advance, is not genuine.",
      "Akhuwat loans are interest-free — no markup is charged on the loan itself.",
    ],
    helpline: "042-111-448-464",
    faqs: [
      {
        q: "Can I apply for an Akhuwat loan online?",
        a: "No. Akhuwat states on its own website that there is no online application — you must visit a branch in person.",
      },
      {
        q: "How do I find the nearest Akhuwat branch?",
        a: "Use the branch finder at akhuwat.org.pk/branch-network. Akhuwat has more than 890 branches in over 440 cities.",
      },
      {
        q: "What do I need to apply?",
        a: "Your CNIC (age 18 to 62) and two guarantors who are not family members.",
      },
      {
        q: "Is the Akhuwat loan really interest-free?",
        a: "Yes — Qarz-e-Hasna means a benevolent, interest-free loan. No markup is charged.",
      },
      {
        q: "What is the official Akhuwat website?",
        a: "akhuwat.org.pk. The lookalike akhuwatfoundation.pk is not official — do not use it.",
      },
    ],
    related: [
      "pm-youth-business-loan",
      "pakistan-bait-ul-mal-assistance",
      "bisp-8171-eligibility",
    ],
    keywords: "Akhuwat interest free loan Qarz-e-Hasna branch guarantor",
    diagram: "loan-akhuwat",
    evidence: `${EVIDENCE}, P2 Akhuwat row`,
  },
  {
    slug: "eobi-pension-check",
    path: "/institution/eobi-pension-check/",
    portal: "pak",
    name: "EOBI — Pension & Contribution Check",
    shortName: "EOBI Pension Check",
    dept: "Employees' Old-Age Benefits Institution",
    category: "municipal",
    mode: "B",
    officialUrl: "https://eobi.gov.pk",
    officialLabel: "eobi.gov.pk",
    isNew: true,
    blurb:
      "Check your EOBI insured-person record and pension claim status online with your EOBI number or CNIC — minimum pension Rs 11,500 a month since January 2025.",
    title: "EOBI Pension & Contribution Check — MyBillPak",
    description:
      "EOBI pension and contribution check: view your insured-person record and pension claim status on eobi.gov.pk with your EOBI number or CNIC.",
    intro: [
      "The Employees' Old-Age Benefits Institution (EOBI) runs Pakistan's old-age pension scheme for workers in registered establishments. Its website eobi.gov.pk lets you check your Insured Person / Employee Details with your EOBI number or CNIC, and your Pension Claim Status with your claim form number or CNIC. Detailed reports are on fs2e.eobi.gov.pk.",
      "The minimum pension is Rs 11,500 per month from 1 January 2025. There is no official SMS check and no official EOBI app — the check is done on the website.",
      "EOBI's helpline is 08000-3624, Monday to Friday, 9am to 7pm.",
      "EOBI checks are usually made by two generations at once: a worker wanting to confirm that years of contributions were actually recorded, and a retired parent or widow following a pension claim. Both questions are answered on the official website — the insured-person record by EOBI number or CNIC, and the claim status by claim form number or CNIC — which makes keeping those numbers written down somewhere safe a small act with large value later.",
      "Old-age security connects to the Workers Welfare Fund scholarship, Sehat Sahulat hospital cover and BISP 8171 household support on this portal — the pages a pension-checking family usually needs next.",
    ],
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Old_Man_in_Bunher.jpg",
      alt: "An elderly man reading a newspaper in Bunher village, Pakistan",
      caption: "An elderly man reading a newspaper in Bunher village, Pakistan. Photo: Junaid Mustafa Samon, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 563,
      variant: "inset",
      after: 1,
    },
    stepsEn: [
      "Open the official EOBI website at eobi.gov.pk.",
      "For your insured-person record, open the Insured Person / Employee Details section and enter your EOBI number or CNIC.",
      "For a pension claim, open the Pension Claim Status section and enter your claim form number or CNIC.",
      "For detailed reports, use fs2e.eobi.gov.pk as the EOBI site directs.",
      "If your record is wrong or missing, contact EOBI on the helpline below — the website cannot fix a record by itself.",
    ],
    stepsUr: [
      "Official EOBI website eobi.gov.pk kholein.",
      "Apne insured-person record ke liye Insured Person / Employee Details section kholein aur apna EOBI number ya CNIC darj karein.",
      "Pension claim ke liye Pension Claim Status section kholein aur apna claim form number ya CNIC darj karein.",
      "Tafseeli reports ke liye fs2e.eobi.gov.pk istemal karein jaisa EOBI site hidayat deti hai.",
      "Agar aapka record ghalat ya gumshuda hai to neeche diye gaye helpline par EOBI se rabta karein — website khud record theek nahi kar sakti.",
    ],
    inputs: [
      "EOBI number or CNIC (insured-person details)",
      "Pension claim form number or CNIC (claim status)",
    ],
    warnings: [
      "There is no official EOBI SMS check and no official EOBI app. Anyone offering a pension check by SMS or app is not EOBI.",
      "Only use eobi.gov.pk and fs2e.eobi.gov.pk. Never share your CNIC or claim details with an agent who offers to check your pension for a fee.",
    ],
    helpline: "08000-3624",
    faqs: [
      {
        q: "How do I check my EOBI pension claim status?",
        a: "On eobi.gov.pk, in the Pension Claim Status section, with your claim form number or CNIC.",
      },
      {
        q: "What do I need to check my EOBI record?",
        a: "Your EOBI number or your CNIC for the Insured Person / Employee Details check.",
      },
      {
        q: "What is the minimum EOBI pension now?",
        a: "Rs 11,500 per month from 1 January 2025.",
      },
      {
        q: "Can I check EOBI by SMS or app?",
        a: "No. There is no official SMS check and no official EOBI app — the check is on the EOBI website only.",
      },
      {
        q: "What is the EOBI helpline and its hours?",
        a: "08000-3624, Monday to Friday, 9am to 7pm.",
      },
    ],
    related: [
      "wwf-scholarship-workers-children",
      "sehat-sahulat-eligibility",
      "bisp-8171-eligibility",
    ],
    keywords: "EOBI pension check insured person contribution claim status",
    diagram: "eobi-card",
    evidence: `${EVIDENCE}, P3 EOBI row`,
  },
  {
    slug: "pakistan-bait-ul-mal-assistance",
    path: "/institution/pakistan-bait-ul-mal-assistance/",
    portal: "pak",
    name: "Pakistan Bait-ul-Mal — Individual Financial Assistance",
    shortName: "Pakistan Bait-ul-Mal",
    dept: "Pakistan Bait-ul-Mal",
    category: "municipal",
    mode: "B",
    officialUrl: "https://pbm.gov.pk",
    officialLabel: "pbm.gov.pk",
    isNew: true,
    blurb:
      "Pakistan Bait-ul-Mal gives financial help for education, medical treatment and general need — paper application at a district office, with online case tracking by CNIC.",
    title: "Pakistan Bait-ul-Mal Financial Assistance — MyBillPak",
    description:
      "Pakistan Bait-ul-Mal individual financial assistance: apply on paper at a district office or hospital desk, then track your case online by CNIC and mobile.",
    intro: [
      "Pakistan Bait-ul-Mal gives individual financial assistance for education, medical treatment, general need and for persons with disabilities (Special Friends). The assistance is paper-based only — there is no online application form. You submit the form at a district office or a hospital desk.",
      "The department publishes 13 forms at pbm.gov.pk/forms.html. Once a case is submitted, its progress can be tracked online at mis.pbm.gov.pk/track using your CNIC and mobile number.",
      "The amounts of aid are stated differently in different sources, so no amount is quoted on this page — check the amount for your category on pbm.gov.pk or at the district office before applying.",
      "Pakistan Bait-ul-Mal is searched by families at difficult moments: a hospital bill beyond reach, education costs that threaten a child's continuation, a household need with nowhere else to turn, or support for a person with disability. Its assistance is individual and case-based, which is why the process is paper, personal and district-based rather than a website form — the case is assessed on documents, not on a click.",
      "Bait-ul-Mal sits among this portal's welfare routes with BISP 8171 income support, Sehat Sahulat hospital cover and Akhuwat interest-free loans — each answering a different kind of need, so choosing the right door first matters.",
    ],
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Hamza_Bhatti_Charity_work.jpg",
      alt: "Charity workers donating clothes and food to flood-affected people in Pakistan",
      caption: "Charity workers donating clothes and food to flood-affected people in Pakistan. Photo: Bzulahore, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 508,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Open pbm.gov.pk and get the right form from pbm.gov.pk/forms.html (13 forms are published there).",
      "Fill in the form and attach the documents it asks for.",
      "Submit the form at your district Bait-ul-Mal office, or at a hospital desk for medical cases.",
      "Keep your case details safe.",
      "Track your case online at mis.pbm.gov.pk/track using your CNIC and mobile number.",
    ],
    stepsUr: [
      "pbm.gov.pk kholein aur pbm.gov.pk/forms.html se durust form lein (wahan 13 forms mojood hain).",
      "Form bharein aur woh documents attach karein jo form mangta hai.",
      "Form apne zila Bait-ul-Mal daftar mein jama karwayein, ya medical case ke liye hospital desk par.",
      "Apne case ki tafseel mehfooz rakhein.",
      "Apna case mis.pbm.gov.pk/track par apne CNIC aur mobile number se online track karein.",
    ],
    inputs: [
      "CNIC",
      "The correct application form from pbm.gov.pk/forms.html",
      "Supporting documents as the form asks for",
      "Mobile number (for online case tracking)",
    ],
    warnings: [
      "There is no online application form for Pakistan Bait-ul-Mal — the application is paper-based at a district office or hospital desk. Anyone offering an online form for a fee is not genuine.",
      "Aid amounts are stated differently in different sources, so this page quotes no amount. Confirm the amount for your category on pbm.gov.pk or at the district office.",
      "Case tracking is online at mis.pbm.gov.pk/track — it needs your CNIC and mobile number only.",
    ],
    helpline: "0800-66666",
    faqs: [
      {
        q: "Can I apply to Pakistan Bait-ul-Mal online?",
        a: "No. The application is paper-based — you submit the form at a district office or a hospital desk. Only case tracking is online, at mis.pbm.gov.pk/track.",
      },
      {
        q: "Where do I get the application form?",
        a: "From pbm.gov.pk/forms.html, where 13 forms are published, or from the district office.",
      },
      {
        q: "How do I track my case?",
        a: "At mis.pbm.gov.pk/track with your CNIC and mobile number.",
      },
      {
        q: "What kind of help does Bait-ul-Mal give?",
        a: "Individual financial assistance for education, medical treatment and general need, and support for persons with disabilities (Special Friends).",
      },
      {
        q: "Why does this page not state the aid amounts?",
        a: "Because the amounts are stated differently in different sources. Check the amount for your category on pbm.gov.pk or at the district office before applying.",
      },
    ],
    related: [
      "akhuwat-interest-free-loan",
      "bisp-8171-eligibility",
      "pakistan-citizen-portal",
    ],
    keywords: "Pakistan Bait-ul-Mal financial assistance IFA forms case tracking",
    diagram: "cnic-card",
    evidence: `${EVIDENCE}, P4 Pakistan Bait-ul-Mal row`,
  },
  {
    slug: "navttc-free-courses",
    path: "/institution/navttc-free-courses/",
    portal: "pak",
    name: "NAVTTC — Free Courses (PM Youth Skills Development Programme)",
    shortName: "NAVTTC Free Courses",
    dept: "National Vocational & Technical Training Commission",
    category: "municipal",
    mode: "B",
    officialUrl: "https://navttc.gov.pk/student/",
    officialLabel: "navttc.gov.pk",
    isNew: true,
    blurb:
      "NAVTTC's free skills courses — AI, Power BI, e-commerce, freelancing and more — with online application on the NSIS portal and an NVQF certificate at the end.",
    title: "NAVTTC Free Courses — PM Youth Skills — MyBillPak",
    description:
      "NAVTTC free courses under the PM Youth Skills Development Programme: apply online via NSIS, take the NTS test and earn an NVQF certificate.",
    intro: [
      "The National Vocational & Technical Training Commission (NAVTTC) runs free skills courses under the Prime Minister's Youth Skills Development Programme (Skills of Tomorrow). The 2026 courses include AI, Power BI, e-commerce, freelancing, graphic design and digital marketing/SEO. Applications are made online through the NSIS portal at nsis.navttc.gov.pk, reached from navttc.gov.pk/student/.",
      "The student page on navttc.gov.pk shows the full seven-step flow: check eligibility, choose a programme, apply online, take the NTS aptitude test, attend training, sit the assessment and receive certification. Successful trainees get an NVQF certificate.",
      "You need a CNIC, Matric or above, and to be aged 18 to 35. A BIITT Cohort 2 Batch 2 (IBM certificates, Karachi, Peshawar and Quetta) was announced on 13 November 2026.",
      "NAVTTC courses are searched by young people weighing a practical question: which skill, learned free, leads to work? The current course list — AI, Power BI, e-commerce, freelancing, graphic design, digital marketing and SEO — reads like a map of where entry-level digital work actually is, and the programme wraps that training in a formal path: eligibility check, online application, an NTS aptitude test, training, assessment and an NVQF certificate at the end.",
      "Skills routes divide by style on this portal. NAVTTC is institute-based training with a national certificate, DigiSkills is self-paced online learning with an e-certificate, HEC scholarships fund degree study, and the PM Laptop Scheme page tracks that closed student programme. MyBillPak does not admit students or run tests — application happens through the NSIS portal reached from navttc.gov.pk/student/.",
    ],
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/9/9f/MMA_in_NAVTTC.jpg",
      alt: "A NAVTTC training recipient meeting an official at NAVTTC",
      caption: "A recipient of NAVTTC training meeting an official. Photo: Sla6amk, CC BY-SA 3.0, via Wikimedia Commons.",
      width: 900,
      height: 675,
      variant: "card",
      after: 2,
    },
    stepsEn: [
      "Open navttc.gov.pk/student/ and check the eligibility for the programme you want (CNIC, Matric or above, age 18–35).",
      "Choose the programme and course from the list shown.",
      "Apply online through the NSIS portal at nsis.navttc.gov.pk.",
      "Take the NTS aptitude test on the date the portal gives you.",
      "Attend the training, sit the final assessment and receive your NVQF certificate.",
    ],
    stepsUr: [
      "navttc.gov.pk/student/ kholein aur apne pasandida programme ki eligibility check karein (CNIC, Matric ya is se zyada, umar 18–35).",
      "List mein se programme aur course muntakhib karein.",
      "NSIS portal nsis.navttc.gov.pk par online apply karein.",
      "Portal ki di hui tareekh par NTS aptitude test dein.",
      "Training mein shirkat karein, final assessment dein aur apna NVQF certificate hasil karein.",
    ],
    inputs: [
      "CNIC",
      "Matric or above qualification",
      "Age 18–35",
    ],
    warnings: [
      "Apply only through the NSIS portal at nsis.navttc.gov.pk, reached from navttc.gov.pk/student/. NAVTTC courses are free — never pay anyone for admission.",
      "The NTS aptitude test is part of selection. Nobody can guarantee admission or a certificate for a fee.",
    ],
    helpline: "0800-88866",
    faqs: [
      {
        q: "Where do I apply for a NAVTTC free course?",
        a: "Online through the NSIS portal at nsis.navttc.gov.pk, reached from navttc.gov.pk/student/.",
      },
      {
        q: "What courses does NAVTTC offer in 2026?",
        a: "AI, Power BI, e-commerce, freelancing, graphic design and digital marketing/SEO, among others.",
      },
      {
        q: "Who can apply?",
        a: "Anyone with a CNIC, Matric or above, aged 18 to 35.",
      },
      {
        q: "Is there a test before admission?",
        a: "Yes — an NTS aptitude test is part of the selection process.",
      },
      {
        q: "What certificate do I get?",
        a: "An NVQF certificate after training and the final assessment.",
      },
    ],
    related: [
      "digiskills-free-courses",
      "hec-scholarships",
      "pm-laptop-scheme-status",
    ],
    keywords: "NAVTTC free courses PM Youth Skills NSIS NTS NVQF",
    evidence: `${EVIDENCE}, P5 NAVTTC row`,
  },
  {
    slug: "hec-scholarships",
    path: "/institution/hec-scholarships/",
    portal: "pak",
    name: "HEC Scholarships Portal",
    shortName: "HEC Scholarships",
    dept: "Higher Education Commission",
    category: "jobs",
    mode: "B",
    officialUrl: "https://eportal.hec.gov.pk",
    officialLabel: "eportal.hec.gov.pk",
    isNew: true,
    blurb:
      "Apply for HEC scholarships on the e-portal — register with your CNIC, email and mobile OTP, complete your profile and apply per scheme.",
    title: "HEC Scholarships Portal — MyBillPak",
    description:
      "HEC scholarships portal: register on eportal.hec.gov.pk with CNIC, email and mobile OTP, complete your profile and apply for each scheme.",
    intro: [
      "The Higher Education Commission's scholarships portal is eportal.hec.gov.pk. You register with your CNIC, email and mobile number (verified by OTP), complete your profile and then apply separately for each scholarship scheme that is open.",
      "The old address scholarships.hec.gov.pk is reported no longer working — use eportal.hec.gov.pk. Announcements also cite scholarship.hec.gov.pk (singular), so if a scheme announcement points there, follow the link in that announcement rather than guessing the address.",
      "Overseas MS/PhD applications carry a fee of Rs 3,000 paid through 1Link. The need-based scholarship is not applied for online to HEC — it goes through your university's Financial Aid Office. The Commonwealth 2027-28 HEC deadline of 20 October 2026 has closed.",
      "HEC scholarships are searched at application season by students who know the name but not the map: which portal is current, what registration needs, and whether a particular scheme is even open. The map matters because the addresses have shifted — the working portal is the e-portal, an older scholarships address is reported dead, and individual announcements sometimes cite a singular variant — so following the link inside the official announcement for your scheme is safer than typing an address from memory.",
      "Scholarships sit with HEC degree attestation, NAVTTC and DigiSkills free courses and the PM Laptop Scheme status page in this portal's student cluster.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Quaid-i-Azam_University_Library.JPG/960px-Quaid-i-Azam_University_Library.JPG",
      alt: "Dr Raziuddin Siddiqui Memorial Library at Quaid-i-Azam University, Islamabad",
      caption: "The Dr. Raziuddin Siddiqui Memorial Library, Quaid-i-Azam University, Islamabad. Photo: Khalid Mahmood, CC BY-SA 3.0, via Wikimedia Commons.",
      width: 900,
      height: 675,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Open the HEC scholarships portal at eportal.hec.gov.pk.",
      "Register with your CNIC, email address and mobile number, and verify the mobile with the OTP sent to you.",
      "Complete your profile with your education and personal details.",
      "Open the scholarship scheme you want and check its eligibility and deadline.",
      "Apply for that scheme on the portal and pay any fee it states (overseas MS/PhD is Rs 3,000 through 1Link).",
    ],
    stepsUr: [
      "HEC scholarships portal eportal.hec.gov.pk kholein.",
      "Apne CNIC, email address aur mobile number se register karein aur OTP se mobile verify karein.",
      "Apni taleem aur zaati maloomat se profile mukammal karein.",
      "Jis scholarship scheme ke liye apply karna hai use kholein aur uski eligibility aur deadline check karein.",
      "Us scheme ke liye portal par apply karein aur jo fee likhi ho woh ada karein (overseas MS/PhD ki fee Rs 3,000 hai, 1Link se).",
    ],
    inputs: [
      "CNIC",
      "Email address",
      "Mobile number for the HEC portal (OTP verification)",
      "Education details for your profile",
    ],
    warnings: [
      "The working portal is eportal.hec.gov.pk — scholarships.hec.gov.pk is reported no longer working. Announcements also cite scholarship.hec.gov.pk (singular); follow the link in the announcement itself.",
      "The need-based scholarship is applied for through your university's Financial Aid Office, not online to HEC.",
      "The Commonwealth 2027-28 HEC deadline of 20 October 2026 has closed — do not trust anyone offering a late application for a fee.",
    ],
    helpline: "051-111-119-432",
    faqs: [
      {
        q: "What is the official HEC scholarships portal?",
        a: "eportal.hec.gov.pk. The old scholarships.hec.gov.pk address is reported no longer working.",
      },
      {
        q: "What do I need to register on the HEC scholarships portal?",
        a: "Your CNIC, an email address and a mobile number you can verify with an OTP.",
      },
      {
        q: "How do I apply for the need-based scholarship?",
        a: "Through your university's Financial Aid Office — not online to HEC.",
      },
      {
        q: "What is the fee for overseas MS/PhD scholarships?",
        a: "Rs 3,000, paid through 1Link.",
      },
      {
        q: "Is the Commonwealth 2027-28 scholarship still open?",
        a: "No — the HEC deadline of 20 October 2026 has closed.",
      },
    ],
    related: [
      "hec-degree-attestation",
      "navttc-free-courses",
      "digiskills-free-courses",
    ],
    keywords: "HEC scholarships eportal overseas MS PhD Commonwealth need based",
    diagram: "scholarship-hec",
    evidence: `${EVIDENCE}, P6 HEC Scholarships row`,
  },
  {
    slug: "pm-laptop-scheme-status",
    path: "/institution/pm-laptop-scheme-status/",
    portal: "pak",
    name: "PM Laptop Scheme — Application Status",
    shortName: "PM Laptop Scheme",
    dept: "Prime Minister's Youth Programme (PMYP)",
    category: "municipal",
    mode: "B",
    officialUrl: "https://laptop.pmyp.gov.pk",
    officialLabel: "laptop.pmyp.gov.pk",
    isNew: true,
    blurb:
      "Registration for the PM Laptop Scheme is closed — prior applicants can still check their application status by CNIC or login on laptop.pmyp.gov.pk.",
    title: "PM Laptop Scheme Status Check — MyBillPak",
    description:
      "PM Laptop Scheme: registration is closed — prior applicants can check their application status by CNIC or login on laptop.pmyp.gov.pk.",
    intro: [
      "The Prime Minister's Laptop Scheme gives free laptops to deserving university students on merit. Registration for the latest phase, Phase IV (100,000 laptops), is closed — the last date was 1 June 2024, confirmed in September and November 2026 — and no Phase 5 has been announced.",
      "This page is a status-check page, not an application page. Prior applicants can still check their application status on laptop.pmyp.gov.pk using their CNIC or login.",
      "Do not trust anyone offering a new laptop-scheme registration for a fee while registration is closed.",
      "Students search for the PM Laptop Scheme in two very different situations: those who applied in an earlier phase and want to know where their application stands, and those who have heard the scheme's name and hope to apply now. This page serves the first group honestly and protects the second — registration is closed, no new phase has been announced, and the only genuine action available today is a status check by prior applicants on the official portal.",
      "That closed status is exactly what makes the scheme attractive to fraud. A closed, popular programme with a waiting audience is the ideal cover for fake registration forms, fee demands and \"quota\" offers circulated on social media. The test is simple: if a page asks for money or personal details to register you for a laptop while the official portal shows registration closed, it is not the scheme, whatever logo it displays. Wait for an announcement on laptop.pmyp.gov.pk itself.",
      "The laptop scheme sits in the student cluster with HEC scholarships, NAVTTC free courses and DigiSkills online courses — the routes that are open while this one is closed, and where a student who missed the laptop phase can still gain skills and support. MyBillPak does not accept laptop applications or hold merit lists; it explains the status check and links the official portal.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Discussing_Wikipedia_in_a_Library.jpg/960px-Discussing_Wikipedia_in_a_Library.jpg",
      alt: "A student and librarian looking at a laptop in a library",
      caption: "A student working with a laptop in a library. Photo: Kallie Hagel, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 600,
      variant: "card",
      after: 1,
    },
    stepsEn: [
      "Open laptop.pmyp.gov.pk.",
      "Go to the application status check.",
      "Enter your CNIC or log in with your account as the portal asks.",
      "Read your application status — do not expect a new registration form while the scheme is closed.",
    ],
    stepsUr: [
      "laptop.pmyp.gov.pk kholein.",
      "Application status check par jayein.",
      "Apna CNIC darj karein ya portal ki hidayat ke mutabiq apne account se log in karein.",
      "Apni application ki status parhein — jab tak scheme band hai, nayi registration form ki umeed na rakhein.",
    ],
    inputs: [
      "CNIC or portal login (status check for prior applicants)",
    ],
    warnings: [
      "Registration for the PM Laptop Scheme is CLOSED — the last date was 1 June 2024 and no Phase 5 has been announced. This page is for status checks only.",
      "Anyone offering a new laptop-scheme registration for a fee while registration is closed is not genuine.",
    ],
    faqs: [
      {
        q: "Is PM Laptop Scheme registration open now?",
        a: "No. Registration closed on 1 June 2024 and no Phase 5 has been announced. Only prior applicants can check their status.",
      },
      {
        q: "How do I check my laptop application status?",
        a: "On laptop.pmyp.gov.pk with your CNIC or portal login.",
      },
      {
        q: "How many laptops were in the latest phase?",
        a: "Phase IV covered 100,000 laptops.",
      },
      {
        q: "Who gets a laptop under the scheme?",
        a: "Deserving university students selected on merit.",
      },
      {
        q: "Can I apply now for the next phase?",
        a: "No — there is no open registration and no Phase 5 announced. Check laptop.pmyp.gov.pk for any future announcement.",
      },
    ],
    related: [
      "hec-scholarships",
      "navttc-free-courses",
      "digiskills-free-courses",
    ],
    keywords: "PM Laptop Scheme status check Phase IV registration closed",
    diagram: "cnic-card",
    evidence: `${EVIDENCE}, P7 PM Laptop Scheme row`,
  },
  {
    slug: "digiskills-free-courses",
    path: "/institution/digiskills-free-courses/",
    portal: "pak",
    name: "DigiSkills.pk — Free Online Courses",
    shortName: "DigiSkills",
    dept: "DigiSkills.pk",
    category: "municipal",
    mode: "B",
    officialUrl: "https://digiskills.pk",
    officialLabel: "digiskills.pk",
    isNew: true,
    blurb:
      "DigiSkills.pk offers free online courses with an e-certificate — register with your CNIC, email and mobile; Batch 05 started 1 December 2026.",
    title: "DigiSkills Free Online Courses — MyBillPak",
    description:
      "DigiSkills.pk free online courses with e-certificate: register with CNIC, email and mobile at digiskills.pk/Register.aspx and enrol in a batch.",
    intro: [
      "DigiSkills.pk offers free online courses with an e-certificate on completion. Registration is at digiskills.pk/Register.aspx and needs your CNIC, email address and mobile number. There is no education or age limit for enrolment.",
      "The official FAQ lists 25 courses; some guides say 24 — the official FAQ figure is used here. Batch 05 classes started on 1 December 2026, and Batch 06 enrolment opens in March 2027.",
      "Courses are free. Enrolment is by batch, so if the current batch is full or has started, the portal will show the next batch's enrolment date.",
      "DigiSkills attracts learners who cannot attend a physical institute: a job holder studying at night, a homemaker building a first income skill, a student adding freelancing or design to a degree. The offer is simple — free online courses and an e-certificate — and the absence of any age or education limit makes it the most open door in this portal's skills cluster. Registration needs only a CNIC, email and mobile number.",
      "The batch system is the one rhythm to understand. Enrolment opens by batch, classes run to that batch's schedule, and missing a window means waiting for the next rather than starting the same day. Choosing a course deserves the same care: pick the skill you will actually practise weekly, because the e-certificate records completion, and completion follows the learners who treated the course as a timetable rather than a bookmark.",
      "DigiSkills pairs naturally with NAVTTC's free courses for those who want institute-based training and an NVQF certificate, with HEC scholarships for degree funding, and with the PM Laptop Scheme status page for students tracking that closed programme. MyBillPak does not run courses or issue certificates — registration and learning happen on digiskills.pk, and this page maps the batch timing so you enrol in the right window.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Lonely_woman_with_curly_hair_sitting_in_an_armchair_and_working_on_a_laptop_at_home._%2851536554568%29.jpg/960px-Lonely_woman_with_curly_hair_sitting_in_an_armchair_and_working_on_a_laptop_at_home._%2851536554568%29.jpg",
      alt: "A woman working on a laptop at home",
      caption: "Learning and working online from home on a laptop. Photo: Nenad Stojkovic, CC BY 2.0, via Wikimedia Commons.",
      width: 900,
      height: 601,
      variant: "inset",
      after: 2,
    },
    stepsEn: [
      "Open digiskills.pk and go to the registration page at digiskills.pk/Register.aspx.",
      "Register with your CNIC, email address and mobile number.",
      "Log in and browse the course list.",
      "Enrol in the open batch (Batch 06 enrolment opens in March 2027).",
      "Complete the course online to receive your e-certificate.",
    ],
    stepsUr: [
      "digiskills.pk kholein aur registration page digiskills.pk/Register.aspx par jayein.",
      "Apne CNIC, email address aur mobile number se register karein.",
      "Log in karein aur course list dekhein.",
      "Khule hue batch mein enrol karein (Batch 06 ki enrolment March 2027 mein khule gi).",
      "Course online mukammal karein taake e-certificate mil sake.",
    ],
    inputs: [
      "CNIC",
      "Email address",
      "Mobile number",
    ],
    warnings: [
      "DigiSkills courses are free — never pay anyone for enrolment or a certificate.",
      "The official FAQ lists 25 courses while some guides say 24. The course list on digiskills.pk itself is the final word.",
      "Enrolment is by batch. Batch 05 started 1 December 2026; Batch 06 enrolment opens in March 2027.",
    ],
    faqs: [
      {
        q: "How do I register on DigiSkills.pk?",
        a: "At digiskills.pk/Register.aspx with your CNIC, email address and mobile number.",
      },
      {
        q: "Is there an age or education limit?",
        a: "No — DigiSkills has no education or age limit for enrolment.",
      },
      {
        q: "Do I get a certificate?",
        a: "Yes — an e-certificate on completing the course online.",
      },
      {
        q: "When does the next batch open?",
        a: "Batch 05 classes started 1 December 2026 and Batch 06 enrolment opens in March 2027.",
      },
      {
        q: "Are DigiSkills courses free?",
        a: "Yes. The courses are free — never pay anyone for enrolment or a certificate.",
      },
    ],
    related: [
      "navttc-free-courses",
      "hec-scholarships",
      "pm-laptop-scheme-status",
    ],
    keywords: "DigiSkills free online courses e-certificate register batch",
    evidence: `${EVIDENCE}, P8 DigiSkills.pk row`,
  },
  {
    slug: "pakistan-post-tracking",
    path: "/institution/pakistan-post-tracking/",
    portal: "pak",
    name: "Pakistan Post — Parcel Tracking (EMTTS)",
    shortName: "Pakistan Post Tracking",
    dept: "Pakistan Post",
    category: "municipal",
    mode: "B",
    officialUrl: "https://ep.gov.pk",
    officialLabel: "ep.gov.pk",
    isNew: true,
    blurb:
      "Track your Pakistan Post parcel on ep.gov.pk with the tracking ID from your receipt and the security code — Pakistan Post never asks for online payment.",
    title: "Pakistan Post Parcel Tracking — MyBillPak",
    description:
      "Pakistan Post parcel tracking (EMTTS): track your parcel on ep.gov.pk with the tracking ID from your receipt and the security code.",
    intro: [
      "Pakistan Post's parcel tracking (EMTTS) is at ep.gov.pk — pakpost.gov.pk is the department's homepage. You track a parcel with the tracking ID (article number) printed on your receipt, which is 3 to 16 characters long, plus the security code shown on the page.",
      "Complaints about a parcel are filed at ep.gov.pk/complaints.asp. The Pakistan Post helpline is 051-111-111-117.",
      "Pakistan Post never asks for online payment. The ep.gov.pk site itself warns that duty-payment links sent by message or email are scams.",
      "Parcel tracking is a search born of anxiety: documents sent to an office, a gift travelling across the country, an order whose delivery date matters. The tracking ID on the receipt is the whole key to that anxiety, which is why the receipt should be photographed the moment the parcel is booked — a lost slip with no recorded article number leaves the sender with nothing to type into ep.gov.pk and no precise way to ask where the parcel is.",
      "The security code on the tracking page is a small step with a purpose: it keeps the public tracking system for people holding a real article number. Enter the ID exactly as printed, including its full length, and read the latest status as the parcel's last recorded movement rather than a promise about the next hour. If the trail goes cold, the complaints route and helpline on this page are the escalation, armed with that same article number.",
      "Pakistan Post sits with Pakistan Railways, NHMP motorway advisories and the Pakistan Airports Authority in this portal's transport cluster; wider complaints belong on the Pakistan Citizen Portal.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/General_Post_Office_Lahore_by_Damn_Cruze.jpg/960px-General_Post_Office_Lahore_by_Damn_Cruze.jpg",
      alt: "General Post Office building in Lahore",
      caption: "The General Post Office, Lahore. Photo: Shahzaib Damn Cruze, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 506,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Find the tracking ID (article number, 3–16 characters) on your Pakistan Post receipt.",
      "Open the tracking page at ep.gov.pk.",
      "Enter the tracking ID and the security code shown on the page.",
      "Submit it to see where your parcel is.",
      "For a complaint about a parcel, use ep.gov.pk/complaints.asp or call the helpline.",
    ],
    stepsUr: [
      "Apni Pakistan Post receipt par tracking ID (article number, 3–16 characters) talash karein.",
      "Tracking page ep.gov.pk kholein.",
      "Tracking ID aur page par nazar aane wala security code darj karein.",
      "Submit karein aur dekhein ke aapka parcel kahan hai.",
      "Parcel ki shikayat ke liye ep.gov.pk/complaints.asp istemal karein ya helpline par call karein.",
    ],
    inputs: [
      "Tracking ID / article number from the receipt (3–16 characters)",
      "Security code (CAPTCHA) shown on the tracking page",
    ],
    warnings: [
      "Pakistan Post never asks for online payment. Any message or email asking you to pay duty or a fee online through a link is a scam — this warning is stated on ep.gov.pk itself.",
      "Use ep.gov.pk for tracking. pakpost.gov.pk is the department homepage, not the tracking page.",
    ],
    helpline: "051-111-111-117",
    faqs: [
      {
        q: "Where do I track a Pakistan Post parcel?",
        a: "On ep.gov.pk, with the tracking ID from your receipt and the security code shown on the page.",
      },
      {
        q: "Where is the tracking ID?",
        a: "On your Pakistan Post receipt — it is the article number, 3 to 16 characters long.",
      },
      {
        q: "How do I complain about a parcel?",
        a: "At ep.gov.pk/complaints.asp, or on the helpline 051-111-111-117.",
      },
      {
        q: "Pakistan Post asked me to pay duty online through a link. Is it real?",
        a: "No — Pakistan Post never asks for online payment. Duty-payment links are scams, as ep.gov.pk itself states.",
      },
      {
        q: "Is tracking free?",
        a: "Yes. Tracking a parcel on ep.gov.pk is free.",
      },
    ],
    related: [
      "pakistan-railways-ticket",
      "pakistan-citizen-portal",
      "pta-dirbs-imei-check",
    ],
    keywords: "Pakistan Post tracking EMTTS parcel article number ep.gov.pk",
    diagram: "parcel-receipt",
    evidence: `${EVIDENCE}, P9 Pakistan Post row`,
  },
  {
    slug: "nepra-electricity-complaint",
    path: "/institution/nepra-electricity-complaint/",
    portal: "pak",
    name: "NEPRA — Electricity Consumer Complaint",
    shortName: "NEPRA Complaint",
    dept: "National Electric Power Regulatory Authority",
    category: "utilities",
    mode: "B",
    officialUrl: "https://nepra.org.pk",
    officialLabel: "nepra.org.pk",
    isNew: true,
    blurb:
      "Complain to NEPRA about your electricity company — but only after you have complained to your DISCO first and waited 15 working days.",
    title: "NEPRA Electricity Complaint — MyBillPak",
    description:
      "NEPRA electricity complaint: complain to your DISCO first and wait 15 working days, then file and track it on nepra.org.pk with CNIC and bill reference.",
    intro: [
      "NEPRA — the National Electric Power Regulatory Authority — hears consumer complaints against electricity distribution companies (DISCOs). But NEPRA is the second step, not the first: you must first complain to your DISCO and wait 15 working days before NEPRA will take the complaint.",
      "The complaint form is on nepra.org.pk. The form's exact address is cited three ways in different sources, so this page links nepra.org.pk as the entry point — open it and follow the complaint link from there. You need your CNIC, a mobile number for OTP verification, and your 14-digit bill reference number; for tracking you need the case number.",
      "For urgent complaints, NEPRA also offers the NEPRA Asaan Approach app. The Consumer Affairs helpline is 051-2013200.",
      "Electricity complaints reach NEPRA only after the DISCO stage has failed, because NEPRA reviews how the company handled you — and it can only do that once the company has had its chance. OGRA plays the same second-stage role for gas, while the Wafaqi Mohtasib and Pakistan Citizen Portal cover wider federal grievances.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Electricity_transmission_tower_-_geograph.org.uk_-_4334892.jpg/960px-Electricity_transmission_tower_-_geograph.org.uk_-_4334892.jpg",
      alt: "An electricity transmission tower against a blue sky",
      caption: "An electricity transmission tower. Photo: Stephen Burton, CC BY-SA 2.0, via Wikimedia Commons.",
      width: 900,
      height: 676,
      variant: "wide",
      after: 2,
    },
    stepsEn: [
      "First, file your complaint with your DISCO (LESCO, MEPCO, FESCO, GEPCO, IESCO, PESCO, HESCO, SEPCO, QESCO, TESCO or K-Electric) and wait 15 working days.",
      "If the DISCO has not resolved it, open nepra.org.pk and follow the consumer complaint link from there.",
      "Fill in the complaint form with your CNIC, mobile number (OTP verification) and 14-digit bill reference number.",
      "Submit the complaint and keep the case number it gives you.",
      "Track the complaint on the NEPRA site with your case number. For urgent complaints, the NEPRA Asaan Approach app is also available.",
    ],
    stepsUr: [
      "Pehle apni DISCO (LESCO, MEPCO, FESCO, GEPCO, IESCO, PESCO, HESCO, SEPCO, QESCO, TESCO ya K-Electric) ko shikayat karein aur 15 working days intezar karein.",
      "Agar DISCO ne masla hal na kiya ho to nepra.org.pk kholein aur wahan se consumer complaint link par jayein.",
      "Complaint form mein apna CNIC, mobile number (OTP verification) aur 14-digit bill reference number darj karein.",
      "Shikayat submit karein aur milne wala case number mehfooz rakhein.",
      "Shikayat ko NEPRA site par case number se track karein. Fori shikayat ke liye NEPRA Asaan Approach app bhi mojood hai.",
    ],
    inputs: [
      "CNIC",
      "Mobile number for the NEPRA complaint (OTP verification)",
      "14-digit electricity bill reference number",
      "Case number (for tracking)",
      "Proof that you complained to the DISCO first and waited 15 working days",
    ],
    warnings: [
      "Complain to your DISCO first and wait 15 working days — NEPRA takes the complaint only after that step.",
      "The NEPRA complaint form's address is cited three ways in different sources, so this page links nepra.org.pk as the entry point. Follow the complaint link from the NEPRA site itself.",
      "Filing a complaint with NEPRA is free — never pay anyone to file it for you.",
    ],
    helpline: "051-2013200",
    faqs: [
      {
        q: "Can I complain to NEPRA directly about my electricity bill?",
        a: "Not first. You must complain to your DISCO and wait 15 working days; only then does NEPRA take the complaint.",
      },
      {
        q: "What do I need to file a NEPRA complaint?",
        a: "Your CNIC, a mobile number for OTP verification and your 14-digit bill reference number.",
      },
      {
        q: "How do I track my NEPRA complaint?",
        a: "On the NEPRA site with the case number issued when you filed the complaint.",
      },
      {
        q: "Where is the NEPRA complaint form?",
        a: "On nepra.org.pk — the form's exact address is cited differently in different sources, so open nepra.org.pk and follow the complaint link from there.",
      },
      {
        q: "Is there a NEPRA app for urgent complaints?",
        a: "Yes — the NEPRA Asaan Approach app is for urgent complaints. The Consumer Affairs helpline is 051-2013200.",
      },
    ],
    related: [
      "ogra-gas-complaint",
      "wafaqi-mohtasib-complaint",
      "pakistan-citizen-portal",
    ],
    keywords: "NEPRA electricity complaint DISCO 15 working days consumer affairs",
    diagram: "bill-electric",
    evidence: `${EVIDENCE}, P10 NEPRA row`,
  },
  {
    slug: "ogra-gas-complaint",
    path: "/institution/ogra-gas-complaint/",
    portal: "pak",
    name: "OGRA — Gas Consumer Complaint",
    shortName: "OGRA Gas Complaint",
    dept: "Oil & Gas Regulatory Authority",
    category: "utilities",
    mode: "B",
    officialUrl: "https://complaint.ogra.org.pk",
    officialLabel: "complaint.ogra.org.pk",
    isNew: true,
    blurb:
      "Complain to OGRA about SNGPL or SSGC — only after your gas company has failed to resolve it, and within 90 days of the problem.",
    title: "OGRA Gas Complaint — MyBillPak",
    description:
      "OGRA gas complaint: file and track at complaint.ogra.org.pk after SNGPL or SSGC fails to resolve it, within 90 days, with CNIC and your gas bill.",
    intro: [
      "OGRA — the Oil & Gas Regulatory Authority — hears consumer complaints against the gas companies SNGPL and SSGC. You file and track the complaint at complaint.ogra.org.pk (tracking at /track), with the complaint guidance also at ogra.org.pk/lodge-complaints.",
      "OGRA is the second step: you must first take the problem to SNGPL or SSGC and only come to OGRA after the company has failed to resolve it. The complaint must be filed within 90 days of the problem, and OGRA typically decides within 90 days.",
      "You need your CNIC, your gas bill, your gas supply application and the review-committee decision where one exists. Tracking uses the Tracking ID issued on filing, in the format OGRA-000047. SNGPL's own Lodge/Track Complaint on sngpl.com.pk (11-digit consumer number) is the first step for SNGPL customers.",
      "Gas complaints follow the same two-stage logic as electricity complaints to NEPRA: the company first, the regulator second, with a filing window measured from the problem itself. Keeping the gas bill, supply application and any review-committee decision together from the start makes the eventual OGRA filing a submission rather than a search through drawers.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Flame_from_the_burner_of_a_gas_stove.jpg/960px-Flame_from_the_burner_of_a_gas_stove.jpg",
      alt: "Blue flame of a gas stove burner",
      caption: "The blue flame of a gas stove burner. Photo: BogTar201213, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 691,
      variant: "inset",
      after: 1,
    },
    stepsEn: [
      "First, complain to your gas company — SNGPL customers use the Lodge/Track Complaint on sngpl.com.pk with their 11-digit consumer number; SSGC customers use the SSGC complaint route.",
      "If the company fails to resolve it, open complaint.ogra.org.pk within 90 days of the problem.",
      "Fill in the complaint form with your CNIC, gas bill, gas supply application and the review-committee decision where one exists.",
      "Submit the complaint and keep the Tracking ID it gives you (format OGRA-000047).",
      "Track the complaint at complaint.ogra.org.pk/track with your Tracking ID.",
    ],
    stepsUr: [
      "Pehle apni gas company ko shikayat karein — SNGPL ke customers sngpl.com.pk par Lodge/Track Complaint istemal karein (11-digit consumer number); SSGC ke customers SSGC ka complaint route istemal karein.",
      "Agar company masla hal na kare to masle ke 90 din ke andar complaint.ogra.org.pk kholein.",
      "Complaint form mein apna CNIC, gas bill, gas supply application aur review-committee decision (agar ho) darj karein.",
      "Shikayat submit karein aur milne wala Tracking ID mehfooz rakhein (format OGRA-000047).",
      "Shikayat ko complaint.ogra.org.pk/track par apne Tracking ID se track karein.",
    ],
    inputs: [
      "CNIC",
      "Gas bill",
      "Gas supply application",
      "Review-committee decision (where one exists)",
      "Tracking ID for follow-up (format OGRA-000047)",
    ],
    warnings: [
      "Complain to SNGPL or SSGC first — OGRA takes the complaint only after the company has failed to resolve it.",
      "File within 90 days of the problem. A complaint filed later may not be accepted.",
      "Filing a complaint with OGRA is free — never pay anyone to file it for you.",
    ],
    helpline: "0800-77733",
    faqs: [
      {
        q: "Where do I file an OGRA gas complaint?",
        a: "At complaint.ogra.org.pk, and track it at complaint.ogra.org.pk/track with your Tracking ID.",
      },
      {
        q: "Must I complain to the gas company first?",
        a: "Yes. You must first take the problem to SNGPL or SSGC; OGRA steps in only after the company has failed to resolve it.",
      },
      {
        q: "How long do I have to file?",
        a: "Within 90 days of the problem. OGRA typically decides within 90 days.",
      },
      {
        q: "What does the OGRA Tracking ID look like?",
        a: "It is issued when you file, in the format OGRA-000047.",
      },
      {
        q: "What is the OGRA helpline?",
        a: "0800-77733 is the toll-free number for CNG, LPG and oil matters.",
      },
    ],
    related: [
      "nepra-electricity-complaint",
      "wafaqi-mohtasib-complaint",
      "pakistan-citizen-portal",
    ],
    keywords: "OGRA gas complaint SNGPL SSGC tracking ID 90 days",
    diagram: "bill-gas",
    evidence: `${EVIDENCE}, P11 OGRA row`,
  },
  {
    slug: "wwf-scholarship-workers-children",
    path: "/institution/wwf-scholarship-workers-children/",
    portal: "pak",
    name: "Workers Welfare Fund — Scholarship for Workers' Children",
    shortName: "WWF Scholarship",
    dept: "Workers Welfare Fund",
    category: "municipal",
    mode: "B",
    officialUrl: "https://mis.wwf.gov.pk",
    officialLabel: "mis.wwf.gov.pk",
    isNew: true,
    blurb:
      "Online scholarship claims for the children of registered workers — full fee to the institution plus a monthly stipend; paper claims are no longer accepted.",
    title: "Workers Welfare Fund Scholarship — MyBillPak",
    description:
      "Workers Welfare Fund scholarship for workers' children: claim online at mis.wwf.gov.pk — full fee plus stipend up to Rs 5,500 a month.",
    intro: [
      "The Workers Welfare Fund (WWF) gives scholarships to the children of workers registered with EOBI or social security. Claims are made online only at mis.wwf.gov.pk — paper claims are no longer accepted. The fund's main site is wwf.gov.pk.",
      "The worker must be registered with EOBI or social security, have 3 or more years of service, and be in service when the application is made. The scholarship pays the full fee to the institution plus a monthly stipend: Rs 3,500 for intermediate, Rs 4,500 for bachelor's and Rs 5,500 for master's, medical and engineering.",
      "Federal WWF serves Islamabad-based industries. Workers in Punjab go through the Punjab Workers Welfare Board — its online claim route has not been verified, so this page covers the federal route only.",
      "The Workers Welfare Fund scholarship answers a specific family's question: a registered worker whose child has reached intermediate, bachelor's, master's, medical or engineering study, and whose wages cannot carry the full fee. The fund pays that fee to the institution and adds a monthly stipend by level, which makes it one of the most substantial education supports available to workers' children — and one of the least known outside the factories and offices it serves.",
      "This scholarship connects directly to the EOBI record check, since the same registration underpins both, and sits with HEC scholarships and the NAVTTC and DigiSkills free courses in the education cluster.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/USAID%27s_Firms_Project_%2810587583886%29.jpg/960px-USAID%27s_Firms_Project_%2810587583886%29.jpg",
      alt: "A woman garment worker sewing in a factory in Pakistan",
      caption: "A woman garment worker in a factory in Pakistan. Photo: USAID Pakistan, Public domain, via Wikimedia Commons.",
      width: 900,
      height: 600,
      variant: "wide",
      after: 1,
    },
    stepsEn: [
      "Confirm the worker is registered with EOBI or social security, has 3 or more years of service and is in service now.",
      "Open the online claims portal at mis.wwf.gov.pk.",
      "Fill in the scholarship claim with the worker's and student's details as the portal asks.",
      "Submit the claim online — paper claims are no longer accepted.",
      "Follow the claim's progress on the same portal.",
    ],
    stepsUr: [
      "Tasdeeq karein ke worker EOBI ya social security mein registered hai, uski service 3 saal ya zyada hai aur woh abhi service mein hai.",
      "Online claims portal mis.wwf.gov.pk kholein.",
      "Scholarship claim mein worker aur student ki maloomat darj karein jaisa portal mangta hai.",
      "Claim online submit karein — paper claims ab qabool nahi kiye jate.",
      "Claim ki peervi usi portal par karein.",
    ],
    inputs: [
      "Worker registered with EOBI or social security",
      "3 or more years of service, in service at application",
      "Student's education details",
    ],
    warnings: [
      "Paper claims are no longer accepted — claims are online only at mis.wwf.gov.pk.",
      "Federal WWF serves Islamabad-based industries. Punjab workers go through the Punjab Workers Welfare Board, whose online claim route has not been verified — do not trust an unverified PWWF link.",
      "The scholarship is for the children of registered workers only — the worker must have 3 or more years of service and be in service when applying.",
    ],
    faqs: [
      {
        q: "Where do I claim the WWF scholarship?",
        a: "Online only at mis.wwf.gov.pk. Paper claims are no longer accepted.",
      },
      {
        q: "Who can claim it?",
        a: "The children of workers registered with EOBI or social security, with 3 or more years of service, in service at the time of application.",
      },
      {
        q: "What does the scholarship pay?",
        a: "The full fee to the institution plus a monthly stipend: Rs 3,500 (intermediate), Rs 4,500 (bachelor's) and Rs 5,500 (master's, medical and engineering).",
      },
      {
        q: "Does federal WWF cover Punjab workers?",
        a: "No — federal WWF serves Islamabad-based industries. Punjab workers go through the Punjab Workers Welfare Board, whose online claim route has not been verified.",
      },
      {
        q: "Is there a paper form?",
        a: "No. Paper claims are no longer accepted — the claim is online only.",
      },
    ],
    related: [
      "eobi-pension-check",
      "hec-scholarships",
      "bisp-8171-eligibility",
    ],
    keywords: "Workers Welfare Fund scholarship WWF children EOBI stipend",
    diagram: "scholarship-wwf",
    evidence: `${EVIDENCE}, P12 WWF scholarship row`,
  },
  {
    slug: "apna-ghar-housing-loan",
    path: "/institution/apna-ghar-housing-loan/",
    portal: "pak",
    name: "Wazir-e-Azam Apna Ghar Programme — Housing Loan",
    shortName: "Apna Ghar Housing Loan",
    dept: "Apna Ghar Programme (federal housing loan scheme)",
    category: "municipal",
    mode: "B",
    officialUrl: "https://apnaghar.gov.pk",
    officialLabel: "apnaghar.gov.pk",
    isNew: true,
    blurb:
      "The federal Apna Ghar housing loan — up to Rs 10 million at a fixed 5% for the first 10 years, for first-time homeowners only, with no processing fee.",
    title: "Apna Ghar Housing Loan — MyBillPak",
    description:
      "Apna Ghar housing loan: up to Rs 10m at fixed 5% for the first 10 years, up to 20 years, first-time homeowners only — apply online at apnaghar.gov.pk.",
    intro: [
      "The Wazir-e-Azam Apna Ghar Programme is the federal government's housing loan scheme, applied for online at apnaghar.gov.pk or at a participating bank. It succeeds Mera Pakistan Mera Ghar (on hold since July 2022) and Mera Ghar–Mera Ashiana (launched 24 September 2025), and was renamed on 1 April 2026 under SBP Circular Letter No. 02 of 2026.",
      "The loan is up to Rs 10 million, at a fixed 5% markup for the first 10 years and then 1-year KIBOR plus 3%, for up to 20 years, with 10% equity from the borrower. It covers a house of up to 10 marla or a flat of up to 1,500 square feet, and only first-time homeowners can apply. There is no processing fee.",
      "You apply with your CNIC. Because the scheme is for first-time homeowners, anyone who already owns a house cannot apply.",
      "Apna Ghar is searched by first-time buyers weighing rent against instalment and savings against equity. The capped loan, fixed concessional rate for the first decade, long tenure, property size limits and strict first-time-homeowner rule define who the scheme fits — check yourself against each limit before applying.",
      "Housing finance sits with the PM Youth Business Loan and Akhuwat loans in this portal's credit cluster, while National Savings Digital serves the saving side of the same household plan.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Gill_house_under_construction_in_Makhdoom_Rashid_-_panoramio.jpg/960px-Gill_house_under_construction_in_Makhdoom_Rashid_-_panoramio.jpg",
      alt: "A brick house under construction in Makhdoom Rashid, Pakistan",
      caption: "A house under construction in Makhdoom Rashid. Photo: Saif Gill, CC BY 3.0, via Wikimedia Commons.",
      width: 900,
      height: 675,
      variant: "card",
      after: 2,
    },
    stepsEn: [
      "Open apnaghar.gov.pk (or visit a participating bank).",
      "Check that you are a first-time homeowner and that the house or flat is within the limits (house up to 10 marla, flat up to 1,500 sq ft).",
      "Fill in the online housing-loan application with your CNIC and details.",
      "Submit the Apna Ghar application and keep the reference the portal gives you.",
      "Follow the bank's instructions for the remaining steps of the loan.",
    ],
    stepsUr: [
      "apnaghar.gov.pk kholein (ya kisi participating bank jayein).",
      "Tasdeeq karein ke aap pehli dafa ghar ke malik ban rahe hain aur ghar ya flat had ke andar hai (ghar 10 marla tak, flat 1,500 sq ft tak).",
      "Apne CNIC aur maloomat ke saath online housing-loan application bharein.",
      "Apna Ghar ki application submit karein aur milne wala reference mehfooz rakhein.",
      "Loan ke baqi steps ke liye bank ki hidayat par amal karein.",
    ],
    inputs: [
      "CNIC",
      "First-time homeowner only (no house already owned)",
      "House up to 10 marla or flat up to 1,500 sq ft",
    ],
    warnings: [
      "Only first-time homeowners can apply. Anyone who already owns a house cannot apply under this scheme.",
      "There is no processing fee. Anyone asking for a fee to process an Apna Ghar application is not genuine.",
      "The scheme was renamed on 1 April 2026 — older names (Mera Pakistan Mera Ghar, Mera Ghar–Mera Ashiana) refer to the earlier schemes, not the current one.",
    ],
    faqs: [
      {
        q: "Where do I apply for the Apna Ghar housing loan?",
        a: "Online at apnaghar.gov.pk, or at a participating bank.",
      },
      {
        q: "How much can I borrow and at what rate?",
        a: "Up to Rs 10 million, at a fixed 5% for the first 10 years and then 1-year KIBOR plus 3%, for up to 20 years, with 10% equity.",
      },
      {
        q: "What size of house or flat is covered?",
        a: "A house of up to 10 marla or a flat of up to 1,500 square feet.",
      },
      {
        q: "Can I apply if I already own a house?",
        a: "No — the scheme is for first-time homeowners only.",
      },
      {
        q: "Is there a processing fee?",
        a: "No. There is no processing fee for the Apna Ghar loan.",
      },
    ],
    related: [
      "pm-youth-business-loan",
      "akhuwat-interest-free-loan",
      "national-savings-digital",
    ],
    keywords: "Apna Ghar housing loan first time homeowner 5 percent 10 million",
    diagram: "loan-housing",
    evidence: `${EVIDENCE}, P13 Apna Ghar row`,
  },
];
