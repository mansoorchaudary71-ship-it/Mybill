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
import { HIMMAT_FLOW_DIAGRAM } from "./diagrams";

const EVIDENCE = "hub-v2-audit-pak-punjab-2026-12-10.md, Punjab table";

export const V2_INSTITUTIONS: HubInstitution[] = [
  {
    slug: "pbte-result",
    path: "/institution/pbte-result/",
    portal: "punjab",
    name: "PBTE — Result (DAE, D.Com, DIT & Technical Diplomas)",
    shortName: "PBTE Result",
    dept: "Punjab Board of Technical Education",
    category: "boards",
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
      "Most PBTE result searches come from DAE and D.Com students waiting to move into a job, an apprenticeship or the next semester, so the first thing to get right is the programme and examination selection: a correct roll number entered under the wrong programme will not show your result. Keep your roll number slip beside you while you check, because the number must be entered exactly as printed on it, and re-check the programme name against the diploma you actually sat — DAE, D.Com, DIT, DBA, DDM, DSE and Matric Tech/Vocational are separate result sets on the same page.",
      "If the page does not return a result, work through the simple causes first: a mistyped digit, the wrong examination session, or results for your programme not yet uploaded. Because no official SMS code exists for PBTE, forwarded messages offering a result by text message, and lookalike websites copying the board's name, should be ignored — pbte.edu.pk/result.aspx is the only route this page can point you to. Students who have passed a technical diploma often next look at TEVTA Punjab admissions for further vocational courses, while younger siblings' Grade 5 and 8 results are checked separately through the PEC/PECTAA route.",
    ],
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/a/ae/Students_they%27re_writing_the_examination_in_the_hall.jpg",
      alt: "Students writing an examination in a hall",
      caption:
        "Students sitting an examination, shown as an illustration of technical-board exams — not a PBTE examination hall. Photo: Hauwasysy, Wikimedia Commons, CC BY-SA 4.0.",
      width: 720,
      height: 480,
      variant: "inset",
      after: 1,
    },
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
    diagram: "roll-pbte",
    evidence: `${EVIDENCE}, J1 PBTE row`,
  },
  {
    slug: "asaan-karobar-card-finance",
    diagram: "loan-asaan-karobar",
    path: "/institution/asaan-karobar-card-finance/",
    portal: "punjab",
    name: "Asaan Karobar Card & Finance — Punjab",
    shortName: "Asaan Karobar",
    dept: "Government of Punjab — Asaan Karobar Programme",
    category: "welfare",
    mode: "B",
    officialUrl: "https://akc.punjab.gov.pk/",
    officialLabel: "akc.punjab.gov.pk",
    isNew: true,
    blurb:
      "Asaan Karobar Card up to Rs 1 million and Finance up to Rs 30 million, interest-free in Punjab: eligibility, fees, repayment, apply online, helpline 1786.",
    title: "Asaan Karobar Card & Finance Punjab: Apply, 1786",
    description:
      "Asaan Karobar Card up to Rs 1 million and Finance up to Rs 30 million, interest-free in Punjab: eligibility, fees, repayment, apply online, helpline 1786.",
    h1: "Asaan Karobar Card & Finance — Punjab Interest-Free Business Loans",
    ctaLabel: "Apply on the official Asaan Karobar portals",
    ctaNote:
      "This button opens the Asaan Karobar Card portal (akc.punjab.gov.pk). For Asaan Karobar Finance, use akf.punjab.gov.pk. Loans are through the Bank of Punjab; helpline 1786.",
    hideCtaUrl: true,
    ogImage: "/og-welfare-support.png",
    lastUpdated: "2026-12-13",
    dateLabel: "Last updated",
    faqHeading: "Asaan Karobar questions Punjab businesses ask",
    quickFacts: [
      { label: "Programme", value: "Punjab — loans through Bank of Punjab; PSIC briefing/awareness role" },
      { label: "Card", value: "Up to Rs 1 million, 0% for borrower, 3 years incl. 3-month grace, 33 instalments" },
      { label: "Card fees", value: "Rs 500 processing + Rs 25,000/year annual fee + FED" },
      { label: "Finance", value: "Tier 1 Rs 1–5 million, Tier 2 Rs 6–30 million, 0%, up to 5 years" },
      { label: "Helpline", value: "1786" },
      { label: "SMS status", value: "No verified SMS status service — do not use any SMS code circulated online" },
    ],
    intro: [
      "Asaan Karobar is Punjab's interest-free business finance in two sizes: a Card of up to Rs 1 million and Finance from Rs 1 million to Rs 30 million, both through the Bank of Punjab. This guide compares the two products honestly — including the Card's annual fee — and walks through eligibility, application and repayment.",
    ],
    sections: [
      { type: "heading", level: 2, text: "Two products, one name: read the terms before choosing" },
      {
        type: "paragraph",
        text: "\"Asaan Karobar\" is not one loan but two Punjab products sharing a brand, and picking the wrong door is the most common mistake applicants make. The Asaan Karobar Card is a digital SME card carrying an interest-free limit of up to Rs 1 million for existing or prospective small entrepreneurs. Asaan Karobar Finance is the larger facility: interest-free loans from Rs 1 million to Rs 30 million for small and medium enterprises. Both are Punjab government schemes, both are interest-free for the borrower because the province subsidises the markup, and loans are given through the Bank of Punjab. Roman Urdu mein asaan baat: chhota karobar hai to Card, bara setup ya expansion hai to Finance — dono par sood nahi, lekin fees aur shartein mukhtalif hain.",
      },
      { type: "heading", level: 2, text: "What the Card gives you, and what it quietly costs" },
      {
        type: "paragraph",
        text: "The Card limit runs up to Rs 1 million at 0% markup for the borrower, over a 3-year tenure that begins with a 3-month grace period, followed by 33 monthly instalments. Spending is structured through digital channels such as a mobile app and POS, deliberately limiting cash withdrawal so funds stay in the business. Now the part advertisements skip: PSIC lists a Rs 500 processing fee and an annual card fee of Rs 25,000 plus FED. On a small limit held for three years, that annual fee is a real cost even though markup is zero, so compare the total cost against your expected profit before applying. Interest-free does not mean cost-free, and a borrower who reads the fee line first will never feel deceived later.",
      },
      { type: "heading", level: 2, text: "Finance tiers: Rs 1 million to Rs 30 million" },
      {
        type: "paragraph",
        text: "Asaan Karobar Finance splits into two tiers on the Punjab Portal's scheme page. Tier 1 covers Rs 1–5 million on personal guarantee, Tier 2 covers Rs 6–30 million as a secured facility; both run up to 5 years at 0% end-user rate, with processing fees of Rs 5,000 and Rs 10,000 respectively. Grace runs up to 6 months for start-ups and new businesses and up to 3 months for existing ones, with repayment in equal monthly instalments. Equity contribution depends on the case: nil for Tier 1 other than leased commercial vehicles, 25% for leased vehicles, 20% in other cases across the tiers, and 10% for female, transgender and differently-abled applicants. Existing businesses may also face a handling fee, while new businesses and climate-friendly Tier 2 cases are listed as nil; insurance, legal and registration charges apply at actual cost. Late payment charges are listed at Rs 1 per Rs 1,000 per day on overdue amounts, which adds up fast — the instalment calendar is not a suggestion.",
      },
      { type: "heading", level: 2, text: "Who is eligible for which product" },
      {
        type: "paragraph",
        text: "For the Card, PSIC's criteria are: age 21 to 57, a Pakistani national resident in Punjab as per a valid CNIC, an existing or prospective business located in Punjab, and a mobile phone registered in your own name. Finance is aimed at enterprises rather than individuals starting from zero: small enterprises with annual sales up to Rs 150 million and medium enterprises above that up to Rs 800 million, applicants aged 25 to 55, active FBR tax filers with clean credit history, residence and business in Punjab, valid CNIC and NTN, and an owned or rented business premises for existing businesses. Read those two lists side by side and the design is obvious — the Card lowers the entry barrier for small traders, while Finance expects a documented, tax-filing enterprise. Applying to Finance without NTN or filer status, or to the Card with a business outside Punjab, ends in rejection no matter how good the idea is.",
      },
      { type: "heading", level: 2, text: "How to apply, step by step" },
      {
        type: "paragraph",
        text: "Applications are online: akc.punjab.gov.pk for the Card and akf.punjab.gov.pk for Finance, with helpline 1786 for assistance — the Punjab Portal helpline list shows Asaan Karobar on 1786 as active. Prepare your CNIC, your own-name mobile number, and business details before starting; Finance applicants should also have NTN, tax-filer proof and premises documents ready. Fill the form yourself or with a trusted family member, because the mobile number and CNIC you register become the identity of the application. After submission, verification and bank processing follow the scheme's digital process; the Bank of Punjab is the lending channel. There is no balloting promise to chase and no agent who can move your file — approval depends on eligibility, credit history and, for secured Tier 2 cases, the security offered. Check the official portal for the latest application window and document list, since scheme pages are updated as phases evolve.",
      },
      { type: "heading", level: 2, text: "Approval, disbursement and repayment discipline" },
      {
        type: "paragraph",
        text: "Once approved, Card funds are spent through the card's digital channels for business purposes, while Finance disbursement follows the bank's sanction terms for your tier and purpose — start-up funding, expansion, modernisation, working capital, commercial-logistics leasing or climate-friendly technology. Grace periods delay the first instalment; they do not reduce the amount owed. Build the instalment into your monthly cash flow from day one, keep business and household money separate, and treat a missed instalment as an emergency, because late charges and a damaged credit record will close doors to every future scheme, including this one. If trade slows, contact the bank before you default, not after — restructuring conversations go better with a borrower who arrives early.",
      },
      { type: "heading", level: 2, text: "Complaints and the SMS-code trap" },
      {
        type: "paragraph",
        text: "For scheme help, call 1786; for a loan-account problem, your Bank of Punjab branch and the bank's complaint channel own the record. One warning deserves its own paragraph: messages circulating online claim you can check Asaan Karobar status by sending an SMS code. No official Punjab page we verified publishes any such SMS service for this scheme, and the number circulated in those posts belongs to an unrelated public service. Do not send your application ID or CNIC to numbers copied from social media. Status information comes from the official portals and helpline 1786 — nowhere else. Likewise, anyone charging a fee to \"arrange\" your interest-free loan is charging for something the government portal does free.",
      },
      { type: "heading", level: 2, text: "Related routes for Punjab entrepreneurs" },
      {
        type: "paragraph",
        text: "Young founders aged 21–45 anywhere in Pakistan should compare the federal PM Youth Business & Agriculture Loan Scheme, whose smallest tier is also markup-free. Farmers belong in the Punjab Kissan Card or Livestock Card rather than a business card, and very small borrowers who want a purely interest-free, community-based route often look at Akhuwat. The cheapest loan is the one whose terms you fully understand before signing.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "Compare other business and farm finance" },
      {
        type: "paragraph",
        text: "Compare these related guides before you apply:",
      },
      {
        type: "links",
        items: [
          { label: "PM Youth Business Loan", href: "/institution/pm-youth-business-loan/" },
          { label: "Punjab Livestock Card", href: "/institution/punjab-livestock-card/" },
          { label: "Punjab Kissan Card", href: "/institution/punjab-kissan-card/" },
          { label: "Akhuwat interest-free loan", href: "/institution/akhuwat-interest-free-loan/" },
          { label: "KP Ehsaas Naujawan loan", href: "/institution/kp-ehsaas-naujawan-loan/" },
        ],
      },
    ],
    sources: [
      { label: "PSIC — Asaan Karobar briefing page", href: "https://psic.punjab.gov.pk/node/177" },
      { label: "Punjab Portal — Asaan Karobar Finance", href: "https://www.punjab.gov.pk/index.php/asaan-karobar-finance" },
      { label: "Punjab Portal — Asaan Karobar scheme page", href: "https://punjab.gov.pk/node/6372" },
      { label: "Punjab Portal helplines list", href: "https://www.punjab.gov.pk/node/1890" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    helpline: "1786",
    faqs: [
      { q: "What is the difference between the Card and Finance?", a: "The Card is up to Rs 1 million for small entrepreneurs; Finance is Rs 1–30 million for SMEs in two tiers." },
      { q: "Is it really interest-free?", a: "Yes, 0% end-user markup, subsidised by the Punjab government — but fees still apply." },
      { q: "What fees does the Card charge?", a: "Rs 500 processing fee and Rs 25,000 annual fee plus FED, per PSIC." },
      { q: "What are the Finance processing fees?", a: "Rs 5,000 for Tier 1 (Rs 1–5m) and Rs 10,000 for Tier 2 (Rs 6–30m)." },
      { q: "Who can apply for the Card?", a: "Punjab-resident CNIC holders aged 21–57 with an existing or planned Punjab business and own-name mobile." },
      { q: "Who can apply for Finance?", a: "Punjab SMEs, applicants aged 25–55, active FBR filers with CNIC, NTN and clean credit history." },
      { q: "Where do I apply?", a: "Online at akc.punjab.gov.pk (Card) or akf.punjab.gov.pk (Finance); helpline 1786." },
      { q: "Can I check status by SMS?", a: "No verified SMS status service exists for this scheme. Use the portals or 1786, and ignore SMS codes shared online." },
      { q: "How long is repayment?", a: "Card: 3 years including 3-month grace, then 33 instalments. Finance: up to 5 years with grace up to 6 months for new businesses." },
      { q: "Which bank gives the loan?", a: "The Bank of Punjab, under the Punjab government schemes." },
    ],
    related: ["apni-chhat-apna-ghar", "punjab-green-tractor-scheme", "punjab-livestock-card"],
    keywords: "Asaan Karobar Card Finance Punjab business loan 1 million akc akf asaan karobar card apply online",
    evidence: `${EVIDENCE}, J2 Asaan Karobar row | Content pack + facts 2026-12-13: mybill-batch-2026-12-13/content/asaan-karobar-card-finance.md, facts/asaan-karobar-card-finance.facts.md (check-portal items worded as such; Last updated, not Last verified).`,
  },
  {
    slug: "apni-chhat-apna-ghar",
    path: "/institution/apni-chhat-apna-ghar/",
    portal: "punjab",
    name: "Apni Chhat Apna Ghar (ACAG) — Punjab Housing Loan",
    shortName: "Apni Chhat Apna Ghar",
    dept: "Punjab Housing & Town Planning Agency (PHATA)",
    category: "welfare",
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
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Brick_kiln_in_Punjab_-_panoramio.jpg/960px-Brick_kiln_in_Punjab_-_panoramio.jpg",
      alt: "Bricks at a brick kiln in Punjab",
      caption:
        "Bricks at a kiln in Punjab, illustrating house construction under Apni Chhat Apna Ghar. Photo: chsufyan8, Wikimedia Commons, CC BY 3.0.",
      width: 900,
      height: 675,
      variant: "card",
      after: 2,
    },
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
    diagram: "loan-apni-chhat",
    evidence: `${EVIDENCE}, J3 ACAG row`,
  },
  {
    slug: "apni-zameen-apna-ghar",
    diagram: "cnic-card",
    path: "/institution/apni-zameen-apna-ghar/",
    portal: "punjab",
    name: "Apni Zameen Apna Ghar (AZAG) — Free 3-Marla Plot",
    shortName: "Apni Zameen Apna Ghar",
    dept: "Punjab Housing & Town Planning Agency (PHATA)",
    category: "welfare",
    mode: "B",
    officialUrl: "https://azag.punjab.gov.pk/",
    officialLabel: "azag.punjab.gov.pk",
    isNew: true,
    blurb:
      "Apni Zameen Apna Ghar (AZAG) guide: free 3-marla Punjab plots by ballot, who qualifies, documents to keep ready, result checks and helpline 0800-09100.",
    title: "Apni Zameen Apna Ghar: Free 3-Marla Plot, Ballot",
    description:
      "Apni Zameen Apna Ghar (AZAG) guide: free 3-marla Punjab plots by ballot, who qualifies, documents to keep ready, result checks and helpline 0800-09100.",
    h1: "Apni Zameen Apna Ghar (AZAG) — Free 3-Marla Plot, Documents & Ballot Result",
    ctaLabel: "Open the official AZAG portal",
    ctaNote:
      "You are leaving MyBillPak for azag.punjab.gov.pk. Type the address yourself and confirm the official portal loads before entering any CNIC — registration is only open when the portal itself shows it open.",
    hideCtaUrl: true,
    ogImage: "/og-welfare-support.png",
    lastUpdated: "2026-12-13",
    dateLabel: "Last updated",
    faqHeading: "Apni Zameen Apna Ghar questions families ask",
    quickFacts: [
      { label: "Programme", value: "Punjab — executed by PHATA under HUD&PHED" },
      { label: "What you get", value: "Free 3-marla residential plot, by computerised ballot" },
      { label: "Who it is for", value: "Landless Punjab families" },
      { label: "Portal", value: "azag.punjab.gov.pk" },
      { label: "Helpline", value: "0800-09100 and 1317 (Citizen Facilitation Center listing)" },
      { label: "Registration status", value: "Check the official portal — do not rely on social-media posts" },
    ],
    intro: [
      "Apni Zameen Apna Ghar (AZAG) is Punjab's free-plot scheme for landless families: a 3-marla residential plot allotted by computerised ballot, executed by PHATA. This guide separates what the scheme gives from what it does not, and shows how to check registration and ballot status without falling for social-media 'registration open' posts.",
    ],
    sections: [
      { type: "heading", level: 2, text: "Start with your documents, not with a form" },
      {
        type: "paragraph",
        text: "Apni Zameen Apna Ghar rewards families whose paperwork is already in order, because verification — not speed of clicking — decides who survives to the ballot. Keep these ready before any registration window opens: your CNIC showing Punjab residence, your spouse's CNIC, NADRA family registration details showing you as head of your nucleus family, a mobile number registered in your own name, and your socio-economic registry record. If your household survey record is missing or outdated, update it through the Punjab Socio-Economic Registry route first; a family the system cannot see is a family the ballot cannot pick. Roman Urdu mein: kagaz mukammal hon to balloting tak pohanchna asaan hota hai, warna darkhwast pehle marhalay mein hi ruk jati hai. Exact upload lists are set by the portal when registration opens, so check the official portal for the latest requirement instead of photocopying whatever a shopkeeper suggests.",
      },
      { type: "heading", level: 2, text: "What AZAG gives — and what it does not" },
      {
        type: "paragraph",
        text: "This is a Punjab government programme, executed by the Punjab Housing & Town Planning Agency (PHATA) under the Housing, Urban Development & Public Health Engineering Department. It allots a free 3-marla residential plot in a government housing scheme to eligible landless families, selected through computerised balloting rather than first-come-first-served. The plot is free; building the house on it is a separate step, which is where the companion Apni Chhat Apna Ghar interest-free construction loan comes in. Do not confuse AZAG with the federal Wazir-e-Azam Apna Ghar bank loan, which lends money at subsidised markup anywhere in Pakistan and allots no plots at all. Three programmes, three different doors: free plot (AZAG, Punjab), interest-free construction loan on your own plot (Apni Chhat, Punjab), subsidised bank mortgage (federal Apna Ghar).",
      },
      { type: "heading", level: 2, text: "Who the plot is meant for" },
      {
        type: "paragraph",
        text: "The published eligibility picture, which you must confirm on the official portal when a phase opens, is consistent across reporting of the scheme: a permanent Punjab resident applying in the home district, head of a nucleus family in NADRA records, with neither the applicant nor spouse or dependent children owning a house or plot anywhere in Pakistan, no criminal record and no loan default, and a low-income household recorded in the socio-economic registry. An income ceiling has been reported for the scheme, but figures in circulation differ, so this page deliberately does not print one — check the official portal for the latest figure before assuming you qualify or do not. The logic is simple: a family that already owns property, however small, is not the family this plot was created for, and verification against land and registry records is designed to catch exactly that.",
      },
      { type: "heading", level: 2, text: "How registration and balloting work" },
      {
        type: "paragraph",
        text: "Registration is online through azag.punjab.gov.pk when a phase is open; there is no authorised agent, no paper form sold at shops, and no fee for entering the ballot. After registration closes, applications are verified against NADRA, land-record and socio-economic data, and eligible applicants go into a computerised ballot for the plots available in their district. Winners are assigned plots through that draw, after which allotment formalities and possession follow through PHATA and the district administration. Because plots per district are limited and applicants are many, most eligible families will not be drawn in a given phase — that is the nature of a ballot, not evidence that your application was lost. Anyone promising to \"confirm\" your name in the draw for money is selling something the computer does not sell.",
      },
      { type: "heading", level: 2, text: "Checking your result and current status" },
      {
        type: "paragraph",
        text: "Registered applicants check outcomes through the official portal's ballot-result facility using their CNIC, and the Punjab Portal helpline list gives the Citizen Facilitation Center numbers 0800-09100 and 1317 for Apni Zameen Apna Ghar queries. Registration windows open and close by phase, and this page will not guess a date: if the portal does not show registration open, it is not open, whatever a Facebook post claims. That single habit — believing the portal over the post — protects you from nearly every scam built around this scheme. Keep your registered mobile number active, because official communication about verification or allotment can only reach the number on your application.",
      },
      { type: "heading", level: 2, text: "After allotment: possession and building" },
      {
        type: "paragraph",
        text: "An allotment letter is the beginning, not the end. Follow PHATA's instructions for completing formalities, taking possession of the exact plot allotted, and observing any conditions attached to the allotment, such as timelines for construction and restrictions the allotment terms may place on transfer. Read those terms before signing anything, and keep copies of every letter and receipt. For construction finance, the natural next step is the Apni Chhat Apna Ghar interest-free loan, which PHATA describes as up to Rs 1.5 million for eligible Punjab plot-owners; whether and how AZAG allottees combine the two is confirmed on the official portals at the time. Do not start building on a plot that has not been formally possessed to you, and do not buy an \"allotted plot\" from a stranger without verifying the allotment with PHATA — paper that looks official is the oldest trick in the property market.",
      },
      { type: "heading", level: 2, text: "When something goes wrong" },
      {
        type: "paragraph",
        text: "If your CNIC address, family record or registry data is wrong, correct it at the source — NADRA for identity and family records, the socio-economic registry for household data — because AZAG verification reads those databases, not your explanations. For scheme questions, call 0800-09100 or 1317 and note the date, time and name of the person you spoke to. If someone demands money to register you, to include you in the ballot, or to hand over an allotment letter, refuse and report it through the same helpline. The plot is free, the ballot is computerised, and no intermediary stands between your family and either of them.",
      },
      { type: "heading", level: 2, text: "Related Punjab support" },
      {
        type: "paragraph",
        text: "Families waiting on a plot ballot often also qualify for other Punjab support: the Rashan Card through PSER registration, the Himmat Card for persons with disabilities, and federal BISP support through the 8171 system. Checking those doors costs nothing and does not affect your AZAG application.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "More Punjab housing and support routes" },
      {
        type: "paragraph",
        text: "Compare these related guides before you apply:",
      },
      {
        type: "links",
        items: [
          { label: "Apni Chhat Apna Ghar construction loan", href: "/institution/apni-chhat-apna-ghar/" },
          { label: "Federal Apna Ghar housing loan", href: "/institution/apna-ghar-housing-loan/" },
          { label: "Punjab Rashan Card (PSER)", href: "/institution/punjab-rashan-card/" },
          { label: "Himmat Card Punjab", href: "/institution/himmat-card-punjab/" },
          { label: "BISP 8171 eligibility", href: "/institution/bisp-8171-eligibility/" },
        ],
      },
    ],
    sources: [
      { label: "Punjab Portal helplines list (names AZAG)", href: "https://www.punjab.gov.pk/node/1890" },
      { label: "PHATA — Apni Chhat Apna Ghar programme (sibling scheme)", href: "https://phata.punjab.gov.pk/apni-chhat-apna-ghar-program" },
      { label: "Punjab SMU — Apni Chhat Apna Ghar programme", href: "https://smu.punjab.gov.pk/apni-chhat-apna-ghar-program" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    helpline: "0800-09100",
    faqs: [
      { q: "Is the 3-marla plot really free?", a: "Yes — AZAG allots the plot free of cost by computerised ballot; construction finance is separate." },
      { q: "Who runs Apni Zameen Apna Ghar?", a: "PHATA, under Punjab's Housing, Urban Development & Public Health Engineering Department." },
      { q: "I already own a small plot. Can I apply?", a: "The scheme targets landless families; property owners belong in Apni Chhat Apna Ghar instead. Confirm current rules on the portal." },
      { q: "What income limit applies?", a: "Reported figures differ, so check the official portal for the latest figure rather than relying on any number printed elsewhere." },
      { q: "How are winners chosen?", a: "By computerised balloting among verified eligible applicants, district by district." },
      { q: "Is registration open right now?", a: "Only the portal can tell you. If azag.punjab.gov.pk does not show registration open, treat every \"apply now\" post as false." },
      { q: "How do I check my ballot result?", a: "Through the portal's result facility with your CNIC, or via helpline 0800-09100 / 1317." },
      { q: "Can an agent register me for a fee?", a: "No authorised agent exists. Registration is online and free when open." },
      { q: "After getting a plot, how do I build?", a: "Look at the Apni Chhat Apna Ghar interest-free construction loan and confirm current terms on its official portal." },
      { q: "How is AZAG different from the federal Apna Ghar loan?", a: "AZAG is Punjab-only and gives a free plot; the federal programme is a subsidised bank loan with no plot." },
    ],
    related: ["apni-chhat-apna-ghar", "plra-land-record-fard", "punjab-rashan-card"],
    keywords: "Apni Zameen Apna Ghar AZAG free plot 3 marla ballot PHATA apni zameen apna ghar free plot",
    evidence: `${EVIDENCE}, J4 AZAG row | Content pack + facts 2026-12-13: mybill-batch-2026-12-13/content/apni-zameen-apna-ghar.md, facts/apni-zameen-apna-ghar.facts.md (check-portal items worded as such; Last updated, not Last verified).`,
  },
  {
    slug: "punjab-bait-ul-maal",
    path: "/institution/punjab-bait-ul-maal/",
    portal: "punjab",
    name: "Punjab Bait-ul-Maal — Online Registration",
    shortName: "Punjab Bait-ul-Maal",
    dept: "Punjab Bait-ul-Maal",
    category: "welfare",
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
      "Punjab Bait-ul-Maal is the route many families look for when a one-time crisis — a medical bill, a daughter's marriage, or a sudden loss of income — cannot wait for a monthly programme. Its help spans one-time cash assistance, marriage grants, medical help and monthly stipends, and the case is decided by the district committee rather than by the website itself, so registering online is the start of the process, not the decision.",
      "The registration details matter more than they look: division, district and tehsil place your case with the right district committee, and the password you choose is what you will log in with alongside your CNIC, so it should be written down somewhere safe at home. Anyone who cannot manage the online form still has the mobile app and the district office as alternatives. Related Punjab support worth comparing before applying includes Punjab Zakat assistance, the Rehmat Card for widows and orphan children, and the Himmat Card for persons with disabilities, because each has its own eligibility route.",
    ],
    introLink: {
      before: "Persons with disabilities assessed as not fit to work may instead qualify for the ",
      label: "Himmat Card Punjab",
      href: "/institution/himmat-card-punjab/",
      after: ", a quarterly Rs 10,500 stipend registered through DPMIS.",
    },
    lastUpdated: "2026-12-13",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Delhi_Gate_Lahore_Walled_City.jpg/960px-Delhi_Gate_Lahore_Walled_City.jpg",
      alt: "Delhi Gate in the Walled City of Lahore",
      caption:
        "Delhi Gate, Walled City of Lahore — the provincial capital where Punjab Bait-ul-Maal is administered. Photo: MariyamAftab, Wikimedia Commons, CC BY-SA 4.0.",
      width: 900,
      height: 600,
      variant: "card",
      after: 2,
    },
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
    name: "Himmat Card Punjab",
    shortName: "Himmat Card",
    dept: "Punjab Social Welfare & Bait-ul-Maal Department",
    category: "welfare",
    mode: "B",
    officialUrl: "https://dpmis.punjab.gov.pk/himmatcard-verification",
    officialLabel: "dpmis.punjab.gov.pk",
    isNew: true,
    blurb:
      "Himmat Card Punjab pays Rs 10,500 every quarter to eligible persons with disabilities through a Bank of Punjab ATM card — register free on DPMIS.",
    title: "Himmat Card Punjab 2026: Eligibility, Registration & Status",
    description:
      "Himmat Card Punjab pays Rs 10,500 quarterly to eligible persons with disabilities. Check eligibility, DPMIS registration and status online — free guide.",
    h1: "Himmat Card Punjab 2026 — Eligibility, DPMIS Registration & Status Check",
    hideCategoryBadge: true,
    ctaLabel: "Register or check status on DPMIS",
    ctaNote:
      "You are leaving MyBillPak and opening the department's own official portal in a new tab.",
    hideCtaUrl: true,
    ogImage: "/og-himmat-card.png",
    usesUrdu: true,
    lastUpdated: "2026-12-13",
    faqHeading: "Frequently asked questions",
    quickFacts: [
      { label: "Amount", value: "Rs 10,500 per quarter" },
      { label: "Frequency", value: "Every three months" },
      { label: "Paid via", value: "Bank of Punjab (BOP) ATM card" },
      {
        label: "Issuing department",
        value: "Punjab Social Welfare & Bait-ul-Maal Department",
      },
      { label: "Registration portal", value: "DPMIS — dpmis.punjab.gov.pk" },
      { label: "Helpline", value: "1312" },
    ],
    intro: [
      "The Himmat Card Punjab is a quarterly cash support of Rs 10,500 for persons with disabilities in Punjab who have been assessed as not fit to work. It is issued by the Government of Punjab through the Social Welfare & Bait-ul-Maal Department and paid through a Bank of Punjab ATM card. There is no paid form and no agent: registration is free on the official DPMIS portal, and this guide explains every step.",
    ],
    sections: [
      {
        type: "svgFigure",
        svg: HIMMAT_FLOW_DIAGRAM.svg,
        alt: HIMMAT_FLOW_DIAGRAM.alt ?? "",
        caption: HIMMAT_FLOW_DIAGRAM.caption,
        width: 360,
        height: 418,
      },
      { type: "heading", level: 2, text: "Who is eligible for the Himmat Card?" },
      {
        type: "paragraph",
        text: "Himmat Card eligibility, as published by the department, requires all of the following:",
      },
      {
        type: "list",
        items: [
          "Certified as a person with disability by Social Welfare Punjab, with a disability certificate.",
          "Assessed as \"Not Fit to Work\" by the disability assessment process.",
          "Not employed in a government or private job.",
          "Has not recently received a grant from Bait-ul-Maal, Zakat, PSPA, BISP or a similar programme.",
          "BISP PMT score within the limit set by the department. Check the latest figure on the official portal.",
          "Basic data — CNIC, address, mobile number, education and experience — updated in DPMIS.",
        ],
      },
      {
        type: "paragraph",
        text: "Only a CNIC registered in Punjab qualifies — this is a Punjab programme, not available across Pakistan. Without the disability certificate and \"Not Fit to Work\" assessment, a person cannot be shortlisted. There is no specific age limit; a certified child can be considered through a parent or guardian.",
      },
      { type: "heading", level: 2, text: "Documents you need" },
      {
        type: "paragraph",
        text: "Keep these ready before you start Himmat Card online registration:",
      },
      {
        type: "list",
        items: [
          "Valid Punjab-registered CNIC (or B-Form for a child), ideally with the disability logo.",
          "Disability certificate issued by the Social Welfare Department.",
          "A mobile number that stays with the family — payment SMS goes to it.",
          "Current address, plus education and experience details.",
        ],
      },
      {
        type: "paragraph",
        text: "An expired CNIC is not accepted, so renew it through NADRA first if it has lapsed.",
      },
      { type: "heading", level: 2, text: "How to register on DPMIS" },
      {
        type: "paragraph",
        text: "There is no separate Himmat Card form. Selection is made from the disability record itself, so it must be complete and correct.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Open the official DPMIS registration page at dpmis.punjab.gov.pk/register.",
          "Register the disabled person's CNIC, address, mobile, education and experience.",
          "Check the certificate details match the department record.",
          "Submit, and keep the mobile number active for department messages.",
          "Correct any wrong detail via DPMIS or the district Social Welfare office.",
        ],
      },
      {
        type: "paragraph",
        text: "Cards are issued in phases — 40,000, then 25,000, then about 35,000 more. Eligibility does not guarantee a card in the current phase; shortlisting follows the department's criteria and available places. Check the official portal for the latest update.",
      },
      { type: "heading", level: 2, text: "How to check Himmat Card status online" },
      {
        type: "paragraph",
        text: "A Himmat Card check online is free and takes about a minute:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Open dpmis.punjab.gov.pk/himmatcard-verification in your browser.",
          "Enter the disabled person's own 13-digit CNIC number.",
          "Submit and read the status shown for that record.",
          "If shortlisted but data is incomplete, update it via DPMIS or the Social Welfare office.",
        ],
      },
      {
        type: "paragraph",
        text: "The portal shows status, not bank balance — check balance at a BOP ATM. Never enter a CNIC on a copycat website; the only official address is dpmis.punjab.gov.pk.",
      },
      {
        type: "heading",
        level: 2,
        text: "Payment: how the Rs 10,500 quarterly stipend works",
      },
      {
        type: "paragraph",
        text: "Each cardholder receives Himmat Card 10500 every three months (Rs 42,000 a year) on a Bank of Punjab ATM card, withdrawn at a BOP ATM with the PIN. An SMS with payment details goes to the registered mobile number, so keep it correct in DPMIS.",
      },
      {
        type: "paragraph",
        text: "Card received but no payment? Wait for the quarterly cycle — a card issued between cycles is paid at the next release. If a full cycle passes with no payment or SMS, call 1312 or visit the district Social Welfare camp office with the original CNIC. An expired CNIC is one known cause: renew it via NADRA, complete biometric verification with a BOP agent, and inform the department.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Outdated amounts: early 2024 reports mentioned Rs 7,500 per quarter. That figure is outdated — the current official amount is Rs 10,500 per quarter.",
      },
      { type: "heading", level: 2, text: "Lost card, wrong data or CNIC problems" },
      {
        type: "list",
        items: [
          "Lost card: report it to the Social Welfare Department and request a replacement — never pay for a duplicate.",
          "Wrong data: update it via DPMIS or the Social Welfare office; shortlisted people can still update.",
          "Expired CNIC: renew it through NADRA; an expired CNIC blocks both eligibility and payment.",
          "Fingerprint mismatch: update fingerprint data through camp officers and try again.",
          "Verified but no card: places are limited each phase; you may be considered later. Keep the DPMIS record correct.",
        ],
      },
      { type: "heading", level: 2, text: "Other support for persons with disabilities" },
      {
        type: "paragraph",
        text: "The department also runs an Assistive Devices & Wheelchair Programme — wheelchairs, prosthetics and hearing aids for eligible persons. Ask the district Social Welfare office about availability; provision depends on assessment and stock.",
      },
      {
        type: "richParagraph",
        segments: [
          {
            text: "Households comparing Punjab welfare routes should also read ",
          },
          {
            label: "Punjab Bait-ul-Maal",
            href: "/institution/punjab-bait-ul-maal/",
          },
          { text: " for crisis and medical help, the " },
          {
            label: "Punjab Rashan Card",
            href: "/institution/punjab-rashan-card/",
          },
          { text: " for grocery support, and " },
          {
            label: "Punjab Zakat assistance",
            href: "/institution/punjab-zakat-assistance/",
          },
          {
            text: " through the Local Zakat Committee. Each has separate eligibility, and one grant can affect another — read the conditions first.",
          },
        ],
      },
      { type: "heading", level: 2, text: "Beware of scams" },
      {
        type: "list",
        items: [
          "Registration, the card and the status check are free. There is no fee at any step.",
          "There are no agents — nobody can sell a form, a place on the list, or faster payment.",
          "Never share your ATM PIN, OTP or any password — the department and the bank will never ask for them.",
          "Trust only dpmis.punjab.gov.pk and swd.punjab.gov.pk — lookalike sites asking for CNIC or money are not official.",
          "If someone demands payment in the department's name, report it on the helpline 1312.",
        ],
      },
      { type: "heading", level: 2, text: "Roman Urdu guide" },
      {
        type: "list",
        ordered: true,
        items: [
          "Himmat Card sirf Punjab ke un mazoor afraad ke liye hai jo \"Not Fit to Work\" qarar diye gaye hon.",
          "Disability certificate aur Punjab ka CNIC (disability logo wala) tayyar rakhein.",
          "dpmis.punjab.gov.pk/register par record register karein — koi form nahi, registration muft hai.",
          "Mobile number aur maloomat durust rakhein — shortlisting isi record se hoti hai.",
          "Status ke liye dpmis.punjab.gov.pk/himmatcard-verification par 13 hindsay wala CNIC darj karein.",
          "Her teen mah baad Rs 10,500 BOP ATM card mein aate hain; SMS bhi aati hai.",
          "Koi shakhs fees mange to hargiz na dein — madad ke liye helpline 1312 par call karein.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "اردو میں مختصر رہنمائی",
        lang: "ur",
      },
      {
        type: "paragraph",
        lang: "ur",
        text: "حمت کارڈ پنجاب حکومتِ پنجاب کا سہ ماہی وظیفہ ہے جو ان معذور افراد کو دیا جاتا ہے جنہیں محکمہ سماجی بہبود نے کام کے قابل نہ ہونے کی سند دی ہو۔ ہر اہل فرد کو ہر تین ماہ بعد دس ہزار پانچ سو روپے بینک آف پنجاب کے اے ٹی ایم کارڈ کے ذریعے ملتے ہیں۔ اس کے لیے کوئی الگ فارم نہیں ہے اور رجسٹریشن بالکل مفت ہے۔ اپنا ریکارڈ ڈی پی ایم آئی ایس پورٹل پر درج کریں، شناختی کارڈ پنجاب کا ہونا چاہیے اور معذوری کا سرٹیفکیٹ ضروری ہے۔ حیثیت معلوم کرنے کے لیے سرکاری ویب سائٹ پر اپنا شناختی کارڈ نمبر درج کریں۔ کسی کو فیس نہ دیں اور اپنا پن یا او ٹی پی کسی کو نہ بتائیں۔ مدد کے لیے ہیلپ لائن 1312 پر رابطہ کریں۔",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "Related Punjab welfare programmes" },
      {
        type: "richParagraph",
        segments: [
          { text: "More Punjab services are listed on the " },
          { label: "Punjab Portal hub", href: "/punjab-portal/" },
          {
            text: ". The welfare programmes families most often compare with the Himmat Card Punjab are:",
          },
        ],
      },
      {
        type: "links",
        items: [
          {
            label: "Punjab Bait-ul-Maal — crisis, medical and marriage help",
            href: "/institution/punjab-bait-ul-maal/",
          },
          {
            label:
              "Punjab Rashan Card — grocery support for deserving households",
            href: "/institution/punjab-rashan-card/",
          },
          {
            label: "Punjab Zakat assistance — via the Local Zakat Committee",
            href: "/institution/punjab-zakat-assistance/",
          },
          {
            label: "Rehmat Card Punjab — widows and orphan children",
            href: "/institution/rehmat-card-punjab/",
          },
          {
            label: "BISP 8171 eligibility — federal Kafalat programme check",
            href: "/institution/bisp-8171-eligibility/",
          },
        ],
      },
    ],
    sources: [
      {
        label: "Social Welfare Department Himmat Card page",
        href: "https://swd.punjab.gov.pk/Himmatcard",
      },
      { label: "DPMIS FAQs", href: "https://dpmis.punjab.gov.pk/faqs" },
      {
        label: "DPMIS registration",
        href: "https://dpmis.punjab.gov.pk/register",
      },
      {
        label: "DPMIS verification",
        href: "https://dpmis.punjab.gov.pk/himmatcard-verification",
      },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    helpline: "1312",
    faqs: [
      {
        q: "Is the Himmat Card only for Punjab?",
        a: "Yes — only Punjab-registered CNIC holders are eligible. It is not available in other provinces.",
      },
      {
        q: "Which department issues the Himmat Card?",
        a: "The Government of Punjab, through the Social Welfare & Bait-ul-Maal Department, via its DPMIS portal.",
      },
      {
        q: "Can I apply without a disability certificate?",
        a: "No. The disability certificate and \"Not Fit to Work\" assessment are basic conditions — get the certificate first.",
      },
      {
        q: "Is there a Himmat Card form?",
        a: "No. You register on DPMIS and the department shortlists from those records. Anyone selling a form is not genuine.",
      },
      {
        q: "Is the card free?",
        a: "Yes — registration, the card and the status check are free at every step. Never pay a fee to any person or website.",
      },
      {
        q: "How often is the Himmat Card paid, and how much?",
        a: "Rs 10,500 every quarter (every three months), loaded onto a Bank of Punjab ATM card.",
      },
      {
        q: "What does \"Not Fit to Work\" mean?",
        a: "The department's assessment that the disability prevents the person from earning a living. Only they are considered.",
      },
      {
        q: "Who is not eligible?",
        a: "People fit to work, in a government or private job, recently granted by Bait-ul-Maal, Zakat, PSPA or BISP, above the PMT limit, or without a Punjab CNIC.",
      },
      {
        q: "My CNIC is shortlisted but my data is not updated. What should I do?",
        a: "Update it via DPMIS or the Social Welfare office — wrong details can block payment messages.",
      },
      {
        q: "How do I update my mobile number?",
        a: "Via your DPMIS record or the district Social Welfare office. Keep it active for payment SMS.",
      },
      {
        q: "I received the card but no payment. Why?",
        a: "Payments follow the quarterly cycle; a new card is paid at the next release, with an SMS. If a full cycle passes, call 1312 — an expired CNIC is one known cause.",
      },
      {
        q: "Can I withdraw from any ATM?",
        a: "Withdraw at a Bank of Punjab ATM with your PIN. DPMIS shows status, not bank balance.",
      },
    ],
    related: [
      "punjab-bait-ul-maal",
      "punjab-rashan-card",
      "punjab-zakat-assistance",
      "rehmat-card-punjab",
    ],
    keywords:
      "Himmat Card Punjab eligibility DPMIS registration status check 10500 disability",
    evidence:
      "User brief 2026-12-13; verified 2026-12-13 against swd.punjab.gov.pk/Himmatcard (live) and DPMIS FAQs/verification (crawled copies; DPMIS unreachable from VM)",
  },
  {
    slug: "punjab-zakat-assistance",
    path: "/institution/punjab-zakat-assistance/",
    portal: "punjab",
    name: "Punjab Zakat & Ushr — Assistance",
    shortName: "Punjab Zakat",
    dept: "Zakat & Ushr Department, Punjab",
    category: "welfare",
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
      "Punjab Zakat assistance is meant for deserving households whose need fits one of its named categories — monthly rashan support of Rs 2,000, marriage assistance of Rs 50,000 paid by mobile wallet, education stipends for general and deeni madaris students, or Talif-e-Qalab of Rs 150,000. Because each category has its own amount and purpose, the practical first step is deciding which category your case belongs to before approaching the Local Zakat Committee, rather than asking for general help.",
      "The paper route surprises people used to online portals: the form comes from zakat.punjab.gov.pk or the committee itself, it is filled in with your CNIC details, and it is submitted locally where the committee can judge the case. There is no online submission and no fee, so any website or agent offering to file a Zakat application online for payment is not the department. Eligibility also has a clear boundary — anyone already helped by Bait-ul-Mal, PSPA or BISP is excluded — which is why families already on those programmes should instead check what their existing support covers, while others may compare the Rehmat Card and the Punjab Rashan Card before choosing where to apply.",
    ],
    introLink: {
      before: "Persons with disabilities who are not fit to work should also check the ",
      label: "Himmat Card Punjab",
      href: "/institution/himmat-card-punjab/",
      after: ", registered free through the DPMIS portal.",
    },
    lastUpdated: "2026-12-13",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Data_Darbar_2.jpg/960px-Data_Darbar_2.jpg",
      alt: "Data Darbar shrine in Lahore",
      caption:
        "Data Darbar, Lahore. Punjab Zakat assistance is administered by the provincial Zakat & Ushr Department. Photo: King Eliot, Wikimedia Commons, CC BY-SA 4.0.",
      width: 900,
      height: 516,
      variant: "card",
      after: 1,
    },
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
    category: "welfare",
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
      "The Rehmat Card was created for two groups who often fall outside other programmes: deserving Muslim widows and parentless orphan children, with a single support amount of Rs 100,000. It sits under the Zakat & Ushr Department, the same department behind Punjab Zakat assistance, but it is a separate card with its own app and web portal route and its own helpline, 1077, so a Zakat committee visit is not the way to apply for it.",
      "Timing is the point families most need to understand right now: the card was inaugurated on 30 April 2026, Phase 1 payments stopped on 18 September 2026, and although Phase 2 is expected, no date has been announced. Until zakat.punjab.gov.pk/rahmat-card itself announces a new phase, forwarded messages claiming applications have reopened — especially any asking for a fee or personal documents through a private number — should be treated as false. In the meantime, a widow's household may still qualify for Punjab Bait-ul-Maal help or the Himmat Card where disability is involved, and those routes remain worth checking on their own pages.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Courtyard_of_Wazir_Khan_Mosque%2C_Lahore.jpg/960px-Courtyard_of_Wazir_Khan_Mosque%2C_Lahore.jpg",
      alt: "Courtyard of Wazir Khan Mosque, Lahore",
      caption:
        "The courtyard of Wazir Khan Mosque, Lahore. The Rehmat Card is run by Punjab's Zakat & Ushr Department. Photo: Muhammad Umair Mirza, Wikimedia Commons, CC BY-SA 4.0.",
      width: 900,
      height: 732,
      variant: "card",
      after: 2,
    },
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
    category: "welfare",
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
      "The Green Tractor Scheme is for Punjab farmers who own enough land to justify a larger machine: Phase 5 covers Hi-Power tractors of 75 to 125 HP with a Rs 10 lakh subsidy, and the ownership condition is 7 or more acres of verified land. That land condition is the first honest check — a farmer below it, or farming only rented land, will not qualify in this phase however genuine the need for mechanisation is.",
      "Applying is done online at gts.punjab.gov.pk with your CNIC and your own mobile number, choosing the make, model and horsepower before submitting with the security code, and there is no application fee at any stage. Farmers comparing Punjab agriculture support should also look at the Livestock Card for animal-related credit and the Kissan Card, while a farming family that also runs a small business may find Asaan Karobar finance relevant. Older Phase 4 applications, for 50 to 65 HP tractors, are closed and balloted, so only the phase shown open on the portal should be applied for.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Wheat_fields%2C_Ahmedpur_East_%2C_Pakistan.jpg/960px-Wheat_fields%2C_Ahmedpur_East_%2C_Pakistan.jpg",
      alt: "A tractor in wheat fields at Ahmedpur East, Pakistan",
      caption:
        "A tractor working a field after the wheat harvest at Ahmedpur East, illustrating Punjab farm mechanisation — not a scheme tractor. Photo: Malik.xayn, Wikimedia Commons, CC BY-SA 4.0.",
      width: 900,
      height: 583,
      variant: "wide",
      after: 1,
    },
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
    diagram: "cnic-card",
    path: "/institution/punjab-livestock-card/",
    portal: "punjab",
    name: "Punjab Livestock Card",
    shortName: "Livestock Card",
    dept: "Livestock & Dairy Development Department, Punjab",
    category: "welfare",
    mode: "B",
    officialUrl: "https://livestock.punjab.gov.pk/",
    officialLabel: "livestock.punjab.gov.pk",
    isNew: true,
    blurb:
      "Punjab Livestock Card guide: interest-free Rs 135,000–270,000 for calf fattening, SMS PLC + CNIC to 8070, SPMS-9211 registration, repayment and helpline.",
    title: "Punjab Livestock Card: 8070 SMS, Loan & Eligibility",
    description:
      "Punjab Livestock Card guide: interest-free Rs 135,000–270,000 for calf fattening, SMS PLC + CNIC to 8070, SPMS-9211 registration, repayment and helpline.",
    h1: "Punjab Livestock Card — Interest-Free Loan, 8070 Registration & Repayment",
    ctaLabel: "Visit the official Livestock Department website",
    ctaNote:
      "You are leaving MyBillPak for the Punjab Livestock Department website. Registration windows are phase-based — confirm a window is open there or on 08000-9211 before sending any SMS.",
    hideCtaUrl: true,
    ogImage: "/og-welfare-support.png",
    lastUpdated: "2026-12-13",
    dateLabel: "Last updated",
    faqHeading: "Punjab Livestock Card questions farmers ask",
    quickFacts: [
      { label: "Scheme", value: "CM Punjab Livestock Card; Bank of Punjab issues cards; PITB built the digital system" },
      { label: "Amount", value: "Interest-free Rs 135,000 (5 animals) to Rs 270,000 (10 animals); Rs 27,000 per animal" },
      { label: "Repayment", value: "4-month loan + 1-month grace" },
      { label: "Register", value: "SMS PLC + space + CNIC to 8070 (when a window is open)" },
      { label: "Prerequisite", value: "Must be registered in SPMS-9211" },
      { label: "Helpline", value: "08000-9211 (24/7 per Punjab Portal); Livestock & Dairy Development 0800-09211" },
    ],
    intro: [
      "The Chief Minister Punjab Livestock Card is interest-free credit for calf fattening — Rs 27,000 per animal for 5 to 10 animals, repaid over a 4-month loan with 1-month grace, with cards issued through the Bank of Punjab. This guide covers SPMS-9211 registration, the 8070 SMS route, and why applications are rejected.",
    ],
    sections: [
      { type: "heading", level: 2, text: "Rejected or pending? Fix the record before reapplying" },
      {
        type: "paragraph",
        text: "Most Livestock Card disappointments are record problems, not luck. The scheme verifies you against the SPMS-9211 livestock system, your CNIC, your mobile registration and your credit history, so a mismatch in any one of them can leave an application pending or rejected while neighbours with identical animals sail through. Before reapplying in any new window, work through the checks in this guide: Punjab residence on your CNIC, a phone number active and registered under your own CNIC, animals registered in SPMS-9211, 5 to 10 male calves or young stock, and no prior default or disqualification under government loan schemes. Roman Urdu mein: pehle record durust karein, phir dobara darkhwast dein — ghalat record ke saath har dafa wohi jawab milega. For case-specific guidance, the Punjab Portal lists 08000-9211 for the scheme, described as 24/7, and the department helpline 0800-09211.",
      },
      { type: "heading", level: 2, text: "What the card actually finances" },
      {
        type: "paragraph",
        text: "The Chief Minister Punjab Livestock Card gives livestock farmers an interest-free credit facility for calf fattening: buying wanda, silage and mineral mixtures so animals gain weight on balanced feed instead of whatever fodder is cheapest that week. The loan is Rs 27,000 per animal, which works out to Rs 135,000 for 5 animals and Rs 270,000 for 10 animals, provided for 4 months with an additional 1-month grace period for repayment. Cards are provided through the Bank of Punjab, dealers registered under the scheme supply feed, fodder, silage and mineral mixture, and PITB built the end-to-end digital application and verification system. Understand the design before applying: this is short-cycle working capital tied to a fattening round, not money for buying animals, building sheds or household expenses. A farmer who spends it outside the feed cycle still owes the full amount when the short tenure ends.",
      },
      { type: "heading", level: 2, text: "Eligibility, checked honestly before you apply" },
      {
        type: "paragraph",
        text: "The Punjab Portal's criteria are specific. You must be a resident of Punjab; your phone number must be active and registered under your CNIC; you should be registered in the SPMS-9211 system, which is where your animals are recorded; you must have 5 to 10 male calves or young stock, buffalo or cattle; and you should have a clean credit history with no prior defaults or disqualifications under government loan schemes. The scheme was rolled out first-come, first-served within its farmer targets, so meeting the criteria does not guarantee a card in a given phase. Count your eligible male young stock honestly — a farmer with three calves and two milking buffaloes does not meet a 5-to-10 male young-stock rule, and inflating animal numbers into a tagged, verified system is a short road to disqualification.",
      },
      { type: "heading", level: 2, text: "Registering by SMS to 8070" },
      {
        type: "paragraph",
        text: "The official application channel published by the Punjab Portal is an SMS: send PLC, a space, and your CNIC number to 8070. That registration places you in the system for verification against SPMS-9211 and the other criteria. Two cautions matter more than the format. First, registration windows are phase-based — the first published window ran in late 2024 — so confirm on the official Livestock Department website, livestock.punjab.gov.pk, or on 08000-9211 that a window is open before treating an SMS as a live application, and check the official portal for the latest dates rather than trusting forwarded messages. Second, send the SMS only from the mobile number registered under your own CNIC; applying from a relative's or shopkeeper's phone creates exactly the identity mismatch that stalls verification. Keep the reply message you receive, if any, with your CNIC copy.",
      },
      { type: "heading", level: 2, text: "Documents and records to keep ready" },
      {
        type: "paragraph",
        text: "This scheme runs on systems more than paper, but keep ready: your CNIC, the mobile SIM registered against it, and your SPMS-9211 registration details for yourself and your animals. If your animals are not yet registered or tagged in that system, resolve that first through the Livestock Department's local setup, because the card verification reads the system record. Where a bank card is issued, the Bank of Punjab may apply its own account formalities; follow the bank's instructions and check the official portal for the latest requirement list. Never hand your CNIC copy and card PIN to a dealer or intermediary \"to complete the process\" — purchases are made with the card, but the PIN stays with you.",
      },
      { type: "heading", level: 2, text: "Using the loan and repaying on a fattening cycle" },
      {
        type: "paragraph",
        text: "Plan the cycle backwards from repayment. You have 4 months of loan period plus 1 month of grace, so feed purchases, weight gain and sale of the fattened animals must all land inside roughly five months. Buy wanda, silage and minerals through registered dealers as the scheme intends, keep receipts, and track feed cost per animal against expected sale price; the Rs 27,000 per-animal limit is a ceiling, not a target to spend fully. Sell in time to repay from sale proceeds rather than rolling the debt into informal borrowing, which would convert an interest-free facility into an expensive one. Repaying cleanly protects your credit history for future phases and other government schemes, where a prior default is an explicit disqualifier.",
      },
      { type: "heading", level: 2, text: "Complaints, dealer problems and fraud warnings" },
      {
        type: "paragraph",
        text: "For scheme guidance call 08000-9211; the Punjab Portal also lists Livestock & Dairy Development on 0800-09211. Card-account problems belong to the Bank of Punjab, and animal-registration problems belong to the Livestock Department's SPMS-9211 system — taking each problem to its owner saves weeks. Watch for three frauds: people charging to \"register\" you by SMS when the official SMS costs you only a normal message, fake messages announcing windows that the department has not opened, and dealers offering cash against your card instead of feed, which breaks the scheme's purpose and leaves you owing money with no fattened animals to sell. If a window is genuinely open, the department website and helpline will say so.",
      },
      { type: "heading", level: 2, text: "Related support for Punjab farmers" },
      {
        type: "paragraph",
        text: "Crop farmers should look at the Punjab Kissan Card for input financing, and mechanisation support sits in the Green Tractor Scheme. A young farmer wanting a larger, longer agriculture loan may fit the federal PM Youth Business & Agriculture Loan Scheme better than a four-month fattening facility. Matching the loan's tenure to the farming cycle it funds is the difference between support and a trap.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "More support for Punjab farmers" },
      {
        type: "paragraph",
        text: "Compare these related guides before you apply:",
      },
      {
        type: "links",
        items: [
          { label: "Punjab Kissan Card", href: "/institution/punjab-kissan-card/" },
          { label: "Punjab Green Tractor Scheme", href: "/institution/punjab-green-tractor-scheme/" },
          { label: "PM Youth Business Loan", href: "/institution/pm-youth-business-loan/" },
          { label: "Asaan Karobar Card & Finance", href: "/institution/asaan-karobar-card-finance/" },
          { label: "BISP 8171 eligibility", href: "/institution/bisp-8171-eligibility/" },
        ],
      },
    ],
    sources: [
      { label: "Punjab Portal — Livestock Card scheme page", href: "https://punjab.gov.pk/node/6350" },
      { label: "Punjab Portal — Livestock Card details", href: "https://www.punjab.gov.pk/node/6362" },
      { label: "Punjab Portal helplines list", href: "https://www.punjab.gov.pk/node/1890" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    helpline: "08000-9211",
    faqs: [
      { q: "How do I register for the Livestock Card?", a: "Send an SMS with PLC, a space and your CNIC to 8070 when a registration window is open." },
      { q: "How much loan can I get?", a: "Rs 27,000 per animal — Rs 135,000 for 5 animals up to Rs 270,000 for 10." },
      { q: "Is the loan interest-free?", a: "Yes, it is an interest-free facility for calf-fattening feed purchases." },
      { q: "What can I buy with it?", a: "Wanda, silage and mineral mixtures for fattening, through registered dealers." },
      { q: "How many animals do I need?", a: "5 to 10 male calves or young stock, buffalo or cattle." },
      { q: "What is SPMS-9211?", a: "The livestock registration system your animals and record must be in for verification." },
      { q: "How long do I have to repay?", a: "A 4-month loan period plus 1-month grace." },
      { q: "Which bank issues the card?", a: "The Bank of Punjab." },
      { q: "Is registration open right now?", a: "Windows are phase-based; confirm on livestock.punjab.gov.pk or 08000-9211 before applying." },
      { q: "Why was my application rejected?", a: "Commonly record mismatches — mobile not on your CNIC, animals not in SPMS-9211, animal count outside 5–10, or prior loan default." },
    ],
    related: ["punjab-green-tractor-scheme", "punjab-kissan-card", "asaan-karobar-card-finance"],
    keywords: "Punjab Livestock Card PLC 8070 9211 feed silage punjab livestock card 8070",
    evidence: `${EVIDENCE}, J10 Livestock Card row | Content pack + facts 2026-12-13: mybill-batch-2026-12-13/content/punjab-livestock-card.md, facts/punjab-livestock-card.facts.md (check-portal items worded as such; Last updated, not Last verified).`,
  },
  {
    slug: "pec-grade-5-8-result",
    path: "/institution/pec-grade-5-8-result/",
    portal: "punjab",
    name: "PEC Grade 5 & 8 Results (PECTAA)",
    shortName: "PEC Grade 5 & 8 Result",
    dept: "Punjab Examination Commission (PECTAA)",
    category: "boards",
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
      "Grade 5 and Grade 8 results matter to families because they mark the move into middle and secondary schooling, and the PEC/PECTAA check is built around three things parents usually have at hand: the child's class, the district, and the roll number from the examination slip. Searching by name is also possible where the roll number is lost, but a name search across a whole district can return more than one child, so the roll number remains the surer route.",
      "Two practical points prevent most failed checks. First, the old pec.edu.pk address is deprecated, so bookmarks and forwarded links to it should be replaced with schools.punjab.gov.pk/results. Second, where internet access is poor, the SMS route — roll number to 800222 — gives the result without the website, and the helpline 0800-05500 exists for cases neither route resolves. The examinations run across all 36 districts of Punjab in February and March, so a result not appearing may simply mean that district or class has not been uploaded yet. Older students in the same family will be on different systems: BISE boards for Matric and Intermediate, and PBTE for technical diplomas such as DAE and D.Com.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Classroom_in_a_small_village.jpg/960px-Classroom_in_a_small_village.jpg",
      alt: "A classroom in a small village",
      caption:
        "A village classroom, illustrating the school setting behind Grade 5 and 8 examinations. Photo: As4155756, Wikimedia Commons, CC BY-SA 4.0.",
      width: 900,
      height: 675,
      variant: "inset",
      after: 1,
    },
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
    diagram: "roll-pec",
    evidence: `${EVIDENCE}, J11 PEC row`,
  },
  {
    slug: "honhaar-scholarship",
    diagram: "scholarship-honhaar",
    path: "/institution/honhaar-scholarship/",
    portal: "punjab",
    name: "Honhaar Scholarship — Punjab",
    shortName: "Honhaar Scholarship",
    dept: "Punjab Higher Education Commission (PHEC) / Higher Education Department, Punjab",
    category: "scholarships",
    mode: "B",
    officialUrl: "https://honhaarscholarship.punjabhec.gov.pk/",
    officialLabel: "honhaarscholarship.punjabhec.gov.pk",
    isNew: true,
    blurb:
      "Punjab's merit scholarship paying 100% tuition for selected undergraduate degrees — Phase IV applications are closed; check status and prepare for the next phase.",
    title: "Honhaar Scholarship Punjab: Eligibility & Status",
    description:
      "Honhaar Scholarship Punjab eligibility, merit formula, income limits and application status on the official PHEC portal — Phase IV closed, next phase awaited.",
    h1: "Honhaar Scholarship Punjab — Eligibility, Merit & Application Status",
    ctaLabel: "Open the official Honhaar portal",
    ctaNote:
      "Applications and status checks happen only on the Punjab Higher Education Commission portal. MyBillPak does not accept applications.",
    hideCtaUrl: true,
    ogImage: "/og-scholarships.png",
    lastUpdated: "2026-12-13",
    dateLabel: "Last updated",
    faqHeading: "Honhaar questions students ask after applying",
    quickFacts: [
      { label: "What it pays", value: "100% tuition fee for the degree programme (4–5 years)" },
      { label: "Phase IV size", value: "50,000 scholarships" },
      { label: "Domicile", value: "Punjab (any district)" },
      { label: "Merit formula (new students)", value: "30% Matric + 70% Intermediate marks" },
      { label: "Income limit (Phase IV)", value: "Below Rs 350,000/month public; below Rs 500,000 federal/private partners" },
      { label: "Status now", value: "Phase IV applications closed; check the official portal" },
    ],
    intro: [
      "The Chief Minister's Honhaar Undergraduate Scholarship is Punjab's merit scholarship for students on a selected undergraduate degree: it pays 100% of the tuition fee for the programme's duration, and Phase IV offered 50,000 scholarships. Selection is decided by board marks — 30% Matric and 70% Intermediate for new entrants — inside an income ceiling, and application to status runs on the Punjab Higher Education Commission portal. Phase IV applications have closed, so this page explains who qualified, how merit was worked out, and how to check status.",
    ],
    sections: [
      { type: "heading", level: 2, text: "Phase IV status: applications closed, check your result on the portal" },
      {
        type: "paragraph",
        text: "Phase IV, for Fall 2026 entrants and — new in this phase — continuing students at public institutions, was announced in October 2026 with online-only applications on the PHEC portal; university notices gave 9 November 2026 as the last date, and applications are now closed. No next phase had been announced when this page was verified, so anyone currently selling an application slot, a merit-list place or a 'late entry' is selling something that does not exist. Applicants should follow their status on the official portal and through their institution, and keep their submitted application record and login details safe.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "The only application address is honhaarscholarship.punjabhec.gov.pk. Do not enter your CNIC or password on lookalike sites, WhatsApp links or agent-run pages, and never pay a fee to apply — the official application is online and free of any agent.",
      },
      { type: "heading", level: 2, text: "Honhaar eligibility and merit criteria" },
      {
        type: "paragraph",
        text: "Every applicant needs a Punjab domicile and enrolment in a selected discipline at a selected institution — a strong result in an unlisted programme does not qualify, however high the marks. Official Phase IV notices state no age limit and no gender restriction, with awards made strictly on merit inside the income ceiling. Associate Degree and postgraduate students were outside Phase IV; it is an undergraduate programme.",
      },
      {
        type: "table",
        headers: ["Applicant group", "Minimum marks", "Monthly family income (Phase IV)"],
        rows: [
          ["New students — public-sector universities", "70% Intermediate (Sciences), 65% (Arts)", "Below Rs 350,000"],
          ["New students — public medical & dental colleges (MBBS/BDS)", "80% Intermediate", "Below Rs 350,000"],
          ["New students — partner federal & private universities", "70% Intermediate (Sciences), 65% (Arts)", "Below Rs 500,000"],
          ["New students — HED government colleges", "65% Intermediate (Sciences), 60% (Arts)", "Below Rs 350,000"],
          ["Continuing students — public universities & HED colleges", "70% equivalent GPA/CGPA (Sciences), 65% (Arts)", "Below Rs 350,000"],
          ["Continuing students — public medical & dental colleges", "60% in annual examinations", "Below Rs 350,000"],
        ],
      },
      {
        type: "paragraph",
        text: "For new entrants the merit score itself is 30% of the Matric percentage plus 70% of the Intermediate percentage, so two students above the minimum line are separated mainly by Intermediate marks. Continuing students are judged on their university performance instead — the equivalent-percentage thresholds in the table — which is also the standard to keep in view for staying in good standing; confirm the exact renewal condition for your award on the official portal or with your institution, as this page does not state a separate renewal GPA beyond those published thresholds.",
      },
      { type: "heading", level: 2, text: "Income limit: why older pages quote a different figure" },
      {
        type: "paragraph",
        text: "The income ceiling has moved between phases, which is why search results disagree. The programme's first phase set monthly family income below Rs 300,000; Phase IV notices raise it to below Rs 350,000 for public-sector institutions and below Rs 500,000 for partner federal and private institutions, declared on an affidavit on e-stamp paper. Quote the figure for the phase you are applying in, and re-check it on the portal when a new phase opens — a future phase can revise it again.",
      },
      { type: "heading", level: 2, text: "Eligible universities and degree programmes" },
      {
        type: "paragraph",
        text: "Honhaar does not cover every campus or every subject. The Higher Education Department describes the programme across public-sector universities, graduate colleges and medical colleges in selected disciplines — 68 disciplines in its programme description — with partner federal and private institutions included for new entrants in Phase IV. Because the selected-institution and selected-discipline lists are phase-specific, the only reliable check is the list published on the official portal for the open phase; a university advertising Honhaar on its own notice board is a useful sign, but the portal list decides.",
      },
      { type: "heading", level: 2, text: "Documents to keep ready before a phase opens" },
      {
        type: "list",
        items: [
          "Punjab domicile certificate",
          "Matric and Intermediate result cards (new students) or latest university result (continuing students)",
          "CNIC or B-Form, matching the name on your result cards",
          "Proof of enrolment in the selected discipline and institution",
          "Family income affidavit on e-stamp paper, within the limit for your institution type",
          "A working email address and mobile number you control — status messages go there, not to an agent",
        ],
      },
      {
        type: "paragraph",
        text: "Most failed applications are document mismatches rather than low merit: a domicile still in process, a name spelled differently across the CNIC and result card, or an income affidavit above the ceiling for the institution type. Sorting those out while no phase is open is the one useful thing a future applicant can do today.",
      },
      { type: "heading", level: 2, text: "Apply online, then track status and merit lists" },
      {
        type: "list",
        ordered: true,
        items: [
          "When a phase is announced, open honhaarscholarship.punjabhec.gov.pk yourself and read that phase's eligibility list before registering.",
          "Register and complete the online application for your group — new entrant or continuing student — and submit before the stated last date; no hard copy is required.",
          "Save the submitted application record and your login details.",
          "Check application status and merit announcements on the same portal, and respond to any document-verification call from your institution within its window.",
          "If selected, follow the portal and institution instructions for award confirmation; tuition is covered for the degree duration, not paid as a monthly cash stipend to the student.",
        ],
      },
      {
        type: "paragraph",
        text: "That last point matters for budgeting: Honhaar is a tuition-fee scholarship, not a stipend. Hostel, transport, books and examination or other charges outside the prescribed tuition fee remain the family's to plan for unless the institution states otherwise.",
      },
      { type: "heading", level: 2, text: "Honhaar vs PEEF vs HEC — which scholarship fits you" },
      {
        type: "richParagraph",
        segments: [
          { text: "Honhaar rewards high board marks inside a comparatively wide income ceiling and pays full tuition for selected undergraduate degrees. The " },
          { label: "PEEF scholarships", href: "/institution/peef-scholarship/" },
          { text: " are Punjab's need-plus-merit route for lower-income families across more levels of study, while " },
          { label: "HEC scholarships", href: "/institution/hec-scholarships/" },
          { text: " are the federal portal's schemes, open beyond Punjab domicile. A student can be too well-off for PEEF yet well inside Honhaar's ceiling, and a student below Honhaar's marks line may still fit PEEF — check both rather than assuming one rejection settles it. Students from workers' families should also see the " },
          { label: "Workers Welfare Fund scholarship guide", href: "/institution/wwf-scholarship-workers-children/" },
          { text: ", and those outside Punjab the " },
          { label: "Sindh Education Foundation scholarship guide", href: "/institution/sef-sindh-scholarship/" },
          { text: "." },
        ],
      },
      { type: "heading", level: 2, text: "Roman Urdu mein mukhtasar rehnumai" },
      {
        type: "paragraph",
        text: "Honhaar Scholarship Punjab ke un talib ilmon ke liye hai jin ka domicile Punjab ka ho aur jo muntakhib university ya college mein muntakhib degree parh rahe hon. Naye talib ilmon ka merit 30% Matric aur 70% Intermediate marks se banta hai, aur scholarship poori tuition fee ada karti hai. Phase IV ki darkhwastein band ho chuki hain; apna status sirf official portal honhaarscholarship.punjabhec.gov.pk par check karein aur kisi agent ko paise na dein. Roman Urdu is liye shamil hai ke aksar talib ilm scholarship ki maloomat isi zuban mein talash karte hain.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "More Punjab student support" },
      {
        type: "richParagraph",
        segments: [
          { text: "Browse the " },
          { label: "Punjab government services portal", href: "/punjab-portal/" },
          { text: " for the full list, including the " },
          { label: "PM Laptop Scheme status guide", href: "/institution/pm-laptop-scheme-status/" },
          { text: " for students equipping themselves for a degree." },
        ],
      },
    ],
    sources: [
      { label: "Honhaar Scholarship official portal (PHEC)", href: "https://honhaarscholarship.punjabhec.gov.pk/" },
      { label: "Higher Education Department Punjab — Honhaar Scholarship Program", href: "https://hed.punjab.gov.pk/node/1674" },
      { label: "UET Lahore — CM Honhaar Scholarship Program 2026 notice", href: "https://oldstaff.uet.edu.pk/newsannouncement/Event/CHIEF-MINISTERS-HONHAAR-UNDERGRADUATE-SCHOLARSHIP-PROGRAM-2026-2026.10.20/?instancedate=1792480758000" },
      { label: "Women University Multan — Honhaar merit criteria (30/70, thresholds)", href: "https://wum.edu.pk/student-financial-aid-office-sfao/" },
      { label: "Virtual University — Honhaar Scholarship Program 2026 notice", href: "https://vu.edu.pk/NewsDetails?type=&NewsId=9552" },
    ],
    stepsEn: [
      "Check honhaarscholarship.punjabhec.gov.pk for a new phase announcement or your Phase IV status.",
      "Confirm Punjab domicile, selected institution and discipline, and the marks and income limits for your group.",
      "Keep domicile, result cards, CNIC/B-Form, enrolment proof and income affidavit ready.",
      "When a phase opens, apply online only on the official portal before its last date and save the record.",
      "Track status and merit announcements on the portal and answer your institution's verification call in time.",
    ],
    stepsUr: [
      "Naye phase ke elan ya Phase IV status ke liye honhaarscholarship.punjabhec.gov.pk check karein.",
      "Punjab domicile, muntakhib idara aur discipline, aur apne group ke marks aur income limit ki tasdeeq karein.",
      "Domicile, result cards, CNIC/B-Form, dakhlay ka saboot aur income affidavit tayyar rakhein.",
      "Phase khulne par sirf official portal par online apply karein aur record mehfooz kar lein.",
      "Portal par status aur merit announcements dekhtay rahein aur idaray ki verification call ka waqt par jawab dein.",
    ],
    inputs: [
      "Punjab domicile certificate",
      "Matric and Intermediate result cards, or latest university result",
      "CNIC or B-Form",
      "Enrolment proof for a selected discipline and institution",
      "Family income affidavit on e-stamp paper",
    ],
    warnings: [
      "Phase IV applications are closed and no next phase was announced at last verification — do not pay anyone claiming applications are open.",
      "Income limits differ by phase and institution type (Phase IV: below Rs 350,000 public, below Rs 500,000 federal/private partners); re-check on the portal each phase.",
      "Apply only on honhaarscholarship.punjabhec.gov.pk; never enter your CNIC or password on a lookalike site.",
    ],
    helpline: "042-99231903-04",
    faqs: [
      {
        q: "Is the Honhaar Scholarship open now?",
        a: "No. Phase IV applications have closed — university notices gave 9 November 2026 as the last date — and no next phase had been announced when this page was verified. Check the official PHEC portal for status and any new announcement.",
      },
      {
        q: "What does Honhaar pay — tuition or a stipend?",
        a: "It pays 100% of the tuition fee for the undergraduate degree programme, for its 4–5 year duration. It is not a monthly cash stipend, so hostel, transport and other charges remain yours to budget unless your institution says otherwise.",
      },
      {
        q: "How many scholarships did Phase IV offer?",
        a: "50,000 scholarships, for Fall 2026 entrants and, new in this phase, continuing students at eligible public institutions.",
      },
      {
        q: "How is Honhaar merit calculated?",
        a: "For new students, 30% weightage to Matric marks and 70% to Intermediate marks. Continuing students are judged on university performance against the published equivalent-percentage thresholds.",
      },
      {
        q: "What minimum marks do I need?",
        a: "It depends on institution type: public universities 70% Sciences / 65% Arts at Intermediate, public medical and dental colleges 80%, partner federal and private universities 70% / 65%, and HED colleges 65% / 60%.",
      },
      {
        q: "What is the Honhaar income limit?",
        a: "In Phase IV, monthly family income below Rs 350,000 for public-sector institutions and below Rs 500,000 for partner federal and private institutions, declared on an e-stamp affidavit. Earlier phases used Rs 300,000, so always check the open phase's figure.",
      },
      {
        q: "Who can apply for Honhaar?",
        a: "Students with Punjab domicile enrolled in selected disciplines at selected institutions, meeting the marks and income criteria. Phase IV notices state no age limit and no gender restriction; Associate Degree and postgraduate students were not included.",
      },
      {
        q: "How do I check my Honhaar application status?",
        a: "On the official portal, honhaarscholarship.punjabhec.gov.pk, using the login from your application, and through your institution's announcements. Keep your submitted record safe.",
      },
      {
        q: "What GPA do I need to keep the scholarship?",
        a: "Published Phase IV thresholds for continuing students are 70% equivalent GPA/CGPA for Sciences and 65% for Arts at public universities and HED colleges, and 60% in annual examinations for medical and dental students. Confirm the exact renewal condition of your award on the portal or with your institution.",
      },
      {
        q: "How is Honhaar different from PEEF?",
        a: "Honhaar is a high-merit, full-tuition undergraduate scholarship inside a wider income ceiling. PEEF is Punjab's need-plus-merit fund for lower-income families across more study levels. Check both — fitting one says nothing about the other.",
      },
      {
        q: "What is the PHEC contact number for Honhaar queries?",
        a: "042-99231903-04 is the Punjab Higher Education Commission number published for programme queries. Also ask your institution's focal person, who handles verification locally.",
      },
    ],
    related: ["peef-scholarship", "tevta-admission", "pbte-result"],
    keywords:
      "honhaar scholarship Punjab eligibility merit list status PHEC tuition Phase IV apply online",
    governmentService: {
      serviceType: "Undergraduate tuition scholarship",
      areaServed: "Punjab",
      providerUrl: "https://honhaarscholarship.punjabhec.gov.pk/",
    },
    evidence:
      "Pilot rewrite 2026-12-13; claim-by-claim sources in honhaar-scholarship.facts.md (HED Punjab, PHEC portal, official university notices).",
  },
  {
    slug: "peef-scholarship",
    path: "/institution/peef-scholarship/",
    portal: "punjab",
    name: "PEEF Scholarships — Punjab",
    shortName: "PEEF Scholarships",
    dept: "Punjab Educational Endowment Fund",
    category: "scholarships",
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
      "PEEF scholarships suit students already admitted full-time at a partner university whose families cannot carry the cost: for the Master's scholarship that means Punjab domicile, at least 60% marks or a 2.5 CGPA in a recent graduation year, and parental income of Rs 60,000 a month or less. The stipend — Rs 7,500 a month for day scholars and Rs 9,000 for boarders on the 2025 rate sheet — is monthly support alongside study, which is different from Honhaar's 100% tuition model, and students should understand which kind of help they are actually applying for.",
      "The route is the part most often got wrong: there is no direct application to PEEF, and no agent can submit one, because the application goes through the financial aid office of your own partner university with your domicile, graduation result and income proof. The main 2026-27 round had not been announced as of 6 December 2026, so checking peef.org.pk for the announcement, and asking your university's aid office directly, are the two reliable moves. School-level families should instead look at the PEF Education Voucher Scheme, and diploma students at PBTE results and courses.",
    ],
    photo: {
      src: "https://upload.wikimedia.org/wikipedia/commons/e/e3/COMSATS_Institute_Of_Information_Technology_Lahore.jpg",
      alt: "COMSATS Institute of Information Technology, Lahore campus",
      caption:
        "COMSATS Institute of Information Technology, Lahore campus — a university setting of the kind PEEF partner-university students apply through. Photo: Waqarciit, Wikimedia Commons, CC BY-SA 3.0.",
      width: 720,
      height: 540,
      variant: "card",
      after: 1,
    },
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
    diagram: "scholarship-peef",
    evidence: `${EVIDENCE}, J13 PEEF row`,
  },
  {
    slug: "pef-voucher-scheme",
    path: "/institution/pef-voucher-scheme/",
    portal: "punjab",
    name: "PEF Education Voucher Scheme (EVS)",
    shortName: "PEF Voucher Scheme",
    dept: "Punjab Education Foundation",
    category: "scholarships",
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
      "The Education Voucher Scheme is for families whose children would otherwise miss school altogether: it places about 0.5 million children in more than 1,780 partner schools across all 36 districts, with schooling and textbooks both free. For a parent, the practical question is therefore not how to fill in a form but whether a partner school operates near home, because enrolment at or near a partner school is how a child enters the scheme's reach.",
      "That is also why the PEF FAQ answers the direct-application question with a clear No: a voucher reaches a child through nomination by a partner school or through a PEF household survey of the area, and the child must be NADRA-verified with a B-Form. Parents should keep the B-Form ready, ask the nearest partner school about nomination, and take part honestly if a household survey visits — while refusing anyone selling a voucher, since no fee exists in the real route. Families with older children should compare PEEF scholarships for university study and the Honhaar Scholarship for undergraduate tuition, which operate at later stages of education.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Getting_children_back_into_school_%285352225004%29.jpg/960px-Getting_children_back_into_school_%285352225004%29.jpg",
      alt: "Young brothers at their primary school in Muzaffargarh",
      caption:
        "Brothers at their rehabilitated primary school in Muzaffargarh, illustrating free primary schooling of the kind the voucher scheme supports. Photo: DFID, Wikimedia Commons, CC BY 2.0.",
      width: 900,
      height: 600,
      variant: "card",
      after: 2,
    },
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
    category: "welfare",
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
      "This scheme is aimed at low-consumption households for whom even a small solar system changes the monthly bill: homes using up to 100 units a month are matched to a 550W system and those using 101 to 200 units to a 1,100W system, within a sanctioned load of up to 2 kW. Checking your recent electricity bill first — both for the reference number the application asks for and for which unit band your household falls into — tells you which system you would be balloted for.",
      "Selection is by balloting, not by order of application, and Phase II covering 100,000 households was approved on 19 November 2026, although sources disagree about the earlier phase's status, so the portal itself is the only reliable word on what is open. Applying takes only the bill reference number and CNIC, by SMS to 8800 or on cmsolarscheme.punjab.gov.pk, and the result is checked at the portal's application-result page; the similar-looking cmsolar.punjab.gov.pk address is wrong and should not be used. Households under the same income pressure may also qualify for the Punjab Rashan Card, and farmers should compare the Green Tractor Scheme.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Residential_rooftop_photovoltaic_array_of_four_panels_in_Syria.jpg/960px-Residential_rooftop_photovoltaic_array_of_four_panels_in_Syria.jpg",
      alt: "Rooftop solar panels on a house",
      caption:
        "A small rooftop solar array, shown as an illustration of a household system — this photograph was taken in rural Homs, Syria, not in Punjab. Photo: Hayan Alhasan, Wikimedia Commons, CC BY-SA 4.0.",
      width: 900,
      height: 675,
      variant: "card",
      after: 1,
    },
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
    diagram: "bill-electric",
    evidence: `${EVIDENCE}, J15 Solar Panel Scheme row`,
  },
  {
    slug: "punjab-rashan-card",
    diagram: "cnic-card",
    path: "/institution/punjab-rashan-card/",
    portal: "punjab",
    name: "Maryam Nawaz Ration Card (Punjab Rashan Card)",
    shortName: "Punjab Rashan Card",
    dept: "Punjab Employees Social Security Institution (PESSI)",
    category: "welfare",
    mode: "B",
    officialUrl: "https://www.punjab.gov.pk/node/1890",
    officialLabel: "punjab.gov.pk helplines",
    isNew: true,
    blurb:
      "Maryam Nawaz Ration Card (Punjab Rashan Card) help for registered workers: who the card is for, status checks and the official PESSI helpline 1105.",
    title: "Maryam Nawaz Ration Card (Rashan) 2026: Help & 1105",
    description:
      "Maryam Nawaz Ration Card (Punjab Rashan Card) guide: registered-worker eligibility, how to check status, lost-card help and PESSI helpline 1105.",
    h1: "Maryam Nawaz Ration Card — Punjab Rashan Card Help & Status",
    ctaLabel: "Open the official Punjab helplines list",
    ctaNote:
      "You are leaving MyBillPak for a Punjab government website; MyBillPak cannot issue a card or check your record for you.",
    hideCtaUrl: true,
    ogImage: "/og-welfare-support.png",
    lastUpdated: "2026-12-13",
    dateLabel: "Last updated",
    faqHeading: "Maryam Nawaz Ration Card questions workers ask",
    quickFacts: [
      { label: "Official name", value: "Maryam Nawaz Ration Card (Punjab Rashan Card)" },
      { label: "Card helpline", value: "1105 (PESSI — Maryam Nawaz Ration Card)" },
      { label: "PSER helpline", value: "0800-02345" },
      { label: "Registry portal", value: "pser.punjab.gov.pk" },
      { label: "SMS check", value: "No verified Rashan Card SMS code — see below" },
      { label: "Monthly amount", value: "Confirm the current amount on 1105" },
    ],
    intro: [
      "The Maryam Nawaz Ration Card — the card most workers call the Punjab Rashan Card — is monthly grocery support linked to registered workers in Punjab. The official Punjab Portal helplines list names it under PESSI, the Punjab Employees Social Security Institution, on helpline 1105. Many online guides mix it up with older ration schemes and publish SMS codes and amounts that official Punjab pages do not confirm. This guide separates the verified route — worker registration and the 1105 helpline — from claims you should not rely on.",
    ],
    sections: [
      { type: "heading", level: 2, text: "Using the Maryam Nawaz Ration Card once you have it" },
      {
        type: "paragraph",
        text: "Official Punjab reporting describes the programme as monthly financial assistance for registered workers, paid through the ration card. The Punjab Portal helpline list is the clearest official signpost for cardholders: it lists “PESSI — Maryam Nawaz Ration Card” on 1105, active. If a payment does not arrive, the card is declined, or your mobile number or CNIC details have changed, that helpline — not a shopkeeper, agent or social-media page — is the first place to ask what is recorded against your name.",
      },
      {
        type: "paragraph",
        text: "Keep the card and its PIN separate from each other, and never read a PIN or one-time code out to a caller. No official source we could verify publishes a shop list, a PIN-reset method or a balance-check code for this card, so follow the instructions given when the card was issued and confirm anything unclear on 1105 before handing the card to anyone.",
      },
      { type: "heading", level: 2, text: "Who the card is for" },
      {
        type: "paragraph",
        text: "Radio Pakistan, reporting Punjab government announcements, describes ration cards going to deserving families and registered workers, and its July 2026 report says more than 1.2 million registered workers had received assistance, with the programme approved again for the current fiscal year. That worker link is the key point: this is not a card anyone can simply download a form for. A worker whose employer has not registered them with social security should first ask the employer about that registration, because the card follows the worker record.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Amount and income limits: many websites quote a monthly amount, an income ceiling and a PMT score for this card. We could not verify those figures on an official Punjab scheme page on 13 December 2026, so this page does not present them as facts. Confirm the current amount and conditions on helpline 1105 or the official portal.",
      },
      { type: "heading", level: 2, text: "Household registry records and other Punjab relief" },
      {
        type: "paragraph",
        text: "PSER is the Punjab Socio-Economic Registry, run under the Punjab Social Protection Authority to improve targeting of provincial support. Its portal is pser.punjab.gov.pk. Punjab's own guidance for PSER-based relief has told citizens to register through that portal or visit a Union Council or municipal office for help, with 0800-02345 as the guidance helpline. Registering a household in PSER keeps its record available when Punjab targets relief; it is not, by itself, a Rashan Card application, and nobody should charge you for entering the record.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Open pser.punjab.gov.pk yourself — do not follow a forwarded “apply now” link.",
          "Register or update the household record with correct CNIC and mobile details.",
          "If you cannot register online, ask your Union Council office for help with the PSER record.",
          "For PSER record problems, call 0800-02345; for the ration card itself, call 1105.",
        ],
      },
      {
        type: "table",
        headers: ["Your situation", "Route that fits", "Where to ask"],
        rows: [
          ["Registered worker with a card problem", "PESSI ration-card record", "Helpline 1105"],
          ["Worker not registered with social security", "Ask your employer about PESSI registration", "Employer, then 1105"],
          ["Household not in the provincial registry", "PSER household registration", "pser.punjab.gov.pk or 0800-02345"],
          ["Family seeking federal cash support", "BISP Kafalat eligibility check", "8171 portal or SMS 8171"],
        ],
      },
      { type: "heading", level: 2, text: "Checking status — and the SMS codes to avoid" },
      {
        type: "paragraph",
        text: "There is no verified SMS status check for the current Punjab Rashan Card. The code 8123 that older pages still publish belonged to registration for the old Punjab Ehsaas Rashan Riayat programme in 2022; no official source says it checks today's card, so do not send your CNIC to it expecting a Rashan Card answer. Likewise, 8070 is used with prefixes for farmers' services — PKC for the Kissan Card and PLC for the Livestock Card — not as a ration-card check. For card status, call 1105; for a PSER household record, use the PSER portal or 0800-02345.",
      },
      { type: "heading", level: 2, text: "Lost card, blocked card and wrong details" },
      {
        type: "list",
        items: [
          "Lost or stolen card: call 1105 promptly and ask for the card to be blocked and replaced; keep your CNIC ready for the call.",
          "Card declined or payment missing: note the date and place, then ask on 1105 whether the worker record, CNIC or mobile number is mismatched.",
          "Changed mobile number: ask 1105 how to update it — payment and card messages can only reach the number on record.",
          "Name or CNIC error: get the underlying worker or PSER record corrected through the official channel rather than paying someone to “fix” it.",
        ],
      },
      {
        type: "paragraph",
        text: "No official replacement fee or replacement timetable could be verified, so treat any demand for cash to reissue a card as a warning sign and report it through the helpline.",
      },
      { type: "heading", level: 2, text: "If this card does not fit your household" },
      {
        type: "richParagraph",
        segments: [
          { text: "A Punjab family that is not a registered-worker household may fit a different route: the federal " },
          { label: "BISP 8171 eligibility and payment check", href: "/institution/bisp-8171-eligibility/" },
          { text: ", " },
          { label: "Punjab Bait-ul-Maal crisis and medical help", href: "/institution/punjab-bait-ul-maal/" },
          { text: ", or " },
          { label: "Punjab Zakat assistance through the Local Zakat Committee", href: "/institution/punjab-zakat-assistance/" },
          { text: ". A household member with a certified disability may instead qualify for the " },
          { label: "Himmat Card Punjab disability payment", href: "/institution/himmat-card-punjab/" },
          { text: ". Each programme keeps its own record, so qualifying for one does not automatically add you to another." },
        ],
      },
      { type: "heading", level: 2, text: "Fraud warnings specific to this card" },
      {
        type: "list",
        items: [
          "Fake “Rashan Card registration” websites and forms: the verified routes are the worker record, PSER and the helplines above.",
          "Messages quoting 8123 for this card are repeating an old programme's code — do not act on them.",
          "Anyone asking for money, a PIN or an OTP to activate, unblock or increase the card is not acting for PESSI.",
          "Check the address before typing a CNIC anywhere: the registry portal is pser.punjab.gov.pk.",
        ],
      },
      { type: "heading", level: 2, text: "Roman Urdu mein mukhtasar rehnumai" },
      {
        type: "paragraph",
        text: "Ye card Punjab ke registered workers se jura hua hai, is liye sab se pehle apne employer se poochhein ke aap social security mein registered hain ya nahi. Ghar ka record PSER portal par durust rakhein, aur Union Council se bhi madad li ja sakti hai. Card gum ho jaye, payment na aaye ya number badal jaye to 1105 par call karein. Purana 8123 wala code is card ke liye nahi hai, aur kisi ko fees, PIN ya OTP hargiz na dein.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "More Punjab and federal support routes" },
      {
        type: "richParagraph",
        segments: [
          { text: "Browse the " },
          { label: "Punjab Portal hub of government services", href: "/punjab-portal/" },
          { text: " for other provincial services, or compare these welfare pages:" },
        ],
      },
      {
        type: "links",
        items: [
          { label: "Rehmat Card Punjab — widows and orphan children", href: "/institution/rehmat-card-punjab/" },
          { label: "PESSI social security card — worker registration", href: "/institution/pessi-social-security-card/" },
          { label: "BISP 8171 eligibility — federal Kafalat check", href: "/institution/bisp-8171-eligibility/" },
        ],
      },
    ],
    sources: [
      { label: "Punjab Portal helplines — PESSI Maryam Nawaz Ration Card 1105; PSER 0800-02345", href: "https://www.punjab.gov.pk/node/1890" },
      { label: "Punjab Socio-Economic Registry (PSER) portal", href: "https://pser.punjab.gov.pk" },
      { label: "Radio Pakistan — Ration Card Program approved, registered workers", href: "https://www.radio.gov.pk/27-07-2026/punjab-cm-approves-ration-card-program-for-current-fiscal-year" },
      { label: "Radio Pakistan — Ration Card Programme launch", href: "https://radio.gov.pk/29-04-2025/punjab-govt-launches-ration-card-program-worth-rs40b" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    helpline: "1105",
    faqs: [
      { q: "Is there an online form for the Punjab Rashan Card?", a: "No verified public application form was found. The card is linked to registered workers, while households keep their record in PSER at pser.punjab.gov.pk. Websites selling a form should not be trusted." },
      { q: "Which department is behind the card?", a: "The Punjab Portal lists the card helpline under PESSI, the Punjab Employees Social Security Institution, on 1105. PSER household records sit with the Punjab Social Protection Authority's registry." },
      { q: "How much money does the card give each month?", a: "We could not verify a current monthly amount on an official Punjab scheme page, so this guide does not quote one. Confirm the amount for your record on helpline 1105." },
      { q: "Can I check Rashan Card eligibility by SMS to 8123?", a: "No. The 8123 code belonged to the old Punjab Ehsaas Rashan Riayat registration in 2022. No official source says it checks the current card." },
      { q: "What about sending my CNIC to 8070?", a: "8070 is used with prefixes for farmers' services — PKC for Kissan Card and PLC for Livestock Card. It is not a verified ration-card check." },
      { q: "I am a worker but have no card. What should I do first?", a: "Ask your employer whether you are registered with social security (PESSI). If you are registered and still have no card, call 1105 with your CNIC details ready." },
      { q: "Does PSER registration guarantee a Rashan Card?", a: "No. PSER is Punjab's household registry for targeting support. Entering the record helps the province see your household, but it is not a card application or a guarantee." },
      { q: "My card is lost or blocked. Who do I contact?", a: "Call the ration-card helpline 1105 promptly, ask for blocking and replacement, and do not pay anyone cash for a duplicate." },
      { q: "Which helpline is for what?", a: "1105 is for the Maryam Nawaz Ration Card under PESSI. 0800-02345 covers PSER and related Chief Minister Complaint Center matters." },
      { q: "We are not a worker household. Where else can we look?", a: "Check federal BISP eligibility on the 8171 portal, and compare Punjab Bait-ul-Maal and Punjab Zakat assistance, which use separate records and conditions." },
    ],
    related: ["himmat-card-punjab", "punjab-bait-ul-maal", "punjab-zakat-assistance", "rehmat-card-punjab", "pessi-social-security-card"],
    keywords: "Maryam Nawaz Ration Card Punjab Rashan Card PESSI helpline 1105 status registered workers",
    evidence: "Verified 2026-12-13: Punjab Portal helplines (crawled official copy, punjab.gov.pk/node/1890) for 1105/0800-02345; PSER portal identity via crawled official copy (direct fetch failed); Radio Pakistan official reports 29-04-2025 and 27-07-2026 for registered-worker programme; 8123 removal and 8070 farmer prefixes per fact-verification.csv audit rows. Amount, income and PMT claims unverified and omitted.",
  },
  {
    slug: "psdf-free-courses",
    path: "/institution/psdf-free-courses/",
    portal: "punjab",
    name: "PSDF Free Courses — Punjab",
    shortName: "PSDF Free Courses",
    dept: "Punjab Skills Development Fund",
    category: "jobs",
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
      "PSDF courses are free skills training aimed at groups the job market often leaves behind, and each open programme has a distinct audience: Umeed serves persons with disabilities and transgender persons and ends with a PBTE certificate, Mein Digital takes rural women aged 18 to 40 with 14 or more years of education through a 6-month IT course, and SAGE trains people aged 18 to 45 with Matric or above for agriculture and green-environment work, with 20,000 trainees planned from 2026 to 2029. Matching yourself to the right programme first matters, because applying to one whose eligibility you do not meet wastes the attempt.",
      "The stipend is part of the design rather than a bonus: Rs 5,000 a month on most programmes, with Umeed adding Rs 3,500 for transport and Mein Digital paying through JazzCash, which is what makes attendance possible for trainees who would otherwise have to choose daily-wage work. Two programmes, Advance Tech and Tabeer, closed registration as of 19 November 2026, so only the programmes shown open on psdf.org.pk should be applied for, and the helpline 0800-HUNAR (48627) can confirm a programme's status. Learners wanting a formal diploma instead should compare TEVTA admissions, and PBTE is the board behind both diploma results and the Umeed certificate.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/USAID_Mission_Director_inaugurates_IT_Lab_at_LESCO_Training_Center_%2817053396221%29.jpg/960px-USAID_Mission_Director_inaugurates_IT_Lab_at_LESCO_Training_Center_%2817053396221%29.jpg",
      alt: "An IT lab inauguration at a training centre in Lahore",
      caption:
        "An IT lab at the LESCO Training Center, Lahore, illustrating digital-skills training of the kind PSDF programmes provide. Photo: USAID Pakistan, Wikimedia Commons, public domain.",
      width: 900,
      height: 598,
      variant: "inset",
      after: 1,
    },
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
    category: "jobs",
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
      "TEVTA is Punjab's main route into technical and vocational training, covering DAE diplomas as well as Matric, Middle and Primary based vocational courses, so it serves both students leaving school and adults adding a trade. The online form at portal.tevta.gop.pk/admission.aspx asks for category, shift, district, institute and course together, which means the real decision — which trade, at which institute, in which shift — should be made before sitting down to apply, not improvised on the form.",
      "Costs are fixed and published for 2026-27: DAE at Rs 17,490 a year, vocational courses of one to two years at Rs 6,732 a year, and 6-month vocational courses at Rs 2,206, with every fee paid by Bank of Punjab e-challan and no cash accepted anywhere in the process. After submitting, the same portal tracks the application, so the reference it gives should be kept until admission is confirmed. Students who need free training with a stipend instead should compare PSDF courses such as Umeed, Mein Digital and SAGE, while DAE students will later check their results through PBTE.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Mechanical_engineering_workshop_at_Arusha_Technical_College%2C_Tanzania.jpg/960px-Mechanical_engineering_workshop_at_Arusha_Technical_College%2C_Tanzania.jpg",
      alt: "Students working in a mechanical engineering workshop",
      caption:
        "Students in a mechanical engineering workshop, shown as an illustration of technical training — this photograph was taken at Arusha Technical College, Tanzania, not at a TEVTA institute. Photo: Hilda Raphael, Wikimedia Commons, CC0.",
      width: 900,
      height: 675,
      variant: "inset",
      after: 2,
    },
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
    evidence: `${EVIDENCE}, J18 TEVTA row`,
  },
  {
    slug: "pessi-social-security-card",
    path: "/institution/pessi-social-security-card/",
    portal: "punjab",
    name: "PESSI — Punjab Employees Social Security",
    shortName: "PESSI Social Security",
    dept: "Punjab Employees Social Security Institution",
    category: "health",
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
      "PESSI covers Punjab's registered workers — the people whose employers have enrolled them — with free medical care at Social Security hospitals and dispensaries and cash benefits that replace wages when work stops: sickness benefit at 75% of wages for up to 121 days a year, rising to 100% for up to 365 days for TB or cancer, injury benefit at 100% for up to 180 days, maternity benefit at 100% for 6 plus 6 weeks, and disablement and survivor pensions. For a worker's family, knowing these entitlements exist before an illness or injury is what makes them usable in time.",
      "The single most important fact is that a worker cannot register alone: the employer registers the worker and pays the 6% contribution, calculated on wages up to the Rs 40,000 monthly ceiling reported with the March 2026 gazette. So the practical steps are asking your employer for your social security number and confirming your record at a PESSI office with your CNIC, ideally while healthy rather than during a hospital visit. Anyone offering personal PESSI registration for a fee is not genuine. Related pages cover the Punjab Healthcare Commission for hospital registration and complaints, and the Punjab Food Authority for food complaints.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Faisalabad%2C_the_City_of_Textile.jpg/960px-Faisalabad%2C_the_City_of_Textile.jpg",
      alt: "Faisalabad, the textile city of Punjab",
      caption:
        "Faisalabad, Punjab's textile city \u2014 its registered factory workforce is the kind PESSI covers. Photo: Minhajian, Wikimedia Commons, public domain.",
      width: 900,
      height: 602,
      variant: "card",
      after: 1,
    },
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
    diagram: "eobi-card",
    evidence: `${EVIDENCE}, J19 PESSI row`,
  },
  {
    slug: "punjab-food-authority-complaint",
    diagram: "licence-food",
    path: "/institution/punjab-food-authority-complaint/",
    portal: "punjab",
    name: "Punjab Food Authority — Complaint & Licence Tracking",
    shortName: "Punjab Food Authority",
    dept: "Punjab Food Authority",
    category: "complaints",
    mode: "B",
    officialUrl: "https://pfa.gop.pk/for-consumer/report-a-complaint/",
    officialLabel: "pfa.gop.pk",
    isNew: true,
    blurb:
      "Report unsafe food to the Punjab Food Authority on helpline 1223 or WhatsApp, check a food business licence, and track what happens after your complaint.",
    title: "Punjab Food Authority Complaint 1223 | MyBillPak",
    description:
      "Report unsafe food to the Punjab Food Authority on helpline 1223 or WhatsApp, check a food business licence, and track what happens after your complaint.",
    h1: "Punjab Food Authority Complaint and Licence Tracking",
    ctaLabel: "Report a complaint on pfa.gop.pk",
    ctaNote:
      "You are leaving MyBillPak for the Punjab Food Authority's own complaint page. For an emergency, call the PFA helpline 1223 first.",
    hideCtaUrl: true,
    ogImage: "/og-portal-punjab.png",
    lastUpdated: "2026-12-13",
    dateLabel: "Last updated",
    faqHeading: "Punjab Food Authority complaint questions",
    quickFacts: [
      { label: "Authority", value: "Punjab Food Authority (PFA), Government of Punjab" },
      { label: "Helpline", value: "1223 (24/7, per PFA)" },
      { label: "WhatsApp complaints", value: "0333 1017300" },
      { label: "Complaint email", value: "pfa.complaints@pfa.gop.pk · Info: info@pfa.gop.pk" },
      { label: "Head office", value: "83-C, New Muslim Town near Naqsha Stop, Lahore · 0800-80500" },
      { label: "Licence tools", value: "apply, category calculator and licence tracking via cell.pfa.gop.pk (linked from pfa.gop.pk)" },
    ],
    intro: [
      "A cockroach in the karahi, milk that smells of chemicals, a bakery selling yesterday's cream rolls as fresh — in Punjab, the body that can actually walk into that kitchen is the Punjab Food Authority. PFA licenses food businesses across the province and inspects them, and its complaint system is built for consumers, not just officials. This page explains which of its channels fits which problem, what evidence makes an inspector's visit count, and how to check whether a food business is licensed at all.",
    ],
    sections: [
      { type: "heading", level: 2, text: "The five ways PFA itself tells you to complain" },
      {
        type: "paragraph",
        text: "PFA's own Report a Complaint page lists the routes plainly. The 24/7 helpline is 1223, for registering a complaint by phone at any hour. The official PFA app lets you lodge a concern from your phone. WhatsApp complaints go to 0333 1017300, which suits anything where photographs or a short video carry the story better than words. The authority also accepts grievances posted on its official social media accounts, and a written complaint through the Contact Us page on pfa.gop.pk. For email, the contact page separates the inboxes: pfa.complaints@pfa.gop.pk for complaints and info@pfa.gop.pk for general information. Use the complaint inbox for complaints; mail sent to the wrong address is mail that waits.",
      },
      { type: "heading", level: 2, text: "Choosing the channel that matches the emergency" },
      {
        type: "paragraph",
        text: "If people are actively ill after eating somewhere, medical help comes before paperwork, and the 1223 call comes immediately after, while the food, the premises and the staff on duty are still as they were. A helpline call also fits a hazard you can see right now — sewage near a food stall, a worker handling ready-to-eat food with an open wound. WhatsApp and the app fit the evidence-heavy cases: expired stock on shelves, a suspicious product label, a receipt showing what was sold and when. The website form and email fit the detailed, non-urgent complaint where you want your account in writing with dates attached. Social media is the weakest evidence channel of the five; use it to nudge, not as your only record.",
      },
      { type: "heading", level: 2, text: "Writing a complaint an inspector can act on" },
      {
        type: "paragraph",
        text: "Food safety teams act on specifics. Name the business exactly as its signboard reads, give the full address with a nearby landmark, and state the date and approximate time of what you saw or bought. Describe the problem in observable terms — what the food looked, smelled or tasted like, what the kitchen condition was — rather than conclusions about the owner's character. Attach the receipt if you have one, and photographs that show the product, its expiry marking and the premises in the same frame where possible. Leave a phone number you will actually answer; a team that cannot reach the complainant to confirm details may still inspect, but your follow-up information is often what turns a routine visit into a targeted one. Keep your own copy of everything you send, with the date you sent it.",
      },
      { type: "heading", level: 2, text: "Checking whether a food business is licensed" },
      {
        type: "paragraph",
        text: "PFA's homepage carries the business-facing tools together: apply for a licence, calculate your licence category, apply for food handler training and product registration, and track your licence, all leading into its licensing portal at cell.pfa.gop.pk. The licence-tracking route is the consumer's friend as much as the operator's: a business that claims to be licensed should be findable in the authority's own system, and one that cannot be found is worth a complaint in itself. Because the portal's pages did not render their fields when checked for this guide, follow the fields the tracking page presents and check the official portal for the latest position if a search returns nothing — a blank result can mean an unlicensed business, a differently spelled name, or a portal having a bad day, and only PFA can tell you which.",
      },
      { type: "heading", level: 2, text: "What happens after you complain" },
      {
        type: "paragraph",
        text: "A complaint enters PFA's enforcement machinery: food safety teams — each built around a Food Safety Officer, assistant officers and supporting staff, in the authority's own description — inspect premises, and the authority's public updates show daily enforcement activity across districts. What this page will not do is promise you a timeline or a penalty figure: inspection scheduling depends on risk and district workload, and fine amounts quoted on unofficial sites could not be confirmed against an official source for this guide, so check the official portal for the latest figure if a business quotes one at you. What you can do is follow up intelligently: quote your complaint details and date on 1223, or write to the complaints inbox, and if a district-level complaint stalls without explanation, escalate in writing to the head office at 83-C, New Muslim Town near Naqsha Stop, Lahore, or on 0800-80500.",
      },
      { type: "heading", level: 2, text: "For food businesses: the licence side of the same system" },
      {
        type: "paragraph",
        text: "Operators meet PFA from the other direction. The authority's published document list for a licence application is short — the applicant's image, front and back images of the CNIC, and an image of the business — and its category calculator on the licensing portal estimates which licence grade a business falls into before applying. Household milk testing is free of cost, per PFA's own FAQ, which is worth knowing before paying a private lab for a domestic sample. One more official detail businesses trip over: if self-registration generated multiple challans by mistake, PFA says you may apply to the department to have the falsely generated challans removed from the portal, rather than paying duplicates out of fear.",
      },
      { type: "heading", level: 2, text: "Fraud warnings around PFA's name" },
      {
        type: "paragraph",
        text: "PFA's homepage currently carries a warning, in Urdu, that an advertisement circulating online has no connection with the authority and is fake. That warning generalises: job offers, licence \"facilitation\" and inspection-settlement services sold through social media or messaging apps are not PFA services. The authority's channels are the ones on pfa.gop.pk — helpline 1223, the official app, the WhatsApp number above and the licensing portal. Anyone asking for money to a personal account to make an inspection go away, or to issue a licence without the portal process, is selling you a crime, not a shortcut. Verify the app developer is the Punjab Food Authority before installing anything calling itself PFA.",
      },
      { type: "heading", level: 2, text: "Punjab only: where other provinces go" },
      {
        type: "paragraph",
        text: "PFA's writ runs in Punjab. A complaint about a restaurant in Karachi, Peshawar or Quetta belongs to that province's food authority, and sending it to 1223 wastes the hours when evidence is freshest. The same boundary applies in reverse to packaged goods: a product manufactured elsewhere but sold in Punjab can still be complained about where you bought it, because the Punjab seller is within PFA's reach.",
      },
      { type: "heading", level: 2, text: "Roman Urdu mein mukhtasar rehnumai" },
      {
        type: "paragraph",
        text: "Punjab mein ghair mayari ya milawat shuda khana ki shikayat Punjab Food Authority ko ki jati hai. Fori shikayat ke liye 24 ghantay ki helpline 1223 par call karein, tasaveer ke sath shikayat WhatsApp number 0333 1017300 par bhejein, ya PFA ki official app aur website pfa.gop.pk istemal karein. Shikayat mein dukaan ka naam, mukammal pata, tareekh aur raseed ki tafseel zaroor likhein. Kisi ko inspection rukwane ya licence ke naam par paisay na dein.",
      },
    ],
    afterFaq: [
      { type: "heading", level: 2, text: "More Punjab complaint and citizen services" },
      {
        type: "richParagraph",
        segments: [
          { text: "Browse the " },
          { label: "Pakistan Citizen Portal", href: "/institution/pakistan-citizen-portal/" },
          { text: " for the full list of services, or compare these related guides:" },
        ],
      },
      {
        type: "links",
        items: [
          { label: "Punjab Healthcare Commission complaints", href: "/institution/punjab-healthcare-commission/" },
          { label: "Maryam Ki Dastak", href: "/institution/maryam-ki-dastak/" },
          { label: "Pakistan Citizen Portal", href: "/institution/pakistan-citizen-portal/" },
        ],
      },
    ],
    sources: [
      { label: "Punjab Food Authority — report a complaint", href: "https://pfa.gop.pk/for-consumer/report-a-complaint/" },
      { label: "Punjab Food Authority official website", href: "https://pfa.gop.pk/" },
      { label: "Punjab Food Authority contact page", href: "https://pfa.gop.pk/contact-us/" },
      { label: "PFA licensing portal (cell.pfa.gop.pk)", href: "https://cell.pfa.gop.pk/" },
    ],
    stepsEn: [],
    stepsUr: [],
    inputs: [],
    warnings: [],
    helpline: "1223",
    faqs: [
      { q: "What is the Punjab Food Authority helpline number?", a: "1223, which PFA describes as a 24/7 helpline for registering complaints." },
      { q: "How do I complain to PFA on WhatsApp?", a: "Send your complaint, ideally with photos and the receipt, to 0333 1017300, the WhatsApp number on PFA's complaint page." },
      { q: "Can I complain by email?", a: "Yes — pfa.complaints@pfa.gop.pk is the complaints inbox; info@pfa.gop.pk is for general information." },
      { q: "What evidence should I attach to a food complaint?", a: "The business name and full address, date and time, a description of what you observed, photographs of the product and premises, and the receipt if you have one." },
      { q: "How do I check if a restaurant is licensed by PFA?", a: "Use the licence-tracking tool on PFA's licensing portal, cell.pfa.gop.pk, linked from the pfa.gop.pk homepage. If nothing is found, confirm with PFA on 1223 before concluding." },
      { q: "What documents does a food business need for a PFA licence?", a: "Per PFA: the applicant's image, front and back images of the CNIC, and an image of the business." },
      { q: "Is milk testing free for households?", a: "Yes. PFA's FAQ states testing of milk samples for household or domestic use is free of cost." },
      { q: "I generated duplicate licence challans by mistake. Must I pay both?", a: "No — PFA says you may apply to the department to remove falsely generated challans from the portal." },
      { q: "Someone offered to settle my PFA inspection for cash. Is that genuine?", a: "No. PFA warns that circulating advertisements in its name are fake; use only the channels on pfa.gop.pk and never pay a personal account." },
      { q: "Where is PFA's head office?", a: "83-C, New Muslim Town near Naqsha Stop, Lahore, telephone 0800-80500, per the authority's contact page." },
      { q: "Does PFA cover complaints outside Punjab?", a: "No. Food safety is provincial; complaints in Sindh, KP or Balochistan belong to those provinces' food authorities." },
    ],
    related: ["punjab-healthcare-commission", "maryam-ki-dastak", "e-khidmat-domicile"],
    keywords: "Punjab Food Authority complaint 1223 licence tracking PFA",
    evidence: `${EVIDENCE}, J20 Punjab Food Authority row | Content pack + facts 2026-12-13: mybill-batch-2026-12-13/content/punjab-food-authority-complaint.md, facts/punjab-food-authority-complaint.facts.md (check-portal items worded as such; Last updated, not Last verified).`,
  },
  {
    slug: "punjab-healthcare-commission",
    path: "/institution/punjab-healthcare-commission/",
    portal: "punjab",
    name: "Punjab Healthcare Commission — Registration & Complaints",
    shortName: "Punjab Healthcare Commission",
    dept: "Punjab Healthcare Commission",
    category: "health",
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
      "The Punjab Healthcare Commission exists so patients can check before they trust: hospitals, clinics and laboratories in Punjab are registered and regulated by it, and anyone can verify a facility's Registration Status on phc.org.pk using its registration number or the owner's CNIC, browse the provisional licensees list by name, or find one of the 1,333 registered labs listed by district. Checking registration before planned treatment or a major test is the simplest protection the system offers.",
      "Where care goes wrong, the complaints portal at os.phc.org.pk takes patient complaints, but two conditions shape every case: the complaint must be filed within 60 days of learning the facts, and a notarised affidavit is required, so gathering records and dates early genuinely matters. Patients should also understand the outcome the Commission can deliver — it can fine a facility up to Rs 500,000 and act on its licence, but it does not pay compensation to the patient. Filing is free, and the helpline is 0800-00742. For unsafe food the Punjab Food Authority is the right door, and registered workers' treatment falls under PESSI.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Fatima_Jinah_Medical_College_-_Sir_Ganga_Ram_Hospital.jpg/960px-Fatima_Jinah_Medical_College_-_Sir_Ganga_Ram_Hospital.jpg",
      alt: "Sir Ganga Ram Hospital and Fatima Jinnah Medical College, Lahore",
      caption:
        "Sir Ganga Ram Hospital with Fatima Jinnah Medical College in Lahore, illustrating the hospitals the Commission registers and regulates. Photo: Tahir mq, Wikimedia Commons, CC BY-SA 4.0.",
      width: 900,
      height: 506,
      variant: "inset",
      after: 1,
    },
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
      "e-PRA is for Punjab service providers who must charge and deposit Sales Tax on Services at 16%: restaurants, salons, workshops, consultants and other service businesses register for a PSTRN on e.pra.punjab.gov.pk, file a monthly return, generate a PSID and pay through a bank, 1Bill or ATM. Registration comes first in the sequence — without a PSTRN there is no return to file — so a new business should complete it before its first taxable month ends rather than at the filing deadline.",
      "The monthly rhythm is fixed and unforgiving: payment is due by the 15th and the return by the 18th, so the two dates should sit in the business calendar as a pair, with the PSID generated in time to pay through official channels only. The PRA app's QR verification of e-invoices helps customers and businesses confirm an invoice is genuine, and the helpline 042-99205476-77 and complaints@pra.punjab.gov.pk handle problems the portal cannot. Tax should never be paid through a forwarded link or an agent's personal account. Related Punjab payment and document services include ePay Punjab and e-Stamping.",
    ],
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Near_Hafeez_Centre%2C_Gulberg%2C_Lahore_-_panoramio.jpg/960px-Near_Hafeez_Centre%2C_Gulberg%2C_Lahore_-_panoramio.jpg",
      alt: "Near Hafeez Centre in Gulberg, Lahore",
      caption:
        "Gulberg, Lahore, near Hafeez Centre \u2014 a centre of the service businesses that file Punjab Sales Tax on Services through e-PRA. Photo: Sunni Person, Wikimedia Commons, CC BY-SA 3.0.",
      width: 900,
      height: 675,
      variant: "wide",
      after: 2,
    },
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
    diagram: "tax-pra",
    evidence: `${EVIDENCE}, J22 PRA e-PRA row`,
  },
];
