/**
 * Hub data — Balochistan portal, v2 tranche (12 new institutions).
 *
 * Source: ~/workspace/mybill-delivery/hub-v2-audit-sindh-kpk-balochistan-2026-12-10.md
 * (Balochistan table B1–B12; verified 10 Dec 2026). Every URL, step,
 * input, fee, helpline and warning below comes from that file's rows.
 * Index-verified rows (direct fetch failed, corroborated by indexed
 * official pages / recent guides) are flagged on their pages: BEF
 * Schools (homepage).
 * BEEF link hazard: link ONLY to verified specific scheme pages
 * (e.g. /out-of-province-new/, /download/) — never the homepage
 * “now open” link, which led to a gambling spam page on 19 and
 * 25 Nov 2026. No stipend amounts are published (BEEF does not
 * publish them).
 * Balochistan Health Card (B7) has NO Balochistan-specific portal —
 * no officialUrl is set; it routes internally to the federal Sehat
 * Sahulat eligibility page and explains the SMS 8500 route.
 */

import type { HubInstitution } from "./hubTypes";

const EVIDENCE =
  "hub-v2-audit-sindh-kpk-balochistan-2026-12-10.md, Balochistan table";

export const V2_INSTITUTIONS: HubInstitution[] = [
  {
    slug: "bbte-quetta-result",
    path: "/institution/bbte-quetta-result/",
    portal: "balochistan",
    name: "Balochistan Board of Technical Education — Result",
    shortName: "BBTE Result",
    dept: "Balochistan Board of Technical Education",
    category: "jobs",
    mode: "B",
    officialUrl: "https://www.bbte.edu.pk/results",
    officialLabel: "bbte.edu.pk",
    isNew: true,
    blurb:
      "Verify your BBTE result by roll number — DAE, HND, Matric Tech and DIT.",
    title: "BBTE Quetta Result Verification by Roll Number",
    description:
      "BBTE Quetta result verification by roll number at bbte.edu.pk/results — DAE, HND, Matric Tech and DIT.",
    intro: [
      "The Balochistan Board of Technical Education (BBTE), established in 1980 under the BBTE Ordinance, runs a result verification page at bbte.edu.pk/results. Its own wording is: “Result Verification … Individuals can only verify Examination Result using Roll Numbers” — with an “Enter Roll No.” field. The board covers DAE, HND, Matric Tech and DIT.",
      "One note: the latest news item on the board's site (DAE Annual Result 2023) is stale — but the result form itself is live. Departmental or institutional verification goes through the board's Contact Us page.",
    ],
    stepsEn: [
      "Open the BBTE results page at bbte.edu.pk/results.",
      "Enter your roll number in the “Enter Roll No.” field.",
      "Submit to verify your examination result.",
      "For departmental or institutional verification, use the board's Contact Us page.",
    ],
    stepsUr: [
      "BBTE results page bbte.edu.pk/results kholein.",
      "“Enter Roll No.” field mein apna roll number darj karein.",
      "Apne examination result ki verification ke liye submit karein.",
      "Departmental ya institutional verification ke liye board ke Contact Us page ka istemal karein.",
    ],
    inputs: [
      "Roll number",
    ],
    warnings: [
      "The board's latest news item (DAE Annual Result 2023) is stale — use the live result form, not the news list.",
      "Only individuals verify by roll number. Departmental or institutional verification goes through Contact Us.",
      "The Balochistan board is BBTE — do not confuse it with the Sindh board (SBTE) or the KP board (KPBTE).",
    ],
    faqs: [
      {
        q: "How do I verify my BBTE result?",
        a: "On bbte.edu.pk/results: enter your roll number in the “Enter Roll No.” field and submit.",
      },
      {
        q: "Which courses does BBTE cover?",
        a: "DAE, HND, Matric Tech and DIT.",
      },
      {
        q: "Can an institution verify a BBTE result?",
        a: "Yes — departmental and institutional verification goes through the board's Contact Us page. Individuals verify by roll number only.",
      },
      {
        q: "When was BBTE established?",
        a: "In 1980, under the BBTE Ordinance.",
      },
      {
        q: "Is BBTE the same as SBTE or KPBTE?",
        a: "No — BBTE is the Balochistan board. SBTE is Sindh's board and KPBTE is Khyber Pakhtunkhwa's board.",
      },
    ],
    related: [
      "b-tevta-balochistan-courses",
      "bbise-quetta-result",
      "bpsc-jobs",
    ],
    keywords: "BBTE Quetta result verification roll number DAE HND DIT",
    evidence: `${EVIDENCE}, B1 BBTE row`,
    diagram: "roll-bbte-quetta",
  },
  {
    slug: "b-tevta-balochistan-courses",
    path: "/institution/b-tevta-balochistan-courses/",
    portal: "balochistan",
    name: "Balochistan TEVTA — Courses & Admissions",
    shortName: "B-TEVTA Courses",
    dept: "Balochistan Technical Education & Vocational Training Authority",
    category: "municipal",
    mode: "B",
    officialUrl: "https://btevta.gob.pk",
    officialLabel: "btevta.gob.pk",
    isNew: true,
    blurb:
      "B-TEVTA courses, admission tests and training records — including the free NAVTTC “Mauqa Plus” selection test.",
    title: "B-TEVTA Balochistan Courses & Admission Tests",
    description:
      "B-TEVTA Balochistan courses and admissions: admission test datesheets, training records search and the free NAVTTC Mauqa Plus test — btevta.gob.pk.",
    intro: [
      "Balochistan TEVTA (B-TEVTA) publishes its Admission Test DateSheet (20 November 2026), a Training Records Search, and the NAVTTC & B-TEVTA Selection Test “Mauqa Plus” — free online registration, with a last date of 17 December 2026. Its assessment portal is at assessment.btevta.gob.pk and its institutional registration portal at registration.btevta.gob.pk.",
      "The Institutional Registration Portal covers affiliation and accreditation, certificate verification by QR code, and an accredited directory. No individual student result-check portal was evidenced — results go through the institutes.",
    ],
    stepsEn: [
      "Open the B-TEVTA website at btevta.gob.pk.",
      "Check the Admission Test DateSheet for your test date.",
      "For the NAVTTC “Mauqa Plus” selection test, register online for free before 17 December 2026.",
      "Use Training Records Search to look up training records.",
      "For certificate verification, use the QR code on the certificate through the Institutional Registration Portal.",
    ],
    stepsUr: [
      "B-TEVTA ki website btevta.gob.pk kholein.",
      "Apne test ki tareekh ke liye Admission Test DateSheet check karein.",
      "NAVTTC “Mauqa Plus” selection test ke liye 17 December 2026 se pehle muft online register karein.",
      "Training records dekhne ke liye Training Records Search istemal karein.",
      "Certificate ki verification ke liye certificate par QR code se Institutional Registration Portal ka istemal karein.",
    ],
    inputs: [
      "Course or test registration details",
    ],
    warnings: [
      "There is no individual student result-check portal for B-TEVTA — results go through the institutes.",
      "The “Mauqa Plus” selection test registration is free. Never pay anyone to register you for it.",
    ],
    faqs: [
      {
        q: "What is the B-TEVTA “Mauqa Plus” test?",
        a: "The NAVTTC & B-TEVTA Selection Test — free online registration, with a last date of 17 December 2026.",
      },
      {
        q: "Where do I find B-TEVTA admission test dates?",
        a: "On the Admission Test DateSheet at btevta.gob.pk (the 20 November 2026 datesheet was the latest at audit time).",
      },
      {
        q: "Can I check my B-TEVTA result online?",
        a: "No — no individual student result-check portal was evidenced. Results go through the institutes.",
      },
      {
        q: "How do I verify a B-TEVTA certificate?",
        a: "By the QR code on the certificate, through the Institutional Registration Portal at registration.btevta.gob.pk.",
      },
      {
        q: "What are the B-TEVTA sub-portals?",
        a: "Assessment at assessment.btevta.gob.pk and institutional registration at registration.btevta.gob.pk.",
      },
    ],
    related: [
      "bbte-quetta-result",
      "beef-balochistan-scholarship",
      "bpsc-jobs",
    ],
    keywords: "B-TEVTA Balochistan courses admission test Mauqa Plus NAVTTC",
    evidence: `${EVIDENCE}, B2 B-TEVTA row`,
  },
  {
    slug: "bef-balochistan-schools",
    path: "/institution/bef-balochistan-schools/",
    portal: "balochistan",
    name: "Balochistan Education Foundation — Schools",
    shortName: "BEF Schools",
    dept: "Balochistan Education Foundation",
    category: "municipal",
    mode: "B",
    officialUrl: "https://bef.org.pk",
    officialLabel: "bef.org.pk",
    isNew: true,
    isGuideOnly: true,
    indexVerified: true,
    blurb:
      "Balochistan Education Foundation schools — 2,795 schools in 39 districts, with a focus on girls' enrolment.",
    title: "Balochistan Education Foundation (BEF) Schools",
    description:
      "Balochistan Education Foundation: 2,795 BEF schools across 39 districts — community, fellowship and foundation-supported schools.",
    intro: [
      "The Balochistan Education Foundation (BEF) is an autonomous body established in 1994 by an Act of the Provincial Assembly. According to the School Education Department page (September 2026), there are 2,795 BEF schools across 39 districts — community, fellowship and foundation-supported schools — with a focus on girls' enrolment.",
      "No online application or status service was evidenced on bef.org.pk itself, so this is a guide page. The foundation's site is cited as official by the School Education Department, Balochistan (sed.gob.pk).",
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [
      "No online application or status service was found on bef.org.pk — do not trust a third-party site claiming BEF admissions or school status online.",
      "The school figures here come from the School Education Department page of September 2026.",
    ],
    faqs: [
      {
        q: "How many BEF schools are there in Balochistan?",
        a: "2,795 BEF schools across 39 districts, per the School Education Department page of September 2026.",
      },
      {
        q: "What kinds of schools does BEF run?",
        a: "Community, fellowship and foundation-supported schools, with a focus on girls' enrolment.",
      },
      {
        q: "Can I apply to a BEF school online?",
        a: "No online application or status service was evidenced on bef.org.pk — this page is a guide only.",
      },
      {
        q: "When was BEF established?",
        a: "In 1994, by an Act of the Provincial Assembly, as an autonomous body.",
      },
      {
        q: "What is the official BEF website?",
        a: "bef.org.pk — cited as official by the School Education Department, Balochistan (sed.gob.pk).",
      },
    ],
    related: [
      "beef-balochistan-scholarship",
      "b-tevta-balochistan-courses",
      "bbise-quetta-result",
    ],
    keywords: "Balochistan Education Foundation BEF schools girls enrolment",
    evidence: `${EVIDENCE}, B3 BEF Schools row`,
  },
  {
    slug: "beef-balochistan-scholarship",
    path: "/institution/beef-balochistan-scholarship/",
    portal: "balochistan",
    name: "Balochistan Education Endowment Fund — Scholarship",
    shortName: "BEEF Scholarship",
    dept: "Balochistan Education Endowment Fund",
    category: "municipal",
    mode: "B",
    officialUrl: "https://beef.org.pk/out-of-province-new/",
    officialLabel: "beef.org.pk",
    isNew: true,
    blurb:
      "BEEF scholarships from Matric to MS/MPhil — apply through your institution's BEEF focal person.",
    title: "BEEF Balochistan Scholarship — Apply via Focal Person",
    description:
      "BEEF Balochistan scholarships from Matric to MS/MPhil, need and merit based — apply through your institution's BEEF focal person.",
    intro: [
      "The Balochistan Education Endowment Fund (BEEF) gives scholarships from Matric to MS/MPhil, on need and merit. On 25 November 2026 the BEEF homepage said the Out of Province Scholarships Scheme and the DAE scholarship were open, with no last dates — the institution's focal person sets the date. The CMSPP PhD scheme (QS top 100 universities), session 2027, has a deadline of 30 April 2027. Matric district toppers get 10 scholarships per district (5 boys and 5 girls — 360 in total, based on 2025 Matric), and 14,500 scholarships for 2026 were reported.",
      "You are eligible with a Balochistan domicile and at least 60% marks or a CGPA of 3.0 (special quota: 45% or 2.5). You apply through your institution's BEEF focal person or financial aid office, and forms are downloadable from beef.org.pk — for example the Out of Province page and the downloads page.",
    ],
    stepsEn: [
      "Contact your institution's BEEF focal person or financial aid office.",
      "Download the application form from beef.org.pk — for example the Out of Province Scholarships page or the downloads page.",
      "Submit the form through your institution, by the date your focal person sets.",
      "For the CMSPP PhD scheme (session 2027), the deadline is 30 April 2027.",
    ],
    stepsUr: [
      "Apne institution ke BEEF focal person ya financial aid office se rabta karein.",
      "Application form beef.org.pk se download karein — masalan Out of Province Scholarships page ya downloads page se.",
      "Form apne institution ke zariye, focal person ki muqarrar tareekh tak, jama karwayein.",
      "CMSPP PhD scheme (session 2027) ki aakhri tareekh 30 April 2027 hai.",
    ],
    inputs: [
      "Balochistan domicile",
      "At least 60% marks or CGPA 3.0 (special quota: 45% or 2.5)",
      "Application through your institution's BEEF focal person",
    ],
    warnings: [
      "The “now open” link on the BEEF homepage led to a gambling spam page on 19 and 25 November 2026. Use only the specific scheme pages linked here — never a homepage “now open” link.",
      "BEEF does not publish stipend amounts. Anyone quoting a monthly stipend figure is not official.",
      "Last dates are set by your institution's focal person — the Out of Province and DAE schemes had no published last date at audit time.",
    ],
    faqs: [
      {
        q: "How do I apply for a BEEF scholarship?",
        a: "Through your institution's BEEF focal person or financial aid office — download the form from beef.org.pk and submit it through your institution.",
      },
      {
        q: "Who is eligible for a BEEF scholarship?",
        a: "Balochistan domicile holders with at least 60% marks or a CGPA of 3.0 (special quota: 45% or 2.5). Scholarships run from Matric to MS/MPhil.",
      },
      {
        q: "What is the CMSPP PhD deadline?",
        a: "30 April 2027, for session 2027 (QS top 100 universities).",
      },
      {
        q: "How many Matric topper scholarships are there per district?",
        a: "10 per district — 5 boys and 5 girls, 360 in total, based on 2025 Matric.",
      },
      {
        q: "How much is the BEEF stipend?",
        a: "BEEF does not publish stipend amounts, so no figure is given here. Anyone quoting a monthly stipend is not official.",
      },
    ],
    related: [
      "bef-balochistan-schools",
      "b-tevta-balochistan-courses",
      "bbte-quetta-result",
    ],
    keywords: "BEEF Balochistan scholarship focal person out of province CMSPP PhD",
    evidence: `${EVIDENCE}, B4 BEEF Scholarship row`,
    diagram: "scholarship-beef",
  },
  {
    slug: "balochistan-social-welfare-kumak",
    path: "/institution/balochistan-social-welfare-kumak/",
    portal: "balochistan",
    name: "Balochistan Social Welfare — KUMAK Programme",
    shortName: "KUMAK Programme",
    dept: "Social Welfare Department, Government of Balochistan",
    category: "municipal",
    mode: "B",
    officialUrl: "https://swd.balochistan.gov.pk",
    officialLabel: "swd.balochistan.gov.pk",
    isNew: true,
    isGuideOnly: true,
    blurb:
      "KUMAK Programme for persons with disabilities in Balochistan — register in person at your nearest Social Welfare office.",
    title: "Balochistan KUMAK Programme — Register In Person",
    description:
      "Balochistan KUMAK Programme: Rs 2 billion endowment for about 30,000 registered persons with disabilities — register in person at a Social Welfare office.",
    intro: [
      "The KUMAK Programme, run by the Balochistan Social Welfare Department, is a Rs 2 billion endowment for about 30,000 registered persons with disabilities. Registration is in person at your nearest Social Welfare Department office — no online application or status portal was found.",
      "The department's own site at swd.balochistan.gov.pk is indexed (About, News & Events, Capacity Building) and its phone is 081-920-1502. No document list was published for KUMAK registration — ask the office what to bring when you visit.",
    ],
    stepsEn: [
      "Visit your nearest Social Welfare Department office.",
      "Ask to register for the KUMAK Programme.",
      "Ask the office which documents to bring — no document list was published.",
      "Complete the registration in person at the office.",
    ],
    stepsUr: [
      "Apne qareebi Social Welfare Department ke daftar jayein.",
      "KUMAK Programme ke liye registration ka poochhein.",
      "Daftar se poochhein ke kaun se documents lane hain — koi document list shaya nahi hui.",
      "Registration daftar mein khud mukammal karein.",
    ],
    inputs: [
      "Registration in person at the nearest Social Welfare Department office",
      "Ask the office which documents to bring — no document list was published",
    ],
    warnings: [
      "There is no online application or status portal for KUMAK — registration is in person only. Anyone offering online KUMAK registration is not official.",
      "Never pay anyone to register you for the KUMAK Programme.",
    ],
    helpline: "081-920-1502",
    faqs: [
      {
        q: "What is the KUMAK Programme?",
        a: "A Balochistan Social Welfare Department programme — a Rs 2 billion endowment for about 30,000 registered persons with disabilities.",
      },
      {
        q: "How do I register for KUMAK?",
        a: "In person at your nearest Social Welfare Department office. There is no online application portal for KUMAK registration.",
      },
      {
        q: "What documents do I need for KUMAK?",
        a: "No document list was published — ask the office what to bring when you visit.",
      },
      {
        q: "What is the Social Welfare Department's phone number?",
        a: "081-920-1502. The department's site is swd.balochistan.gov.pk.",
      },
      {
        q: "Can I check my KUMAK status online?",
        a: "No — no online application or status portal was found. Registration and follow-up are in person at the office.",
      },
    ],
    related: [
      "bwwf-balochistan-worker-grants",
      "balochistan-health-card",
      "bpsc-jobs",
    ],
    keywords: "Balochistan KUMAK Programme Social Welfare disability registration",
    evidence: `${EVIDENCE}, B5 Balochistan Social Welfare KUMAK row`,
  },
  {
    slug: "bwwf-balochistan-worker-grants",
    diagram: "tracking-receipt",
    path: "/institution/bwwf-balochistan-worker-grants/",
    portal: "balochistan",
    name: "Balochistan Workers Welfare Fund — Worker Grants",
    shortName: "BWWF Worker Grants",
    dept: "Balochistan Workers Welfare Fund Board",
    category: "municipal",
    mode: "B",
    officialUrl: "https://bwwf.gob.pk/portal",
    officialLabel: "bwwf.gob.pk",
    isNew: true,
    blurb:
      "Apply for BWWF worker grants online — education scholarship, marriage grant, death grant, housing and Hajj.",
    title: "BWWF Balochistan Worker Grants — Apply Online",
    description:
      "BWWF Balochistan worker grants: education scholarship, marriage and death grants, worker housing and Hajj — apply and track online at bwwf.gob.pk/portal.",
    intro: [
      "The Balochistan Workers Welfare Fund (BWWF) runs an Online Services Portal — “Worker Welfare Board Services — Apply for worker welfare grants and track your application securely” — at bwwf.gob.pk/portal.",
      "The services are: Education Scholarship, Marriage Grant, Death Grant, Industrial Worker Housing, Mine Worker Housing, and the Hajj Application Form 2027 — each with a “Start Application” step — plus Apply Scholarship, Track Status and Public Complaint. Complaints are tracked with a secure tracking ID.",
    ],
    stepsEn: [
      "Open the BWWF portal at bwwf.gob.pk/portal.",
      "Choose your service — Education Scholarship, Marriage Grant, Death Grant, Industrial Worker Housing, Mine Worker Housing, or the Hajj Application Form 2027.",
      "Start the application and fill it in as the portal asks.",
      "Track your application or complaint with your secure tracking ID.",
    ],
    stepsUr: [
      "BWWF portal bwwf.gob.pk/portal kholein.",
      "Apni service muntakhib karein — Education Scholarship, Marriage Grant, Death Grant, Industrial Worker Housing, Mine Worker Housing, ya Hajj Application Form 2027.",
      "Application shuru karein aur portal ki hidayat ke mutabiq bharein.",
      "Apni application ya shikayat apne secure tracking ID se track karein.",
    ],
    inputs: [
      "Application details as the portal asks",
      "Tracking ID (for application status and complaint tracking)",
    ],
    warnings: [
      "Keep your tracking ID safe — it is how you track your application status and complaints.",
      "Only use bwwf.gob.pk/portal. Never pay anyone to apply for a BWWF grant for you.",
    ],
    faqs: [
      {
        q: "What grants can I apply for on the BWWF portal?",
        a: "Education Scholarship, Marriage Grant, Death Grant, Industrial Worker Housing, Mine Worker Housing, and the Hajj Application Form 2027.",
      },
      {
        q: "How do I apply for a BWWF grant?",
        a: "On the BWWF portal at bwwf.gob.pk/portal — choose your service and start the application.",
      },
      {
        q: "How do I track my BWWF application?",
        a: "With your secure tracking ID, through Track Status on the portal.",
      },
      {
        q: "Can I file a complaint on the BWWF portal?",
        a: "Yes — Public Complaint is one of the portal's services, and complaints are tracked with a secure tracking ID.",
      },
      {
        q: "Where is the BWWF homepage?",
        a: "bwwf.gob.pk — the services portal is at bwwf.gob.pk/portal.",
      },
    ],
    related: [
      "balochistan-social-welfare-kumak",
      "balochistan-health-card",
      "bpsc-jobs",
    ],
    keywords: "BWWF Balochistan worker grants scholarship marriage death Hajj housing",
    evidence: `${EVIDENCE}, B6 BWWF Worker Grants row`,
  },
  {
    slug: "balochistan-health-card",
    path: "/institution/balochistan-health-card/",
    portal: "balochistan",
    name: "Balochistan Health Card (Sehat Sahulat)",
    shortName: "Balochistan Health Card",
    dept: "Government of Balochistan (Sehat Sahulat / State Life Insurance)",
    category: "municipal",
    mode: "B",
    ctaInternal: {
      label: "Check Sehat Sahulat eligibility",
      href: "/institution/sehat-sahulat-eligibility/",
    },
    isNew: true,
    isGuideOnly: true,
    blurb:
      "Balochistan Health Card — check eligibility by SMS: send your CNIC to 8500. No Balochistan-specific portal exists.",
    title: "Balochistan Health Card — Check by SMS 8500",
    description:
      "Balochistan Health Card (Sehat Sahulat): check eligibility by SMS — send your CNIC to 8500. No Balochistan-specific portal exists.",
    intro: [
      "The Balochistan Health Card (Sehat Sahulat) was launched on 3 November 2023 by caretaker Chief Minister Ali Mardan Domki, with State Life Insurance. At launch it covered up to Rs 1,000,000 per family per year for about 2.3 million families, with 47 hospitals in Balochistan operational (Geo Fact Check) and 1,200 hospitals across Pakistan claimed.",
      "There is NO Balochistan-specific eligibility portal — do not trust any site claiming to be one. The check is through the federal Sehat Sahulat route: send your CNIC by SMS to 8500, or use the federal Sehat Sahulat eligibility page linked from this page. Funding has been strained: Dawn reported on 16 January 2026 that the finance department had released Rs 2.25 billion, with Rs 2.75 billion still outstanding to State Life.",
    ],
    stepsEn: [
      "Send your 13-digit CNIC by SMS to 8500 to check eligibility.",
      "Or use the federal Sehat Sahulat eligibility page linked from this page.",
      "For help, call the State Life helpline 0800-01001.",
    ],
    stepsUr: [
      "Eligibility check karne ke liye apna 13-digit CNIC SMS se 8500 par bhejein.",
      "Ya is page se link ki gayi federal Sehat Sahulat eligibility page ka istemal karein.",
      "Madad ke liye State Life helpline 0800-01001 par call karein.",
    ],
    inputs: [
      "13-digit CNIC (for the SMS 8500 check)",
    ],
    warnings: [
      "There is no Balochistan-specific health card portal. Any website claiming to be the Balochistan Health Card portal is not official.",
      "The check is by SMS to 8500 or through the federal Sehat Sahulat eligibility page — never share your CNIC with a stranger offering to check it for you.",
    ],
    helpline: "0800-01001",
    faqs: [
      {
        q: "How do I check Balochistan Health Card eligibility?",
        a: "By SMS — send your 13-digit CNIC to 8500 — or through the federal Sehat Sahulat eligibility page linked from this page.",
      },
      {
        q: "Is there a Balochistan Health Card website?",
        a: "No — no Balochistan-specific eligibility portal was found. The check is the federal Sehat Sahulat SMS 8500 route.",
      },
      {
        q: "When was the Balochistan Health Card launched?",
        a: "On 3 November 2023, by caretaker Chief Minister Ali Mardan Domki, with State Life Insurance.",
      },
      {
        q: "How many families does it cover?",
        a: "About 2.3 million families, with up to Rs 1,000,000 per family per year at launch, and 47 hospitals in Balochistan operational.",
      },
      {
        q: "What is the State Life helpline?",
        a: "0800-01001.",
      },
    ],
    related: [
      "bwwf-balochistan-worker-grants",
      "balochistan-social-welfare-kumak",
      "bef-balochistan-schools",
    ],
    keywords: "Balochistan Health Card Sehat Sahulat SMS 8500 State Life eligibility",
    evidence: `${EVIDENCE}, B7 Balochistan Health Card row`,
    diagram: "cnic-card",
  },
  {
    slug: "balochistan-e-stamping",
    path: "/institution/balochistan-e-stamping/",
    portal: "balochistan",
    name: "Balochistan e-Stamping",
    shortName: "Balochistan e-Stamping",
    dept: "Board of Revenue, Balochistan",
    category: "land",
    mode: "B",
    officialUrl: "https://estamping.gob.pk",
    officialLabel: "estamping.gob.pk",
    isNew: true,
    indexVerified: true,
    blurb:
      "Balochistan e-Stamping — online challans, stamp verification, DC valuation and tracking, 24/7.",
    title: "Balochistan e-Stamping — Challan & Verification",
    description:
      "Balochistan e-Stamping: online Challan 32-A, stamp verification, DC valuation and tracking — estamping.gob.pk, 24/7.",
    intro: [
      "Balochistan e-Stamping, run by the Board of Revenue, Balochistan, offers online challans, reprinting, DC valuation, stamp verification and tracking, 24/7 — shown in a Board of Revenue video dated 1 January 2025. The Bank of Punjab is the e-stamping bank under its agreement with the Board of Revenue.",
      "One limit to know: a guide checked on 1 October 2026 found the DC valuation tool lists only Quetta in its district menu — the online side is lagging the plan. The challan used is Challan Form 32-A.",
    ],
    stepsEn: [
      "Open the Balochistan e-Stamping portal at estamping.gob.pk.",
      "Generate your Challan Form 32-A online.",
      "Pay through the Bank of Punjab, the e-stamping bank.",
      "Verify a stamp or track your challan on the portal.",
    ],
    stepsUr: [
      "Balochistan e-Stamping portal estamping.gob.pk kholein.",
      "Online Challan Form 32-A generate karein.",
      "Bank of Punjab — e-stamping bank — ke zariye payment karein.",
      "Portal par stamp verify karein ya apna challan track karein.",
    ],
    inputs: [
      "Stamp or challan details",
    ],
    warnings: [
      "The DC valuation tool lists only Quetta in its district menu — the online side is lagging the plan.",
      "The Bank of Punjab is the e-stamping bank. Only use estamping.gob.pk.",
    ],
    faqs: [
      {
        q: "How do I generate a Balochistan e-stamp challan?",
        a: "On estamping.gob.pk: generate Challan Form 32-A online and pay through the Bank of Punjab.",
      },
      {
        q: "Can I verify a Balochistan stamp online?",
        a: "Yes — stamp verification and tracking are on the e-Stamping portal, 24/7.",
      },
      {
        q: "Which bank handles Balochistan e-Stamping payments?",
        a: "The Bank of Punjab, under its agreement with the Board of Revenue, Balochistan.",
      },
      {
        q: "Does the DC valuation tool cover every district?",
        a: "No — a guide checked on 1 October 2026 found it lists only Quetta in the district menu.",
      },
      {
        q: "What is the Balochistan e-Stamping portal address?",
        a: "estamping.gob.pk (also written www.estamping.gob.pk).",
      },
    ],
    related: [
      "balochistan-land-record",
      "bra-balochistan-sales-tax",
      "qda-quetta-housing-schemes",
    ],
    keywords: "Balochistan e-Stamping Challan 32-A stamp verification Bank of Punjab",
    evidence: `${EVIDENCE}, B8 Balochistan e-Stamping row`,
    diagram: "challan-32a-balochistan",
  },
  {
    slug: "bra-balochistan-sales-tax",
    path: "/institution/bra-balochistan-sales-tax/",
    portal: "balochistan",
    name: "Balochistan Revenue Authority — Sales Tax e-Filing",
    shortName: "BRA e-Filing",
    dept: "Balochistan Revenue Authority",
    category: "tax",
    mode: "B",
    officialUrl: "https://e.bra.gob.pk",
    officialLabel: "e.bra.gob.pk",
    isNew: true,
    blurb:
      "File Balochistan sales tax on services (BST-03) and check the Active Taxpayer List by NTN or CNIC — no login.",
    title: "BRA Balochistan Sales Tax e-Filing — BST-03",
    description:
      "BRA Balochistan sales tax e-filing: e-registration, BST-03 returns and PSID payment on e.bra.gob.pk — ATL search by NTN or CNIC, no login.",
    intro: [
      "The Balochistan Revenue Authority's e-BRA portal at e.bra.gob.pk offers e-registration (with an NTN, or a no-NTN provisional certificate valid for 30 days), e-enrolment, the sales tax on services return (BST-03) and PSID payment. The authority's homepage is at bra.gob.pk.",
      "The Active Taxpayer List (ATL) search needs no login: choose NTN or CNIC, type the number without dashes, enter the picture code and search — the form was read on 17 November 2026. The authority's office is at Kalat Mall, 1st Floor, Raisani Road, Quetta.",
    ],
    stepsEn: [
      "Open the e-BRA portal at e.bra.gob.pk.",
      "E-register with your NTN — or take a no-NTN provisional certificate, valid for 30 days — and complete e-enrolment.",
      "File your sales tax on services return (BST-03).",
      "Pay through PSID.",
      "To check the Active Taxpayer List without logging in: choose NTN or CNIC, type the number without dashes, enter the picture code and search.",
    ],
    stepsUr: [
      "e-BRA portal e.bra.gob.pk kholein.",
      "Apne NTN se e-register karein — ya baghair NTN ke 30 din ke liye valid provisional certificate lein — aur e-enrolment mukammal karein.",
      "Apna sales tax on services return (BST-03) file karein.",
      "PSID se payment karein.",
      "Active Taxpayer List baghair login ke check karne ke liye: NTN ya CNIC muntakhib karein, number baghair dash ke likhein, picture code darj karein aur search karein.",
    ],
    inputs: [
      "NTN or CNIC (ATL search needs no login)",
      "BST-03 return details",
    ],
    warnings: [
      "A provisional certificate without an NTN is valid for 30 days only.",
      "Only use e.bra.gob.pk for e-filing and bra.gob.pk for the authority's homepage.",
    ],
    helpline: "081-2452073",
    faqs: [
      {
        q: "How do I file a Balochistan sales tax return?",
        a: "On the e-BRA portal at e.bra.gob.pk: e-register, file the BST-03 return and pay through PSID.",
      },
      {
        q: "Can I check the Balochistan Active Taxpayer List without logging in?",
        a: "Yes — choose NTN or CNIC, type the number without dashes, enter the picture code and search.",
      },
      {
        q: "Can I register without an NTN?",
        a: "Yes — a no-NTN provisional certificate is available, valid for 30 days.",
      },
      {
        q: "What is the BRA helpline?",
        a: "081-2452073 or 081-2092667. Support email is esupport@bra.gob.pk.",
      },
      {
        q: "Where is the BRA office?",
        a: "Kalat Mall, 1st Floor, Raisani Road, Quetta.",
      },
    ],
    related: [
      "balochistan-e-stamping",
      "balochistan-land-record",
      "qda-quetta-housing-schemes",
    ],
    keywords: "BRA Balochistan sales tax e-filing BST-03 PSID ATL taxpayer list",
    evidence: `${EVIDENCE}, B9 BRA e-Filing row`,
    diagram: "tax-bst03",
  },
  {
    slug: "qda-quetta-housing-schemes",
    path: "/institution/qda-quetta-housing-schemes/",
    portal: "balochistan",
    name: "Quetta Development Authority — Housing Schemes",
    shortName: "QDA Housing Schemes",
    dept: "Quetta Development Authority",
    category: "land",
    mode: "B",
    officialUrl: "https://qda.gob.pk",
    officialLabel: "qda.gob.pk",
    isNew: true,
    blurb:
      "QDA approved, under-process and illegal housing scheme lists — check the PDFs before you pay for a plot.",
    title: "QDA Quetta Housing Schemes — Approved Lists",
    description:
      "QDA Quetta housing schemes: approved, under-process and illegal scheme lists as PDFs, plus QDA Enclave balloting lists — qda.gob.pk.",
    intro: [
      "The Quetta Development Authority (QDA) publishes its Approved, Under Process and Illegal private housing scheme lists as downloadable PDFs, plus QDA Enclave balloting lists of successful allottees by name, father's name, CNIC, form and plot. The site also gives the procedures for NOC and planning permission — 43 days in total for a private scheme's planning permission.",
      "There is no online lookup by CNIC or plot — the lists are PDFs to download and check. Verify a scheme on the lists before you pay for a plot.",
    ],
    stepsEn: [
      "Open the QDA website at qda.gob.pk.",
      "Download the Approved, Under Process and Illegal private housing scheme lists.",
      "Check the scheme you are considering against the lists.",
      "For QDA Enclave, check the balloting lists of successful allottees.",
    ],
    stepsUr: [
      "QDA ki website qda.gob.pk kholein.",
      "Approved, Under Process aur Illegal private housing scheme lists download karein.",
      "Jis scheme par aap ghaur kar rahe hain, usay lists se check karein.",
      "QDA Enclave ke liye kamyab allottees ki balloting lists check karein.",
    ],
    inputs: [
      "Scheme name (to check the PDF lists — there is no CNIC or plot lookup)",
    ],
    warnings: [
      "There is no online lookup by CNIC or plot — the scheme lists are PDFs. Do not trust any site that claims to check a QDA plot online.",
      "Verify a scheme on the QDA lists before you pay for a plot.",
    ],
    faqs: [
      {
        q: "How do I check if a Quetta housing scheme is approved?",
        a: "On qda.gob.pk: download the Approved, Under Process and Illegal private housing scheme lists and check the scheme against them.",
      },
      {
        q: "Can I look up a QDA plot by CNIC online?",
        a: "No — there is no online lookup by CNIC or plot. The lists are downloadable PDFs.",
      },
      {
        q: "What do the QDA Enclave balloting lists show?",
        a: "Successful allottees by name, father's name, CNIC, form and plot.",
      },
      {
        q: "How long does private scheme planning permission take?",
        a: "43 days in total, per the QDA procedures.",
      },
      {
        q: "What procedures does the QDA site explain?",
        a: "Procedures for NOC and planning permission for private housing schemes.",
      },
    ],
    related: [
      "balochistan-land-record",
      "balochistan-e-stamping",
      "gda-gwadar",
    ],
    keywords: "QDA Quetta housing schemes approved illegal Enclave balloting NOC",
    evidence: `${EVIDENCE}, B10 QDA Housing Schemes row`,
  },
  {
    slug: "gda-gwadar",
    path: "/institution/gda-gwadar/",
    portal: "balochistan",
    name: "Gwadar Development Authority",
    shortName: "GDA Gwadar",
    dept: "Gwadar Development Authority",
    category: "land",
    mode: "B",
    officialUrl: "https://gda.gov.pk",
    officialLabel: "gda.gov.pk",
    isNew: true,
    isGuideOnly: true,
    blurb:
      "Gwadar Development Authority — departments, projects and master plan; forms are in person at the Front Office.",
    title: "Gwadar Development Authority (GDA) — Guide",
    description:
      "Gwadar Development Authority: departments, 137 projects and the master plan — building plan and transfer forms in person at the Front Office.",
    intro: [
      "The Gwadar Development Authority (GDA) lists its departments — Land Management, Town Planning, Buildings Control, Engineering, IT and others — a projects list of 137 entries, the master plan and the CBD, on its website at gda.gov.pk.",
      "There is no online application, status or verification portal for GDA. Its FAQs describe in-person Front Office / One Window Operation forms: Form A1/A2 for building plans, and transfer forms at Rs 150.",
    ],
    stepsEn: [
      "Visit the GDA Front Office / One Window Operation in person.",
      "Collect the form you need — Form A1/A2 for a building plan, or a transfer form (Rs 150).",
      "Submit the form in person at the Front Office.",
    ],
    stepsUr: [
      "GDA Front Office / One Window Operation khud jayein.",
      "Apna form lein — building plan ke liye Form A1/A2, ya transfer form (Rs 150).",
      "Form Front Office mein khud jama karwayein.",
    ],
    inputs: [
      "In-person forms: Form A1/A2 (building plan), transfer forms (Rs 150)",
    ],
    warnings: [
      "There is no online application, status or verification portal for GDA — forms are in person only. Anyone offering an online GDA service is not official.",
    ],
    faqs: [
      {
        q: "Can I apply to GDA online?",
        a: "No — there is no online application, status or verification portal. Forms are in person at the Front Office / One Window Operation.",
      },
      {
        q: "Which forms does GDA use?",
        a: "Form A1/A2 for building plans, and transfer forms at Rs 150.",
      },
      {
        q: "What is on the GDA website?",
        a: "Its departments, a projects list of 137 entries, the master plan and the CBD.",
      },
      {
        q: "Which departments does GDA have?",
        a: "Land Management, Town Planning, Buildings Control, Engineering, IT and others.",
      },
      {
        q: "What is the official GDA website?",
        a: "gda.gov.pk.",
      },
    ],
    related: [
      "qda-quetta-housing-schemes",
      "balochistan-land-record",
      "balochistan-e-stamping",
    ],
    keywords: "GDA Gwadar Development Authority master plan building plan transfer form",
    evidence: `${EVIDENCE}, B11 GDA row`,
  },
  {
    slug: "benazir-kissan-card-balochistan",
    path: "/institution/benazir-kissan-card-balochistan/",
    portal: "balochistan",
    name: "Benazir Kissan Card Balochistan",
    shortName: "Benazir Kissan Card",
    dept: "Agriculture Extension Department, Government of Balochistan",
    category: "municipal",
    mode: "B",
    officialUrl: "https://balochistankissan.gob.pk",
    officialLabel: "balochistankissan.gob.pk",
    isNew: true,
    blurb:
      "Register for the Benazir Kissan Card in Balochistan by CNIC — free registration, HBL Konnect, app on Android and iOS.",
    title: "Benazir Kissan Card Balochistan — Register by CNIC",
    description:
      "Benazir Kissan Card Balochistan: farmer registration and status check by CNIC on balochistankissan.gob.pk — free, with HBL Konnect.",
    intro: [
      "The Benazir Kissan Card Balochistan — “Kissan Balochistan” — is run by the Agriculture Extension Department, Government of Balochistan, with HBL Konnect. Farmers register on balochistankissan.gob.pk and can check their Registration Status by CNIC (in the format 12345-1234567-1, with hyphens added automatically). A Benazir Kissan Card mobile app is available on Android and iOS, and district Deputy Director Agriculture (Extension) offices also handle registration.",
      "Registration is free. The documents are your CNIC, land ownership or tenancy proof, a mobile number, and sometimes a photo. The registered-farmers counter stood at 111,255 on 12 October 2026 and 113,852 on 24 November 2026.",
    ],
    stepsEn: [
      "Open the Kissan Balochistan portal at balochistankissan.gob.pk.",
      "Open Farmer Registration and register with your CNIC and documents.",
      "Check your Registration Status by CNIC — type it as 12345-1234567-1; hyphens are added automatically.",
      "Or use the Benazir Kissan Card mobile app, or visit your district Deputy Director Agriculture (Extension) office.",
    ],
    stepsUr: [
      "Kissan Balochistan portal balochistankissan.gob.pk kholein.",
      "Farmer Registration kholein aur apne CNIC aur documents se register karein.",
      "Apni Registration Status CNIC se check karein — 12345-1234567-1 ki format mein likhein; hyphen khud lag jate hain.",
      "Ya Benazir Kissan Card mobile app istemal karein, ya apne zila ke Deputy Director Agriculture (Extension) office jayein.",
    ],
    inputs: [
      "CNIC",
      "Land ownership or tenancy proof",
      "Mobile number",
      "Photo (sometimes)",
    ],
    warnings: [
      "Registration is free — never pay anyone to register you for the Benazir Kissan Card.",
      "Use only balochistankissan.gob.pk or the official mobile app. The KP Kissan Card is a different, older scheme — this page is for Balochistan only.",
    ],
    helpline: "0311-1333294",
    faqs: [
      {
        q: "How do I register for the Benazir Kissan Card in Balochistan?",
        a: "On balochistankissan.gob.pk (Farmer Registration), through the mobile app, or at your district Deputy Director Agriculture (Extension) office — free of charge.",
      },
      {
        q: "How do I check my Kissan Card registration status?",
        a: "On balochistankissan.gob.pk, by CNIC — type it as 12345-1234567-1; hyphens are added automatically.",
      },
      {
        q: "What documents do I need?",
        a: "Your CNIC, land ownership or tenancy proof, a mobile number, and sometimes a photo.",
      },
      {
        q: "Does Benazir Kissan Card registration cost anything?",
        a: "No — there is no registration fee.",
      },
      {
        q: "How many farmers are registered?",
        a: "111,255 on 12 October 2026 and 113,852 on 24 November 2026, per the portal's counter.",
      },
    ],
    related: [
      "bwwf-balochistan-worker-grants",
      "balochistan-social-welfare-kumak",
      "balochistan-health-card",
    ],
    keywords: "Benazir Kissan Card Balochistan farmer registration CNIC HBL Konnect",
    evidence: `${EVIDENCE}, B12 Benazir Kissan Card Balochistan row`,
    diagram: "cnic-card",
  },
];
