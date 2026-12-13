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
    category: "boards",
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
      "Technical-education results in Balochistan sit with a separate board from the school board, and that distinction is the first thing a DAE, HND, Matric Tech or DIT candidate needs to get right. BBISE Quetta handles SSC and HSSC; BBTE, established in 1980 under the BBTE Ordinance, is the board whose result verification page at bbte.edu.pk/results covers the technical and diploma examinations. Searching the school board's portal for a diploma result, or the technical board's page for a Matric result, wastes result-day time in exactly the week when admissions and job applications are waiting on the outcome.",
      "The verification itself is deliberately narrow: the board's own wording limits it to individuals verifying an examination result by roll number, through the single \"Enter Roll No.\" field. That makes the roll number the whole key, so copy it from your roll-number slip or admit card rather than from memory, and re-check it digit by digit if the page returns nothing. A result that does not appear may simply mean the board has not published that session yet — the board's news list is not a reliable guide to this, since its latest item still refers to the DAE Annual Result 2023 even though the form itself is live.",
      "Institutions follow a different route. An employer, a college or a government department that needs to verify a BBTE result for appointment or admission does not use the public roll-number form; departmental and institutional verification goes through the board's Contact Us page. Keeping the two routes apart protects candidates as well: if someone asks you to pay for an institutional-style verification letter, or offers to \"confirm\" your result through a private channel, that is not how this board works. And when comparing boards across provinces, remember BBTE is Balochistan's — SBTE is Sindh's technical board and KPBTE is Khyber Pakhtunkhwa's, each with its own results.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/TECHNICAL_COLLEGE_FOR_WOMEN_-_panoramio.jpg/960px-TECHNICAL_COLLEGE_FOR_WOMEN_-_panoramio.jpg",
      alt: "A technical college building",
      caption: "A technical college building. Photo: Saif Gill, CC BY 3.0, via Wikimedia Commons.",
      width: 900,
      height: 675,
      variant: "card",
      after: 2,
    },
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
    category: "jobs",
    mode: "B",
    officialUrl: "https://registration.btevta.gob.pk/portal/candidate/auth",
    officialLabel: "registration.btevta.gob.pk",
    isNew: true,
    blurb:
      "B-TEVTA Balochistan free courses, institutes, Mauqa Plus admission test, merit list and how to apply online with CNIC — official portals and steps explained.",
    title: "B-TEVTA Balochistan Courses & Admission | MyBillPak",
    description:
      "B-TEVTA Balochistan free courses, institutes, Mauqa Plus admission test, merit list and how to apply online with CNIC — official portals and steps explained.",
    h1: "B-TEVTA Balochistan Courses, Institutes and Admission Test",
    ctaLabel: "Apply on the B-TEVTA candidate portal",
    ctaNote:
      "You are leaving MyBillPak for the B-TEVTA candidate portal. Create your candidate account there with your CNIC or B-Form — MyBillPak cannot apply for you.",
    hideCtaUrl: true,
    ogImage: "/og-jobs-courses.png",
    lastUpdated: "2026-12-13",
    dateLabel: "Last updated",
    faqHeading: "B-TEVTA admission questions applicants ask",
    quickFacts: [
      { label: "Authority", value: "Balochistan Technical Education & Vocational Training Authority (B-TEVTA), Government of Balochistan" },
      { label: "Apply", value: "registration.btevta.gob.pk candidate portal (CNIC or B-Form account)" },
      { label: "Admission test / merit", value: "assessment.btevta.gob.pk (Mauqa Plus, with NAVTTC)" },
      { label: "Reach", value: "accredited institutes across all 41 districts (candidate portal wording)" },
      { label: "Helpline", value: "081-2088942 · support.it@btevta.gob.pk" },
    ],
    intro: [
      "B-TEVTA is Balochistan's own technical education authority, and its course catalogue is wider than the short trade lists that circulate on social media. Alongside the free short courses run under the Chief Minister Balochistan Youth Skills Development Programme, the authority lists multi-year diploma routes at technical training centres and polytechnics. This page separates those two tracks, shows where each application actually happens, and explains the computer-based admission test that decides seats on the free programme.",
    ],
    sections: [
      { type: "heading", level: 2, text: "Two different tracks under one authority" },
      {
        type: "paragraph",
        text: "The first track is the free, government-funded short-course programme. B-TEVTA's candidate portal describes it as the Chief Minister Balochistan Youth Skills Development Programme, delivered through accredited institutes across all 41 districts, with B-TEVTA and NVQF-recognised certification. The second track is the authority's regular institute system: vocational training centres offering hands-on trades over roughly six to twelve months, technical training centres with certified diploma programmes of two to three years, and three-year DAE routes in electrical, mechanical, electronics and IT & networking listed on the official courses page. DigiBiz digital-entrepreneurship training and an overseas-employment stream also appear in that catalogue. A young person choosing between a three-month trade and a three-year diploma is really choosing between earning soon and qualifying deeper, and the application route differs for each.",
      },
      {
        type: "svgFigure",
        svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 306\" width=\"360\" height=\"306\"><rect x=\"30\" y=\"8\" width=\"300\" height=\"56\" rx=\"14\" fill=\"#e0f2fe\" stroke=\"#0369a1\" stroke-width=\"1.5\"/><text x=\"180\" y=\"41\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#0c4a6e\">Create candidate account</text><path d=\"M180 66 v16 m-6 -6 l6 7 l6 -7\" stroke=\"#0369a1\" stroke-width=\"2\" fill=\"none\"/><rect x=\"30\" y=\"86\" width=\"300\" height=\"56\" rx=\"14\" fill=\"#e0f2fe\" stroke=\"#0369a1\" stroke-width=\"1.5\"/><text x=\"180\" y=\"119\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#0c4a6e\">Choose district and trade</text><path d=\"M180 144 v16 m-6 -6 l6 7 l6 -7\" stroke=\"#0369a1\" stroke-width=\"2\" fill=\"none\"/><rect x=\"30\" y=\"164\" width=\"300\" height=\"56\" rx=\"14\" fill=\"#e0f2fe\" stroke=\"#0369a1\" stroke-width=\"1.5\"/><text x=\"180\" y=\"197\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#0c4a6e\">Download admit slip</text><path d=\"M180 222 v16 m-6 -6 l6 7 l6 -7\" stroke=\"#0369a1\" stroke-width=\"2\" fill=\"none\"/><rect x=\"30\" y=\"242\" width=\"300\" height=\"56\" rx=\"14\" fill=\"#e0f2fe\" stroke=\"#0369a1\" stroke-width=\"1.5\"/><text x=\"180\" y=\"275\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"600\" fill=\"#0c4a6e\">Computer-based test and merit list</text></svg>",
        alt: "Four steps: create a B-TEVTA candidate account, choose district and trade, download the admit slip, then sit the computer-based test and check the merit list.",
        caption: "The B-TEVTA free-programme route, from candidate account to merit list.",
        width: 360,
        height: 306,
      },
      { type: "heading", level: 2, text: "What the free programme is offering right now" },
      {
        type: "paragraph",
        text: "Course lists on the free programme change by batch, so treat any screenshot of trades as a snapshot, not a promise. When this page was checked, the Mauqa Plus assessment portal — the joint NAVTTC and B-TEVTA selection-test site — showed featured courses including care work for older adults and patient care, IT boot camps in sales, digital marketing and e-commerce, RO plant technician, mining trades, and construction trades such as plumber, shuttering carpenter and electrician. The portal carried a last date to apply of 17 December 2026 for that round. Because batches open and close on the same pages, the only reliable list is the one showing as open in your candidate account on the day you apply; check the official portal for the latest courses and closing date before travelling anywhere.",
      },
      { type: "heading", level: 2, text: "Institutes: check the register before you trust a name" },
      {
        type: "paragraph",
        text: "B-TEVTA publishes a public institutes directory on its registration portal, listing the technical and vocational institutes registered with it — 61 institutes when checked. The register mixes government polytechnics (including Quetta, Muslim Bagh, Panjgur, Khanozai and Uthal, plus the Government College of Technology Quetta and the girls' polytechnic on Saryab Road), technical training centres in places such as Gwadar, Hub, Khuzdar, Loralai, Sibi and Sui, vocational institutes for women in Kalat and Quetta, and private or welfare-run centres. If a centre near you claims B-TEVTA affiliation but does not appear in that directory, ask it to show its registration and use the portal's Verify Registration option before paying anything or handing over original documents.",
      },
      { type: "heading", level: 2, text: "Who can apply, and what you need" },
      {
        type: "paragraph",
        text: "The candidate portal is built around identity: you register with your CNIC or B-Form number, a mobile number and an email address, then sign in with the CNIC or email you registered. Account recovery runs through a six-digit one-time code sent to the registered email, so use an inbox you actually control. Trade-level eligibility — minimum education, age band or gender-specific seats — is set per course and per batch, and the authority does not publish one blanket rule covering every trade; read the eligibility line on the specific course inside the portal, and check the official portal for the latest figure or condition if a course page is silent. Keep your CNIC or B-Form, education documents and a recent photograph ready, because enrolment at the institute will ask to see originals even when the online form accepted uploads.",
      },
      { type: "heading", level: 2, text: "Applying step by step" },
      {
        type: "list", ordered: true,
        items: [
          "Open the B-TEVTA candidate portal and create a candidate account with your name exactly as printed on your CNIC or B-Form.",
          "Sign in and browse the open courses, filtering by your district so you only see institutes you can realistically reach daily.",
          "Choose a trade whose duration and location fit your circumstances, then submit the application before the batch closing date shown on the portal.",
          "Watch your registered email and the assessment portal for the test schedule; admission to the free programme is through a selection test, not first-come-first-served.",
          "Download your admit slip from the assessment portal using your CNIC and mobile number.",
          "Sit the computer-based test at the centre named on the slip, then check the published result and merit position online.",
        ],
      },
      { type: "heading", level: 2, text: "The admission test, merit list and enrolment" },
      {
        type: "paragraph",
        text: "Mauqa Plus describes its test as computer-based: you reach the examination centre before the reporting time, answer questions on a computer while your work saves automatically, and later view your marks and merit position online once results are announced. Bring the printed roll number slip and your original CNIC or B-Form; the portal states that phones and calculators are not allowed. Selection follows merit within the trade and district, so a high score in an oversubscribed Quetta trade can still miss a seat while the same score succeeds elsewhere — applying for a realistic district institute is a strategy, not a compromise. After the merit list, enrolment is completed at the institute itself, which is where document verification and class allocation happen.",
      },
      { type: "heading", level: 2, text: "Fees, stipend and certificate — what is actually confirmed" },
      {
        type: "paragraph",
        text: "The candidate portal presents the Youth Skills Development Programme courses as free and B-TEVTA-offered, and the assessment portal advertises free online registration. Beyond that, be careful: stipend amounts, toolkits and placement promises appear in programme publicity, but no stipend figure was confirmed on the official pages read for this guide, so check the official portal for the latest figure and never pay an agent who quotes you a stipend amount in exchange for a fee. Regular diploma and DAE routes at polytechnics sit outside the free short-course programme and can carry their own fee structure; ask the institute for its notified fee in writing before admission. On completion, the free programme's certification is described by B-TEVTA as B-TEVTA and NVQF recognised, which is the wording to look for on any certificate offered to you.",
      },
      { type: "heading", level: 2, text: "Problems applicants hit, and the complaint route" },
      {
        type: "paragraph",
        text: "The commonest failures are mundane: a CNIC typed with dashes where the form expects plain digits, an email address the applicant cannot open when the recovery code arrives, and a mobile number that has changed since registration. Fix the email problem first, because account recovery depends on it. If a centre demands money for a seat on a programme advertised as free, or a person offers a guaranteed merit position, treat that as a red flag and report it to B-TEVTA on its published helpline 081-2088942 or at support.it@btevta.gob.pk, keeping screenshots and the person's number. For test-day problems — a slip that will not download, a name spelled differently from your CNIC — contact the authority before the test date rather than arguing at the centre gate.",
      },
      { type: "heading", level: 2, text: "B-TEVTA or NAVTTC: which door is yours?" },
      {
        type: "paragraph",
        text: "NAVTTC is the federal commission for technical and vocational training; B-TEVTA is Balochistan's provincial authority that actually runs institutes in the province. Mauqa Plus is where the two meet: a joint NAVTTC and B-TEVTA initiative delivering courses in Balochistan through B-TEVTA. In practice, a Balochistan resident applies through the B-TEVTA candidate portal and sits the Mauqa Plus test, whatever logo heads the advertisement. NAVTTC's own national programmes, advertised separately, are a different application again — read which portal an advertisement sends you to before creating duplicate accounts.",
      },
      { type: "heading", level: 2, text: "Roman Urdu mein mukhtasar rehnumai" },
      {
        type: "paragraph",
        text: "B-TEVTA Balochistan ki sarkari technical taleem ki authority hai. Muft short courses ke liye registration.btevta.gob.pk par apne CNIC ya B-Form se candidate account banayein, apne zila aur trade ka intikhab karein, aur darkhwast jama karein. Dakhla computer-based test se hota hai, jis ki roll number slip assessment.btevta.gob.pk se CNIC aur mobile number se download hoti hai. Merit list online lagti hai. Kisi agent ko seat ya stipend ke naam par paisay na dein; masla ho to helpline 081-2088942 par rabta karein.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "More Balochistan courses, results and jobs" },
      {
        type: "richParagraph",
        segments: [
          { text: "Browse the " },
          { label: "Balochistan portal hub", href: "/balochistan-portal/" },
          { text: " for the full list of services, or compare these related guides:" },
        ],
      },
      {
        type: "links",
        items: [
          { label: "NAVTTC free courses", href: "/institution/navttc-free-courses/" },
          { label: "Balochistan Board of Technical Education result", href: "/institution/bbte-quetta-result/" },
          { label: "BEEF Balochistan scholarship", href: "/institution/beef-balochistan-scholarship/" },
          { label: "DigiSkills free courses", href: "/institution/digiskills-free-courses/" },
          { label: "BPSC jobs", href: "/institution/bpsc-jobs/" },
        ],
      },
    ],
    sources: [
      { label: "B-TEVTA official courses page", href: "https://btevta.gob.pk/courses" },
      { label: "B-TEVTA candidate portal (apply online)", href: "https://registration.btevta.gob.pk/portal/candidate/auth" },
      { label: "B-TEVTA registered institutes directory", href: "https://registration.btevta.gob.pk/portal/directory" },
      { label: "Mauqa Plus assessment portal (NAVTTC + B-TEVTA)", href: "https://assessment.btevta.gob.pk/" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    helpline: "081-2088942",
    faqs: [
      { q: "Are B-TEVTA courses really free?", a: "The Youth Skills Development Programme short courses are presented on the candidate portal as free, with free online registration on the assessment portal. Regular diploma routes can have their own fees, so confirm with the institute." },
      { q: "Where do I apply for B-TEVTA admission?", a: "On the candidate portal at registration.btevta.gob.pk, where you create an account with your CNIC or B-Form and apply for open courses in your district." },
      { q: "What is Mauqa Plus?", a: "It is the joint NAVTTC and B-TEVTA selection-test portal where admit slips, test schedules, results and merit lists for the free programme are published." },
      { q: "How do I download my B-TEVTA roll number slip?", a: "From the assessment portal, using your CNIC and mobile number, before your test date." },
      { q: "What should I bring to the admission test?", a: "Your printed roll number slip and original CNIC or B-Form. Phones and calculators are not allowed, per the portal." },
      { q: "Is there a stipend for trainees?", a: "Programme publicity mentions support for trainees, but no amount was confirmed on the official pages checked here. Check the official portal for the latest figure and do not pay anyone quoting one." },
      { q: "How can I check if an institute is genuinely registered with B-TEVTA?", a: "Search the public institutes directory on the registration portal and use its Verify Registration option; 61 institutes were listed when checked." },
      { q: "Which districts does the programme cover?", a: "The candidate portal describes accredited institutes across all 41 districts of Balochistan, though open trades vary by district and batch." },
      { q: "What certificate do I get?", a: "B-TEVTA describes its programme certification as B-TEVTA and NVQF recognised. Check that wording on the certificate you are issued." },
      { q: "I forgot my candidate portal password. What now?", a: "Use account recovery on the portal: a six-digit code is sent to your registered email, after which you can reset the password and sign in with your CNIC or email." },
      { q: "What is the B-TEVTA helpline?", a: "081-2088942, with support at support.it@btevta.gob.pk, as published on the candidate portal." },
    ],
    related: ["bbte-quetta-result", "beef-balochistan-scholarship", "bpsc-jobs"],
    keywords: "B-TEVTA Balochistan courses admission test Mauqa Plus NAVTTC",
    evidence: `${EVIDENCE}, B2 B-TEVTA row | Content pack + facts 2026-12-13: mybill-batch-2026-12-13/content/b-tevta-balochistan-courses.md, facts/b-tevta-balochistan-courses.facts.md (check-portal items worded as such; Last updated, not Last verified).`,
  },
  {
    slug: "bef-balochistan-schools",
    path: "/institution/bef-balochistan-schools/",
    portal: "balochistan",
    name: "Balochistan Education Foundation — Schools",
    shortName: "BEF Schools",
    dept: "Balochistan Education Foundation",
    category: "scholarships",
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
      "The Balochistan Education Foundation exists because a province as large and sparsely settled as Balochistan cannot be schooled from Quetta alone. Established in 1994 by an Act of the Provincial Assembly as an autonomous body, the foundation supports community, fellowship and foundation-supported schools — models designed to put a functioning school within reach of settlements that a conventional government-school network struggles to serve. The scale recorded by the School Education Department in September 2026, 2,795 BEF schools across 39 districts, makes it one of the largest school networks in the province, and its stated focus on girls' enrolment speaks directly to the districts where girls are most likely to be out of school.",
      "For a parent, the practical question is usually local: is there a BEF-supported school near us, and how does admission work there? This page cannot answer that with an online form, because no online application or status service was evidenced on bef.org.pk itself — and that absence is itself the most useful fact here. Admission enquiries belong with the school in your area and with the foundation through its official site, which the School Education Department, Balochistan cites as official at bef.org.pk. A third-party website offering BEF admission forms, merit lists or school-status checks online is offering something the foundation itself does not run.",
      "The figures on this page carry a date for a reason. School counts change as schools open, close or change status, so the 2,795 schools in 39 districts should be read as the September 2026 position recorded by the School Education Department, not as a permanent total. Anyone quoting a much larger or smaller number without a date and a source is guessing. For families weighing a BEF school against other options, the questions that matter are the ordinary ones — distance, teachers present, girls continuing beyond primary classes — asked at the school itself, since no portal substitutes for that visit.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Balochistan_School.jpg/960px-Balochistan_School.jpg",
      alt: "A school building on the plateau between Quetta and Ziarat, Balochistan",
      caption: "A school building on the road from Quetta to Ziarat, Balochistan. Photo: Abdul 007, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 505,
      variant: "wide",
      after: 1,
    },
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
    category: "scholarships",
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
      "What makes BEEF different from many scholarship schemes is the range it covers under one roof: Matric to MS/MPhil on need and merit, district-topper awards at Matric level, out-of-province and DAE schemes, and the CMSPP PhD route to QS top 100 universities. A student should therefore first identify which scheme fits their current level, because the deadlines differ — the CMSPP PhD session 2027 closes on 30 April 2027, while the Out of Province and DAE schemes publish no last date and leave the date to each institution's focal person. The reported 14,500 scholarships for 2026 indicate the scale, but your own deadline is always the one your institution sets.",
      "Two safety points deserve emphasis. The homepage \"now open\" link led to a gambling spam page on 19 and 25 November 2026, so reach the forms through the specific scheme pages and the downloads page on beef.org.pk, never through a homepage banner. And because BEEF does not publish stipend amounts, any figure quoted to you — by a website, an agent or a social-media post — is invented; the eligibility line that is published is the academic one: Balochistan domicile with at least 60% marks or a CGPA of 3.0, relaxed to 45% or 2.5 under the special quota.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/University_of_Baluchistan_Main_Entrance_-_panoramio.jpg/960px-University_of_Baluchistan_Main_Entrance_-_panoramio.jpg",
      alt: "The main entrance of the University of Balochistan, Quetta",
      caption: "The main entrance of the University of Balochistan, Quetta. Photo: Najamuddin Shahwani, CC BY 3.0, via Wikimedia Commons.",
      width: 900,
      height: 675,
      variant: "card",
      after: 2,
    },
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
    category: "welfare",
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
      "KUMAK is best understood as an endowment rather than a one-off grant round: Rs 2 billion set aside for about 30,000 registered persons with disabilities in Balochistan, administered by the provincial Social Welfare Department. The word \"registered\" carries the whole process — support flows to people on the department's register, which is why the registration visit matters and why families should not wait for an announcement before approaching the department. If a person with a disability in your household is not yet registered, the nearest Social Welfare Department office is the starting point, and the department's phone, 081-920-1502, can confirm which office serves your area before you travel.",
      "The in-person design cuts both ways, and this page is honest about it. There is no online application and no status portal, so there is also no queue number to check from home; progress is confirmed at the office. But the same design means the common online frauds have no foothold — a website or agent offering KUMAK registration by WhatsApp, by CNIC number, or for a fee is not the department, and registration should never be paid for. Because no document list was published for KUMAK, ask the office exactly what to bring, ideally on a first short visit or by phone, so that a second journey with the right papers completes the registration instead of a third.",
      "The department's own site, swd.balochistan.gov.pk, is the reference point for its work — its About, News & Events and Capacity Building pages are indexed and public — even though KUMAK registration itself does not happen there. Treat that site, the office visit and the department phone number as the three genuine channels. For a programme aimed at some of the province's most vulnerable residents, that short list of real routes is the protection against everyone else claiming to act for it.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/PEACE-PAKISTAN-Celebrations-with-Differently-abled-persons.jpg/960px-PEACE-PAKISTAN-Celebrations-with-Differently-abled-persons.jpg",
      alt: "People celebrating Independence Day with persons with disabilities in Pakistan",
      caption: "An Independence Day celebration with persons with disabilities in Pakistan. Photo: RedMiNote, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 623,
      variant: "wide",
      after: 2,
    },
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
    category: "welfare",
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
      "Worker welfare in Balochistan is organised around life events, and the BWWF portal's service list reflects that: an Education Scholarship when a worker's child is studying, a Marriage Grant and a Death Grant at the two ends of family life, Industrial Worker Housing and Mine Worker Housing for shelter, and the Hajj Application Form 2027 for the pilgrimage. A worker or a worker's family usually arrives at bwwf.gob.pk/portal with one of these moments already in hand, so the first decision is simply choosing the right service — each carries its own \"Start Application\" step, and applying under the wrong heading only delays the case.",
      "The portal is built around tracking, and that is its most valuable feature for applicants far from Quetta. Every application, and every public complaint, is followed with a secure tracking ID, which means a worker in a mining or industrial district does not need to travel to ask whether a file has moved. The ID is therefore worth treating like a receipt: write it down, keep a photograph of it, and do not share it with anyone offering to \"speed up\" your grant, because the person holding your tracking ID holds the visible thread of your application.",
      "Apply Scholarship, Track Status and Public Complaint sit alongside the six grant services, so the same portal that takes an application also takes the complaint if something goes wrong with it. That closed loop is the reason to stay inside bwwf.gob.pk/portal for everything: a grant applied for through an intermediary, on paper handed to a stranger, or through a lookalike site leaves no tracking ID and no complaint route. No worker should ever pay anyone to apply for a BWWF grant — the portal exists precisely so the application can be made and followed directly.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Men_of_northern_Pakistan.jpg/960px-Men_of_northern_Pakistan.jpg",
      alt: "Road construction workers taking a tea break in northern Pakistan",
      caption: "Road construction workers on a break in Pakistan. Photo: Steve Evans, CC BY 2.0, via Wikimedia Commons.",
      width: 900,
      height: 600,
      variant: "card",
      after: 2,
    },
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
    category: "health",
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
      "The Balochistan Health Card was launched on 3 November 2023 by caretaker Chief Minister Ali Mardan Domki with State Life Insurance, extending the Sehat Sahulat model across the province: up to Rs 1,000,000 per family per year at launch, about 2.3 million families covered, 47 hospitals in Balochistan operational according to Geo Fact Check, and 1,200 hospitals across Pakistan claimed. For a family facing a hospital bill, the only question that matters is whether their CNIC is covered — and the answer is obtained by SMS to 8500 or through the federal Sehat Sahulat eligibility page, not through any Balochistan-branded website.",
      "That last point is the page's main warning, because health-card searches attract fake portals. No Balochistan-specific eligibility portal exists, so a site asking you to enter your CNIC to \"activate\" or \"check\" a Balochistan Health Card is collecting identity numbers, not checking coverage. The genuine channels are short enough to memorise: SMS your 13-digit CNIC to 8500, use the federal eligibility page linked here, or call the State Life helpline on 0800-01001. Checking before a planned admission, rather than at the hospital desk, gives a family time to resolve a problem with the record.",
      "Coverage also depends on the programme's funding holding up, and the record there is mixed. Dawn reported on 16 January 2026 that the finance department had released Rs 2.25 billion while Rs 2.75 billion remained outstanding to State Life — a strain worth knowing about, because it can affect how smoothly treatment is approved even for a family whose eligibility check comes back positive. The launch figures above describe the scheme as announced; the SMS check and the helpline describe your position today, and those two live channels should always have the final word.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Doctor_examines_woman_In_Sindh_%281198%29.jpg/960px-Doctor_examines_woman_In_Sindh_%281198%29.jpg",
      alt: "A doctor examining a woman patient at a mobile health clinic in Pakistan",
      caption: "A doctor examining a patient at a mobile health clinic in Sindh, Pakistan. Photo: Russell Watkins, CC BY 2.0, via Wikimedia Commons.",
      width: 900,
      height: 600,
      variant: "wide",
      after: 2,
    },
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
      "E-Stamping replaces the old hunt for physical stamp paper with an online challan: generate Challan Form 32-A on estamping.gob.pk, pay through the Bank of Punjab as the e-stamping bank under its agreement with the Board of Revenue, Balochistan, and use the same portal to reprint, verify a stamp, or track the challan at any hour. For property transactions and legal documents in Quetta especially, that 24/7 availability — shown in the Board of Revenue's own video of 1 January 2025 — removes the office-hours bottleneck that used to hold up registrations and agreements.",
      "Verification is the feature that protects the other party to a transaction. A stamp that can be checked on the portal is harder to forge than a printed sheet bought from a vendor, so anyone receiving a stamped document should verify it rather than trusting its appearance, and anyone paying for a challan should keep the tracking details until the document it supports is complete. If a challan needs reprinting, the portal handles that too, which is worth remembering before paying a second time for a lost printout.",
      "The limit to plan around is geography. A guide checked on 1 October 2026 found the DC valuation tool listing only Quetta in its district menu, so the online side is lagging the plan for the rest of the province — a buyer or seller outside Quetta may find the challan side works while valuation still needs local enquiry. That gap does not change the address discipline: estamping.gob.pk is the portal, the Bank of Punjab is the bank, and a private site offering Balochistan e-stamps for a service fee is adding a middleman the system was built to remove.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Notary_Public_Document_Register_with_Stamp_Tax.jpg/960px-Notary_Public_Document_Register_with_Stamp_Tax.jpg",
      alt: "A notary document register with a tax stamp",
      caption: "A notary document register with a tax stamp. Photo: KingMarineWP, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 710,
      variant: "inset",
      after: 2,
    },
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
      "The Balochistan Revenue Authority taxes services, and its e-BRA portal at e.bra.gob.pk is where that tax is handled end to end: e-registration, e-enrolment, the BST-03 sales tax on services return, and payment by PSID. For a business providing taxable services in Balochistan, the registration step has a useful on-ramp — a no-NTN provisional certificate, valid for 30 days — so a new or informal business can enter the system before its NTN is in order, provided it completes proper registration within that window. Letting the provisional certificate lapse without finishing the process is the avoidable mistake.",
      "The Active Taxpayer List search is the portal's most public feature, and it needs no login: choose NTN or CNIC, type the number without dashes, enter the picture code and search, exactly as the form was read on 17 November 2026. That openness matters commercially, because a client or a contracting department can confirm a service provider's taxpayer status before awarding work, and a business can check its own listing before a tender deadline rather than discovering a problem afterwards. Typing the number without dashes is the small detail that decides whether the search works.",
      "Keep the two BRA addresses straight: e.bra.gob.pk for e-filing and the taxpayer list, bra.gob.pk for the authority's homepage. The office is at Kalat Mall, 1st Floor, Raisani Road, Quetta, the helplines are 081-2452073 and 081-2092667, and support email is esupport@bra.gob.pk for filers whose registration, return or PSID payment question the portal does not answer.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Hazar_Ganji_Fruit_Market%2C_Quetta_-_panoramio.jpg/960px-Hazar_Ganji_Fruit_Market%2C_Quetta_-_panoramio.jpg",
      alt: "Hazar Ganji fruit market in Quetta",
      caption: "Hazar Ganji fruit market, Quetta. Photo: Najamuddin Shahwani, CC BY 3.0, via Wikimedia Commons.",
      width: 900,
      height: 675,
      variant: "card",
      after: 2,
    },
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
      "Buying a plot in Quetta is where the Quetta Development Authority's lists earn their keep. Private housing schemes in the city fall into three published categories — Approved, Under Process and Illegal — and QDA posts all three as downloadable PDFs on qda.gob.pk. The order of operations for a buyer follows from that: find the scheme on the lists first, and only then discuss price, instalments or booking forms with a developer. A scheme on the Illegal list, or missing from the Approved list while being marketed as approved, is a warning that no brochure, site office or agent's assurance should override.",
      "The lists are PDFs rather than a search portal, and that shapes how checking works. There is no online lookup by CNIC or plot number, so the check is a document exercise: download the current lists, search them for the scheme name, and keep a copy of the page that shows its status alongside your booking papers. The QDA Enclave balloting lists work the same way, naming successful allottees by name, father's name, CNIC, form and plot — an allottee confirming a result reads the list, rather than querying a database.",
      "For developers, the same site sets out the procedures for NOC and planning permission, with 43 days in total for a private scheme's planning permission — a published timeline against which delays can be measured. For buyers, the discipline is simpler and worth repeating: verify the scheme on QDA's own lists before paying for a plot, and distrust any website claiming to check a QDA plot online, because the authority itself offers no such lookup.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Quetta_valley_in_Winter.jpg/960px-Quetta_valley_in_Winter.jpg",
      alt: "A winter view over the Quetta valley",
      caption: "The Quetta valley in winter. Photo: Puffmuffin, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 506,
      variant: "wide",
      after: 1,
    },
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
      "Gwadar's growth — port, city and the development around both — is planned through the Gwadar Development Authority, and its website at gda.gov.pk is the public window on that work: the departments that divide the job between them, from Land Management and Town Planning to Buildings Control, Engineering and IT; a projects list running to 137 entries; the master plan; and the CBD. For a resident, an investor or a plot holder trying to understand where a neighbourhood, a road or a scheme fits in the city's future, those published documents are the starting point, and they are free to read before any office visit.",
      "The transactional side, however, is deliberately old-fashioned. There is no online application, status or verification portal for GDA; its FAQs describe in-person forms at the Front Office, working as a One Window Operation — Form A1/A2 for building plans, and transfer forms at Rs 150. Knowing the exact form names before you go shortens the visit: a building-plan applicant asks for A1/A2, a transfer case asks for the transfer form, and both are submitted in person at the same front office rather than through any website.",
      "That absence of an online service is the fact to hold on to in a city where land interest runs high. Anyone offering online GDA approval, online transfer, or a paid \"status check\" for a Gwadar plot is selling something the authority does not run, and money sent for it buys nothing. The genuine route is short: read the departments, projects and master plan on gda.gov.pk, then take the correct form to the Front Office in person. In a fast-growing port city, that one verified path is worth more than any shortcut.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Pakistan_Balochistan_province_-_Gwadar_IMG_7931.jpg/960px-Pakistan_Balochistan_province_-_Gwadar_IMG_7931.jpg",
      alt: "An aerial view of Gwadar and its bays on the Arabian Sea coast",
      caption: "An aerial view of Gwadar, Balochistan. Photo: Bjoertvedt, CC BY-SA 4.0, via Wikimedia Commons.",
      width: 900,
      height: 586,
      variant: "wide",
      after: 1,
    },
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
    diagram: "cnic-card",
    path: "/institution/benazir-kissan-card-balochistan/",
    portal: "balochistan",
    name: "Benazir Kissan Card Balochistan",
    shortName: "Benazir Kissan Card",
    dept: "Agriculture Extension Department, Government of Balochistan",
    category: "welfare",
    mode: "B",
    officialUrl: "https://balochistankissan.gob.pk/",
    officialLabel: "balochistankissan.gob.pk",
    isNew: true,
    blurb: "Benazir Kissan Card Balochistan registration explained: who can register, documents, portal, app and district office routes, and CNIC status check steps.",
    title: "Benazir Kissan Card Balochistan — Register & Check",
    description: "Benazir Kissan Card Balochistan registration explained: who can register, documents, portal, app and district office routes, and CNIC status check steps.",
    h1: "Benazir Kissan Card Balochistan — Farmer Registration and Status Check",
    ctaLabel: "Register or check status on the official Kissan Balochistan portal",
    ctaNote: "You are leaving MyBillPak for the official Kissan Balochistan portal. Register or check your status there by CNIC, and verify any fee demand through the official helpline first.",
    hideCtaUrl: true,
    ogImage: "/og-welfare-support.png",
    lastUpdated: "2026-12-13",
    dateLabel: "Last updated",
    faqHeading: "Benazir Kissan Card Balochistan questions farmers ask",
    quickFacts: [
      { label: "What it is", value: "Balochistan's farmer registration card — the record provincial farm subsidy schemes check before they pay." },
      { label: "Run by", value: "Agriculture Extension Department, Government of Balochistan." },
      { label: "Official portal", value: "balochistankissan.gob.pk/" },
      { label: "Helpline (shown on official portal)", value: "+92-311-1333294" },
      { label: "Registration routes reported", value: "official portal, Benazir Kissan Card mobile app, district Deputy Director Agriculture (Extension) office." },
      { label: "Not the same as", value: "Punjab Kissan Card (a Punjab input-credit card) — see disambiguation section." },
      { label: "Fee / subsidy amount / deadline", value: "Check the official portal for the latest figure." },
    ],
    intro: [
      "The Benazir Kissan Card is Balochistan's farmer registration card, run by the Agriculture Extension Department through the Kissan Balochistan portal. Registration puts your CNIC, land and mobile details in the registry provincial subsidy schemes check. This guide covers who can register, documents, the portal, app and district-office routes, and the CNIC status check.",
    ],
    sections: [
      { type: "heading", level: 2, text: "What the Benazir Kissan Card actually is" },
      {
        type: "paragraph",
        text: "The Benazir Kissan Card is Balochistan's farmer registration card. The official Kissan Balochistan portal, run by the Agriculture Extension Department of the Government of Balochistan, describes it as an initiative for transparency, accessibility and timely support, providing direct benefits and financial assistance to farmers. The department's own \"Why Kissan Card?\" list explains the logic: compile and maintain farmer data — land, landholdings and crop information — give digitised access to government farming subsidies, make registration and benefit tracking easier, connect farmers with market rates and verified dealers, and share awareness through educational tutorials.",
      },
      {
        type: "paragraph",
        text: "That makes registration itself the product. A subsidy announcement does not help a farmer whose name, CNIC, land record and mobile number are not in the province's farmer registry, because that registry is what a scheme checks before paying. Registering once, correctly, is therefore the step that keeps every later Balochistan farm scheme open to you.",
      },
      { type: "heading", level: 2, text: "Not Punjab's Kissan Card — do not mix the two" },
      {
        type: "paragraph",
        text: "Pakistan has more than one farmer card with a similar name, and applying through the wrong province wastes a season. The Punjab Kissan Card is a Punjab scheme for Punjab land, built around interest-free input credit. The Benazir Kissan Card in this guide is Balochistan's registration-and-subsidy card for farmers in Balochistan. A Punjab SMS route, a Punjab bank card or a Punjab land record will not register a Balochistan farmer, and a Balochistan registration will not qualify anyone for Punjab credit. If your land is in Punjab, use the Punjab Kissan Card guide linked below instead. If you farm in Balochistan — including as a tenant or livestock keeper, subject to each scheme's own rules — this is your card.",
      },
      { type: "heading", level: 2, text: "Who can register" },
      {
        type: "paragraph",
        text: "Guides that read the official portal's FAQ report a deliberately wide door: anyone involved in farming, livestock or agriculture-related activities is eligible to register, with no published age limit, education requirement or income test for registration itself. In practice you should expect to need a valid CNIC and a working mobile number, and individual subsidy schemes can add their own conditions on top of registration — for example proof of land ownership or a documented lease, the crop being grown, or district coverage for a particular seed or input offer.",
      },
      {
        type: "paragraph",
        text: "Two cautions matter. First, registration is not a guarantee of payment: it puts you in the registry that schemes draw from, and each scheme still applies its own eligibility rules and budget. Second, news reports in late November 2026 described a proposed Balochistan policy of direct subsidies for small farmers owning up to a stated acreage, with legislation and mechanism still to be framed. That proposal should not be read as today's registration rule. Until the department publishes it on the official portal, treat acreage limits for any new direct-subsidy scheme as unconfirmed: Check the official portal for the latest figure.",
      },
      { type: "heading", level: 2, text: "Documents to keep ready" },
      {
        type: "paragraph",
        text: "Portal-FAQ summaries list the documents usually needed as: CNIC or other valid identification, proof of land ownership or a tenancy/lease agreement where a scheme asks for it, a mobile phone number, and sometimes a passport-size photograph. Keep the name spelling and CNIC number exactly as printed on your CNIC; a mismatch between the registration form, the land paper and the mobile SIM is the most common reason a record later fails to match. Tenant farmers should keep their lease or tenancy proof with the CNIC copy rather than assuming the landowner's record covers them. If a document is missing, ask the district Agriculture (Extension) office what it accepts before paying anyone to \"arrange\" papers.",
      },
      { type: "heading", level: 2, text: "How to register — portal, app or district office" },
      {
        type: "paragraph",
        text: "Registration is reported through three routes into the same registry. On the official portal, open balochistankissan.gob.pk, choose Farmer Registration, enter your personal details exactly as on your CNIC, add land and mobile details, and submit. Through the mobile route, install the Benazir Kissan Card app and register there. In person, visit the office of the Deputy Director Agriculture (Extension) in your district with your CNIC and land papers and ask staff to register you.",
      },
      {
        type: "paragraph",
        text: "Whichever route you use, note the date and keep any confirmation screen or receipt. The portal is a live form, so exact fields can change; if a field asks for something you do not have, stop and ask the district office rather than inventing a value. On fees, the portal summaries state no registration fee — if anyone demands payment to register you, treat that as a warning sign and verify through the official helpline first. Check the official portal for the latest figure before paying anything to anyone.",
      },
      { type: "heading", level: 2, text: "Check your registration status by CNIC" },
      {
        type: "paragraph",
        text: "After registering, check that the record exists. On the official portal, open the Farmer Registration Status page, type your CNIC in the format 12345-1234567-1, and press Search. If a record exists, the page shows it; keep a screenshot with the date. If nothing shows, first re-check the CNIC digits and hyphens, then wait and search again if you registered very recently. If the record still does not appear, take your CNIC and land papers to the district Agriculture (Extension) office and ask them to trace or correct the entry. For unresolved problems, guides point to a complaint route on the portal and the department helpline shown on the official site, +92-311-1333294. Do not send your CNIC to unofficial numbers or social-media pages promising to \"activate\" the card.",
      },
      { type: "heading", level: 2, text: "What registration unlocks — subsidies and HBL disbursement" },
      {
        type: "paragraph",
        text: "When the Balochistan government formally approved the card's launch, reported by Dawn on 19 January 2026, it finalised an agreement with HBL Konnect and said farmers' bank accounts would be opened through HBL so financial assistance could be disbursed transparently. The same report said provincial assistance would come from time to time as subsidies covering seeds, fertilisers, agricultural pesticides and farm machinery, and that farmers who do not complete registration will not be issued the card. That is the pattern to expect: the card and registry stay constant, while individual offers — a seed subsidy one season, an input or machinery offer another — are announced with their own districts, conditions and dates.",
      },
      {
        type: "paragraph",
        text: "Because offers change, this page deliberately does not promise a fixed rupee amount, percentage or payment date. Check the official portal for the latest figure, and confirm any current offer, its district list and its closing date with your district office before spending money in expectation of reimbursement.",
      },
      { type: "heading", level: 2, text: "Rejected, missing or pending — what to do next" },
      {
        type: "paragraph",
        text: "Most problems are record problems, not eligibility verdicts. Work in this order: search your CNIC again carefully; compare the registered name, CNIC and mobile number against your CNIC card; ask the district office to correct any mismatch at source; and only then escalate through the portal complaint route or the official helpline, quoting your CNIC, district and registration date. Keep copies of everything you submitted. If a specific subsidy refuses you, ask which condition failed — land proof, tenancy document, district coverage or scheme budget — because fixing that condition for the next offer is usually more useful than re-registering a second time, which can create a duplicate record.",
      },
      { type: "heading", level: 2, text: "Roman Urdu mein mukhtasar rehnumai" },
      {
        type: "paragraph",
        text: "Agar aap Balochistan mein kheti, maweshi ya zaraat se mutaliq kaam karte hain to Benazir Kissan Card ki registration aap ke liye pehla qadam hai. Official portal balochistankissan.gob.pk par Farmer Registration mein apna CNIC number, zameen ki tafseel aur mobile number bilkul CNIC ke mutabiq darj karen, ya apne zila ke Agriculture (Extension) daftar se registration karwayen. Registration ke baad Status page par CNIC likh kar lazmi check karen ke aap ka record maujood hai. Kisi ghair-sarkari shakhs ko registration ke paisay na den; koi masla ho to portal par di gayi helpline +92-311-1333294 par rabta karen. Har subsidy ki raqam aur tareekh ke liye official portal hi check karen.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "Related Balochistan farmer and welfare support" },
      {
        type: "paragraph",
        text: "Compare these related guides before you apply:",
      },
      {
        type: "links",
        items: [
          { label: "Balochistan government services portal", href: "/balochistan-portal/" },
          { label: "Punjab Kissan Card registration and status (Punjab land only)", href: "/institution/punjab-kissan-card/" },
          { label: "Balochistan land record and fard guide", href: "/institution/balochistan-land-record/" },
          { label: "Balochistan KUMAK social welfare programme", href: "/institution/balochistan-social-welfare-kumak/" },
          { label: "BISP 8171 eligibility and payment check", href: "/institution/bisp-8171-eligibility/" },
          { label: "Pakistan government services portal", href: "/pak-portal/" },
        ],
      },
    ],
    sources: [
      { label: "Kissan Balochistan — official Benazir Kissan Card portal", href: "https://balochistankissan.gob.pk/" },
      { label: "Kissan Balochistan — Why Kissan Card?", href: "https://balochistankissan.gob.pk/pages/about-us" },
      { label: "Dawn — Balochistan approves Benazir Kissan Card launch and HBL Konnect agreement (19 Jan 2026)", href: "https://www.dawn.com/news/1967789" },
      { label: "The Express Tribune — proposed Balochistan direct-subsidy policy for small farmers (proposal only)", href: "https://tribune.com.pk/story/2643279/balochistan-to-introduce-kissan-card-for-farmers" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    helpline: "+92-311-1333294",
    faqs: [
      { q: "What is the Benazir Kissan Card Balochistan?", a: "It is Balochistan's farmer registration card, run by the Agriculture Extension Department, Government of Balochistan, through the Kissan Balochistan portal. Registration puts your CNIC, land and mobile details into the registry that provincial subsidy schemes check." },
      { q: "Who can register?", a: "Portal-FAQ summaries say anyone involved in farming, livestock or agriculture-related work can register. Individual schemes may add conditions such as land ownership or a documented lease." },
      { q: "How do I register online?", a: "Open balochistankissan.gob.pk/, choose Farmer Registration, enter details exactly as on your CNIC with land and mobile information, and submit. The Benazir Kissan Card app and district Agriculture (Extension) offices are the other reported routes." },
      { q: "How do I check my status by CNIC?", a: "Open the Farmer Registration Status page on the official portal, enter your CNIC as 12345-1234567-1, and press Search." },
      { q: "Is there a registration fee?", a: "Portal summaries state no registration fee. Check the official portal for the latest figure, and do not pay an intermediary to register you." },
      { q: "Is this the same as the Punjab Kissan Card?", a: "No. Punjab's card is a Punjab input-credit scheme for Punjab land. This card is Balochistan's farmer registration and subsidy-access card." },
      { q: "Does registration guarantee a subsidy payment?", a: "No. Registration makes you visible to schemes; each offer still has its own eligibility rules, district coverage and budget." },
      { q: "What documents should I keep ready?", a: "CNIC or valid ID, land ownership proof or tenancy/lease agreement where asked, a working mobile number, and sometimes a passport-size photograph." },
      { q: "What if my CNIC search shows no record?", a: "Re-check the digits, search again after a short wait if you just registered, then ask your district Agriculture (Extension) office to trace or correct the entry." },
      { q: "How are payments made?", a: "At launch the government finalised an HBL Konnect agreement so farmers' accounts could be opened through HBL for transparent disbursement. For any current offer's amount and date: Check the official portal for the latest figure." },
      { q: "What is the official helpline?", a: "The official portal shows +92-311-1333294." },
      { q: "I farm on lease. Can I register?", a: "Registration is reported as open to people in farming and related work, and scheme documents include tenancy proof. Keep your lease agreement ready and confirm scheme-specific rules at the district office." },
    ],
    related: ["bwwf-balochistan-worker-grants", "balochistan-social-welfare-kumak", "balochistan-health-card"],
    keywords: "Benazir Kissan Card Balochistan farmer registration CNIC HBL Konnect benazir kissan card balochistan registration",
    evidence: `${EVIDENCE}, B12 Benazir Kissan Card Balochistan row | Content pack + facts 2026-12-13: mybill-batch-2026-12-13b/content/benazir-kissan-card-balochistan.md, facts/benazir-kissan-card-balochistan.facts.md (check-portal items worded as such; Last updated, not Last verified).`,
  },
];
