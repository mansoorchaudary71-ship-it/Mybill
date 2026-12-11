/**
 * Hub data — Punjab portal, v2 tranche (22 institutions).
 *
 * Source: ~/workspace/mybill-delivery/hub-v2-audit-pak-punjab-2026-12-10.md
 * (Punjab table, J1–J22; verified 10 Dec 2026). Every URL, step,
 * input, fee, helpline and warning below comes from that file's rows.
 * Nothing was added from assumption. Omitted per the verify-first
 * rule: the ACAG repayment period (7 vs 9 years — flagged, figure
 * omitted), the Livestock Card loan amounts (conflicting — flagged,
 * figures omitted), the Punjab Bait-ul-Maal amounts (conflict with
 * its own FAQ — flagged, figures omitted), the Honhaar income limit
 * and closing date (9 vs 19 Nov 2026 — flagged, figures omitted),
 * the AZAG income threshold (Rs 50,000 vs 60,000 — flagged, figure
 * omitted), and the Solar Panel phase status (conflicting — flagged).
 * NOT built: Punjab Rozgar Scheme (closed 30 June 2025) and the
 * Punjab Workers Welfare Board (portal unverified — see audit §2).
 *
 * This file only exports the institution array. The parent agent wires
 * it into the portal records and search index.
 */

import type { HubInstitution } from "./hubTypes";

const EVIDENCE = "hub-v2-audit-pak-punjab-2026-12-10.md, Punjab table";

export const V2_INSTITUTIONS: HubInstitution[] = [
  {
    slug: "pbte-result",
    path: "/institution/pbte-result/",
    portal: "punjab",
    name: "PBTE — Result (DAE, D.Com, DIT & Technical Diplomas)",
    shortName: "PBTE Result",
    dept: "Punjab Board of Technical Education",
    category: "jobs",
    mode: "B",
    officialUrl: "https://pbte.edu.pk/result.aspx",
    officialLabel: "pbte.edu.pk",
    isNew: true,
    blurb:
      "Check your PBTE result by roll number — DAE, D.Com, DIT, DBA, DDM, DSE and Matric Tech/Vocational. The 2026 First Annual results came out on 24 September 2026.",
    title: "PBTE Result — DAE, D.Com & Technical — MyBillPak",
    description:
      "PBTE result Punjab: check DAE, D.Com, DIT, DBA, DDM, DSE and Matric Tech/Vocational results by roll number on pbte.edu.pk/result.aspx.",
    intro: [
      "The Punjab Board of Technical Education (PBTE) conducts the province's technical and vocational examinations — DAE, D.Com, DIT, DBA, DDM, DSE and Matric Tech/Vocational. Results are checked by roll number on pbte.edu.pk/result.aspx.",
      "The 2026 First Annual results were announced on 24 September 2026: DAE 15,532 of 21,929 candidates passed and D.Com 6,410 of 8,900 passed.",
      "No official SMS code for PBTE results was found — the roll-number check on the PBTE website is the route.",
    ],
    stepsEn: [
      "Open the PBTE results page at pbte.edu.pk/result.aspx.",
      "Choose your programme (DAE, D.Com, DIT, DBA, DDM, DSE or Matric Tech/Vocational) and the examination.",
      "Enter your roll number as printed on your roll number slip.",
      "Submit it to see your PBTE result.",
    ],
    stepsUr: [
      "PBTE results page pbte.edu.pk/result.aspx kholein.",
      "Apna programme (DAE, D.Com, DIT, DBA, DDM, DSE ya Matric Tech/Vocational) aur examination muntakhib karein.",
      "Apna roll number darj karein jaisa aapki roll number slip par chhapa hai.",
      "Submit karein aur apna PBTE result dekhein.",
    ],
    inputs: [
      "Roll number (from your roll number slip)",
      "Programme and examination (DAE, D.Com, DIT, DBA, DDM, DSE, Matric Tech/Vocational)",
    ],
    warnings: [
      "No official SMS code for PBTE results was found. Do not trust an SMS number claiming to give PBTE results.",
      "Only use pbte.edu.pk. Other websites claiming PBTE results are not the board.",
    ],
    faqs: [
      {
        q: "How do I check my PBTE result?",
        a: "On pbte.edu.pk/result.aspx, by choosing your programme and examination and entering your roll number.",
      },
      {
        q: "Which programmes does PBTE cover?",
        a: "DAE, D.Com, DIT, DBA, DDM, DSE and Matric Tech/Vocational.",
      },
      {
        q: "When were the 2026 First Annual results announced?",
        a: "On 24 September 2026 — DAE 15,532 of 21,929 candidates passed and D.Com 6,410 of 8,900 passed.",
      },
      {
        q: "Can I check my PBTE result by SMS?",
        a: "No official SMS code for PBTE results was found — use the roll-number check on the PBTE website.",
      },
      {
        q: "Is the PBTE result check free?",
        a: "Yes. Checking your result on pbte.edu.pk is free.",
      },
    ],
    related: [
      "pec-grade-5-8-result",
      "bise-lahore-result",
      "tevta-admission",
    ],
    keywords: "PBTE result DAE D.Com DIT DBA technical diploma roll number",
    diagram: "roll-number-slip",
    evidence: `${EVIDENCE}, J1 PBTE row`,
  },
  {
    slug: "asaan-karobar-card-finance",
    path: "/institution/asaan-karobar-card-finance/",
    portal: "punjab",
    name: "Asaan Karobar Card & Finance — Punjab",
    shortName: "Asaan Karobar",
    dept: "Government of Punjab — Asaan Karobar Programme",
    category: "municipal",
    mode: "B",
    officialUrl: "https://akc.punjab.gov.pk",
    officialLabel: "akc.punjab.gov.pk",
    isNew: true,
    blurb:
      "Asaan Karobar Card gives up to Rs 1 million interest-free revolving credit, and Asaan Karobar Finance gives Rs 1 million to Rs 30 million — apply and check status on the official portals.",
    title: "Asaan Karobar Card & Finance Punjab — MyBillPak",
    description:
      "Asaan Karobar Card Punjab: up to Rs 1m interest-free revolving credit; Asaan Karobar Finance Rs 1m–30m — apply and check status on akc.punjab.gov.pk.",
    intro: [
      "The Asaan Karobar programme is Punjab's business finance scheme, replacing the Punjab Rozgar Scheme (which closed on 30 June 2025). The Asaan Karobar Card gives up to Rs 1 million in interest-free revolving credit, and Asaan Karobar Finance gives Rs 1 million to Rs 30 million. The card portal is akc.punjab.gov.pk and the finance portal is akf.punjab.gov.pk.",
      "For the card you must be a Punjab resident with a CNIC, aged 21 to 57. The card has a 3-year tenure with a 3-month grace period and a Rs 500 processing fee. Finance fees are Rs 5,000 (Tier 1) and Rs 10,000 (Tier 2).",
      "You can check your application status on the portal, or by SMS — send STATUS followed by your application ID to 8300. The helpline is 1786.",
    ],
    stepsEn: [
      "Open the card portal at akc.punjab.gov.pk (or akf.punjab.gov.pk for Asaan Karobar Finance).",
      "Register with your CNIC and mobile number and check that you meet the eligibility (Punjab resident, age 21–57 for the card).",
      "Fill in the application with your business details.",
      "Submit it and keep your application ID.",
      "Check your status on the portal, or by SMS — send STATUS followed by your application ID to 8300.",
    ],
    stepsUr: [
      "Card portal akc.punjab.gov.pk kholein (Asaan Karobar Finance ke liye akf.punjab.gov.pk).",
      "Apne CNIC aur mobile number se register karein aur eligibility check karein (Punjab resident, card ke liye umar 21–57).",
      "Apne business ki tafseel se application bharein.",
      "Application submit karein aur apna application ID mehfooz rakhein.",
      "Status portal par check karein, ya SMS se — STATUS aur apna application ID likh kar 8300 par bhej dein.",
    ],
    inputs: [
      "CNIC (Punjab resident)",
      "Mobile number",
      "Age 21–57 (card)",
      "Business details",
      "Application ID (for status check)",
    ],
    warnings: [
      "The Asaan Karobar Card is interest-free up to Rs 1 million, with a Rs 500 processing fee. Never pay anyone extra to apply or to guarantee approval.",
      "The Punjab Rozgar Scheme closed on 30 June 2025 and is replaced by Asaan Karobar — do not use old Rozgar links or agents.",
      "Verification note: our research network could not open akc.punjab.gov.pk directly (firewall block), so the address is published as verified-by-index — please check it opens for you on the official portal.",
    ],
    helpline: "1786",
    indexVerified: true,
    faqs: [
      {
        q: "What is the difference between Asaan Karobar Card and Finance?",
        a: "The Card gives up to Rs 1 million in interest-free revolving credit; Finance gives Rs 1 million to Rs 30 million. The card portal is akc.punjab.gov.pk and the finance portal is akf.punjab.gov.pk.",
      },
      {
        q: "Who can apply for the Asaan Karobar Card?",
        a: "A Punjab resident with a CNIC, aged 21 to 57.",
      },
      {
        q: "How do I check my application status?",
        a: "On the portal, or by SMS — send STATUS followed by your application ID to 8300.",
      },
      {
        q: "What are the fees?",
        a: "The card has a Rs 500 processing fee, a 3-year tenure and a 3-month grace period. Finance fees are Rs 5,000 (Tier 1) and Rs 10,000 (Tier 2).",
      },
      {
        q: "What happened to the Punjab Rozgar Scheme?",
        a: "It closed on 30 June 2025 and is replaced by the Asaan Karobar programme.",
      },
    ],
    related: [
      "apni-chhat-apna-ghar",
      "punjab-green-tractor-scheme",
      "punjab-livestock-card",
    ],
    keywords: "Asaan Karobar Card Finance Punjab business loan 1 million akc akf",
    diagram: "loan-form",
    evidence: `${EVIDENCE}, J2 Asaan Karobar row`,
  },
  {
    slug: "apni-chhat-apna-ghar",
    path: "/institution/apni-chhat-apna-ghar/",
    portal: "punjab",
    name: "Apni Chhat Apna Ghar (ACAG) — Punjab Housing Loan",
    shortName: "Apni Chhat Apna Ghar",
    dept: "Punjab Housing & Town Planning Agency (PHATA)",
    category: "municipal",
    mode: "B",
    officialUrl: "https://acag.punjab.gov.pk",
    officialLabel: "acag.punjab.gov.pk",
    isNew: true,
    blurb:
      "Apni Chhat Apna Ghar gives an interest-free loan of up to Rs 1.5 million to build on your own plot — fresh applications were invited on 3 November 2026.",
    title: "Apni Chhat Apna Ghar Loan Punjab — MyBillPak",
    description:
      "Apni Chhat Apna Ghar Punjab: interest-free loan up to Rs 1.5m to build on your own plot (5 marla urban / 10 marla rural) — apply at acag.punjab.gov.pk.",
    intro: [
      "Apni Chhat Apna Ghar (ACAG), run by the Punjab Housing & Town Planning Agency (PHATA), gives an interest-free loan of up to Rs 1.5 million to build a house on your own plot — up to 5 marla in urban areas and 10 marla in rural areas. Fresh applications were invited on 3 November 2026, with no closing date announced as of 4 December 2026, and the target was raised on 24 November 2026 from 100,000 to 500,000 houses.",
      "You apply with your CNIC and mobile number (verified by OTP). The applicant must be the head of the family as per NADRA record, and the household must have an NSER/PMT score of 60 or below.",
      "The repayment period is stated as 7 years in some sources and 9 years in others, so no repayment period is quoted on this page — confirm it on acag.punjab.gov.pk before applying. A second track, Apni Chhat Mehfooz Chhat (roof repair up to Rs 500,000 or an extra floor up to Rs 1 million), is closed.",
    ],
    stepsEn: [
      "Open acag.punjab.gov.pk.",
      "Register with your CNIC and your own mobile number, verified by OTP.",
      "Check that you are the head of the family as per NADRA record and that your household NSER/PMT score is 60 or below.",
      "Fill in the application with your plot details (up to 5 marla urban or 10 marla rural).",
      "Submit the ACAG application and keep the reference the portal gives you.",
    ],
    stepsUr: [
      "acag.punjab.gov.pk kholein.",
      "Apne CNIC aur apne mobile number se register karein (OTP se verify hoga).",
      "Tasdeeq karein ke aap NADRA record ke mutabiq khandan ke sarbarah hain aur aapke ghar ka NSER/PMT score 60 ya is se kam hai.",
      "Apne plot ki tafseel se application bharein (shehri ilaqon mein 5 marla tak, dehati mein 10 marla tak).",
      "ACAG ki application submit karein aur milne wala reference mehfooz rakhein.",
    ],
    inputs: [
      "CNIC",
      "Mobile number for the ACAG application (OTP verification)",
      "Head of family as per NADRA record",
      "NSER/PMT score 60 or below",
      "Own plot (up to 5 marla urban / 10 marla rural)",
    ],
    warnings: [
      "The repayment period is stated as 7 years in some sources and 9 years in others. This page quotes no repayment period — confirm it on acag.punjab.gov.pk before applying.",
      "The Apni Chhat Mehfooz Chhat track (roof repair up to Rs 500,000 / extra floor up to Rs 1 million) is CLOSED. Do not apply for it.",
      "The loan is interest-free. Never pay an agent to apply or to guarantee approval.",
    ],
    helpline: "0800-09100",
    faqs: [
      {
        q: "How much loan does Apni Chhat Apna Ghar give?",
        a: "An interest-free loan of up to Rs 1.5 million to build on your own plot.",
      },
      {
        q: "What size of plot qualifies?",
        a: "Up to 5 marla in urban areas and 10 marla in rural areas.",
      },
      {
        q: "Who can apply?",
        a: "The head of the family as per NADRA record, with a household NSER/PMT score of 60 or below.",
      },
      {
        q: "Is the scheme open now?",
        a: "Fresh applications were invited on 3 November 2026, with no closing date announced as of 4 December 2026.",
      },
      {
        q: "What is the repayment period?",
        a: "Sources disagree — 7 years in some and 9 years in others — so this page does not state one. Confirm it on acag.punjab.gov.pk.",
      },
    ],
    related: [
      "apni-zameen-apna-ghar",
      "asaan-karobar-card-finance",
      "lda-approval-check",
    ],
    keywords: "Apni Chhat Apna Ghar ACAG PHATA housing loan 1.5 million",
    diagram: "loan-form",
    evidence: `${EVIDENCE}, J3 ACAG row`,
  },
  {
    slug: "apni-zameen-apna-ghar",
    path: "/institution/apni-zameen-apna-ghar/",
    portal: "punjab",
    name: "Apni Zameen Apna Ghar (AZAG) — Free 3-Marla Plot",
    shortName: "Apni Zameen Apna Ghar",
    dept: "Punjab Housing & Town Planning Agency (PHATA)",
    category: "municipal",
    mode: "B",
    officialUrl: "https://azag.punjab.gov.pk",
    officialLabel: "azag.punjab.gov.pk",
    isNew: true,
    blurb:
      "Apni Zameen Apna Ghar gives a free 3-marla plot by computerised ballot — check the ballot result with your CNIC and the security code.",
    title: "Apni Zameen Apna Ghar Free Plot — MyBillPak",
    description:
      "Apni Zameen Apna Ghar Punjab: free 3-marla plot by computerised ballot — check the result with your CNIC and captcha on azag.punjab.gov.pk.",
    intro: [
      "Apni Zameen Apna Ghar (AZAG), run by PHATA, gives a free 3-marla residential plot by computerised ballot. Phase 1 covered 1,892 to 2,000 plots across 23 schemes in 19 districts — Attock, Bahawalnagar, Bahawalpur, Bhakkar, Chiniot, Faisalabad, Gujrat, Jhang, Jhelum, Kasur, Khushab, Layyah, Lodhran, Mandi Bahauddin, Okara, Rajanpur, Sahiwal, Sargodha and Vehari — and the first ballot has already been held.",
      "You apply only in your own district, and you must own no property anywhere in Pakistan. The ballot result is checked on azag.punjab.gov.pk with your CNIC and the security code shown on the page.",
      "The income limit is stated differently in different sources (Rs 50,000 and Rs 60,000), so no income figure is quoted on this page — confirm it on azag.punjab.gov.pk. After allotment, construction must start within 6 months and be completed within 2 years.",
    ],
    stepsEn: [
      "Open azag.punjab.gov.pk.",
      "To check a ballot result, enter your CNIC and the security code shown on the page.",
      "To apply in a future phase, apply only in your own district and confirm you own no property anywhere in Pakistan.",
      "If allotted, start construction within 6 months and complete it within 2 years.",
    ],
    stepsUr: [
      "azag.punjab.gov.pk kholein.",
      "Ballot result check karne ke liye apna CNIC aur page par nazar aane wala security code darj karein.",
      "Aglay phase mein apply karne ke liye sirf apne zila mein apply karein aur tasdeeq karein ke Pakistan bhar mein kahin aapki koi property nahi hai.",
      "Allotment milne par 6 mah ke andar tameer shuru karein aur 2 saal ke andar mukammal karein.",
    ],
    inputs: [
      "CNIC and security code (ballot result check)",
      "Own district only (application)",
      "No property anywhere in Pakistan",
    ],
    warnings: [
      "The income limit is stated differently in different sources (Rs 50,000 and Rs 60,000). This page quotes no income figure — confirm it on azag.punjab.gov.pk.",
      "You can apply only in your own district, and only if you own no property anywhere in Pakistan.",
      "Allotment is by computerised ballot. Anyone promising a plot for a fee is not genuine.",
    ],
    helpline: "0800-09100",
    faqs: [
      {
        q: "What does Apni Zameen Apna Ghar give?",
        a: "A free 3-marla residential plot, allotted by computerised ballot.",
      },
      {
        q: "How do I check the ballot result?",
        a: "On azag.punjab.gov.pk with your CNIC and the security code shown on the page.",
      },
      {
        q: "Can I apply in any district?",
        a: "No — you apply only in your own district, and only if you own no property anywhere in Pakistan.",
      },
      {
        q: "How many plots were in Phase 1?",
        a: "1,892 to 2,000 plots across 23 schemes in 19 districts, and the first ballot has already been held.",
      },
      {
        q: "What must I do after allotment?",
        a: "Start construction within 6 months and complete it within 2 years.",
      },
    ],
    related: [
      "apni-chhat-apna-ghar",
      "plra-land-record-fard",
      "punjab-rashan-card",
    ],
    keywords: "Apni Zameen Apna Ghar AZAG free plot 3 marla ballot PHATA",
    diagram: "cnic-card",
    evidence: `${EVIDENCE}, J4 AZAG row`,
  },
  {
    slug: "punjab-bait-ul-maal",
    path: "/institution/punjab-bait-ul-maal/",
    portal: "punjab",
    name: "Punjab Bait-ul-Maal — Online Registration",
    shortName: "Punjab Bait-ul-Maal",
    dept: "Punjab Bait-ul-Maal",
    category: "municipal",
    mode: "B",
    officialUrl: "https://bm.punjab.gov.pk",
    officialLabel: "bm.punjab.gov.pk",
    isNew: true,
    blurb:
      "Punjab Bait-ul-Maal gives one-time cash help, marriage grants, medical help and stipends — register online on bm.punjab.gov.pk, or at a district office.",
    title: "Punjab Bait-ul-Maal Assistance — MyBillPak",
    description:
      "Punjab Bait-ul-Maal: register online at bm.punjab.gov.pk with CNIC and mobile for cash help, marriage grants, medical help and stipends.",
    intro: [
      "Punjab Bait-ul-Maal gives financial help including one-time cash assistance, marriage grants, medical help and monthly stipends. You can register online at bm.punjab.gov.pk, through the mobile app, or at a district office.",
      "Online registration asks for your name, CNIC, mobile number, division, district and tehsil, a password and the security code. After registering, you log in with your CNIC and password. The district committee decides each case.",
      "The amounts of help are stated differently in different sources, including against the department's own FAQ, so no amount is quoted on this page — confirm the amount for your category on bm.punjab.gov.pk or at the district office.",
    ],
    stepsEn: [
      "Open bm.punjab.gov.pk and go to the online registration.",
      "Enter your name, CNIC, mobile number, division, district and tehsil, choose a password and enter the security code.",
      "Submit the registration.",
      "Log in with your CNIC and password and complete your application as the portal asks.",
      "You can also register through the mobile app or at a district office.",
    ],
    stepsUr: [
      "bm.punjab.gov.pk kholein aur online registration par jayein.",
      "Apna naam, CNIC, mobile number, division, zila aur tehsil darj karein, password muntakhib karein aur security code darj karein.",
      "Registration submit karein.",
      "Apne CNIC aur password se log in karein aur portal ki hidayat ke mutabiq application mukammal karein.",
      "Mobile app ya zila daftar se bhi register kar sakte hain.",
    ],
    inputs: [
      "Name",
      "CNIC",
      "Mobile number",
      "Division, district and tehsil",
      "Password and security code (registration)",
    ],
    warnings: [
      "The amounts of help are stated differently in different sources, including against the department's own FAQ. This page quotes no amount — confirm it on bm.punjab.gov.pk or at the district office.",
      "The district committee decides each case. Nobody can guarantee approval for a fee.",
    ],
    faqs: [
      {
        q: "How do I register with Punjab Bait-ul-Maal?",
        a: "Online at bm.punjab.gov.pk with your name, CNIC, mobile number, division, district and tehsil, a password and the security code — or through the mobile app or at a district office.",
      },
      {
        q: "How do I log in after registering?",
        a: "With your CNIC and the password you chose at registration.",
      },
      {
        q: "What kind of help does Punjab Bait-ul-Maal give?",
        a: "One-time cash help, marriage grants, medical help and monthly stipends.",
      },
      {
        q: "Who decides my case?",
        a: "The district committee decides each case.",
      },
      {
        q: "Why does this page not state the amounts?",
        a: "Because the amounts are stated differently in different sources, including against the department's own FAQ. Confirm the amount for your category on bm.punjab.gov.pk or at the district office.",
      },
    ],
    related: [
      "punjab-zakat-assistance",
      "rehmat-card-punjab",
      "himmat-card-punjab",
    ],
    keywords: "Punjab Bait-ul-Maal registration cash help marriage grant medical",
    evidence: `${EVIDENCE}, J5 Punjab Bait-ul-Maal row`,
  },
  {
    slug: "himmat-card-punjab",
    path: "/institution/himmat-card-punjab/",
    portal: "punjab",
    name: "Himmat Card Punjab — Disability Registration (DPMIS)",
    shortName: "Himmat Card",
    dept: "Punjab Social Protection Authority (PSPA)",
    category: "municipal",
    mode: "B",
    officialUrl: "https://dpmis.punjab.gov.pk",
    officialLabel: "dpmis.punjab.gov.pk",
    isNew: true,
    blurb:
      "The Himmat Card has no separate form — register your disability record on DPMIS at dpmis.punjab.gov.pk and the department shortlists cardholders from it.",
    title: "Himmat Card Punjab — Disability Support — MyBillPak",
    description:
      "Himmat Card Punjab: register your disability record on DPMIS at dpmis.punjab.gov.pk — Rs 10,500 a quarter via Bank of Punjab ATM card.",
    intro: [
      "The Himmat Card gives quarterly financial support of Rs 10,500 to persons with disabilities in Punjab, paid through a Bank of Punjab ATM card. The programme page is pspa.punjab.gov.pk/himmatcard, but the application route is DPMIS — the disability registration system at dpmis.punjab.gov.pk.",
      "There is no separate Himmat Card form. You register your disability record on DPMIS, and the department shortlists cardholders from those records. You need a CNIC with the disability logo and a disability certificate.",
      "You can also check eligibility by SMS — send your CNIC to 8123. Older amounts in some guides (Rs 7,500 a quarter, or a Rs 7,000 monthly wazifa) are outdated and do not apply. The helpline is 1312; the PSPA office number 042-99232360 is also published.",
    ],
    stepsEn: [
      "Open the DPMIS portal at dpmis.punjab.gov.pk.",
      "Register your disability record with your CNIC (with the disability logo) and your disability certificate.",
      "Submit the registration — there is no separate Himmat Card form to fill.",
      "Wait for the department to shortlist cardholders from the DPMIS records.",
      "You can also check eligibility by SMS — send your CNIC to 8123.",
    ],
    stepsUr: [
      "DPMIS portal dpmis.punjab.gov.pk kholein.",
      "Apne CNIC (disability logo ke saath) aur disability certificate se apna disability record register karein.",
      "Registration submit karein — Himmat Card ka koi alag form nahi hai.",
      "Department ke shortlist ka intezar karein — cardholders DPMIS records se muntakhib kiye jate hain.",
      "Eligibility SMS se bhi check kar sakte hain — apna CNIC 8123 par bhej dein.",
    ],
    inputs: [
      "CNIC with the disability logo",
      "Disability certificate",
    ],
    warnings: [
      "There is no separate Himmat Card form. Anyone selling a Himmat Card form or asking for a fee to register you is not genuine — register on DPMIS yourself.",
      "Older amounts in some guides (Rs 7,500 a quarter, or a Rs 7,000 monthly wazifa) are outdated. The current amount is Rs 10,500 a quarter.",
      "The support is paid through a Bank of Punjab ATM card — never share your ATM PIN or OTP with anyone.",
    ],
    helpline: "1312",
    faqs: [
      {
        q: "Where do I apply for the Himmat Card?",
        a: "There is no separate Himmat Card form — you register your disability record on DPMIS at dpmis.punjab.gov.pk and the department shortlists cardholders from it.",
      },
      {
        q: "What do I need to register for the Himmat Card?",
        a: "A CNIC with the disability logo and a disability certificate.",
      },
      {
        q: "How much does the Himmat Card pay?",
        a: "Rs 10,500 a quarter, paid through a Bank of Punjab ATM card.",
      },
      {
        q: "Can I check eligibility by SMS?",
        a: "Yes — send your CNIC to 8123.",
      },
      {
        q: "Why do some guides show a different amount?",
        a: "Older amounts (Rs 7,500 a quarter, or a Rs 7,000 monthly wazifa) are outdated. The current amount is Rs 10,500 a quarter.",
      },
    ],
    related: [
      "punjab-bait-ul-maal",
      "punjab-rashan-card",
      "punjab-zakat-assistance",
    ],
    keywords: "Himmat Card Punjab DPMIS disability 8123 PSPA 10500",
    diagram: "cnic-card",
    evidence: `${EVIDENCE}, J6 Himmat Card row`,
  },
  {
    slug: "punjab-zakat-assistance",
    path: "/institution/punjab-zakat-assistance/",
    portal: "punjab",
    name: "Punjab Zakat & Ushr — Assistance",
    shortName: "Punjab Zakat",
    dept: "Zakat & Ushr Department, Punjab",
    category: "municipal",
    mode: "B",
    officialUrl: "https://zakat.punjab.gov.pk",
    officialLabel: "zakat.punjab.gov.pk",
    isNew: true,
    blurb:
      "Punjab Zakat gives rashan, marriage, education and other help — there is no online application; apply on a paper form at your Local Zakat Committee.",
    title: "Punjab Zakat & Ushr Assistance — MyBillPak",
    description:
      "Punjab Zakat & Ushr assistance: rashan Rs 2,000 a month, marriage Rs 50,000, education stipends — apply on paper at your Local Zakat Committee.",
    intro: [
      "The Zakat & Ushr Department, Punjab, gives assistance from Zakat funds: a Rashan Card of Rs 2,000 a month, marriage assistance of Rs 50,000 paid by mobile wallet, education stipends of Rs 10,000 to 20,000 a year (general) and Rs 5,000 to 15,000 (deeni madaris), and Talif-e-Qalab of Rs 150,000.",
      "There is no online application. You apply on a paper form from the department's website at your Local Zakat Committee, with your CNIC.",
      "Anyone already helped by Bait-ul-Mal, PSPA or BISP is excluded from Zakat assistance.",
    ],
    stepsEn: [
      "Get the paper application form from zakat.punjab.gov.pk or from your Local Zakat Committee.",
      "Fill in the form with your details and CNIC.",
      "Submit the form at your Local Zakat Committee.",
      "The committee decides the case and arranges payment (marriage assistance is paid by mobile wallet).",
    ],
    stepsUr: [
      "Paper application form zakat.punjab.gov.pk se ya apni Local Zakat Committee se lein.",
      "Form mein apni maloomat aur CNIC darj karein.",
      "Form apni Local Zakat Committee mein jama karwayein.",
      "Committee case ka faisla karti hai aur payment ka intezam karti hai (marriage assistance mobile wallet se ada ki jati hai).",
    ],
    inputs: [
      "Paper application form (from zakat.punjab.gov.pk)",
      "CNIC",
    ],
    warnings: [
      "There is no online application for Punjab Zakat. Anyone offering an online Zakat application or asking for a fee is not genuine.",
      "Anyone already helped by Bait-ul-Mal, PSPA or BISP is excluded from Zakat assistance.",
    ],
    faqs: [
      {
        q: "Can I apply for Punjab Zakat online?",
        a: "No. There is no online application — you apply on a paper form at your Local Zakat Committee.",
      },
      {
        q: "What help does Punjab Zakat give?",
        a: "A Rashan Card of Rs 2,000 a month, marriage assistance of Rs 50,000, education stipends and Talif-e-Qalab of Rs 150,000.",
      },
      {
        q: "How is marriage assistance paid?",
        a: "By mobile wallet.",
      },
      {
        q: "Where do I get the form?",
        a: "From zakat.punjab.gov.pk or from your Local Zakat Committee.",
      },
      {
        q: "Who cannot get Zakat assistance?",
        a: "Anyone already helped by Bait-ul-Mal, PSPA or BISP is excluded.",
      },
    ],
    related: [
      "punjab-bait-ul-maal",
      "rehmat-card-punjab",
      "punjab-rashan-card",
    ],
    keywords: "Punjab Zakat Ushr assistance rashan marriage stipend Local Zakat Committee",
    evidence: `${EVIDENCE}, J7 Punjab Zakat row`,
  },
  {
    slug: "rehmat-card-punjab",
    path: "/institution/rehmat-card-punjab/",
    portal: "punjab",
    name: "CM Punjab Rehmat Card",
    shortName: "Rehmat Card",
    dept: "Zakat & Ushr Department, Punjab",
    category: "municipal",
    mode: "B",
    officialUrl: "https://zakat.punjab.gov.pk/rahmat-card",
    officialLabel: "zakat.punjab.gov.pk",
    isNew: true,
    blurb:
      "The Rehmat Card gives Rs 100,000 to deserving Muslim widows and parentless orphan children — Phase 1 payments stopped on 18 September 2026 and no Phase 2 date has been announced.",
    title: "CM Punjab Rehmat Card — MyBillPak",
    description:
      "CM Punjab Rehmat Card: Rs 100,000 for deserving Muslim widows and parentless orphan children — Phase 2 date not yet announced.",
    intro: [
      "The CM Punjab Rehmat Card, run by the Zakat & Ushr Department, gives Rs 100,000 to deserving Muslim widows and parentless orphan children. It was inaugurated on 30 April 2026, and applications go through the app or web portal with helpline 1077.",
      "Phase 1 payments stopped on 18 September 2026. Phase 2 is expected, but no date has been announced — so this page is a standing information page, not an open-application page.",
      "Check zakat.punjab.gov.pk/rahmat-card for any Phase 2 announcement before applying.",
    ],
    stepsEn: [
      "Open zakat.punjab.gov.pk/rahmat-card and check whether Phase 2 has been announced.",
      "If applications are open, apply through the app or web portal as the page directs.",
      "Keep the reference the Rehmat Card portal gives you.",
      "For help, call the helpline 1077.",
    ],
    stepsUr: [
      "zakat.punjab.gov.pk/rahmat-card kholein aur check karein ke Phase 2 ka elan hua hai ya nahi.",
      "Agar applications khuli hon to app ya web portal se apply karein jaisa page hidayat deta hai.",
      "Rehmat Card portal se milne wala reference mehfooz rakhein.",
      "Madad ke liye helpline 1077 par call karein.",
    ],
    inputs: [
      "Portal application (when Phase 2 opens)",
    ],
    warnings: [
      "Phase 1 payments stopped on 18 September 2026 and no Phase 2 date has been announced. Do not pay anyone who claims Phase 2 is open or promises a card for a fee.",
      "Check zakat.punjab.gov.pk/rahmat-card for the real Phase 2 announcement — do not trust forwarded messages.",
    ],
    helpline: "1077",
    faqs: [
      {
        q: "What does the Rehmat Card give?",
        a: "Rs 100,000 to deserving Muslim widows and parentless orphan children.",
      },
      {
        q: "Is the Rehmat Card open now?",
        a: "No. Phase 1 payments stopped on 18 September 2026 and no Phase 2 date has been announced.",
      },
      {
        q: "Where do I apply when Phase 2 opens?",
        a: "Through the app or web portal linked from zakat.punjab.gov.pk/rahmat-card.",
      },
      {
        q: "When was the Rehmat Card launched?",
        a: "It was inaugurated on 30 April 2026.",
      },
      {
        q: "What is the Rehmat Card helpline?",
        a: "1077.",
      },
    ],
    related: [
      "punjab-zakat-assistance",
      "punjab-bait-ul-maal",
      "himmat-card-punjab",
    ],
    keywords: "Rehmat Card Punjab widows orphans 100000 Zakat 1077",
    evidence: `${EVIDENCE}, J8 Rehmat Card row`,
  },
  {
    slug: "punjab-green-tractor-scheme",
    path: "/institution/punjab-green-tractor-scheme/",
    portal: "punjab",
    name: "Punjab Green Tractor Scheme",
    shortName: "Green Tractor Scheme",
    dept: "Agriculture Department, Punjab",
    category: "municipal",
    mode: "B",
    officialUrl: "https://gts.punjab.gov.pk",
    officialLabel: "gts.punjab.gov.pk",
    isNew: true,
    blurb:
      "The Green Tractor Scheme Phase 5 (Hi-Power, 75–125 HP) was open as of November 2026 with a Rs 10 lakh subsidy — apply online on gts.punjab.gov.pk.",
    title: "Punjab Green Tractor Scheme — MyBillPak",
    description:
      "Punjab Green Tractor Scheme Phase 5: Rs 10 lakh subsidy on Hi-Power tractors (75–125 HP) — apply online on gts.punjab.gov.pk with CNIC and land proof.",
    intro: [
      "The Punjab Green Tractor Scheme, run by the Agriculture Department and linked from agripunjab.gov.pk, gives a subsidy on tractors through online application on gts.punjab.gov.pk. Phase 5 (Hi-Power, 75–125 HP) was open as of November 2026 with a Rs 10 lakh subsidy.",
      "You apply with your CNIC and your own mobile number, with 7 or more acres of verified ownership, and you choose the make, model and horsepower, enter the security code and submit — there is no fee. Phase 4 (50–65 HP, Rs 750,000 subsidy) is closed and has been balloted.",
      "The helpline is 0800-17000. That number also appears as the Agriculture Department helpline in the scheme's sources.",
    ],
    stepsEn: [
      "Open gts.punjab.gov.pk.",
      "Enter your CNIC and your own mobile number.",
      "Confirm 7 or more acres of verified ownership.",
      "Choose the tractor make, model and horsepower.",
      "Enter the security code and submit — there is no fee.",
    ],
    stepsUr: [
      "gts.punjab.gov.pk kholein.",
      "Apna CNIC aur apna mobile number darj karein.",
      "7 acre ya zyada verified malkiyat ki tasdeeq karein.",
      "Tractor ka make, model aur horsepower muntakhib karein.",
      "Security code darj karke submit karein — koi fee nahi hai.",
    ],
    inputs: [
      "CNIC",
      "Own mobile number",
      "7 or more acres of verified ownership",
      "Tractor make, model and horsepower choice",
      "Security code",
    ],
    warnings: [
      "There is no fee to apply. Anyone asking for a fee to apply for the Green Tractor Scheme is not genuine.",
      "Phase 4 (50–65 HP) is closed and has been balloted. Only the phase shown as open on gts.punjab.gov.pk is accepting applications.",
      "Verification note: our research network could not open gts.punjab.gov.pk directly (network error), so the address is published as verified-by-index — please check it opens for you on the official portal.",
    ],
    helpline: "0800-17000",
    indexVerified: true,
    faqs: [
      {
        q: "What is the current Green Tractor Scheme phase?",
        a: "Phase 5 (Hi-Power, 75–125 HP) was open as of November 2026 with a Rs 10 lakh subsidy. Phase 4 is closed and has been balloted.",
      },
      {
        q: "Where do I apply?",
        a: "Online at gts.punjab.gov.pk, linked from agripunjab.gov.pk.",
      },
      {
        q: "How much land do I need?",
        a: "7 or more acres of verified ownership.",
      },
      {
        q: "Is there a fee to apply?",
        a: "No. Applying is free.",
      },
      {
        q: "What is the helpline?",
        a: "0800-17000.",
      },
    ],
    related: [
      "punjab-livestock-card",
      "punjab-kissan-card",
      "asaan-karobar-card-finance",
    ],
    keywords: "Green Tractor Scheme Punjab subsidy 10 lakh Hi-Power gts",
    evidence: `${EVIDENCE}, J9 Green Tractor Scheme row`,
  },
  {
    slug: "punjab-livestock-card",
    path: "/institution/punjab-livestock-card/",
    portal: "punjab",
    name: "Punjab Livestock Card",
    shortName: "Livestock Card",
    dept: "Livestock & Dairy Development Department, Punjab",
    category: "municipal",
    mode: "B",
    officialUrl: "https://livestock.punjab.gov.pk",
    officialLabel: "livestock.punjab.gov.pk",
    isNew: true,
    blurb:
      "The Livestock Card gives interest-free digital credit for feed, silage and veterinary inputs at registered vendors — register by SMS with your CNIC to 8070.",
    title: "Punjab Livestock Card — MyBillPak",
    description:
      "Punjab Livestock Card: interest-free digital credit for feed and vet inputs — register by SMS (PLC + CNIC) to 8070, animals first tagged in the 9211 system.",
    intro: [
      "The Punjab Livestock Card gives interest-free digital credit for feed, silage and veterinary inputs, usable at registered vendors. Phase 2 registration was active in 2026.",
      "You register by SMS — send PLC followed by your CNIC to 8070. Before that, your animals must be tagged in the 9211 system.",
      "The loan amounts are stated very differently in different sources, so no amount is quoted on this page — confirm the amount on livestock.punjab.gov.pk or through the official registration route before relying on any figure.",
    ],
    stepsEn: [
      "First, make sure your animals are tagged in the 9211 system.",
      "Send an SMS with PLC followed by your CNIC to 8070 to register.",
      "Follow the reply's instructions to complete registration.",
      "Use the card for feed, silage and veterinary inputs at registered vendors only.",
    ],
    stepsUr: [
      "Pehle tasdeeq karein ke aapke janwar 9211 system mein tagged hain.",
      "Register karne ke liye PLC aur apna CNIC likh kar 8070 par SMS bhej dein.",
      "Registration mukammal karne ke liye jawab ki hidayat par amal karein.",
      "Card sirf registered vendors par feed, silage aur veterinary inputs ke liye istemal karein.",
    ],
    inputs: [
      "CNIC (SMS registration)",
      "Animals tagged in the 9211 system first",
    ],
    warnings: [
      "The loan amounts are stated very differently in different sources. This page quotes no amount — confirm it on livestock.punjab.gov.pk or through the official registration route.",
      "Your animals must be tagged in the 9211 system before registration. Anyone promising registration without tagging, or for a fee, is not genuine.",
      "Use the card only at registered vendors for feed, silage and veterinary inputs.",
    ],
    faqs: [
      {
        q: "How do I register for the Livestock Card?",
        a: "By SMS — send PLC followed by your CNIC to 8070. Phase 2 registration was active in 2026.",
      },
      {
        q: "What must I do before registering?",
        a: "Your animals must be tagged in the 9211 system first.",
      },
      {
        q: "What can I buy with the Livestock Card?",
        a: "Feed, silage and veterinary inputs at registered vendors, on interest-free digital credit.",
      },
      {
        q: "Why does this page not state the loan amount?",
        a: "Because the amounts are stated very differently in different sources. Confirm the amount on livestock.punjab.gov.pk or through the official registration route.",
      },
      {
        q: "Where is the official information?",
        a: "On livestock.punjab.gov.pk, the Livestock & Dairy Development Department's website.",
      },
    ],
    related: [
      "punjab-green-tractor-scheme",
      "punjab-kissan-card",
      "asaan-karobar-card-finance",
    ],
    keywords: "Punjab Livestock Card PLC 8070 9211 feed silage",
    diagram: "cnic-card",
    evidence: `${EVIDENCE}, J10 Livestock Card row`,
  },
  {
    slug: "pec-grade-5-8-result",
    path: "/institution/pec-grade-5-8-result/",
    portal: "punjab",
    name: "PEC Grade 5 & 8 Results (PECTAA)",
    shortName: "PEC Grade 5 & 8 Result",
    dept: "Punjab Examination Commission (PECTAA)",
    category: "jobs",
    mode: "B",
    officialUrl: "https://schools.punjab.gov.pk/results",
    officialLabel: "schools.punjab.gov.pk",
    isNew: true,
    blurb:
      "Check Grade 5 and Grade 8 results by class, district and roll number on schools.punjab.gov.pk/results — or by SMS, sending your roll number to 800222.",
    title: "PEC Grade 5 & 8 Result Punjab — MyBillPak",
    description:
      "PEC Grade 5 & 8 results Punjab: check by class, district and roll number on schools.punjab.gov.pk/results, or SMS your roll number to 800222.",
    intro: [
      "The Punjab Examination Commission (PECTAA) holds the Grade 5 and Grade 8 examinations across Punjab's 36 districts, in February and March 2026. Results are checked by class (5th or 8th), district and roll number — or by name — on schools.punjab.gov.pk/results.",
      "The old pec.edu.pk address is deprecated — results now live at schools.punjab.gov.pk/results. You can also check by SMS: send your roll number to 800222.",
      "The helpline is 0800-05500.",
    ],
    stepsEn: [
      "Open schools.punjab.gov.pk/results.",
      "Choose your class (5th or 8th) and your district.",
      "Enter your roll number (or search by name).",
      "Submit it to see your PEC Grade 5 or 8 result.",
      "By SMS instead: send your roll number to 800222.",
    ],
    stepsUr: [
      "schools.punjab.gov.pk/results kholein.",
      "Apni class (5th ya 8th) aur apna zila muntakhib karein.",
      "Apna roll number darj karein (ya naam se talash karein).",
      "Submit karein aur apna PEC Grade 5 ya 8 ka result dekhein.",
      "SMS se: apna roll number 800222 par bhej dein.",
    ],
    inputs: [
      "Class (5th or 8th)",
      "District",
      "Roll number (or name)",
      "SMS alternative: roll number to 800222",
    ],
    warnings: [
      "The old pec.edu.pk address is deprecated. Results now live at schools.punjab.gov.pk/results — do not use old PEC links.",
      "Checking a result is free. Never pay anyone for a PEC result.",
    ],
    helpline: "0800-05500",
    faqs: [
      {
        q: "Where do I check PEC Grade 5 and 8 results?",
        a: "On schools.punjab.gov.pk/results, by class, district and roll number (or name).",
      },
      {
        q: "Can I check by SMS?",
        a: "Yes — send your roll number to 800222.",
      },
      {
        q: "Is pec.edu.pk still the results site?",
        a: "No. The old pec.edu.pk address is deprecated; results now live at schools.punjab.gov.pk/results.",
      },
      {
        q: "Which districts are covered?",
        a: "All 36 districts of Punjab.",
      },
      {
        q: "What is the PEC helpline?",
        a: "0800-05500.",
      },
    ],
    related: [
      "pbte-result",
      "bise-lahore-result",
      "sed-punjab-sis",
    ],
    keywords: "PEC Grade 5 8 result PECTAA roll number 800222 schools punjab",
    diagram: "roll-number-slip",
    evidence: `${EVIDENCE}, J11 PEC row`,
  },
  {
    slug: "honhaar-scholarship",
    path: "/institution/honhaar-scholarship/",
    portal: "punjab",
    name: "Honhaar Scholarship — Punjab",
    shortName: "Honhaar Scholarship",
    dept: "Punjab Higher Education Commission (PHEC) / Higher Education Department",
    category: "municipal",
    mode: "B",
    officialUrl: "https://honhaarscholarship.punjabhec.gov.pk",
    officialLabel: "honhaarscholarship.punjabhec.gov.pk",
    isNew: true,
    blurb:
      "The Honhaar Scholarship pays 100% tuition for undergraduates — Phase IV (50,000 scholarships) closed on 9 November 2026 and the next phase is not announced.",
    title: "Honhaar Scholarship Punjab — MyBillPak",
    description:
      "Honhaar Scholarship Punjab: 100% tuition for undergraduates — Phase IV closed 9 Nov 2026; next phase not announced. Check honhaarscholarship.punjabhec.gov.pk.",
    intro: [
      "The Honhaar Scholarship, run by the Punjab Higher Education Commission (PHEC) with the Higher Education Department, pays 100% tuition for undergraduate students. Phase IV covered 50,000 scholarships for Fall 2026 entrants, with merit based on 30% Matric and 70% Intermediate marks.",
      "Phase IV is CLOSED — it closed on 9 November 2026. One source cites 19 November 2026 instead, so the closing date is flagged as disputed here. The next phase has not been announced, so this page is a standing information page, not an open-application page.",
      "The income limit is also stated differently in different sources, so no income figure is quoted on this page. The helpdesk is 042-99231903-04.",
    ],
    stepsEn: [
      "Open honhaarscholarship.punjabhec.gov.pk and check whether a new phase has been announced.",
      "If a phase is open, confirm you have Punjab domicile and meet the merit criteria (30% Matric + 70% Intermediate).",
      "Apply on the portal as it directs and keep the reference it gives you.",
    ],
    stepsUr: [
      "honhaarscholarship.punjabhec.gov.pk kholein aur check karein ke naye phase ka elan hua hai ya nahi.",
      "Agar phase khula ho to tasdeeq karein ke aapke paas Punjab domicile hai aur aap merit criteria (30% Matric + 70% Intermediate) par poora utarte hain.",
      "Portal ki hidayat ke mutabiq apply karein aur milne wala reference mehfooz rakhein.",
    ],
    inputs: [
      "Punjab domicile",
      "Merit: 30% Matric + 70% Intermediate",
      "Undergraduate admission (Fall entrants in Phase IV)",
    ],
    warnings: [
      "Phase IV is CLOSED (9 November 2026; one source cites 19 November 2026). The next phase has not been announced — do not pay anyone who claims applications are open.",
      "The income limit is stated differently in different sources, so this page quotes no income figure. Confirm it on the official portal when a new phase opens.",
    ],
    helpline: "042-99231903-04",
    faqs: [
      {
        q: "Is the Honhaar Scholarship open now?",
        a: "No. Phase IV closed on 9 November 2026 (one source cites 19 November 2026) and the next phase has not been announced.",
      },
      {
        q: "What does Honhaar pay?",
        a: "100% tuition for undergraduate students. Phase IV covered 50,000 scholarships for Fall 2026 entrants.",
      },
      {
        q: "How is merit calculated?",
        a: "30% Matric marks plus 70% Intermediate marks.",
      },
      {
        q: "Who can apply?",
        a: "Undergraduate students with Punjab domicile who meet the merit criteria.",
      },
      {
        q: "What is the Honhaar helpdesk number?",
        a: "042-99231903-04.",
      },
    ],
    related: [
      "peef-scholarship",
      "pbte-result",
      "tevta-admission",
    ],
    keywords: "Honhaar Scholarship Punjab PHEC 100 percent tuition Phase IV",
    diagram: "scholarship-form",
    evidence: `${EVIDENCE}, J12 Honhaar Scholarship row`,
  },
  {
    slug: "peef-scholarship",
    path: "/institution/peef-scholarship/",
    portal: "punjab",
    name: "PEEF Scholarships — Punjab",
    shortName: "PEEF Scholarships",
    dept: "Punjab Educational Endowment Fund",
    category: "municipal",
    mode: "B",
    officialUrl: "https://peef.org.pk",
    officialLabel: "peef.org.pk",
    isNew: true,
    blurb:
      "PEEF scholarships have no direct application — you apply through your partner university's financial aid office. The main 2026-27 round has not been announced.",
    title: "PEEF Scholarships Punjab — MyBillPak",
    description:
      "PEEF scholarships Punjab: no direct application — apply via your partner university's financial aid office. Main 2026-27 round not yet announced.",
    intro: [
      "The Punjab Educational Endowment Fund (PEEF) gives scholarships to deserving students, but there is no direct application to PEEF — you apply through your partner university's financial aid office. The Master's scholarship page is peef.org.pk/masterlevel-scholarships.",
      "For the Master's scholarship you need Punjab domicile, at least 60% marks or a CGPA of 2.5 in graduation (2023-24, 2024-25 or 2025-26), full-time admission at a partner university, and parental income of Rs 60,000 a month or less. The stipend is Rs 7,500 a month for day scholars and Rs 9,000 for boarders (2025 rate sheet).",
      "The main 2026-27 round had not been announced as of 6 December 2026. The COMSATS Lahore need-based route was open only until 31 December 2026. The PEEF UAN is 042-111-11-7333.",
    ],
    stepsEn: [
      "Confirm you are admitted full-time at a PEEF partner university.",
      "Go to your university's financial aid office — there is no direct application to PEEF.",
      "Apply through the financial aid office with your documents (Punjab domicile, graduation result, parental income proof).",
      "Check peef.org.pk for the announcement of the main 2026-27 round.",
    ],
    stepsUr: [
      "Tasdeeq karein ke aap PEEF partner university mein full-time admitted hain.",
      "Apni university ke financial aid office jayein — PEEF ko seedha apply nahi kiya jata.",
      "Financial aid office ke zariye apne documents (Punjab domicile, graduation result, walidain ki income proof) ke saath apply karein.",
      "Main 2026-27 round ke elan ke liye peef.org.pk check karte rahein.",
    ],
    inputs: [
      "Punjab domicile",
      "Full-time admission at a partner university",
      "Graduation: 60% or CGPA 2.5 (2023-24 / 2024-25 / 2025-26)",
      "Parental income Rs 60,000 a month or less",
    ],
    warnings: [
      "There is no direct application to PEEF. Anyone offering a direct PEEF application or asking for a fee is not genuine — apply through your university's financial aid office.",
      "The main 2026-27 round had not been announced as of 6 December 2026. Check peef.org.pk for the real announcement.",
    ],
    helpline: "042-111-11-7333",
    faqs: [
      {
        q: "How do I apply for a PEEF scholarship?",
        a: "Through your partner university's financial aid office. There is no direct application to PEEF.",
      },
      {
        q: "Who can apply for the PEEF Master's scholarship?",
        a: "Punjab-domiciled students with at least 60% or a CGPA of 2.5 in graduation (2023-24, 2024-25 or 2025-26), admitted full-time at a partner university, with parental income of Rs 60,000 a month or less.",
      },
      {
        q: "What stipend does PEEF pay?",
        a: "Rs 7,500 a month for day scholars and Rs 9,000 for boarders (2025 rate sheet).",
      },
      {
        q: "Is the main 2026-27 round open?",
        a: "No — it had not been announced as of 6 December 2026. Check peef.org.pk for the announcement.",
      },
      {
        q: "What is the PEEF helpline?",
        a: "The UAN is 042-111-11-7333.",
      },
    ],
    related: [
      "honhaar-scholarship",
      "pef-voucher-scheme",
      "pbte-result",
    ],
    keywords: "PEEF scholarship Punjab partner university financial aid office Masters",
    diagram: "scholarship-form",
    evidence: `${EVIDENCE}, J13 PEEF row`,
  },
  {
    slug: "pef-voucher-scheme",
    path: "/institution/pef-voucher-scheme/",
    portal: "punjab",
    name: "PEF Education Voucher Scheme (EVS)",
    shortName: "PEF Voucher Scheme",
    dept: "Punjab Education Foundation",
    category: "municipal",
    mode: "B",
    officialUrl: "https://pef.edu.pk",
    officialLabel: "pef.edu.pk",
    isNew: true,
    blurb:
      "The PEF Education Voucher Scheme gives free schooling at partner schools — students cannot apply directly; the child gets a voucher through a partner school or a PEF household survey.",
    title: "PEF Education Voucher Scheme — MyBillPak",
    description:
      "PEF Education Voucher Scheme: free schooling and textbooks at 1,780+ partner schools — no direct application; voucher via partner school or PEF survey.",
    intro: [
      "The Punjab Education Foundation's Education Voucher Scheme (EVS) gives children free schooling at partner schools, with textbooks free too. About 0.5 million children study under the scheme at more than 1,780 partner schools across all 36 districts.",
      "Students cannot apply for an EVS voucher directly — the PEF FAQ answers that question with a clear No. A child gets a voucher through nomination by a partner school or through a PEF household survey, and the child must be NADRA-verified (B-Form).",
      "The PEF UAN is 111-003-004.",
    ],
    stepsEn: [
      "Check whether your child is enrolled at, or near, a PEF partner school.",
      "Ask the partner school about EVS nomination for your child.",
      "Alternatively, take part in the PEF household survey when it visits your area.",
      "Make sure the child is NADRA-verified (B-Form).",
    ],
    stepsUr: [
      "Check karein ke aapka bacha PEF partner school mein ya uske qareeb parh raha hai ya nahi.",
      "Partner school se apne bache ki EVS nomination ke baare mein poochein.",
      "Muthbadil tor par PEF household survey mein shirkat karein jab woh aapke ilaqe mein aaye.",
      "Tasdeeq karein ke bacha NADRA-verified hai (B-Form).",
    ],
    inputs: [
      "Child's NADRA verification (B-Form)",
      "Enrolment at or near a PEF partner school",
    ],
    warnings: [
      "Students cannot apply for an EVS voucher directly — the PEF FAQ says so plainly. Anyone offering a voucher for a fee is not genuine.",
      "A voucher comes only through a partner-school nomination or a PEF household survey.",
    ],
    helpline: "111-003-004",
    faqs: [
      {
        q: "Can I apply directly for a PEF voucher?",
        a: "No. The PEF FAQ says students cannot apply for EVS voucher cards directly — a voucher comes through a partner-school nomination or a PEF household survey.",
      },
      {
        q: "What does the voucher cover?",
        a: "Free schooling at a partner school, with textbooks free too.",
      },
      {
        q: "How many children and schools are in the scheme?",
        a: "About 0.5 million children at more than 1,780 partner schools across all 36 districts.",
      },
      {
        q: "What document does the child need?",
        a: "NADRA verification (B-Form).",
      },
      {
        q: "What is the PEF helpline?",
        a: "The UAN is 111-003-004.",
      },
    ],
    related: [
      "peef-scholarship",
      "honhaar-scholarship",
      "sed-punjab-sis",
    ],
    keywords: "PEF Education Voucher Scheme EVS partner school B-Form",
    evidence: `${EVIDENCE}, J14 PEF EVS row`,
  },
  {
    slug: "punjab-solar-panel-scheme",
    path: "/institution/punjab-solar-panel-scheme/",
    portal: "punjab",
    name: "CM Punjab Free Solar Panel Scheme",
    shortName: "Punjab Solar Panel Scheme",
    dept: "Government of Punjab — CM Solar Panel Scheme",
    category: "municipal",
    mode: "B",
    officialUrl: "https://cmsolarscheme.punjab.gov.pk",
    officialLabel: "cmsolarscheme.punjab.gov.pk",
    isNew: true,
    blurb:
      "The CM Punjab Free Solar Panel Scheme gives a free solar system by balloting — apply by SMS with your bill reference number and CNIC to 8800, or on cmsolarscheme.punjab.gov.pk.",
    title: "CM Punjab Free Solar Panel Scheme — MyBillPak",
    description:
      "CM Punjab Free Solar Panel Scheme: free 550W or 1,100W solar system by balloting — apply by SMS (bill ref + CNIC) to 8800 or on cmsolarscheme.punjab.gov.pk.",
    intro: [
      "The CM Punjab Free Solar Panel Scheme gives a free solar system by balloting: a 550W system for households using up to 100 units a month, and a 1,100W system for 101 to 200 units, with a sanctioned load of up to 2 kW. Phase II, covering 100,000 households, was approved on 19 November 2026.",
      "You apply by SMS — send your electricity bill reference number and CNIC to 8800 — or on the portal at cmsolarscheme.punjab.gov.pk, where the application result can also be checked at /application-result. The correct address is cmsolarscheme.punjab.gov.pk — not cmsolar.punjab.gov.pk.",
      "The phase status is stated differently in different sources (Phase 1 registration closed early 2026, or extended until December 2026), so check the portal itself for the current status before relying on any phase claim.",
    ],
    stepsEn: [
      "Find your electricity bill reference number on your bill and keep your CNIC ready.",
      "Apply by SMS — send the bill reference number and your CNIC to 8800.",
      "Or apply on the portal at cmsolarscheme.punjab.gov.pk.",
      "Check your application result at cmsolarscheme.punjab.gov.pk/application-result.",
    ],
    stepsUr: [
      "Apne bijli ke bill par bill reference number talash karein aur apna CNIC tayyar rakhein.",
      "SMS se apply karein — bill reference number aur apna CNIC 8800 par bhej dein.",
      "Ya portal cmsolarscheme.punjab.gov.pk par apply karein.",
      "Apni application ka result cmsolarscheme.punjab.gov.pk/application-result par check karein.",
    ],
    inputs: [
      "Electricity bill reference number",
      "CNIC",
      "Sanctioned load up to 2 kW",
    ],
    warnings: [
      "The correct address is cmsolarscheme.punjab.gov.pk — cmsolar.punjab.gov.pk is wrong.",
      "The phase status is stated differently in different sources (Phase 1 closed early 2026, or extended until December 2026). Check the portal itself for the current status.",
      "The helpline 0800-22-777 comes from a single published source — if it does not answer, use the portal at cmsolarscheme.punjab.gov.pk instead.",
      "The solar system is given free by balloting. Anyone asking for a fee to apply or to guarantee selection is not genuine.",
    ],
    helpline: "0800-22-777",
    faqs: [
      {
        q: "How do I apply for the Punjab solar panel scheme?",
        a: "By SMS — send your bill reference number and CNIC to 8800 — or on cmsolarscheme.punjab.gov.pk.",
      },
      {
        q: "What size of solar system is given?",
        a: "550W for up to 100 units a month and 1,100W for 101 to 200 units, with a sanctioned load of up to 2 kW.",
      },
      {
        q: "How do I check my application result?",
        a: "At cmsolarscheme.punjab.gov.pk/application-result.",
      },
      {
        q: "What is the correct website?",
        a: "cmsolarscheme.punjab.gov.pk — not cmsolar.punjab.gov.pk.",
      },
      {
        q: "Is the scheme free?",
        a: "Yes. The solar system is given free by balloting — never pay anyone to apply or to guarantee selection.",
      },
    ],
    related: [
      "punjab-rashan-card",
      "punjab-green-tractor-scheme",
      "epay-punjab",
    ],
    keywords: "Punjab solar panel scheme free 550W 1100W 8800 ballot",
    diagram: "bill-reference",
    evidence: `${EVIDENCE}, J15 Solar Panel Scheme row`,
  },
  {
    slug: "punjab-rashan-card",
    path: "/institution/punjab-rashan-card/",
    portal: "punjab",
    name: "CM Punjab Rashan Card (via PSER)",
    shortName: "Punjab Rashan Card",
    dept: "Government of Punjab (PSER survey)",
    category: "municipal",
    mode: "B",
    officialUrl: "https://pser.punjab.gov.pk",
    officialLabel: "pser.punjab.gov.pk",
    isNew: true,
    blurb:
      "The Punjab Rashan Card gives Rs 3,000 a month for groceries on a digital card — there is no separate form; register in the PSER survey at pser.punjab.gov.pk.",
    title: "Punjab Rashan Card (PSER) — MyBillPak",
    description:
      "Punjab Rashan Card: Rs 3,000 a month for groceries — no separate form; register in the PSER survey at pser.punjab.gov.pk (income under Rs 50,000, PMT under 35).",
    intro: [
      "The CM Punjab Rashan Card gives Rs 3,000 a month for groceries on a digital card. It was launched on 29 April 2025. There is no separate Rashan Card form — you register in the PSER survey at pser.punjab.gov.pk.",
      "To qualify you must be a Punjab resident, with household income under Rs 50,000 and a PMT score under 35. You can check eligibility by SMS — send your CNIC to 8123. You can also register in person at a Union Council or an e-Khidmat Markaz.",
      "The ration card helpline is 1105 and the PSER helpline is 0800-02345. Do not use SMS 8070 for the ration card — 8070 is the farmers' number, not the ration card's.",
    ],
    stepsEn: [
      "Open pser.punjab.gov.pk and register in the PSER survey.",
      "Check that you meet the eligibility: Punjab resident, household income under Rs 50,000, PMT score under 35.",
      "You can also register in person at a Union Council or an e-Khidmat Markaz.",
      "Check eligibility by SMS — send your CNIC to 8123.",
      "If selected, the Rs 3,000 a month is given on a digital card for groceries.",
    ],
    stepsUr: [
      "pser.punjab.gov.pk kholein aur PSER survey mein register karein.",
      "Eligibility check karein: Punjab resident, ghar ki income Rs 50,000 se kam, PMT score 35 se kam.",
      "Union Council ya e-Khidmat Markaz mein bhi register kar sakte hain.",
      "Eligibility SMS se check karein — apna CNIC 8123 par bhej dein.",
      "Agar muntakhib ho jayein to Rs 3,000 mahana digital card par groceries ke liye milte hain.",
    ],
    inputs: [
      "PSER registration",
      "Punjab resident",
      "Household income under Rs 50,000",
      "PMT score under 35",
      "CNIC (SMS eligibility check to 8123)",
    ],
    warnings: [
      "There is no separate Rashan Card form — registration is through the PSER survey only. Anyone selling a Rashan Card form is not genuine.",
      "Do NOT use SMS 8070 for the ration card — 8070 is the farmers' number. The ration card eligibility SMS is CNIC to 8123.",
    ],
    helpline: "1105",
    faqs: [
      {
        q: "How do I apply for the Punjab Rashan Card?",
        a: "There is no separate form — register in the PSER survey at pser.punjab.gov.pk, or in person at a Union Council or e-Khidmat Markaz.",
      },
      {
        q: "How much does the Rashan Card give?",
        a: "Rs 3,000 a month for groceries, on a digital card.",
      },
      {
        q: "Who qualifies?",
        a: "Punjab residents with household income under Rs 50,000 and a PMT score under 35.",
      },
      {
        q: "How do I check eligibility by SMS?",
        a: "Send your CNIC to 8123. Do not use 8070 for the ration card — that is the farmers' number.",
      },
      {
        q: "What are the helplines?",
        a: "1105 for the ration card and 0800-02345 for PSER.",
      },
    ],
    related: [
      "punjab-bait-ul-maal",
      "himmat-card-punjab",
      "punjab-zakat-assistance",
    ],
    keywords: "Punjab Rashan Card PSER 3000 groceries 8123 1105",
    diagram: "cnic-card",
    evidence: `${EVIDENCE}, J16 Rashan Card row`,
  },
  {
    slug: "psdf-free-courses",
    path: "/institution/psdf-free-courses/",
    portal: "punjab",
    name: "PSDF Free Courses — Punjab",
    shortName: "PSDF Free Courses",
    dept: "Punjab Skills Development Fund",
    category: "municipal",
    mode: "B",
    officialUrl: "https://psdf.org.pk",
    officialLabel: "psdf.org.pk",
    isNew: true,
    blurb:
      "PSDF's free courses include Umeed, Mein Digital and SAGE — with a Rs 5,000 monthly stipend on most programmes. Advance Tech and Tabeer registration is closed.",
    title: "PSDF Free Courses Punjab — MyBillPak",
    description:
      "PSDF free courses Punjab: Umeed, Mein Digital and SAGE with Rs 5,000 a month stipend — apply on psdf.org.pk. Advance Tech and Tabeer are closed.",
    intro: [
      "The Punjab Skills Development Fund (PSDF) runs free skills courses. The open programmes are Umeed — Skills for Inclusion (persons with disabilities and transgender persons; free, with a Rs 5,000 monthly stipend plus Rs 3,500 transport and a PBTE certificate — apply at psdf.org.pk/umeed-skills-for-inclusion/), Mein Digital (rural women aged 18 to 40 with 14 or more years of education; 6-month IT course with a Rs 5,000 monthly stipend via JazzCash — psdf.org.pk/empowering-rural-women) and SAGE — Skills for Agriculture & Green Environment (aged 18 to 45, Matric or above, Rs 5,000 a month, 20,000 trainees from 2026 to 2029).",
      "Two programmes are closed: Advance Tech and Tabeer registration closed as of 19 November 2026.",
      "The PSDF helpline is 0800-HUNAR (48627).",
    ],
    stepsEn: [
      "Open psdf.org.pk and choose the programme that fits you (Umeed, Mein Digital or SAGE).",
      "Check the programme's eligibility on its page.",
      "Apply on the programme page as it directs.",
      "Keep the reference the PSDF portal gives you.",
    ],
    stepsUr: [
      "psdf.org.pk kholein aur woh programme muntakhib karein jo aap par laagu hota hai (Umeed, Mein Digital ya SAGE).",
      "Programme ki eligibility uske page par check karein.",
      "Programme page ki hidayat ke mutabiq apply karein.",
      "PSDF portal se milne wala reference mehfooz rakhein.",
    ],
    inputs: [
      "Programme eligibility (varies: Umeed — persons with disabilities/transgender; Mein Digital — rural women 18–40, 14+ years education; SAGE — age 18–45, Matric+)",
    ],
    warnings: [
      "Advance Tech and Tabeer registration is CLOSED as of 19 November 2026. Do not pay anyone who claims those programmes are open.",
      "PSDF courses are free. Never pay anyone for admission or a stipend.",
    ],
    helpline: "0800-48627",
    faqs: [
      {
        q: "Which PSDF courses are open?",
        a: "Umeed — Skills for Inclusion, Mein Digital and SAGE — Skills for Agriculture & Green Environment. Advance Tech and Tabeer registration is closed.",
      },
      {
        q: "What stipend does PSDF pay?",
        a: "Rs 5,000 a month on most programmes — Umeed also pays Rs 3,500 transport, and Mein Digital pays its stipend via JazzCash.",
      },
      {
        q: "Who can join Mein Digital?",
        a: "Rural women aged 18 to 40 with 14 or more years of education, for a 6-month IT course.",
      },
      {
        q: "What certificate does Umeed give?",
        a: "A PBTE certificate.",
      },
      {
        q: "What is the PSDF helpline?",
        a: "0800-HUNAR (48627).",
      },
    ],
    related: [
      "tevta-admission",
      "pbte-result",
      "honhaar-scholarship",
    ],
    keywords: "PSDF free courses Umeed Mein Digital SAGE stipend HUNAR",
    evidence: `${EVIDENCE}, J17 PSDF row`,
  },
  {
    slug: "tevta-admission",
    path: "/institution/tevta-admission/",
    portal: "punjab",
    name: "TEVTA Punjab — Admissions",
    shortName: "TEVTA Admissions",
    dept: "Technical Education & Vocational Training Authority (TEVTA), Punjab",
    category: "municipal",
    mode: "B",
    officialUrl: "https://portal.tevta.gop.pk/admission.aspx",
    officialLabel: "portal.tevta.gop.pk",
    isNew: true,
    blurb:
      "Apply online for TEVTA Punjab courses — DAE and vocational programmes — and track your application on the same portal. Fees are paid by Bank of Punjab e-challan only.",
    title: "TEVTA Punjab Admissions — MyBillPak",
    description:
      "TEVTA Punjab admissions: apply online at portal.tevta.gop.pk/admission.aspx for DAE and vocational courses and track your application there.",
    intro: [
      "The Technical Education & Vocational Training Authority (TEVTA) Punjab takes admissions online at portal.tevta.gop.pk/admission.aspx — the main site is tevta.gop.pk. The online form asks for the category (DAE, Matric, Middle or Primary based), shift, district, institute and course, and you can track your application on the same portal.",
      "Fees are paid by Bank of Punjab e-challan only — no cash is accepted. The 2026-27 fixed charges are: DAE Rs 17,490 a year, vocational 1–2 year courses Rs 6,732 a year, and 6-month vocational courses Rs 2,206.",
      "Choose your course and institute carefully on the form — the portal asks for all of them before submission.",
    ],
    stepsEn: [
      "Open the admission portal at portal.tevta.gop.pk/admission.aspx.",
      "Choose your category (DAE, Matric, Middle or Primary based), shift, district, institute and course.",
      "Fill in the online admission form.",
      "Submit it and keep the application reference.",
      "Track your application on the same portal, and pay the fee by Bank of Punjab e-challan only — no cash.",
    ],
    stepsUr: [
      "Admission portal portal.tevta.gop.pk/admission.aspx kholein.",
      "Apni category (DAE, Matric, Middle ya Primary based), shift, zila, institute aur course muntakhib karein.",
      "Online admission form bharein.",
      "Form submit karein aur application reference mehfooz rakhein.",
      "Apni application usi portal par track karein aur fee sirf Bank of Punjab e-challan se ada karein — cash nahi.",
    ],
    inputs: [
      "Category (DAE / Matric / Middle / Primary based)",
      "Shift, district, institute and course choice",
    ],
    warnings: [
      "Fees are paid by Bank of Punjab e-challan only — no cash is accepted. Anyone asking for a cash fee is not genuine.",
      "Apply only on portal.tevta.gop.pk/admission.aspx. The main TEVTA site is tevta.gop.pk.",
    ],
    faqs: [
      {
        q: "Where do I apply for TEVTA Punjab admission?",
        a: "Online at portal.tevta.gop.pk/admission.aspx.",
      },
      {
        q: "What does the form ask for?",
        a: "Category (DAE, Matric, Middle or Primary based), shift, district, institute and course.",
      },
      {
        q: "How do I pay the fee?",
        a: "By Bank of Punjab e-challan only — no cash is accepted.",
      },
      {
        q: "What are the 2026-27 fixed charges?",
        a: "DAE Rs 17,490 a year, vocational 1–2 year courses Rs 6,732 a year, and 6-month vocational courses Rs 2,206.",
      },
      {
        q: "Can I track my application?",
        a: "Yes — on the same portal, portal.tevta.gop.pk/admission.aspx.",
      },
    ],
    related: [
      "psdf-free-courses",
      "pbte-result",
      "pec-grade-5-8-result",
    ],
    keywords: "TEVTA Punjab admission DAE vocational e-challan Bank of Punjab",
    diagram: "challan-psid",
    evidence: `${EVIDENCE}, J18 TEVTA row`,
  },
  {
    slug: "pessi-social-security-card",
    path: "/institution/pessi-social-security-card/",
    portal: "punjab",
    name: "PESSI — Punjab Employees Social Security",
    shortName: "PESSI Social Security",
    dept: "Punjab Employees Social Security Institution",
    category: "municipal",
    mode: "B",
    officialUrl: "https://pessi.punjab.gov.pk",
    officialLabel: "pessi.punjab.gov.pk",
    isNew: true,
    blurb:
      "PESSI gives free medical care and cash benefits to registered workers — there is no self-registration; your employer registers you and pays the 6% contribution.",
    title: "PESSI Social Security Punjab — MyBillPak",
    description:
      "PESSI Punjab social security: no self-registration — your employer registers you and pays 6%. Free medical care, sickness, injury and maternity benefits.",
    intro: [
      "The Punjab Employees Social Security Institution (PESSI) gives registered workers free medical care at Social Security hospitals and dispensaries, plus cash benefits: sickness benefit at 75% of wages for up to 121 days a year (100% for up to 365 days for TB or cancer), injury benefit at 100% for up to 180 days, maternity benefit at 100% for 6 plus 6 weeks, and disablement and survivor pensions.",
      "There is no self-registration. Your employer registers you and pays a 6% contribution, on wages up to a ceiling of Rs 40,000 a month (per the Dawn report of 9 March 2026 on the gazette). Ask your employer for your social security number, and confirm your record at a PESSI office with your CNIC.",
      "The PESSI helpline is 0800-73774.",
    ],
    stepsEn: [
      "Ask your employer whether you are registered with PESSI and for your social security number.",
      "Confirm your record at a PESSI office with your CNIC.",
      "For treatment, go to a Social Security hospital or dispensary with your social security record.",
      "For a benefit claim, follow the PESSI office's instructions with your documents.",
    ],
    stepsUr: [
      "Apne employer se poochein ke kya aap PESSI mein registered hain aur apna social security number lein.",
      "Apne CNIC ke saath PESSI office mein apna record confirm karein.",
      "Ilaaj ke liye Social Security hospital ya dispensary apne social security record ke saath jayein.",
      "Benefit claim ke liye apne documents ke saath PESSI office ki hidayat par amal karein.",
    ],
    inputs: [
      "CNIC (record confirmation at a PESSI office)",
      "Social security number (from your employer)",
    ],
    warnings: [
      "There is no self-registration with PESSI — your employer registers you and pays the 6% contribution. Anyone offering to register you for a fee is not genuine.",
      "The contribution ceiling is Rs 40,000 a month in wages (per the 9 March 2026 gazette report). Confirm current figures at a PESSI office.",
    ],
    helpline: "0800-73774",
    faqs: [
      {
        q: "How do I register with PESSI?",
        a: "You cannot register yourself — your employer registers you and pays the 6% contribution. Ask your employer for your social security number.",
      },
      {
        q: "What benefits does PESSI give?",
        a: "Free medical care at Social Security hospitals and dispensaries, plus sickness, injury, maternity, disablement and survivor benefits.",
      },
      {
        q: "How much is the sickness benefit?",
        a: "75% of wages for up to 121 days a year — 100% for up to 365 days for TB or cancer.",
      },
      {
        q: "How do I confirm my PESSI record?",
        a: "At a PESSI office with your CNIC.",
      },
      {
        q: "What is the PESSI helpline?",
        a: "0800-73774.",
      },
    ],
    related: [
      "punjab-healthcare-commission",
      "punjab-food-authority-complaint",
      "maryam-ki-dastak",
    ],
    keywords: "PESSI social security Punjab employer registration 6 percent medical",
    diagram: "cnic-card",
    evidence: `${EVIDENCE}, J19 PESSI row`,
  },
  {
    slug: "punjab-food-authority-complaint",
    path: "/institution/punjab-food-authority-complaint/",
    portal: "punjab",
    name: "Punjab Food Authority — Complaint & Licence Tracking",
    shortName: "Punjab Food Authority",
    dept: "Punjab Food Authority",
    category: "municipal",
    mode: "B",
    officialUrl: "https://pfa.gop.pk/for-consumer/report-a-complaint/",
    officialLabel: "pfa.gop.pk",
    isNew: true,
    blurb:
      "Complain to the Punjab Food Authority about unsafe food — helpline 1223 (24/7), WhatsApp, the PFA app or the online form — and track a food licence by CNIC and licence number.",
    title: "Punjab Food Authority Complaint — MyBillPak",
    description:
      "Punjab Food Authority complaint: report unsafe food on helpline 1223 (24/7), WhatsApp 0333 1017300 or pfa.gop.pk — track a licence by CNIC and licence number.",
    intro: [
      "The Punjab Food Authority (PFA) takes consumer complaints about unsafe or adulterated food. You can complain on the helpline 1223 (24 hours a day, 7 days a week), on WhatsApp at 0333 1017300, through the PFA app, or on the contact form at pfa.gop.pk/for-consumer/report-a-complaint/. The head office number is 0800-80500.",
      "The PFA also lets food businesses track a licence: licence tracking is at cell.pfa.gop.pk/home/license_tracking, using your CNIC and licence number.",
      "The main PFA website is pfa.gop.pk.",
    ],
    stepsEn: [
      "For a complaint, call the helpline 1223 (24/7), message WhatsApp 0333 1017300, use the PFA app, or fill in the form at pfa.gop.pk/for-consumer/report-a-complaint/.",
      "Give the details of the food, the shop or restaurant, and where and when you bought it.",
      "Keep the complaint reference the PFA gives you.",
      "For licence tracking, open cell.pfa.gop.pk/home/license_tracking and enter your CNIC and licence number.",
    ],
    stepsUr: [
      "Shikayat ke liye helpline 1223 (24/7) par call karein, WhatsApp 0333 1017300 par message karein, PFA app istemal karein, ya form pfa.gop.pk/for-consumer/report-a-complaint/ par bharein.",
      "Khane, dukaan ya restaurant, aur khareedne ki jagah aur waqt ki tafseel dein.",
      "PFA se milne wala complaint reference mehfooz rakhein.",
      "Licence tracking ke liye cell.pfa.gop.pk/home/license_tracking kholein aur apna CNIC aur licence number darj karein.",
    ],
    inputs: [
      "Complaint: food, shop/restaurant, place and time of purchase",
      "Licence tracking: CNIC and licence number",
    ],
    warnings: [
      "The complaint helpline 1223 works 24 hours a day, 7 days a week. Never pay anyone to file a food complaint for you.",
      "Licence tracking needs your CNIC and licence number — keep both ready before opening cell.pfa.gop.pk/home/license_tracking.",
    ],
    helpline: "1223",
    faqs: [
      {
        q: "How do I complain to the Punjab Food Authority?",
        a: "On helpline 1223 (24/7), WhatsApp 0333 1017300, the PFA app, or the form at pfa.gop.pk/for-consumer/report-a-complaint/.",
      },
      {
        q: "What details should my complaint include?",
        a: "The food, the shop or restaurant, and where and when you bought it.",
      },
      {
        q: "How do I track a PFA food licence?",
        a: "At cell.pfa.gop.pk/home/license_tracking with your CNIC and licence number.",
      },
      {
        q: "What is the PFA head office number?",
        a: "0800-80500.",
      },
      {
        q: "Is complaining to the PFA free?",
        a: "Yes. Filing a food complaint is free — never pay anyone to file it for you.",
      },
    ],
    related: [
      "punjab-healthcare-commission",
      "maryam-ki-dastak",
      "e-khidmat-domicile",
    ],
    keywords: "Punjab Food Authority complaint 1223 licence tracking PFA",
    diagram: "licence-card",
    evidence: `${EVIDENCE}, J20 Punjab Food Authority row`,
  },
  {
    slug: "punjab-healthcare-commission",
    path: "/institution/punjab-healthcare-commission/",
    portal: "punjab",
    name: "Punjab Healthcare Commission — Registration & Complaints",
    shortName: "Punjab Healthcare Commission",
    dept: "Punjab Healthcare Commission",
    category: "municipal",
    mode: "B",
    officialUrl: "https://www.phc.org.pk",
    officialLabel: "www.phc.org.pk",
    isNew: true,
    blurb:
      "Check whether a hospital, clinic or lab is registered with the Punjab Healthcare Commission, and file a patient complaint online at os.phc.org.pk.",
    title: "Punjab Healthcare Commission — MyBillPak",
    description:
      "Punjab Healthcare Commission: check hospital, clinic and lab registration by number or CNIC, and file a patient complaint at os.phc.org.pk.",
    intro: [
      "The Punjab Healthcare Commission (PHC) registers and regulates hospitals, clinics and laboratories in Punjab. You can check a facility's Registration Status on phc.org.pk by its registration number or the owner's CNIC, look up the provisional licensees list by name, and find the 1,333 registered labs listed by district.",
      "Patients can file a complaint online at the complaints portal os.phc.org.pk. A complaint must be filed within 60 days of learning the facts, and a notarised affidavit is required.",
      "The PHC does not pay compensation — it can fine a facility up to Rs 500,000 and act on its licence. The helpline is 0800-00742.",
    ],
    stepsEn: [
      "To check a facility, open phc.org.pk and use Check Registration Status with the registration number or the owner's CNIC.",
      "To find a lab, use the registered labs list by district (1,333 labs are listed).",
      "To complain, open the complaints portal at os.phc.org.pk and file within 60 days of learning the facts.",
      "Prepare a notarised affidavit — the complaint needs one.",
      "Keep the complaint reference the portal gives you.",
    ],
    stepsUr: [
      "Facility check karne ke liye phc.org.pk kholein aur Check Registration Status mein registration number ya malik ka CNIC darj karein.",
      "Lab talash karne ke liye zila ke hisab se registered labs ki list istemal karein (1,333 labs listed hain).",
      "Shikayat ke liye complaints portal os.phc.org.pk kholein aur haqaiq maloom hone ke 60 din ke andar shikayat darj karein.",
      "Notarised affidavit tayyar rakhein — shikayat ke liye zaroori hai.",
      "Portal se milne wala complaint reference mehfooz rakhein.",
    ],
    inputs: [
      "Registration check: registration number or owner's CNIC",
      "Complaint: filed within 60 days of learning the facts",
      "Notarised affidavit (required with the complaint)",
    ],
    warnings: [
      "A complaint must be filed within 60 days of learning the facts, and a notarised affidavit is required.",
      "The PHC does not pay compensation. It can fine a facility up to Rs 500,000 and act on its licence.",
      "Filing a complaint is free — never pay anyone to file it for you.",
    ],
    helpline: "0800-00742",
    faqs: [
      {
        q: "How do I check if a hospital is registered with PHC?",
        a: "On phc.org.pk, with Check Registration Status, using the registration number or the owner's CNIC.",
      },
      {
        q: "Where do I file a patient complaint?",
        a: "On the complaints portal os.phc.org.pk, within 60 days of learning the facts, with a notarised affidavit.",
      },
      {
        q: "Does the PHC pay compensation?",
        a: "No. The PHC can fine a facility up to Rs 500,000 and act on its licence, but it does not pay compensation.",
      },
      {
        q: "How many registered labs are listed?",
        a: "1,333 registered labs, listed by district.",
      },
      {
        q: "What is the PHC helpline?",
        a: "0800-00742.",
      },
    ],
    related: [
      "punjab-food-authority-complaint",
      "pessi-social-security-card",
      "maryam-ki-dastak",
    ],
    keywords: "Punjab Healthcare Commission PHC registration complaint hospital lab",
    evidence: `${EVIDENCE}, J21 Punjab Healthcare Commission row`,
  },
  {
    slug: "pra-sales-tax-efiling",
    path: "/institution/pra-sales-tax-efiling/",
    portal: "punjab",
    name: "Punjab Revenue Authority — e-PRA Sales Tax e-Filing",
    shortName: "PRA e-PRA",
    dept: "Punjab Revenue Authority",
    category: "tax",
    mode: "B",
    officialUrl: "https://e.pra.punjab.gov.pk",
    officialLabel: "e.pra.punjab.gov.pk",
    isNew: true,
    blurb:
      "Register for a PSTRN and e-file your Punjab Sales Tax on Services return (16%) on e.pra.punjab.gov.pk — payment by the 15th, return by the 18th of the month.",
    title: "PRA e-PRA Sales Tax e-Filing Punjab — MyBillPak",
    description:
      "PRA e-PRA Punjab: register for a PSTRN and e-file your 16% Sales Tax on Services return on e.pra.punjab.gov.pk — payment by the 15th, return by the 18th.",
    intro: [
      "The Punjab Revenue Authority (PRA) collects Sales Tax on Services in Punjab at 16%. Its e-filing portal is e.pra.punjab.gov.pk (main site pra.punjab.gov.pk). On e-PRA you register for a PSTRN (Punjab Sales Tax Registration Number), e-file your monthly return, generate a PSID and pay through a bank, 1Bill or ATM.",
      "The monthly cycle is: payment due by the 15th and the return due by the 18th of the month. The PRA app also verifies e-invoices by QR code.",
      "The PRA helpline is 042-99205476-77 and the complaints email is complaints@pra.punjab.gov.pk.",
    ],
    stepsEn: [
      "Open e.pra.punjab.gov.pk and register for a PSTRN if you do not have one.",
      "Log in and e-file your monthly Sales Tax on Services return.",
      "Generate a PSID for the payment.",
      "Pay by the 15th of the month through a bank, 1Bill or ATM.",
      "File the return by the 18th of the month.",
    ],
    stepsUr: [
      "e.pra.punjab.gov.pk kholein aur agar PSTRN nahi hai to register karein.",
      "Log in karein aur apna monthly Sales Tax on Services return e-file karein.",
      "Payment ke liye PSID generate karein.",
      "Mahine ki 15 tareekh tak bank, 1Bill ya ATM se payment karein.",
      "Mahine ki 18 tareekh tak return file karein.",
    ],
    inputs: [
      "PSTRN registration",
      "Monthly return details",
    ],
    warnings: [
      "The monthly cycle is strict: payment by the 15th and the return by the 18th of the month.",
      "Pay only through the official channels (bank, 1Bill or ATM) against a PSID generated on e-PRA. Never pay tax through a forwarded link or an agent's personal account.",
    ],
    helpline: "042-99205476-77",
    faqs: [
      {
        q: "Where do I e-file Punjab Sales Tax on Services?",
        a: "On e.pra.punjab.gov.pk, after registering for a PSTRN.",
      },
      {
        q: "What is the tax rate?",
        a: "16% Sales Tax on Services.",
      },
      {
        q: "What are the monthly due dates?",
        a: "Payment by the 15th and the return by the 18th of the month.",
      },
      {
        q: "How do I pay?",
        a: "Generate a PSID on e-PRA and pay through a bank, 1Bill or ATM.",
      },
      {
        q: "Can I verify a PRA e-invoice?",
        a: "Yes — the PRA app verifies e-invoices by QR code.",
      },
    ],
    related: [
      "epay-punjab",
      "e-stamp-paper-punjab",
      "ebiz-punjab-building-plan",
    ],
    keywords: "PRA e-PRA Punjab sales tax PSTRN PSID 16 percent e-filing",
    diagram: "tax-form",
    evidence: `${EVIDENCE}, J22 PRA e-PRA row`,
  },
];
