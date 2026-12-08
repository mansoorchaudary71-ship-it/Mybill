/**
 * Informational utility pages (Wave 2C).
 *
 * 25 pages, all kind 'info', lookup 'informational'. None of these pages
 * fetches a bill: MyBillPak's live lookup covers the 11 PITC electricity
 * companies only. Each page explains what ID the provider asks for, links
 * to that provider's OFFICIAL portal (where the bill is actually checked),
 * lists verified helplines, and answers page-specific FAQs. The 24
 * registry providers (everything except AJK) carry a Mode B handoff
 * block: a validated ID input, a save toggle, and a button that copies
 * the ID and opens the verified official portal.
 *
 * The 4 vehicle/challan pages (Dec 2026) follow the same pattern, with
 * the same tabs — the only differences are the first tab's label
 * ("Check Challan" / "Check Record"), no "bill" in the headings, a
 * WhatsApp page-share row, and an Urdu step list in the Find your ID
 * tab. Their portals are captcha/session-gated, so they are handoffs,
 * not live lookups — the same as every other non-PITC page.
 *
 * Verification rule applied throughout: every ID format, portal URL,
 * helpline and tariff figure below was checked against a citable source
 * (web search, Dec 2026). Anything that could not be verified was left
 * out in general terms instead of guessed — see the per-page notes.
 *
 * Rendering: each record points at the shared `InfoPage` component
 * (src/components/InfoPage.tsx). Records with a Mode B handoff block
 * render as three tabs — Check Bill (the handoff form), Find your ID
 * (the condensed `findId` lines) and FAQs — with the record's article
 * content (any blocks other than `handoff` and `links`) and the
 * related-links row below the tabs. Records without a handoff (AJK)
 * render the classic content + FAQ layout. No App.tsx change was needed.
 */

import { type ContentBlock, type RouteRecord } from "../../router/routes";
import { SITE_URL } from "../../router/router";
import { InfoPage } from "../../components/InfoPage";


interface InfoSpec {
  path: string;
  /** Short page label, used for the breadcrumb and the BreadcrumbList. */
  label: string;
  title: string;
  description: string;
  hubLabel: string;
  hubHref: string;
  siblings: Array<{ label: string; href: string }>;
  content: ContentBlock[];
  /**
   * Condensed "where to find your ID" lines for the Find your ID tab
   * (handoff pages only): location + format, trimmed from the record's
   * own "What you need" paragraph — no new facts.
   */
  findId?: ContentBlock[];
  /** True only for pages that still show Urdu text (AJK). */
  usesUrdu?: boolean;
  faq: Array<{ q: string; a: string }>;
  /**
   * Optional HowTo schema: steps must match a visible ordered list on
   * the page (the article's "How to check … in 3 steps" list).
   */
  howTo?: { name: string; steps: string[] };
}

function infoRoute(spec: InfoSpec): RouteRecord {
  return {
    path: spec.path,
    title: spec.title,
    description: spec.description,
    canonical: `${SITE_URL}${spec.path}`,
    ogTitle: spec.title,
    ogDescription: spec.description,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: spec.hubLabel,
            item: `${SITE_URL}${spec.hubHref}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: spec.label,
            item: `${SITE_URL}${spec.path}`,
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: `${spec.label} — MyBillPak`,
        url: `${SITE_URL}${spec.path}`,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "PKR" },
      },
      ...(spec.howTo
        ? [
            {
              "@context": "https://schema.org",
              "@type": "HowTo",
              name: spec.howTo.name,
              step: spec.howTo.steps.map((text, i) => ({
                "@type": "HowToStep",
                position: i + 1,
                text,
              })),
            },
          ]
        : []),
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: spec.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
    kind: "info",
    component: InfoPage,
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: spec.hubLabel, href: spec.hubHref },
      { label: spec.label },
    ],
    siblings: spec.siblings,
    content: spec.content,
    findId: spec.findId,
    faq: spec.faq,
    lookup: "informational",
    /** Only pages that still show Urdu text (AJK, the 4 vehicle/challan
        pages) load the font. */
    usesUrdu: spec.usesUrdu,
  };
}

/* ------------------------------------------------------------------ */
/* Pillar groups (siblings + hub links)                                */
/* ------------------------------------------------------------------ */

const ELECTRICITY_SIBLINGS = [
  { label: "AJK Electricity Bill", href: "/ajk-electricity-bill/" },
  { label: "K-Electric Bill", href: "/k-electric-bill/" },
];

const GAS_SIBLINGS = [
  { label: "SNGPL Bill", href: "/sngpl-bill/" },
  { label: "SSGC Bill", href: "/ssgc-bill/" },
];

const WATER_SIBLINGS = [
  { label: "WASA Lahore Bill", href: "/wasa-lahore-bill/" },
  { label: "WASA Rawalpindi Bill", href: "/wasa-rawalpindi-bill/" },
  { label: "WASA Faisalabad Bill", href: "/wasa-faisalabad-bill/" },
  { label: "WASA Multan Bill", href: "/wasa-multan-bill/" },
  { label: "WASA Gujranwala Bill", href: "/wasa-gujranwala-bill/" },
  { label: "KWSC Karachi Bill", href: "/kwsc-karachi-bill/" },
  { label: "Suthra Punjab Bill", href: "/suthra-punjab-bill/" },
];

const INTERNET_SIBLINGS = [
  { label: "PTCL Bill", href: "/ptcl-bill/" },
  { label: "Nayatel Bill", href: "/nayatel-bill/" },
  { label: "StormFiber Bill", href: "/stormfiber-bill/" },
  { label: "Transworld Bill", href: "/transworld-bill/" },
  { label: "WorldCall Bill", href: "/worldcall-bill/" },
  { label: "Wi-Tribe Bill", href: "/wi-tribe-bill/" },
];

const CELLULAR_SIBLINGS = [
  { label: "Jazz Bill", href: "/jazz-bill/" },
  { label: "Zong Bill", href: "/zong-bill/" },
  { label: "Telenor Bill", href: "/telenor-bill/" },
  { label: "Ufone Bill", href: "/ufone-bill/" },
];

const CHALLAN_SIBLINGS = [
  { label: "Punjab e-Challan", href: "/punjab-e-challan/" },
  { label: "Islamabad e-Challan", href: "/islamabad-e-challan/" },
];

const VEHICLE_SIBLINGS = [
  { label: "Punjab Vehicle Verification", href: "/punjab-vehicle-verification/" },
  { label: "Sindh Vehicle Verification", href: "/sindh-vehicle-verification/" },
];

export const routes: RouteRecord[] = [
  /* ---------------------------------------------------------------- */
  /* AJK electricity bill                                              */
  /* ID: 18-digit reference number (current PITC form) or 10-digit      */
  /* Customer ID. Older bills may show a 14-digit reference number.    */
  /* Portal: bill.pitc.com.pk/ajkbill. Helpline 1912 (single source).   */
  /* ---------------------------------------------------------------- */
  infoRoute({
    path: "/ajk-electricity-bill/",
    label: "AJK Electricity Bill",
    title: "AJK Electricity Bill Check Online 2026 | MyBillPak",
    description:
      "How to check your AJK electricity bill online in 2026: the 18-digit reference number, the official PITC AJK portal, helpline 1912, and how to pay it.",
    hubLabel: "Electricity Bills",
    hubHref: "/electricity-bills/",
    siblings: ELECTRICITY_SIBLINGS,
    usesUrdu: true,
    howTo: {
      name: "How to check your AJK bill on the official portal",
      steps: [
        "Open the official PITC AJK bill page (link below).",
        "Enter your 18-digit reference number, or your 10-digit Customer ID.",
        "Type the security code shown on the page, exactly as it appears.",
        "Your current bill opens on screen, with the billing month, units, amount payable and due date. Use your browser's print option to save it as a PDF.",
      ],
    },
    content: [
      {
        type: "paragraph",
        text: "This page explains how to check an AJK electricity bill online on the official PITC AJK portal. You need the 18-digit reference number, or the 10-digit Customer ID, from any old bill, plus the security code shown on the portal. MyBillPak does not fetch AJK bills — the check happens on PITC’s own page, linked below, free and without sign-up.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBillPak does not fetch AJK bills. The electricity lookup on this site covers the 11 PITC electricity companies (LESCO, IESCO, GEPCO and the rest) only. AJK bills run on PITC's separate AJK page — check yours on the official link below.",
      },
      { type: "heading", level: 2, text: "What you need: your reference number" },
      {
        type: "paragraph",
        text: "The Azad Jammu and Kashmir Electricity Department (AJKED) prints a reference number in the top section of every bill, labelled Reference No. The current PITC AJK bill page asks for all 18 digits, or the 10-digit Customer ID instead. Type the digits exactly as printed, with no spaces or dashes — the number belongs to the connection, not the month, so an old bill works. Some older bills show a 14-digit reference number; enter whatever your bill prints.",
      },
      {
        type: "table",
        headers: ["What you need", "Details"],
        rows: [
          ["Reference number", "18 digits on current bills (older bills may show 14)"],
          ["Or Customer ID", "10 digits, printed on the same bill"],
          ["Where to find it", "Top section of any old AJK bill, labelled Reference No"],
          ["Sign-up or fee", "None — checking is free"],
        ],
      },
      { type: "heading", level: 2, text: "How to check your AJK bill on the official portal" },
      {
        type: "list",
        ordered: true,
        items: [
          "Open the official PITC AJK bill page (link below).",
          "Enter your 18-digit reference number, or your 10-digit Customer ID.",
          "Type the security code shown on the page, exactly as it appears.",
          "Your current bill opens on screen, with the billing month, units, amount payable and due date. Use your browser's print option to save it as a PDF.",
        ],
      },
      {
        type: "cta",
        title: "Check your bill on the official AJK portal",
        text: "These bills are checked there, not on MyBillPakPak — PITC's AJK page is the system AJKED prints its bills from.",
        label: "Open the official AJK bill portal",
        href: "https://bill.pitc.com.pk/ajkbill",
      },
            { type: "heading", level: 2, text: "بل چیک کرنے کا طریقہ", lang: "ur" },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "اپنا پرانا AJK بل نکالیں اور اوپر والے حصے میں Reference No. دیکھیں — موجودہ بل پر 18 ہندسوں کا نمبر ہوتا ہے، پرانے بل پر 14 ہندسے بھی ہو سکتے ہیں۔",
          "آفیشل PITC AJK صفحہ کھولیں (لنک نیچے دیا گیا ہے)۔",
          "18 ہندسوں کا ریفرنس نمبر لکھیں، یا 10 ہندسوں کا Customer ID — بغیر اسپیس یا ڈیش کے۔",
          "صفحے پر نظر آنے والا سیکیورٹی کوڈ ویسا ہی ٹائپ کریں جیسا نظر آ رہا ہے۔",
          "آپ کا بل اسکرین پر کھل جائے گا — بلنگ کا مہینہ، یونٹ، رقم اور آخری تاریخ چیک کریں، اور براؤزر کے پرنٹ آپشن سے PDF محفوظ کر لیں۔",
        ],
      },
      { type: "heading", level: 2, text: "Save or print your bill as a PDF" },
      {
        type: "paragraph",
        text: "Once the bill opens on the official portal, save a copy for your records. On a computer, press Ctrl+P (Windows) or Cmd+P (Mac) and choose Save as PDF as the printer. On a phone in Chrome, tap the three-dot menu, then Share, then Print, and choose Save as PDF. In Safari, tap Share, then Print, then share the preview to save it as a PDF.",
      },
      { type: "heading", level: 2, text: "Official portal and helpline" },
      {
        type: "table",
        headers: ["Where to go", "Details"],
        rows: [
          ["Official AJK bill portal", "bill.pitc.com.pk/ajkbill"],
          ["Helpline", "1912 — AJK Electricity Department"],
        ],
      },
{ type: "heading", level: 2, text: "Helpline and help" },
      {
        type: "paragraph",
        text: "For a wrong amount, a missing bill or a number you cannot find, call the AJK Electricity Department helpline on 1912, or visit your local sub-division office with an old bill. A new or recently changed connection can take one billing cycle before its first bill appears online.",
      },
      { type: "heading", level: 2, text: "How to pay an AJK bill" },
      {
        type: "paragraph",
        text: "Once you have the bill, pay it through Easypaisa or JazzCash (under electricity bills, then AJK, with your reference number), through your bank's mobile app, or at a bank counter with the printed duplicate. Always check the billing month on the bill before paying — until your new bill is issued, the portal shows last month's bill.",
      },
            { type: "heading", level: 2, text: "Related bill checks and tools" },
      {
        type: "links",
        items: [
          { label: "K-Electric Bill", href: "/k-electric-bill/" },
          { label: "LESCO Bill", href: "/lesco-bill/" },
          { label: "IESCO Bill", href: "/iesco-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
        ],
      },
{
        type: "cta",
        title: "More electricity bills",
        text: "MyBillPak checks duplicate bills for the 11 PITC electricity companies, and explains the ones it does not cover.",
        label: "See all electricity bills",
        href: "/electricity-bills/",
      },
    ],
    faq: [
      {
        q: "Where is the reference number on an AJK bill?",
        a: "In the top section of every AJK bill, labelled Reference No. Current bills print an 18-digit number; older bills may show 14 digits. Enter the number exactly as printed, with no spaces or dashes.",
      },
      {
        q: "Can I check my AJK bill with my CNIC?",
        a: "No. The PITC billing system returns AJK bills by reference number or Customer ID only. A name or CNIC alone is not enough to find a bill.",
      },
      {
        q: "Can I check an AJK bill on MyBillPak?",
        a: "No. MyBillPak's live lookup covers the 11 PITC electricity companies (DISCOs) only, and AJKED is a separate government department, not a DISCO. Use the official PITC AJK page linked above.",
      },
      {
        q: "How do I pay my AJK electricity bill?",
        a: "Pay through Easypaisa or JazzCash under electricity bills and then AJK, through your bank's mobile app, or at a bank counter with the printed duplicate bill. The duplicate carries the same barcode and amounts as the paper bill.",
      },
      {
        q: "Why does the portal still show last month's bill?",
        a: "Your new bill appears only after your batch is processed. Until then the lookup shows the previous month. Try again in a few days, and check the billing month on the bill before paying.",
      },
      {
        q: "Who do I call if my AJK bill is wrong or never arrived?",
        a: "Call the AJK Electricity Department helpline on 1912, or visit your local sub-division office with an old bill and your Customer ID.",
      },
    ],
  }),

  /* ---------------------------------------------------------------- */
  /* K-Electric bill                                                   */
  /* ID: 13-digit Account No. (top right of bill); 8-digit Consumer    */
  /* No. also printed. Portal: ke.com.pk, Bills & e-Payments.          */
  /* Helplines: 118, 99000; WhatsApp 0348-0000118; SMS 8119.           */
  /* ---------------------------------------------------------------- */
  infoRoute({
    path: "/k-electric-bill/",
    label: "K-Electric Bill",
    title: "K-Electric Bill Check Online 2026 | MyBillPak",
    description:
      "How to check your K-Electric bill online with the 13-digit account number: the official ke.com.pk portal, WhatsApp and SMS options, and helplines.",
    hubLabel: "Electricity Bills",
    hubHref: "/electricity-bills/",
    siblings: ELECTRICITY_SIBLINGS,
    content: [
      {
        type: "handoff",
        provider: "ke",
      },
      {
        type: "links",
        items: [
          { label: "AJK Electricity Bill", href: "/ajk-electricity-bill/" },
          { label: "LESCO Bill", href: "/lesco-bill/" },
          { label: "IESCO Bill", href: "/iesco-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
        ],
      },
    ],
    findId: [
      {
        type: "paragraph",
        text: "Every K-Electric bill prints a 13-digit account number at the top right — the single number KE asks for online, in its app, on WhatsApp and by SMS. An 8-digit consumer number is printed near it, but that one is mainly for manual complaints and new-connection applications, not for the online check. The account number never changes from month to month, so keep a photo of an old bill on your phone.",
      },
    ],
    faq: [
      {
        q: "Where is the 13-digit account number on a K-Electric bill?",
        a: "At the top right of every KE bill. It is 13 digits long and never changes from month to month. The 8-digit consumer number printed near it is for complaints and new connections, not for the online check.",
      },
      {
        q: "Can I check a K-Electric bill on MyBillPak?",
        a: "No. K-Electric runs its own billing system, separate from the PITC system MyBillPak's checker uses for the 11 DISCOs. Check your bill on ke.com.pk, in the KE Live app, or on WhatsApp.",
      },
      {
        q: "How do I get a K-Electric duplicate bill on WhatsApp?",
        a: "Save 0348-0000118 in your contacts, send Hi on WhatsApp, and follow the automated menu to the duplicate bill option. A PDF or image copy of your latest bill arrives in the chat.",
      },
      {
        q: "How do I get my K-Electric bill by SMS?",
        a: "Text REG followed by your 13-digit account number to 8119 to register your number once. After that, text BILL to 8119 and the latest bill details come back by reply.",
      },
      {
        q: "My account number is correct but the bill will not open. What now?",
        a: "Check each digit against a recent paper bill, and make sure you typed the 13-digit account number, not the 8-digit consumer number. If it still fails, call 118 or 99000, or visit a KE customer experience centre.",
      },
      {
        q: "How do I pay my K-Electric bill?",
        a: "Pay in the KE Live app or on ke.com.pk by card or bank account, or through your bank app or mobile wallet using your 13-digit account number.",
      },
    ],
  }),

  /* ---------------------------------------------------------------- */
  /* SNGPL bill                                                        */
  /* ID: 11-digit Consumer No. Portal: sngpl.com.pk, Customer          */
  /* Services → Get Your Gas Bill. Helpline 1199. Gas safety included. */
  /* ---------------------------------------------------------------- */
  infoRoute({
    path: "/sngpl-bill/",
    label: "SNGPL Bill",
    title: "SNGPL Gas Bill Check Online 2026 | MyBillPak",
    description:
      "How to check your SNGPL gas bill online with the 11-digit consumer number on sngpl.com.pk, plus helpline 1199, the OGRA tariff and gas safety advice.",
    hubLabel: "Gas Bills",
    hubHref: "/gas-bills/",
    siblings: GAS_SIBLINGS,
    content: [
      {
        type: "handoff",
        provider: "sngpl",
      },
      {
        type: "links",
        items: [
          { label: "SSGC Bill", href: "/ssgc-bill/" },
          { label: "SNGPL gas tariff rates — full guide", href: "/guides/sngpl-gas-tariff-rates/" },
          { label: "AJK Electricity Bill", href: "/ajk-electricity-bill/" },
          { label: "K-Electric Bill", href: "/k-electric-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
        ],
      },
    ],
    findId: [
      {
        type: "paragraph",
        text: "SNGPL's bill form asks for exactly 11 digits — the consumer number printed in the top part of every bill, near your name and address. Some bills label it Account ID or Consumer No. If you are typing 14 digits, that is an electricity reference number, and it will not work here.",
      },
    ],
    faq: [
      {
        q: "Where is the 11-digit consumer number on an SNGPL bill?",
        a: "In the top part of every bill, near your name and address. It is 11 digits long, and some bills label it Account ID or Consumer No. It stays the same month after month.",
      },
      {
        q: "Why does the SNGPL form reject my number?",
        a: "The form accepts exactly 11 digits, no more and no less. A 14-digit electricity reference number will not work, and neither will a meter number. Copy the consumer number from an old bill, digits only.",
      },
      {
        q: "Can I check an SNGPL bill on MyBillPak?",
        a: "No. Gas bills are not on the PITC electricity system that MyBillPak's checker uses. Check your bill on sngpl.com.pk under Get Your Gas Bill, or in the SNGPL ConnectOn app.",
      },
      {
        q: "What do I do if I smell gas at home?",
        a: "Do not switch any light or appliance on or off, do not light a match, and do not use your phone inside. Turn the stove off, open the windows and doors, leave the house, and call 1199 from outside.",
      },
      {
        q: "What is the captcha on the SNGPL bill form for?",
        a: "The form asks for the consumer number plus the characters shown in a captcha image, to stop automated misuse. If the image is hard to read, press the refresh button beside it for a new one.",
      },
      {
        q: "How do I pay my SNGPL bill?",
        a: "Through internet or mobile banking, the SNGPL ConnectOn app, Easypaisa, JazzCash or another wallet, at an ATM or NADRA kiosk, at any scheduled bank, or at a post office. The printed duplicate bill is accepted at bank counters.",
      },
    ],
  }),

  /* ---------------------------------------------------------------- */
  /* SSGC bill                                                         */
  /* ID: 10-digit Customer No. Portal: viewbill.ssgc.com.pk.           */
  /* Helplines: 1199, 021-99021000. Gas safety + fixed charges.        */
  /* ---------------------------------------------------------------- */
  infoRoute({
    path: "/ssgc-bill/",
    label: "SSGC Bill",
    title: "SSGC Gas Bill Check Online 2026 | MyBillPak",
    description:
      "How to check your SSGC gas bill online in 2026 with the 10-digit customer number at viewbill.ssgc.com.pk, plus helpline 1199 and gas safety advice.",
    hubLabel: "Gas Bills",
    hubHref: "/gas-bills/",
    siblings: GAS_SIBLINGS,
    content: [
      {
        type: "handoff",
        provider: "ssgc",
      },
      {
        type: "links",
        items: [
          { label: "SNGPL Bill", href: "/sngpl-bill/" },
          { label: "AJK Electricity Bill", href: "/ajk-electricity-bill/" },
          { label: "K-Electric Bill", href: "/k-electric-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
        ],
      },
    ],
    findId: [
      {
        type: "paragraph",
        text: "SSGC's bill page asks for only one thing: the 10-digit customer number printed in the top section of any old bill, above the billing period. Do not use the meter serial number — the portal rejects it.",
      },
    ],
    faq: [
      {
        q: "Where is the 10-digit customer number on an SSGC bill?",
        a: "In the top section of any old bill, above the billing period, near your name and address. It is ten digits with no letters, and it does not change month to month.",
      },
      {
        q: "Can I check an SSGC bill on MyBillPak?",
        a: "No. Gas bills are not on the PITC electricity system that MyBillPak's checker uses. Check your bill at viewbill.ssgc.com.pk with your 10-digit customer number.",
      },
      {
        q: "What does the SSGC bill open as?",
        a: "A PDF you can view, download or print. A printed duplicate works exactly like the original and is accepted for payment at any bank or franchise.",
      },
      {
        q: "What are the fixed charges on an SSGC bill?",
        a: "Under the OGRA notification effective 1 July 2025: Rs 600 a month for protected consumers, Rs 1,500 for non-protected consumers up to 1.5 hm3 and Rs 3,000 above that, plus Rs 40 meter rent. Per-unit slab rates change by OGRA notification — confirm them on your bill.",
      },
      {
        q: "What do I do if I smell gas at home?",
        a: "Do not switch any light or appliance on or off, do not light a match, and do not use your phone inside. Open the windows and doors, leave the house, and call 1199 from outside.",
      },
      {
        q: "I have lost all my old SSGC bills. How do I get my customer number?",
        a: "Call 1199 or 021-99021000 with your CNIC and the exact address of the connection, or visit a Customer Facilitation Centre with your original CNIC. The number is also on your meter card and your original connection contract.",
      },
    ],
  }),

  /* ---------------------------------------------------------------- */
  /* WASA Lahore bill                                                  */
  /* ID: 8-digit account number. Portal: cms.wasalhr.pk/           */
  /* DuplicateBill/searchBill (wasa.punjab.gov.pk shows a           */
  /* maintenance page). Helpline 1334; WhatsApp 0334-1334470. No    */
  /* tariff figures published — omitted.                            */
  /* ---------------------------------------------------------------- */
  infoRoute({
    path: "/wasa-lahore-bill/",
    label: "WASA Lahore Bill",
    title: "WASA Lahore Water Bill Check Online 2026 | MyBillPak",
    description:
      "How to check your WASA Lahore water bill online in 2026 with the 8-digit account number, plus helpline 1334 and payment options.",
    hubLabel: "Water Bills",
    hubHref: "/water-bills/",
    siblings: WATER_SIBLINGS,
    content: [
      {
        type: "handoff",
        provider: "wasa-lahore",
      },
      {
        type: "links",
        items: [
          { label: "WASA Rawalpindi Bill", href: "/wasa-rawalpindi-bill/" },
          { label: "WASA Faisalabad Bill", href: "/wasa-faisalabad-bill/" },
          { label: "WASA Multan Bill", href: "/wasa-multan-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
        ],
      },
    ],
    findId: [
      {
        type: "paragraph",
        text: "You only need the 8-digit account number printed at the top of any old bill. Keep one old bill — the site cannot find a bill by CNIC, name or address.",
      },
    ],
    faq: [
      {
        q: "Where is the 8-digit account number on a WASA Lahore bill?",
        a: "At the top of any old bill. It is the only number the duplicate-bill search asks for, and it stays the same month after month.",
      },
      {
        q: "What if wasa.punjab.gov.pk is under maintenance?",
        a: "The site goes down for maintenance from time to time. Send your account number on WASA Lahore's WhatsApp at 0334-1334470, call 1334 for the amount due, or pay with the Raast QR code printed on your last bill.",
      },
      {
        q: "Can I check a WASA Lahore bill on MyBillPak?",
        a: "No. MyBillPak's live lookup covers the 11 PITC electricity companies only, and each WASA keeps its own billing records. Check your bill on the WASA Lahore bill search at cms.wasalhr.pk/DuplicateBill/searchBill.",
      },
      {
        q: "Can I search for my WASA bill by CNIC or name?",
        a: "No. The portals only work with the bill number printed on an old bill. Keep one old bill, or find the number on a payment receipt or in your bank app's saved billers.",
      },
      {
        q: "How do I pay my WASA Lahore bill?",
        a: "Through the ePay Punjab app, JazzCash or Easypaisa, your bank app through 1Bill, or at a bank counter. You can also scan the Raast QR code printed on the bill in your bank or wallet app.",
      },
      {
        q: "What happens if my WASA bill is more than a month overdue?",
        a: "Since June 2026, WASA has sent FIR warnings with bills that are more than a month overdue. If the amount looks wrong, call 1334 before paying and ask for a bill correction, with your last few bills and receipts ready.",
      },
    ],
  }),

  /* ---------------------------------------------------------------- */
  /* WASA Rawalpindi bill                                              */
  /* ID: consumer code (C-Code) — one letter + digits, up to 10 chars, */
  /* e.g. A123456789. Portal: wasarwp.gop.pk. Helpline 1334;           */
  /* WhatsApp 0334-1334480.                                            */
  /* ---------------------------------------------------------------- */
  infoRoute({
    path: "/wasa-rawalpindi-bill/",
    label: "WASA Rawalpindi Bill",
    title: "WASA Rawalpindi Water Bill Check Online 2026 | MyBillPak",
    description:
      "How to check your WASA Rawalpindi water bill online in 2026 with your consumer code (C-Code) on wasarwp.gop.pk, plus helpline 1334 and payment options.",
    hubLabel: "Water Bills",
    hubHref: "/water-bills/",
    siblings: WATER_SIBLINGS,
    content: [
      {
        type: "handoff",
        provider: "wasa-rwp",
      },
      {
        type: "links",
        items: [
          { label: "WASA Lahore Bill", href: "/wasa-lahore-bill/" },
          { label: "WASA Faisalabad Bill", href: "/wasa-faisalabad-bill/" },
          { label: "WASA Gujranwala Bill", href: "/wasa-gujranwala-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
        ],
      },
    ],
    findId: [
      {
        type: "paragraph",
        text: "WASA Rawalpindi labels its bill number the C-Code (consumer code). It is one letter followed by digits, up to 10 characters in total, such as A123456789. Type the letter in capitals, exactly as it appears on the bill. Note: if you live in a cantonment area such as Chaklala or Westridge, your water bill may come from the Cantonment Board, not WASA.",
      },
    ],
    faq: [
      {
        q: "What does the WASA Rawalpindi consumer code look like?",
        a: "One letter followed by digits, up to 10 characters in total — for example A123456789. Type the letter in capitals, exactly as it appears on your bill.",
      },
      {
        q: "I live in a cantonment area. Is my water bill from WASA?",
        a: "Not necessarily. In cantonment areas such as Chaklala and Westridge, the water bill may come from the Cantonment Board instead of WASA. Check which authority is printed on your bill.",
      },
      {
        q: "Can I check a WASA Rawalpindi bill on MyBillPak?",
        a: "No. MyBillPak's live lookup covers the 11 PITC electricity companies only, and each WASA keeps its own billing records. Check your bill on wasarwp.gop.pk with your C-Code.",
      },
      {
        q: "How do I print or save my WASA Rawalpindi bill as a PDF?",
        a: "The bill opens on WASA Rawalpindi's own site with a print view. Use your browser's print option and choose Save as PDF as the printer.",
      },
      {
        q: "How do I book a WASA water tanker in Rawalpindi?",
        a: "Call the helpline on 1334 and request a tanker (bowser) for your area, or visit the Consumer Care Center at Liaquat Bagh in person.",
      },
      {
        q: "How do I pay my WASA Rawalpindi bill?",
        a: "Through the ePay Punjab app, JazzCash or Easypaisa, your bank app through 1Bill, or at a bank counter with the printed duplicate bill.",
      },
    ],
  }),

  /* ---------------------------------------------------------------- */
  /* WASA Faisalabad bill                                              */
  /* ID: 10-digit account number. Portal: wasafaisalabad.gop.pk,       */
  /* Duplicate Bill. Helpline 1334; WhatsApp 0321-9991334; office      */
  /* (041) 9210049.                                                    */
  /* ---------------------------------------------------------------- */
  infoRoute({
    path: "/wasa-faisalabad-bill/",
    label: "WASA Faisalabad Bill",
    title: "WASA Faisalabad Water Bill Check Online 2026 | MyBillPak",
    description:
      "How to check your WASA Faisalabad water bill online with the 10-digit account number on wasafaisalabad.gop.pk, plus helpline 1334 and payment options.",
    hubLabel: "Water Bills",
    hubHref: "/water-bills/",
    siblings: WATER_SIBLINGS,
    content: [
      {
        type: "handoff",
        provider: "wasa-fsd",
      },
      {
        type: "links",
        items: [
          { label: "WASA Lahore Bill", href: "/wasa-lahore-bill/" },
          { label: "WASA Rawalpindi Bill", href: "/wasa-rawalpindi-bill/" },
          { label: "WASA Multan Bill", href: "/wasa-multan-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
        ],
      },
    ],
    findId: [
      {
        type: "paragraph",
        text: "WASA Faisalabad prints a 10-digit account number near the top of every bill, with your name and address. Some bills label the same number the consumer number or the reference number — all three labels mean the same thing on a Faisalabad bill. The number belongs to the water connection of the property, so it stays the same month after month.",
      },
    ],
    faq: [
      {
        q: "Where is the 10-digit account number on a WASA Faisalabad bill?",
        a: "Near the top of the bill, with your name and address. Some bills label it the consumer number or the reference number — all three mean the same number on a Faisalabad bill.",
      },
      {
        q: "Can I check a WASA Faisalabad bill on MyBillPak?",
        a: "No. MyBillPak's live lookup covers the 11 PITC electricity companies only, and each WASA keeps its own billing records. Check your bill on wasafaisalabad.gop.pk under Duplicate Bill.",
      },
      {
        q: "I have lost all my WASA Faisalabad bills. How do I find my account number?",
        a: "Check old payment receipts and the saved billers in the bank app you paid with. If none of that is available, call 1334 or visit the WASA revenue office of your area with your CNIC and address.",
      },
      {
        q: "How do I complain about no water or a blocked sewer in Faisalabad?",
        a: "Call 1334 with your account number, message WASA Faisalabad on WhatsApp at 0321-9991334, or use the complaint form on wasafaisalabad.gop.pk.",
      },
      {
        q: "Which areas does WASA Faisalabad cover?",
        a: "The city of Faisalabad, including Jinnah Colony, Madina Town, Peoples Colony and Samanabad, among other areas. Its head office is near Allied Hospital on Jail Road.",
      },
      {
        q: "How do I pay my WASA Faisalabad bill?",
        a: "Through the ePay Punjab app, JazzCash or Easypaisa, your bank app through 1Bill, or at a bank counter with the printed duplicate bill.",
      },
    ],
  }),

  /* ---------------------------------------------------------------- */
  /* WASA Multan bill                                                  */
  /* ID: account number, three digits + slash + six digits, e.g.       */
  /* 001/000006. Portal: cms.wasamultan.gop.pk/online_bill. Helpline   */
  /* 1334 (24/7 emergency); office 061-9330051.                       */
  /* ---------------------------------------------------------------- */
  infoRoute({
    path: "/wasa-multan-bill/",
    label: "WASA Multan Bill",
    title: "WASA Multan Water Bill Check Online 2026 | MyBillPak",
    description:
      "How to check your WASA Multan water bill online with your account number (three digits, a slash, six digits) on cms.wasamultan.gop.pk, plus helpline 1334.",
    hubLabel: "Water Bills",
    hubHref: "/water-bills/",
    siblings: WATER_SIBLINGS,
    content: [
      {
        type: "handoff",
        provider: "wasa-multan",
      },
      {
        type: "links",
        items: [
          { label: "WASA Lahore Bill", href: "/wasa-lahore-bill/" },
          { label: "WASA Faisalabad Bill", href: "/wasa-faisalabad-bill/" },
          { label: "WASA Gujranwala Bill", href: "/wasa-gujranwala-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
        ],
      },
    ],
    findId: [
      {
        type: "paragraph",
        text: "WASA Multan's account number has a shape no other WASA uses: three digits, a forward slash, then six digits — for example 001/000006. Type it exactly as printed on an old bill, including the slash. Leaving the slash out is the commonest reason a Multan lookup returns nothing.",
      },
    ],
    faq: [
      {
        q: "What format does the WASA Multan account number take?",
        a: "Three digits, a forward slash, then six digits — for example 001/000006. Type it exactly as printed on your bill, slash included.",
      },
      {
        q: "Why does my WASA Multan lookup return nothing?",
        a: "The commonest reason is a missing slash: the portal wants the number as three digits, a slash, then six digits. Check the number against an old bill and try again.",
      },
      {
        q: "Can I check a WASA Multan bill on MyBillPak?",
        a: "No. MyBillPak's live lookup covers the 11 PITC electricity companies only, and each WASA keeps its own billing records. Check your bill at cms.wasamultan.gop.pk/online_bill.",
      },
      {
        q: "How do I file a WASA Multan complaint online?",
        a: "Use the Complaint Management System at cms.wasamultan.gop.pk. Sign up first with your CNIC without dashes, your mobile number and your WASA account number, then log in to file and follow the complaint. For an emergency, skip the form and call 1334.",
      },
      {
        q: "How do I pay my WASA Multan bill?",
        a: "Use the 17-digit 1Link PSID printed on your duplicate bill and pay through ePay Punjab on any mobile banking app, Easypaisa, JazzCash, or over the counter at a 1Link bank branch.",
      },
      {
        q: "Where is the WASA Multan head office?",
        a: "At 316A Shamsabad Colony, Multan, open Monday to Saturday, 9 am to 4 pm. The office line is 061-9330051; emergencies go to 1334.",
      },
    ],
  }),

  /* ---------------------------------------------------------------- */
  /* WASA Gujranwala bill                                              */
  /* ID: 6-digit account number, or registration number (second box).  */
  /* Portal: onlinebill.wasagujranwala.gop.pk. Helpline 1334;          */
  /* WhatsApp 0330-0001334.                                            */
  /* ---------------------------------------------------------------- */
  infoRoute({
    path: "/wasa-gujranwala-bill/",
    label: "WASA Gujranwala Bill",
    title: "WASA Gujranwala Water Bill Check Online 2026 | MyBillPak",
    description:
      "How to check your WASA Gujranwala water bill online in 2026 with the 6-digit account number on onlinebill.wasagujranwala.gop.pk, plus helpline 1334.",
    hubLabel: "Water Bills",
    hubHref: "/water-bills/",
    siblings: WATER_SIBLINGS,
    content: [
      {
        type: "handoff",
        provider: "wasa-gujranwala",
      },
      {
        type: "links",
        items: [
          { label: "WASA Lahore Bill", href: "/wasa-lahore-bill/" },
          { label: "WASA Rawalpindi Bill", href: "/wasa-rawalpindi-bill/" },
          { label: "WASA Faisalabad Bill", href: "/wasa-faisalabad-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
        ],
      },
    ],
    findId: [
      {
        type: "paragraph",
        text: "WASA Gujranwala's bill page searches by the 6-digit account number printed on your bill. The same page has a second box for the registration number printed on the bill, in the form 00/00-000000 — use whichever number you have.",
      },
    ],
    faq: [
      {
        q: "What number does the WASA Gujranwala page ask for?",
        a: "The 6-digit account number printed on your bill. The same page has a second box for the registration number, in the form 00/00-000000, if that is the number you have.",
      },
      {
        q: "Can I check a WASA Gujranwala bill on MyBillPak?",
        a: "No. MyBillPak's live lookup covers the 11 PITC electricity companies only, and each WASA keeps its own billing records. Check your bill at onlinebill.wasagujranwala.gop.pk.",
      },
      {
        q: "Can I search for my WASA Gujranwala bill by CNIC?",
        a: "No. The bill page searches by account number or registration number only. Keep one old bill, or find the number on a payment receipt.",
      },
      {
        q: "How do I pay my WASA Gujranwala bill?",
        a: "Through the ePay Punjab app, JazzCash or Easypaisa, your bank app through 1Bill, or at a bank counter with the printed duplicate bill.",
      },
      {
        q: "How do I complain to WASA Gujranwala?",
        a: "Call 1334, message WhatsApp at 0330-0001334, or visit one of the six complaint centres across the city. Note the complaint number you are given.",
      },
      {
        q: "Where is the WASA Gujranwala office?",
        a: "In X-Block, Peoples Colony, Gujranwala.",
      },
    ],
  }),

  /* ---------------------------------------------------------------- */
  /* KWSC Karachi bill                                                 */
  /* ID: 12-character consumer number, starts with a letter, e.g.      */
  /* H0020635000A. Portal: kwsc.gos.pk, “Get Your Bill”. Helpline      */
  /* 1334; head office 021 111 597 200.                                */
  /* ---------------------------------------------------------------- */
  infoRoute({
    path: "/kwsc-karachi-bill/",
    label: "KWSC Karachi Bill",
    title: "KWSC Karachi Water Bill Check Online 2026 | MyBillPak",
    description:
      "How to check your KWSC Karachi water bill online in 2026 with the 12-character consumer number on kwsc.gos.pk, plus helpline 1334 and payment options.",
    hubLabel: "Water Bills",
    hubHref: "/water-bills/",
    siblings: WATER_SIBLINGS,
    content: [
      {
        type: "handoff",
        provider: "kwsc",
      },
      {
        type: "links",
        items: [
          { label: "WASA Lahore Bill", href: "/wasa-lahore-bill/" },
          { label: "WASA Rawalpindi Bill", href: "/wasa-rawalpindi-bill/" },
          { label: "Suthra Punjab Bill", href: "/suthra-punjab-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
        ],
      },
    ],
    findId: [
      {
        type: "paragraph",
        text: "Your consumer number is 12 characters long and starts with a letter, followed by letters or digits — KWSC's own example is H0020635000A. It is printed on any old paper bill, usually as Consumer # or Consumer No. The number belongs to the property, not the person paying the bill, and no account is needed to view it.",
      },
    ],
    faq: [
      {
        q: "What does a KWSC consumer number look like?",
        a: "Twelve characters, starting with a letter, followed by letters or digits — KWSC's own example is H0020635000A. It is printed on any old paper bill as Consumer # or Consumer No.",
      },
      {
        q: "I have an old KWSB bill. Does it still work?",
        a: "Yes. The Karachi Water and Sewerage Board (KWSB) was renamed the Karachi Water and Sewerage Corporation (KWSC). Your consumer number and bill history are unchanged, and an old KWSB bill works exactly like a new KWSC one.",
      },
      {
        q: "Can I check a KWSC bill on MyBillPak?",
        a: "No. MyBillPak's live lookup covers the 11 PITC electricity companies only. Check your Karachi water bill on kwsc.gos.pk under Get Your Bill.",
      },
      {
        q: "What does “please check your consumer ID” mean?",
        a: "The number does not match a KWSC account — it was typed wrong. Check for a missing letter, a zero typed as the letter O, or an extra space, and try again against the paper bill.",
      },
      {
        q: "How often does KWSC bill?",
        a: "Bimonthly — once every two months, rather than monthly. The online bill shows the billing period and a 12-month payment history.",
      },
      {
        q: "How do I pay my KWSC water bill?",
        a: "Press Pay Via JazzCash at the top of the bill page on kwsc.gos.pk and pay from a JazzCash account. The bill itself lists the other payment details.",
      },
    ],
  }),

  /* ---------------------------------------------------------------- */
  /* Suthra Punjab bill                                                */
  /* ID: 20-digit PSID. Portal: suthra.punjab.gov.pk/bill-check.php.   */
  /* Helpline 1139 (toll-free). Fee table from the Punjab notification */
  /* of 21 Sep 2026 (reported by Dawn 25 Sep 2026); bill is final.     */
  /* ---------------------------------------------------------------- */
  infoRoute({
    path: "/suthra-punjab-bill/",
    label: "Suthra Punjab Bill",
    title: "Suthra Punjab Bill Check Online — Fee Challan 2026",
    description:
      "Suthra Punjab bill check online: check your sanitation fee challan with the 20-digit PSID on suthra.punjab.gov.pk — fee table, due date and helpline 1139.",
    hubLabel: "Water Bills",
    hubHref: "/water-bills/",
    siblings: WATER_SIBLINGS,
    howTo: {
      name: "How to check your Suthra Punjab bill, step by step",
      steps: [
        "Find the 20-digit PSID on your printed sanitation bill — in the field labelled PSID, Payment Slip ID or consumer reference.",
        "Open the official Bill Check page at suthra.punjab.gov.pk/bill-check.php.",
        "Enter all 20 digits exactly as printed and submit.",
        "The portal shows the billing month, the amount due, the due date and your service category. A 10% surcharge applies after the due date.",
      ],
    },
    content: [
      {
        type: "handoff",
        provider: "suthra-punjab",
      },
      { type: "heading", level: 2, text: "How to check your Suthra Punjab bill, step by step" },
      {
        type: "list",
        ordered: true,
        items: [
          "Find the 20-digit PSID on your printed sanitation bill — in the field labelled PSID, Payment Slip ID or consumer reference.",
          "Open the official Bill Check page at suthra.punjab.gov.pk/bill-check.php.",
          "Enter all 20 digits exactly as printed and submit.",
          "The portal shows the billing month, the amount due, the due date and your service category. A 10% surcharge applies after the due date.",
        ],
      },
      { type: "heading", level: 2, text: "Monthly fee by property size (urban homes)" },
      {
        type: "table",
        headers: ["Property size", "Monthly fee"],
        rows: [
          ["Up to 5 marla", "Rs 300"],
          ["Above 5 to 10 marla", "Rs 500"],
          ["Above 10 to 20 marla", "Rs 1,000"],
          ["Above 20 to 40 marla", "Rs 2,000"],
          ["Above 40 marla", "Rs 5,000"],
        ],
      },
      {
        type: "paragraph",
        text: "Rural rates are lower, and commercial rates depend on the type and scale of the business. The fee is charged monthly for door-to-door waste collection, street sweeping, drain cleaning and waste disposal, and it has been billed separately since 1 July 2025. Your printed bill is the final word — rates can be revised.",
      },
      { type: "heading", level: 2, text: "The Suthra fee is not your WASA bill" },
      {
        type: "paragraph",
        text: "The sanitation fee is not added to your electricity, gas or water bill — it is a separate bill with its own PSID. Water supply, sewerage and drainage are still your city's WASA (helpline 1334), while missed rubbish collection and other sanitation complaints go to Suthra Punjab on 1139.",
      },
      {
        type: "links",
        items: [
          { label: "Suthra Punjab — Sanitation Fee", href: "/suthra-punjab/" },
          { label: "Suthra Punjab fee rates by property size", href: "/guides/suthra-punjab-fee-rates/" },
          { label: "WASA Lahore Bill", href: "/wasa-lahore-bill/" },
          { label: "KWSC Karachi Bill", href: "/kwsc-karachi-bill/" },
          { label: "WASA Multan Bill", href: "/wasa-multan-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
        ],
      },
    ],
    findId: [
      {
        type: "paragraph",
        text: "The only thing the bill check asks for is the 20-digit PSID (Payment Slip ID) printed on your sanitation bill — look for a field labelled PSID, Payment Slip ID or consumer reference. You do not need your CNIC, mobile number or consumer number to check the bill.",
      },
    ],
    faq: [
      {
        q: "How do I check my Suthra Punjab bill online?",
        a: "Open the official Bill Check page at suthra.punjab.gov.pk/bill-check.php and enter the 20-digit PSID printed on your sanitation bill. The portal shows the billing month, amount due, due date and service category. MyBillPak does not check sanitation bills — the check happens on the official portal.",
      },
      {
        q: "What is a Suthra Punjab sanitation fee challan?",
        a: "The challan is your Suthra Punjab sanitation bill, identified by the 20-digit PSID (Payment Slip ID). Pay it through the ePay Punjab app or web portal using the PSID, or through JazzCash, Easypaisa or another wallet under Government Payments. Never pay cash to field staff — manual cash collection is prohibited.",
      },
      {
        q: "What is the PSID on a Suthra Punjab bill?",
        a: "The PSID (Payment Slip ID) is a 20-digit number printed on your sanitation bill, in a field labelled PSID, Payment Slip ID or consumer reference. It is the only thing the official bill check asks for.",
      },
      {
        q: "What is the Suthra Punjab fee?",
        a: "A monthly sanitation fee for door-to-door waste collection, street sweeping, drain cleaning and waste disposal, charged since 1 July 2025. It is billed separately — it is not added to your electricity, gas or water bill.",
      },
      {
        q: "Is the Suthra fee the same as the WASA bill?",
        a: "No. The Suthra Punjab sanitation fee is a separate monthly bill for waste collection, street sweeping and drain cleaning, checked with a 20-digit PSID on suthra.punjab.gov.pk. WASA bills cover water supply, sewerage and drainage and are checked on your city's WASA portal — the two bills are different, with different numbers and different helplines (1139 for Suthra, 1334 for WASA).",
      },
      {
        q: "How much is the Suthra Punjab fee for my house?",
        a: "For urban homes: Rs 300 a month up to 5 marla, Rs 500 above 5 to 10 marla, Rs 1,000 above 10 to 20 marla, Rs 2,000 above 20 to 40 marla, and Rs 5,000 above 40 marla. Rural rates are lower. Your printed bill is the final word — rates can be revised.",
      },
      {
        q: "Can I check a Suthra Punjab bill on MyBillPak?",
        a: "No. MyBillPak's live lookup covers the 11 PITC electricity companies only. Check your sanitation bill on suthra.punjab.gov.pk/bill-check.php with your 20-digit PSID.",
      },
      {
        q: "How do I pay my Suthra Punjab bill?",
        a: "Through the ePay Punjab app or web portal using the 20-digit PSID, or through JazzCash, Easypaisa or another wallet under Government Payments. Never pay cash to field staff — manual cash collection is prohibited.",
      },
      {
        q: "My Suthra Punjab bill never arrived, or the amount looks wrong. What do I do?",
        a: "Call the citizen helpline on 1139 (toll-free) for billing help. You can also scan the QR code printed on your bill to open the official bill-verification page.",
      },
    ],
  }),

  /* ---------------------------------------------------------------- */
  /* PTCL bill                                                         */
  /* ID: 10-digit Account ID + phone number. Portals:                  */
  /* dbill.ptcl.net.pk (duplicate bill) and ptcl.com.pk bill inquiry.  */
  /* Helplines: 1218; 1200 from a PTCL landline; UAN 111-20-20-20.     */
  /* ---------------------------------------------------------------- */
  infoRoute({
    path: "/ptcl-bill/",
    label: "PTCL Bill",
    title: "PTCL Bill Check Online 2026 | MyBillPak",
    description:
      "How to check your PTCL bill online in 2026: the 10-digit Account ID, the DBill portal, the bill inquiry page, helpline 1218, and payment options.",
    hubLabel: "Internet Bills",
    hubHref: "/internet-bills/",
    siblings: INTERNET_SIBLINGS,
    content: [
      {
        type: "handoff",
        provider: "ptcl",
      },
      {
        type: "links",
        items: [
          { label: "Nayatel Bill", href: "/nayatel-bill/" },
          { label: "AJK Electricity Bill", href: "/ajk-electricity-bill/" },
          { label: "K-Electric Bill", href: "/k-electric-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
        ],
      },
    ],
    findId: [
      {
        type: "paragraph",
        text: "PTCL's duplicate bill service, called DBill, needs two things: your PTCL phone number (without the area code) and your 10-digit Account ID. The Account ID is printed on every PTCL bill, usually in the top right corner, and it stays the same every month. In Lahore and Karachi, landline numbers start with 3, so type the full number with that 3.",
      },
    ],
    faq: [
      {
        q: "Where is my PTCL Account ID?",
        a: "Printed on every PTCL bill, usually in the top right corner, next to your phone number. It is 10 digits long and stays the same every month. If you use e-billing, it also appears in the billing email PTCL sends you.",
      },
      {
        q: "What is the difference between Bill Inquiry and DBill?",
        a: "Bill Inquiry on ptcl.com.pk shows the amount due, using your area code and phone number or your Account ID. DBill at dbill.ptcl.net.pk gives the printable duplicate bill as a PDF, using your phone number without the area code plus your Account ID.",
      },
      {
        q: "I have lost my PTCL Account ID. How do I get it back?",
        a: "Call the PTCL helpline on 1218 with your registered phone number and CNIC — after verification they give you the Account ID. You can also use the Know your Account ID option on the eBill Registration page.",
      },
      {
        q: "Can I check a PTCL bill on MyBillPak?",
        a: "No. MyBillPak's live lookup covers the 11 PITC electricity companies only. Check your PTCL bill on dbill.ptcl.net.pk or the Bill Inquiry page on ptcl.com.pk.",
      },
      {
        q: "What if the DBill portal does not open?",
        a: "Use the Bill Inquiry page on ptcl.com.pk for the amount due, or the UPTCL app — log in, go to Bill Inquiry and Payment, then D-Bill. Both reach the same bill.",
      },
      {
        q: "How do I pay my PTCL bill?",
        a: "Through the UPTCL app, on ptcl.com.pk by card (Visa, MasterCard or UnionPay), through your bank's mobile app, or through Easypaisa, JazzCash or UPaisa.",
      },
    ],
  }),

  /* ---------------------------------------------------------------- */
  /* Nayatel bill                                                      */
  /* ID: User ID (e.g. isb_john) + NTL number, top-right of invoice.   */
  /* Portal: customer.nayatel.com (login). Helpline 1441; SMS 8116.    */
  /* No digit count exists for these IDs — none is asserted.           */
  /* ---------------------------------------------------------------- */
  infoRoute({
    path: "/nayatel-bill/",
    label: "Nayatel Bill",
    title: "Nayatel Bill Check Online 2026 | MyBillPak",
    description:
      "How to check your Nayatel bill online in 2026 in the Customer Portal with your User ID and NTL number, plus helpline 1441, payment options and support.",
    hubLabel: "Internet Bills",
    hubHref: "/internet-bills/",
    siblings: INTERNET_SIBLINGS,
    content: [
      {
        type: "handoff",
        provider: "nayatel",
      },
      {
        type: "links",
        items: [
          { label: "PTCL Bill", href: "/ptcl-bill/" },
          { label: "AJK Electricity Bill", href: "/ajk-electricity-bill/" },
          { label: "K-Electric Bill", href: "/k-electric-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
        ],
      },
    ],
    findId: [
      {
        type: "paragraph",
        text: "Your bill is tied to two identifiers, both printed at the top-right of your invoice, under the Nayatel logo: your User ID — the login handle created when the connection was installed, such as isb_john — and your NTL number, Nayatel's own account number for your connection. Your User ID was also sent in the welcome email and SMS when the connection was installed, and Nayatel's monthly bill alert SMS carries it too.",
      },
    ],
    faq: [
      {
        q: "What is my Nayatel User ID?",
        a: "Your login handle, created when the connection was installed — for example isb_john. It is printed at the top-right of your invoice, on your installation receipt, and in the welcome email and SMS Nayatel sent when the connection was installed.",
      },
      {
        q: "Can I check my Nayatel bill without logging in?",
        a: "Yes, for the current bill only: open Nayatel's online bill payment page, enter your User ID and NTL number, and press Review Details. The bill loads with the amount and due date. Full billing history needs the Customer Portal login.",
      },
      {
        q: "Can I check a Nayatel bill on MyBillPak?",
        a: "No. MyBillPak's live lookup covers the 11 PITC electricity companies only, and a Nayatel bill lives behind your own account login. MyBillPak never asks for your password — use customer.nayatel.com directly.",
      },
      {
        q: "I forgot my Nayatel User ID or password. What now?",
        a: "Use the Forgot User ID? or Forgot Password? link on the Customer Portal login page, check your registered SMS inbox for a previous monthly bill alert, or call the helpline on 1441.",
      },
      {
        q: "Which cities does Nayatel serve?",
        a: "Islamabad, Rawalpindi, Faisalabad, Peshawar, Gujranwala, Sargodha, Multan, Muzaffargarh, Lahore and Sialkot.",
      },
      {
        q: "How do I pay my Nayatel bill?",
        a: "By card in the Customer Portal or the My Nayatel app, or through your bank's mobile app, Easypaisa or JazzCash using your NTL number.",
      },
    ],
  }),

  /* ---------------------------------------------------------------- */
  /* StormFiber bill                                                   */
  /* ID: registered mobile number (portal username) + password.        */
  /* Portal: my.stormfiber.com. Bills on the 1st, due by the 10th.     */
  /* Helpline: (city code) 111-1-78676, 24/7.                         */
  /* ---------------------------------------------------------------- */
  infoRoute({
    path: "/stormfiber-bill/",
    label: "StormFiber Bill",
    title: "StormFiber Bill Check Online 2026 | MyBillPak",
    description:
      "Check your StormFiber bill online in 2026: sign in at my.stormfiber.com with your registered mobile number, view invoices, download tax certificates.",
    hubLabel: "Internet Bills",
    hubHref: "/internet-bills/",
    siblings: INTERNET_SIBLINGS,
    content: [
      {
        type: "handoff",
        provider: "stormfiber",
      },
      {
        type: "links",
        items: [
          { label: "PTCL Bill", href: "/ptcl-bill/" },
          { label: "Nayatel Bill", href: "/nayatel-bill/" },
          { label: "Transworld Bill", href: "/transworld-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
        ],
      },
    ],
    findId: [
      {
        type: "paragraph",
        text: "Your registered mobile number is your portal username — StormFiber does not issue a separate account ID for bill checks.",
      },
    ],
    faq: [
      {
        q: "What is my StormFiber username?",
        a: "Your registered mobile number. StormFiber does not issue a separate account ID for bill checks — the mobile number you registered with StormFiber is your portal username at my.stormfiber.com.",
      },
      {
        q: "Can I check my StormFiber bill without logging in?",
        a: "No. Every StormFiber bill lives behind your own account login at my.stormfiber.com. Check your email first, though — StormFiber emails a copy of every bill to your registered address automatically.",
      },
      {
        q: "When is my StormFiber bill due?",
        a: "Bills are generated on the 1st of every month and are due on or before the 10th of the same month. A late payment surcharge applies after the due date, and continued non-payment can get the connection switched off.",
      },
      {
        q: "How do I pay my StormFiber bill?",
        a: "By debit or credit card in the portal, through the NayaPay app, or at MCB branches with the MF-71 slip. In JazzCash use Pay Bills > Internet > StormFiber; in Easypaisa use Bill Payment > Internet > StormFiber.",
      },
      {
        q: "I forgot my StormFiber password. What now?",
        a: "On the my.stormfiber.com login page, click “Forgot your password?” and verify your mobile number with the code StormFiber sends. If that fails, call the helpline on 111-1-78676 with your city code in front.",
      },
      {
        q: "Can I check a StormFiber bill on MyBillPak?",
        a: "No. MyBillPak's live lookup covers the 11 PITC electricity companies only, and a StormFiber bill lives behind your own account login. MyBillPak never asks for your password — use my.stormfiber.com directly.",
      },
    ],
  }),

  /* ---------------------------------------------------------------- */
  /* Transworld bill                                                   */
  /* ID: Customer ID + password. Portal: customer.transworld-home.com.  */
  /* Billing is PREPAID. Helpline 1837.                                */
  /* ---------------------------------------------------------------- */
  infoRoute({
    path: "/transworld-bill/",
    label: "Transworld Bill",
    title: "Transworld Bill Check Online 2026 | MyBillPak",
    description:
      "Check your Transworld Home bill online in 2026: sign in to the Self-Care portal with your Customer ID, view invoices, and pay — plus helpline 1837.",
    hubLabel: "Internet Bills",
    hubHref: "/internet-bills/",
    siblings: INTERNET_SIBLINGS,
    content: [
      {
        type: "handoff",
        provider: "transworld",
      },
      {
        type: "links",
        items: [
          { label: "PTCL Bill", href: "/ptcl-bill/" },
          { label: "Nayatel Bill", href: "/nayatel-bill/" },
          { label: "StormFiber Bill", href: "/stormfiber-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
        ],
      },
    ],
    findId: [
      {
        type: "paragraph",
        text: "Your Customer ID is printed on your Transworld bill and in the welcome email from when the connection was installed.",
      },
    ],
    faq: [
      {
        q: "What is my Transworld Customer ID?",
        a: "The ID Transworld gave your connection when it was installed. It is printed on your Transworld bill and in the welcome email Transworld sent. If you cannot find it, call the helpline on 1837 with your registered mobile number ready.",
      },
      {
        q: "Is Transworld prepaid or postpaid?",
        a: "Prepaid. You pay in advance, then use the service. If the service stops, the usual cause is a missed payment — check your remaining balance in the Self-Care portal first.",
      },
      {
        q: "Can I check my Transworld bill without logging in?",
        a: "No. Every Transworld bill lives behind your own account login in the Self-Care portal at customer.transworld-home.com. The portal holds the last 3 months of invoices.",
      },
      {
        q: "I forgot my Transworld password. What now?",
        a: "Use the forgot-password link on the Self-Care login page and follow the reset email. If the reset does not arrive, call the helpline on 1837.",
      },
      {
        q: "Can I check a Transworld bill on MyBillPak?",
        a: "No. MyBillPak's live lookup covers the 11 PITC electricity companies only, and a Transworld bill lives behind your own account login. MyBillPak never asks for your password — use customer.transworld-home.com directly.",
      },
      {
        q: "How do I pay my Transworld bill?",
        a: "By card in the Self-Care portal, or through the payment options Transworld lists in the portal.",
      },
    ],
  }),

  /* ---------------------------------------------------------------- */
  /* WorldCall bill                                                    */
  /* ID: customer username / account ID + password. Portal:            */
  /* worldcall.net.pk/login.php. Helpline 111-111-965.                  */
  /* ---------------------------------------------------------------- */
  infoRoute({
    path: "/worldcall-bill/",
    label: "WorldCall Bill",
    title: "WorldCall Bill Check Online 2026 | MyBillPak",
    description:
      "Check your WorldCall bill online in 2026: sign in to My Portal with your customer username, view your current bill, and pay — plus helpline 111-111-965.",
    hubLabel: "Internet Bills",
    hubHref: "/internet-bills/",
    siblings: INTERNET_SIBLINGS,
    content: [
      {
        type: "handoff",
        provider: "worldcall",
      },
      {
        type: "links",
        items: [
          { label: "PTCL Bill", href: "/ptcl-bill/" },
          { label: "Nayatel Bill", href: "/nayatel-bill/" },
          { label: "StormFiber Bill", href: "/stormfiber-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
        ],
      },
    ],
    findId: [
      {
        type: "paragraph",
        text: "WorldCall's My Portal asks for your city, your customer username or account ID, and your password. All three are printed on your WorldCall bill or in the welcome message from when the connection was installed.",
      },
    ],
    faq: [
      {
        q: "What is my WorldCall customer ID?",
        a: "Your customer username or account ID, given when the connection was installed. It is printed on your WorldCall bill and in the welcome message WorldCall sent. If you cannot find it, call the helpline on 111-111-965 with an old bill in hand.",
      },
      {
        q: "Can I check my WorldCall bill without logging in?",
        a: "No. Every WorldCall bill lives behind your own account login in My Portal at worldcall.net.pk. The portal and the WorldCall app show the same bill.",
      },
      {
        q: "I forgot my WorldCall password. What now?",
        a: "Use the forgot-password link on the My Portal login page, or call the helpline on 111-111-965 with your customer username or account ID ready.",
      },
      {
        q: "Can I check a WorldCall bill on MyBillPak?",
        a: "No. MyBillPak's live lookup covers the 11 PITC electricity companies only, and a WorldCall bill lives behind your own account login. MyBillPak never asks for your password — use worldcall.net.pk directly.",
      },
      {
        q: "How do I pay my WorldCall bill?",
        a: "By card in My Portal or the WorldCall app, or through the payment options WorldCall lists in the portal.",
      },
    ],
  }),

  /* ---------------------------------------------------------------- */
  /* Wi-Tribe bill                                                     */
  /* NO PORTAL: portal.wi-tribe.pk does not resolve; PTA licence       */
  /* revoked Oct 2021; brand now a hosting/ISP-info site. Helpline     */
  /* 111-187-423. SMS bill check: Customer ID to 9143.                 */
  /* ---------------------------------------------------------------- */
  infoRoute({
    path: "/wi-tribe-bill/",
    label: "Wi-Tribe Bill",
    title: "Wi-Tribe Bill Check Online 2026 | MyBillPak",
    description:
      "Check your Wi-Tribe bill in 2026: the customer portal no longer exists, so this guide explains the helpline, email and SMS routes that still work.",
    hubLabel: "Internet Bills",
    hubHref: "/internet-bills/",
    siblings: INTERNET_SIBLINGS,
    content: [
      {
        type: "handoff",
        provider: "wi-tribe",
      },
      {
        type: "links",
        items: [
          { label: "PTCL Bill", href: "/ptcl-bill/" },
          { label: "Nayatel Bill", href: "/nayatel-bill/" },
          { label: "StormFiber Bill", href: "/stormfiber-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
          {
            label: "PTA — Pakistan Telecommunication Authority (the regulator that revoked Wi-Tribe's licence)",
            href: "https://www.pta.gov.pk",
          },
        ],
      },
    ],
    findId: [
      {
        type: "paragraph",
        text: "Wi-Tribe bills were checked with your Customer ID — printed on your Wi-Tribe bill — and by SMS. When Wi-Tribe was operating, you could text your Customer ID to 9143 to get your bill by SMS, and check data usage by texting USE to 9143.",
      },
    ],
    faq: [
      {
        q: "Is there a Wi-Tribe bill portal?",
        a: "No. Wi-Tribe's customer portal no longer exists — portal.wi-tribe.pk does not resolve, and the brand is now a web-hosting and ISP-information site. There is no working online bill-check page to link to.",
      },
      {
        q: "What happened to Wi-Tribe?",
        a: "The company's PTA licence was revoked in October 2021, and the brand was later acquired and repositioned as a web-hosting and ISP-information site. It no longer operates as a customer ISP with a bill portal.",
      },
      {
        q: "How can I check my Wi-Tribe bill now?",
        a: "Text your Customer ID to 9143 — Wi-Tribe's own SMS short code — and wait for the reply. If there is no reply, call the helpline on 111-187-423 with your Customer ID ready, or check your registered email for the monthly bill.",
      },
      {
        q: "What is my Wi-Tribe Customer ID?",
        a: "The ID Wi-Tribe gave your connection when it was installed. It is printed on your Wi-Tribe bill. If you cannot find it, call the helpline on 111-187-423.",
      },
      {
        q: "Can I check a Wi-Tribe bill on MyBillPak?",
        a: "No. MyBillPak's live lookup covers the 11 PITC electricity companies only, and Wi-Tribe has no working bill portal at all. This page lists no portal link — a guessed link would be worse than none.",
      },
      {
        q: "Who do I call about a Wi-Tribe bill?",
        a: "The helpline on 111-187-423. Have your Customer ID ready, ask for a complaint number if the question is not resolved, and keep it.",
      },
    ],
  }),

  /* ---------------------------------------------------------------- */
  /* Jazz postpaid bill                                                */
  /* ID: 11-digit mobile number. No public web bill-check page: bill   */
  /* by free SMS *1111#, WhatsApp 0300-3008000, Jazz World app.        */
  /* Pay: jazz.com.pk/bill-payments. Helpline 111.                     */
  /* ---------------------------------------------------------------- */
  infoRoute({
    path: "/jazz-bill/",
    label: "Jazz Bill",
    title: "Jazz Postpaid Bill Check Online 2026 | MyBillPak",
    description:
      "Check your Jazz postpaid bill in 2026: dial *1111# for a free SMS, message WhatsApp 0300-3008000, or the Jazz World app — plus how to pay online.",
    hubLabel: "Help Center",
    hubHref: "/help-center/",
    siblings: CELLULAR_SIBLINGS,
    content: [
      {
        type: "handoff",
        provider: "jazz",
      },
      {
        type: "links",
        items: [
          { label: "Zong Bill", href: "/zong-bill/" },
          { label: "Telenor Bill", href: "/telenor-bill/" },
          { label: "Ufone Bill", href: "/ufone-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
        ],
      },
    ],
    findId: [
      {
        type: "paragraph",
        text: "Your postpaid bill is tied to your 11-digit Jazz mobile number (starting with 03). The same number is your Jazz World app login. Jazz sends a bill SMS every month to the registered number, so check your messages first — the amount and due date are usually already there.",
      },
    ],
    faq: [
      {
        q: "How do I check my Jazz postpaid bill by SMS?",
        a: "Dial *1111# from your Jazz number — Jazz texts your postpaid bill free. The SMS carries the amount and due date.",
      },
      {
        q: "Can I check my Jazz bill online?",
        a: "There is no public Jazz web page where you type a number and see your bill. Postpaid bills are checked by the *1111# SMS, on WhatsApp at 0300-3008000, or in the Jazz World app. Online payment is at jazz.com.pk/bill-payments.",
      },
      {
        q: "What is the Jazz WhatsApp number for bills?",
        a: "0300-3008000. Message Jazz on WhatsApp from your registered number and ask for your bill.",
      },
      {
        q: "I did not get my Jazz bill SMS. What now?",
        a: "Check that you are dialling *1111# from the Jazz number itself, then try WhatsApp on 0300-3008000 or the Jazz World app. If none of them show the bill, call the helpline on 111.",
      },
      {
        q: "Can I check a Jazz bill on MyBillPak?",
        a: "No. MyBillPak's live lookup covers the 11 PITC electricity companies only, and a Jazz bill is checked on Jazz's own channels. MyBillPak never asks for your password or OTP.",
      },
      {
        q: "How do I pay my Jazz postpaid bill?",
        a: "At jazz.com.pk/bill-payments or jazz.com.pk/postpay/payment-option, in the Jazz World app, or through your bank's mobile app, Easypaisa or JazzCash using your mobile number.",
      },
    ],
  }),

  /* ---------------------------------------------------------------- */
  /* Zong postpaid bill                                                */
  /* ID: 11-digit mobile number. My Zong app, *222# balance,           */
  /* zong.com.pk/postpaid. Helpline 310.                               */
  /* ---------------------------------------------------------------- */
  infoRoute({
    path: "/zong-bill/",
    label: "Zong Bill",
    title: "Zong Bill Check Online 2026 | MyBillPak",
    description:
      "Zong bill check online in 2026: use the My Zong app, dial *222# for your balance, or the postpaid page — plus helpline 310 and payment options.",
    hubLabel: "Help Center",
    hubHref: "/help-center/",
    siblings: CELLULAR_SIBLINGS,
    howTo: {
      name: "How to check your Zong bill, step by step",
      steps: [
        "Open the My Zong app and sign in with your 11-digit Zong number — the current bill, due date and usage are on the home screen.",
        "No app? Dial *222# from your Zong number for your balance.",
        "In a browser, open zong.com.pk/postpaid and check the bill there.",
        "Zong also sends a bill SMS every month to the registered number — if it does not arrive, the app still shows the bill.",
      ],
    },
    content: [
      {
        type: "handoff",
        provider: "zong",
      },
      { type: "heading", level: 2, text: "How to check your Zong bill, step by step" },
      {
        type: "list",
        ordered: true,
        items: [
          "Open the My Zong app and sign in with your 11-digit Zong number — the current bill, due date and usage are on the home screen.",
          "No app? Dial *222# from your Zong number for your balance.",
          "In a browser, open zong.com.pk/postpaid and check the bill there.",
          "Zong also sends a bill SMS every month to the registered number — if it does not arrive, the app still shows the bill.",
        ],
      },
      { type: "heading", level: 2, text: "Balance codes and helplines — all four networks" },
      {
        type: "table",
        headers: ["Network", "Bill / balance check", "Helpline"],
        rows: [
          ["Zong", "*222#", "310"],
          ["Jazz", "*1111# (free SMS) or Jazz World app", "111"],
          ["Telenor", "*444#", "345"],
          ["Ufone", "*124#", "333"],
        ],
      },
      {
        type: "links",
        items: [
          { label: "Jazz Bill", href: "/jazz-bill/" },
          { label: "Telenor Bill", href: "/telenor-bill/" },
          { label: "Ufone Bill", href: "/ufone-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
        ],
      },
    ],
    findId: [
      {
        type: "paragraph",
        text: "Your postpaid bill is tied to your 11-digit Zong mobile number (starting with 03). The My Zong app shows the current bill, the due date and your usage; the same number signs you in. Zong also sends a bill SMS every month to the registered number.",
      },
    ],
    faq: [
      {
        q: "How do I check my Zong postpaid bill?",
        a: "Open the My Zong app and sign in with your number — the current bill, due date and usage are on the home screen. Or dial *222# for your balance, or open zong.com.pk/postpaid in a browser.",
      },
      {
        q: "What is the Zong balance check code?",
        a: "*222#. Dial it from your Zong number to check your balance.",
      },
      {
        q: "What is the Zong helpline number?",
        a: "310. Call it if the My Zong app does not show your bill or the bill SMS never arrives. For the balance, dial *222# from your Zong number.",
      },
      {
        q: "Can I check my Zong bill online?",
        a: "Yes, in the My Zong app or on the postpaid page at zong.com.pk/postpaid. Zong also sends a bill SMS every month to the registered number.",
      },
      {
        q: "I did not get my Zong bill SMS. What now?",
        a: "Open the My Zong app — the bill is on the home screen. If the app does not show it, dial *222# or call the helpline on 310.",
      },
      {
        q: "Can I check a Zong bill on MyBillPak?",
        a: "No. MyBillPak's live lookup covers the 11 PITC electricity companies only, and a Zong bill is checked on Zong's own channels. MyBillPak never asks for your password or OTP.",
      },
      {
        q: "How do I pay my Zong postpaid bill?",
        a: "In the My Zong app, on the postpaid page, or through your bank's mobile app, Easypaisa or JazzCash using your mobile number.",
      },
    ],
  }),

  /* ---------------------------------------------------------------- */
  /* Telenor postpaid bill                                             */
  /* ID: 11-digit mobile number. My Telenor app, *444# balance,        */
  /* telenor.com.pk/postpaid. Helpline 345.                            */
  /* ---------------------------------------------------------------- */
  infoRoute({
    path: "/telenor-bill/",
    label: "Telenor Bill",
    title: "Telenor Postpaid Bill Check Online 2026 | MyBillPak",
    description:
      "Check your Telenor postpaid bill in 2026: use the My Telenor app, dial *444# for your free balance, or visit the postpaid page — plus helpline 345.",
    hubLabel: "Help Center",
    hubHref: "/help-center/",
    siblings: CELLULAR_SIBLINGS,
    content: [
      {
        type: "handoff",
        provider: "telenor",
      },
      {
        type: "links",
        items: [
          { label: "Jazz Bill", href: "/jazz-bill/" },
          { label: "Zong Bill", href: "/zong-bill/" },
          { label: "Ufone Bill", href: "/ufone-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
        ],
      },
    ],
    findId: [
      {
        type: "paragraph",
        text: "Your postpaid bill is tied to your 11-digit Telenor mobile number (starting with 03). The My Telenor app shows the current bill, the due date and your usage; the same number signs you in. Telenor also sends a bill SMS every month to the registered number.",
      },
    ],
    faq: [
      {
        q: "How do I check my Telenor postpaid bill?",
        a: "Open the My Telenor app and sign in with your number — the current bill, due date and usage are on the home screen. Or dial *444# for your balance, or open telenor.com.pk/postpaid in a browser.",
      },
      {
        q: "What is the Telenor balance check code?",
        a: "*444#. Dial it from your Telenor number to check your balance.",
      },
      {
        q: "Can I check my Telenor bill online?",
        a: "Yes, in the My Telenor app or on the postpaid page at telenor.com.pk/postpaid. Telenor also sends a bill SMS every month to the registered number.",
      },
      {
        q: "I did not get my Telenor bill SMS. What now?",
        a: "Open the My Telenor app — the bill is on the home screen. If the app does not show it, dial *444# or call the helpline on 345.",
      },
      {
        q: "Can I check a Telenor bill on MyBillPak?",
        a: "No. MyBillPak's live lookup covers the 11 PITC electricity companies only, and a Telenor bill is checked on Telenor's own channels. MyBillPak never asks for your password or OTP.",
      },
      {
        q: "How do I pay my Telenor postpaid bill?",
        a: "In the My Telenor app, on the postpaid page, or through your bank's mobile app, Easypaisa or JazzCash using your mobile number.",
      },
    ],
  }),

  /* ---------------------------------------------------------------- */
  /* Ufone postpaid bill                                               */
  /* ID: 11-digit mobile number. My Ufone app, *124# balance,          */
  /* ufone.com/postpaid. Helpline 333.                                 */
  /* ---------------------------------------------------------------- */
  infoRoute({
    path: "/ufone-bill/",
    label: "Ufone Bill",
    title: "Ufone Postpaid Bill Check Online 2026 | MyBillPak",
    description:
      "Check your Ufone postpaid bill in 2026: use the My Ufone app, dial *124# for balance, or visit the postpaid page — plus helpline 333 and payment options.",
    hubLabel: "Help Center",
    hubHref: "/help-center/",
    siblings: CELLULAR_SIBLINGS,
    content: [
      {
        type: "handoff",
        provider: "ufone",
      },
      {
        type: "links",
        items: [
          { label: "Jazz Bill", href: "/jazz-bill/" },
          { label: "Zong Bill", href: "/zong-bill/" },
          { label: "Telenor Bill", href: "/telenor-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
        ],
      },
    ],
    findId: [
      {
        type: "paragraph",
        text: "Your postpaid bill is tied to your 11-digit Ufone mobile number (starting with 03). The My Ufone app shows the current bill, the due date and your usage; the same number signs you in. Ufone also sends a bill SMS every month to the registered number.",
      },
    ],
    faq: [
      {
        q: "How do I check my Ufone postpaid bill?",
        a: "Open the My Ufone app and sign in with your number — the current bill, due date and usage are on the home screen. Or dial *124# for your balance, or open ufone.com/postpaid in a browser.",
      },
      {
        q: "What is the Ufone balance check code?",
        a: "*124#. Dial it from your Ufone number to check your balance.",
      },
      {
        q: "Can I check my Ufone bill online?",
        a: "Yes, in the My Ufone app or on the postpaid page at ufone.com/postpaid. Ufone also sends a bill SMS every month to the registered number.",
      },
      {
        q: "I did not get my Ufone bill SMS. What now?",
        a: "Open the My Ufone app — the bill is on the home screen. If the app does not show it, dial *124# or call the helpline on 333.",
      },
      {
        q: "Can I check a Ufone bill on MyBillPak?",
        a: "No. MyBillPak's live lookup covers the 11 PITC electricity companies only, and a Ufone bill is checked on Ufone's own channels. MyBillPak never asks for your password or OTP.",
      },
      {
        q: "How do I pay my Ufone postpaid bill?",
        a: "In the My Ufone app, on the postpaid page, or through your bank's mobile app, Easypaisa or JazzCash using your mobile number.",
      },
    ],
  }),
  /* ---------------------------------------------------------------- */
  /* Punjab e-Challan (PSCA)                                            */
  /* Portal: echallan.psca.gop.pk — plate + CNIC-or-chassis + captcha  */
  /* (verified from the portal's own page source, Dec 2026). Payment:  */
  /* PSID via e-Pay Punjab / banking / ATM / JazzCash / Easypaisa.     */
  /* Helpline 15 option 6 (PakWheels); genuine SMS only from 9915      */
  /* (PSCA advisory Sep 2026). SMS 8119/9988 from the brief could NOT  */
  /* be verified for e-challan (8119 is K-Electric's SMS) — not used.  */
  /* ---------------------------------------------------------------- */
  infoRoute({
    path: "/punjab-e-challan/",
    label: "Punjab e-Challan",
    title: "Punjab e-Challan Check Online 2026 | MyBillPak",
    description:
      "Check your Punjab e-challan online by plate number and CNIC on the official PSCA portal. See the fine, pay by PSID, and dispute a wrong challan online.",
    hubLabel: "Vehicle & Challan Checks",
    hubHref: "/vehicle-challan/",
    siblings: CHALLAN_SIBLINGS,
    usesUrdu: true,
    howTo: {
      name: "How to check a Punjab e-challan",
      steps: [
        "Open the PSCA portal at echallan.psca.gop.pk and enter the plate number.",
        "Enter the registered owner's 13-digit CNIC without dashes, or the chassis number from the registration book.",
        "Complete the security code and read the challan — the violation, the photo, the amount and the PSID.",
      ],
    },
    content: [
      { type: "handoff", provider: "punjab-echallan" },
      {
        type: "heading",
        level: 2,
        text: "What is a Punjab e-challan?",
      },
      {
        type: "paragraph",
        text: "A Punjab e-challan is a traffic fine issued by the Punjab Safe Cities Authority (PSCA) from its Safe City camera network. The cameras read the number plate when a violation is recorded — red-light jumping, speeding, lane violations and riding without a helmet among them — and the challan is issued to the registered owner, not the driver. It reaches the owner by post and by SMS, and it is logged against the vehicle in the system. PSCA's homepage listed 19,629 cameras in November 2026.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to check a Punjab e-challan in 3 steps",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Open the PSCA portal at echallan.psca.gop.pk and enter the plate number.",
          "Enter the registered owner's 13-digit CNIC without dashes, or the chassis number from the registration book.",
          "Complete the security code and read the challan — the violation, the photo, the amount and the PSID.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "How to pay a Punjab e-challan",
      },
      {
        type: "paragraph",
        text: "Every challan carries a PSID (Payment Slip ID). Note it from the portal, then pay it through the e-Pay Punjab app, internet or mobile banking, an ATM, JazzCash or Easypaisa. Check the portal again after 24 to 48 hours — if the challan still shows as unpaid, confirm the payment with your bank or wallet first, then contact PSCA on 15 (option 6) with the receipt and PSID.",
      },
      {
        type: "heading",
        level: 2,
        text: "What happens if you don't pay",
      },
      {
        type: "paragraph",
        text: "An unpaid e-challan does not expire — it stays on the vehicle record. The Excise office will not process an ownership transfer or a token tax renewal while challans are unpaid, and traffic officers can see the unpaid challans when they scan a plate at a checkpoint. Each violation also costs 2 to 4 penalty points, and a licence is suspended at 20 points in a year. In serious cases — many unpaid challans, or cloned plates — the vehicle can be impounded. Clear the challans before you sell the car or renew the token.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to dispute a wrong challan",
      },
      {
        type: "paragraph",
        text: "If the photo shows a different vehicle, plate or colour, do not pay it. Log in on the PSCA portal, open the Review section, select the challan and submit the form with evidence — your registration book, a clear photo of your own plate, or proof the vehicle was elsewhere. PSCA says a challan proven wrong is cancelled within 24 hours of verification. You can also email the same evidence to etclhr@psca.gop.pk. If the review is rejected, the fine stands — pay it rather than ignoring it.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Genuine PSCA messages come only from 9915 and never include a payment link. A challan SMS from any other number, or with a link asking you to pay, is fake — pay only through the official portal, e-Pay Punjab, your bank, JazzCash or Easypaisa.",
      },
      {
        type: "links",
        items: [
          { label: "Islamabad e-Challan", href: "/islamabad-e-challan/" },
          { label: "Punjab Vehicle Verification", href: "/punjab-vehicle-verification/" },
          { label: "Sindh Vehicle Verification", href: "/sindh-vehicle-verification/" },
          { label: "Vehicle & Challan Checks", href: "/vehicle-challan/" },
        ],
      },
    ],
    findId: [
      {
        type: "paragraph",
        text: "You need two things: the plate number, as printed on the number plate (letters then digits, e.g. ABC-1234), and either the registered owner's 13-digit CNIC without dashes or the chassis number from the registration book. The PSCA portal asks for both, plus a captcha. Only the plate number is copied and saved here — the CNIC or chassis number is typed again on the portal.",
      },
      {
        type: "heading",
        level: 2,
        text: "اپنا چالان کیسے چیک کریں",
        lang: "ur",
      },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "اپنی گاڑی کی نمبر پلیٹ دیکھیں اور حروف اور ہندسے ویسے ہی لکھیں جیسے پلیٹ پر ہیں — مثلاً ABC-1234۔",
          "رجسٹرڈ مالک کا 13 ہندسوں کا شناختی کارڈ نمبر بغیر ڈیش کے لکھیں، یا رجسٹریشن بک سے چیسس نمبر۔",
          "اوپر والے خانوں میں نمبر لکھ کر بٹن دبائیں — آپ کا نمبر کاپی ہو جائے گا اور سرکاری پورٹل کھل جائے گا۔",
          "پورٹل پر نمبر پیسٹ کریں، سیکیورٹی کوڈ مکمل کریں اور اپنا چالان دیکھیں۔",
        ],
      },
    ],
    faq: [
      {
        q: "Can I check my Punjab e-challan on MyBillPak?",
        a: "No. Punjab e-challans live on the PSCA portal, which asks for the plate number plus the owner's CNIC or chassis number and a security code — another website cannot read it. This page checks your plate format, copies it, and opens the official PSCA portal, where you paste it and complete the check.",
      },
      {
        q: "Do I need my CNIC or my chassis number?",
        a: "Either one. The PSCA portal asks for the plate number and then the CNIC or chassis number — the registered owner's 13-digit CNIC without dashes, or the chassis number from the registration book. Both work; you do not need both.",
      },
      {
        q: "How do I pay a Punjab e-challan?",
        a: "The challan carries a PSID (Payment Slip ID). Pay it through the e-Pay Punjab app, internet or mobile banking, an ATM, JazzCash or Easypaisa — any of these accepts a PSID. Do not pay a challan from a link in a text message; genuine PSCA messages come only from 9915 and never include a payment link.",
      },
      {
        q: "Punjab e-challan kaise check karein?",
        a: "Plate number aur malik ka CNIC ya chassis number tayyar rakhein, phir oopar wale form mein plate likhein — button aap ko PSCA ke official portal par le jayega, jahan number paste kar ke captcha mukammal karein aur challan dekhein.",
      },
      {
        q: "I got a challan for a vehicle I sold. What do I do?",
        a: "Dispute it on the PSCA portal's review section with your proof (sale deed or transfer papers). PSCA says a wrong challan is cancelled within 24 hours of the review. If the vehicle is still registered in your name, transfer it at the Excise office so future challans stop coming to you.",
      },
      {
        q: "What is the PSCA e-challan helpline?",
        a: "Dial 15 and choose option 6 for e-challan help. Genuine challan SMS come only from 9915 — any message from another number asking you to pay a challan is fake.",
      },
      {
        q: "Do Punjab e-challans expire?",
        a: "No. An unpaid e-challan stays on the vehicle record permanently — it does not disappear with time. It can block an ownership transfer and a token tax renewal until it is paid.",
      },
      {
        q: "What happens if I don't pay a Punjab e-challan?",
        a: "The Excise office will not transfer the vehicle or renew its token tax while challans are unpaid, and the fine stays on the record. Each violation also costs 2 to 4 penalty points, and a licence is suspended at 20 points in a year. In serious cases the vehicle can be impounded.",
      },
    ],
  }),
  /* ---------------------------------------------------------------- */
  /* Islamabad e-Challan (ITP)                                           */
  /* Portal: traffic.islamabadpolice.gov.pk/Echallan — plate OR CNIC   */
  /* + captcha (three independent guides, Oct 2026; the VM cannot      */
  /* reach the portal directly). Helplines: 1915 (ITP) and             */
  /* 051-9001541 (e-challan queries). Rawalpindi is NOT on this        */
  /* portal — it is Punjab (PSCA).                                       */
  /* ---------------------------------------------------------------- */
  infoRoute({
    path: "/islamabad-e-challan/",
    label: "Islamabad e-Challan",
    title: "Islamabad e-Challan Check Online 2026 | MyBillPak",
    description:
      "Check your Islamabad e-challan online by vehicle number or CNIC on the official ITP portal. See the fine, pay it online, and find the 1915 helpline.",
    hubLabel: "Vehicle & Challan Checks",
    hubHref: "/vehicle-challan/",
    siblings: CHALLAN_SIBLINGS,
    usesUrdu: true,
    howTo: {
      name: "How to check an Islamabad e-challan",
      steps: [
        "Open islamabadpolice.gov.pk, find E-Challan Verification in the Services section, and open the portal it links to.",
        "Choose Vehicle Number or CNIC and type it without dashes.",
        "Enter the captcha, press Verify Challan, and read the violation, the photo and the amount.",
      ],
    },
    content: [
      { type: "handoff", provider: "islamabad-echallan" },
      {
        type: "heading",
        level: 2,
        text: "What is an Islamabad e-challan?",
      },
      {
        type: "paragraph",
        text: "An Islamabad e-challan is a traffic ticket issued by the Islamabad Traffic Police (ITP) from Safe City camera footage. The camera reads the plate, the ticket is issued against the registered owner, and it reaches the owner as an SMS e-ticket on the mobile number linked to the vehicle in the excise record. Keep that SMS — it carries the ticket number you need for every later step.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to check an Islamabad e-challan in 3 steps",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Open islamabadpolice.gov.pk, find E-Challan Verification in the Services section, and open the portal it links to.",
          "Choose Vehicle Number or CNIC and type it without dashes.",
          "Enter the captcha, press Verify Challan, and read the violation, the photo and the amount.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "How to pay an Islamabad e-challan",
      },
      {
        type: "paragraph",
        text: "Pay through the secure payment option on the ITP portal — the payment runs on the 1LINK bill-payment rail, using the PSID or the SMS e-ticket ID. You can also pay through your bank's app or a mobile wallet using the same payment reference, or in person at your zone's ITP challan branch. Save the receipt and check the portal again after a day. If the portal will not load, call 051-9001541 or the ITP helpline 1915.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to dispute a wrong challan",
      },
      {
        type: "paragraph",
        text: "Safe City cameras use automatic number-plate recognition, and misreads happen. Call 1915 first and explain the challan is not against your vehicle — the helpline can note the complaint and tell you whether it qualifies for review. Then visit the Traffic Facilitation Center's dispute resolution desk in F-8 or H-8 with your registration card, CNIC and the challan printout; the committee re-checks the camera footage, and decisions are typically made the same day or the next day. If the footage does not show your vehicle, the challan is cancelled. A dedicated counter at the ICT Police counter in the Pakistan Asaan Khidmat Center also takes e-challan complaints with camera-evidence review.",
      },
      {
        type: "callout",
        tone: "info",
        text: "A challan usually appears on the portal within 12 to 24 hours of the violation. If nothing shows after 24 to 48 hours, call 1915 before concluding there is no fine.",
      },
      {
        type: "links",
        items: [
          { label: "Punjab e-Challan", href: "/punjab-e-challan/" },
          { label: "Punjab Vehicle Verification", href: "/punjab-vehicle-verification/" },
          { label: "Sindh Vehicle Verification", href: "/sindh-vehicle-verification/" },
          { label: "Vehicle & Challan Checks", href: "/vehicle-challan/" },
        ],
      },
    ],
    findId: [
      {
        type: "paragraph",
        text: "You need one thing: the plate number as on the vehicle (e.g. ABC-1234), or the registered owner's 13-digit CNIC without dashes. The ITP portal accepts either, plus a captcha. Rawalpindi plates are not on this portal — Rawalpindi is in Punjab, so its challans are on the PSCA portal.",
      },
      {
        type: "heading",
        level: 2,
        text: "اپنا چالان کیسے چیک کریں",
        lang: "ur",
      },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "اپنی گاڑی کی نمبر پلیٹ دیکھیں اور نمبر ویسا ہی لکھیں جیسا پلیٹ پر ہے — مثلاً ABC-1234۔",
          "نمبر پلیٹ نہیں ہے تو مالک کا 13 ہندسوں کا شناختی کارڈ نمبر بغیر ڈیش کے لکھیں۔",
          "اوپر والے خانے میں نمبر لکھ کر بٹن دبائیں — آپ کا نمبر کاپی ہو جائے گا اور اسلام آباد ٹریفک پولیس کا پورٹل کھل جائے گا۔",
          "پورٹل پر نمبر پیسٹ کریں اور سیکیورٹی کوڈ مکمل کریں۔",
        ],
      },
    ],
    faq: [
      {
        q: "Can I check my Islamabad e-challan on MyBillPak?",
        a: "No. Islamabad e-challans live on the Islamabad Traffic Police portal, which asks for the vehicle number or CNIC plus a captcha — another website cannot read it. This page checks your format, copies the number, and opens the official ITP portal, where you paste it and complete the check.",
      },
      {
        q: "Do I search by plate number or by CNIC?",
        a: "Either. The ITP portal accepts the vehicle number as on the plate, or the registered owner's 13-digit CNIC without dashes. Use whichever you have — the result is the same.",
      },
      {
        q: "My challan is from Rawalpindi. Is it on this portal?",
        a: "No. Rawalpindi is in Punjab, so its challans are issued by the Punjab Safe Cities Authority and checked on the PSCA portal — use the Punjab e-Challan page on this site instead.",
      },
      {
        q: "Islamabad e-challan check karne ka tarika kya hai?",
        a: "Plate number ya malik ka CNIC tayyar rakhein, oopar wale form mein likhein — button aap ko Islamabad Traffic Police ke official portal par le jayega, jahan number paste kar ke captcha mukammal karein aur challan dekhein.",
      },
      {
        q: "How do I pay an Islamabad e-challan?",
        a: "Pay through the secure payment option on the ITP portal, or at designated bank branches and through banking apps that list ITP as a biller. Keep the payment receipt until the challan shows as paid on the portal.",
      },
      {
        q: "What number do I call about an Islamabad e-challan?",
        a: "The ITP traffic helpline is 1915. For e-challan queries you can also call 051-9001541. In an emergency, dial 15.",
      },
      {
        q: "How do I dispute a wrong Islamabad e-challan?",
        a: "Call 1915 first, then visit the Traffic Facilitation Center's dispute resolution desk in F-8 or H-8 with your registration card, CNIC and the challan printout. The committee re-checks the camera footage, and decisions are typically made the same day or the next day.",
      },
      {
        q: "How long does an Islamabad challan take to appear on the portal?",
        a: "Usually within 12 to 24 hours of the violation. If nothing shows after 24 to 48 hours, call the ITP helpline 1915 before concluding there is no fine.",
      },
    ],
  }),
  /* ---------------------------------------------------------------- */
  /* Punjab Vehicle Verification (MTMIS)                                */
  /* Portal: mtmis.excise.punjab.gov.pk — plate + REGISTRATION DATE    */
  /* (required) + captcha (verified 14 Nov 2026; the VM cannot reach   */
  /* the portal directly — firewall blocks the fetcher). SMS 8785      */
  /* (PITB launch note + guides) and helpline 1035 (dept website).    */
  /* ---------------------------------------------------------------- */
  infoRoute({
    path: "/punjab-vehicle-verification/",
    label: "Punjab Vehicle Verification",
    title: "Punjab Vehicle Verification Online 2026 | MyBillPak",
    description:
      "Verify a Punjab vehicle online by registration number and date on the official MTMIS portal. Check the owner and token tax — or text the number to 8785.",
    hubLabel: "Vehicle & Challan Checks",
    hubHref: "/vehicle-challan/",
    siblings: VEHICLE_SIBLINGS,
    usesUrdu: true,
    howTo: {
      name: "How to verify a Punjab vehicle",
      steps: [
        "Check the MTMIS record — owner, chassis, engine and token tax paid up to.",
        "Match the chassis number stamped on the body and the engine number on the block against the book.",
        "Check the vehicle has no unpaid e-challans — in Punjab, unpaid challans block the ownership transfer.",
        "Deal only with the registered owner, or someone with a valid transfer letter in the owner's name.",
      ],
    },
    content: [
      { type: "handoff", provider: "punjab-vehicle" },
      {
        type: "heading",
        level: 2,
        text: "What does the MTMIS record show?",
      },
      {
        type: "table",
        headers: ["Record field", "What it tells you"],
        rows: [
          [
            "Owner name",
            "The registered owner — deal only with this person, or someone with a valid transfer letter in their name.",
          ],
          [
            "Make, model and year",
            "The vehicle as registered — it must match the car in front of you.",
          ],
          [
            "Chassis number",
            "The car's real ID — match it against the number stamped on the body.",
          ],
          [
            "Engine number",
            "Match it against the number on the engine block.",
          ],
          ["Colour and category", "Must match the vehicle itself."],
          [
            "Token tax paid up to",
            "Whether the annual tax is current — or pending.",
          ],
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "How to pay Punjab token tax online",
      },
      {
        type: "paragraph",
        text: "Open the e-Pay Punjab app, choose Excise & Taxation, then Token Tax, and enter the registration number. The app shows the amount due; generate the PSID and pay it through internet or mobile banking, an ATM, JazzCash or Easypaisa, or over the counter at a bank. Save the receipt — the payment reflects on the MTMIS record, so a later check shows it as paid.",
      },
      {
        type: "heading",
        level: 2,
        text: "Punjab token tax rates 2026–27",
      },
      {
        type: "table",
        headers: ["Vehicle", "Token tax 2026–27"],
        rows: [
          ["Cars up to 1,000cc", "Rs 20,000 — one-time"],
          ["Cars 1,001–2,000cc", "0.3% of the invoice price, every year"],
          ["Cars above 2,000cc", "0.4% of the invoice price, every year"],
          ["Motorcycles", "One-time lifetime token"],
        ],
      },
      {
        type: "paragraph",
        text: "Pay the full year's tax by 31 August and the Excise Department gives a 10% rebate. The rate is worked out on the invoice price, not today's market value — for your exact amount, use the Excise tax calculator on excise.punjab.gov.pk before generating the PSID.",
      },
      {
        type: "heading",
        level: 2,
        text: "Buying a used car? Check this first",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Check the MTMIS record — owner, chassis, engine and token tax paid up to.",
          "Match the chassis number stamped on the body and the engine number on the block against the book.",
          "Check the vehicle has no unpaid e-challans — in Punjab, unpaid challans block the ownership transfer.",
          "Deal only with the registered owner, or someone with a valid transfer letter in the owner's name.",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "There is no SMS check for challans — 8785 is for the vehicle record only. Text the registration number to 8785 and the owner, chassis, engine and token tax details come back by reply.",
      },
      {
        type: "links",
        items: [
          { label: "Sindh Vehicle Verification", href: "/sindh-vehicle-verification/" },
          { label: "Punjab e-Challan", href: "/punjab-e-challan/" },
          { label: "Islamabad e-Challan", href: "/islamabad-e-challan/" },
          { label: "Vehicle & Challan Checks", href: "/vehicle-challan/" },
        ],
      },
    ],
    findId: [
      {
        type: "paragraph",
        text: "You need two things: the registration number as printed on the plate and the registration book (e.g. ABC-1234), and the registration date from the book or smart card. The MTMIS form marks the date required — it will not search without it. Only the number is copied and saved here — the date is picked again on the portal.",
      },
      {
        type: "heading",
        level: 2,
        text: "گاڑی کی تصدیق کیسے کریں",
        lang: "ur",
      },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "گاڑی کی نمبر پلیٹ یا رجسٹریشن بک دیکھیں اور رجسٹریشن نمبر ویسا ہی لکھیں — مثلاً ABC-1234۔",
          "رجسٹریشن بک یا سمارٹ کارڈ سے رجسٹریشن کی تاریخ دیکھیں — پورٹل تاریخ کے بغیر تلاش نہیں کرتا۔",
          "اوپر والے خانوں میں نمبر اور تاریخ لکھ کر بٹن دبائیں — آپ کا نمبر کاپی ہو جائے گا اور MTMIS پورٹل کھل جائے گا۔",
          "پورٹل پر نمبر پیسٹ کریں، تاریخ منتخب کریں اور سیکیورٹی کوڈ مکمل کریں۔",
        ],
      },
    ],
    faq: [
      {
        q: "Can I check a Punjab vehicle on MyBillPak?",
        a: "No. Punjab vehicle records live on the MTMIS portal of the Excise Department, which asks for the registration number and date plus a captcha — another website cannot read it. This page checks your number format, copies it, and opens the official MTMIS portal, where you paste it and complete the check.",
      },
      {
        q: "Why does the portal ask for a registration date?",
        a: "The current MTMIS form marks the registration date required — it will not search without it. The date is on the registration book or the smart card. Pick it from the calendar on this page and again on the portal.",
      },
      {
        q: "What number formats does the MTMIS portal accept?",
        a: "The portal's own examples are LXZ 123, LXZ 0123, LXZ 1111 and LXZ-07-1111 — the letters from the plate followed by the digits. Enter your number the same way, without spaces or dashes, and it will be accepted.",
      },
      {
        q: "Can I check a Punjab vehicle by SMS?",
        a: "Yes. Text the registration number to 8785 and the owner, chassis, engine and token tax details come back by reply. The SMS check works for Punjab-registered vehicles only.",
      },
      {
        q: "What does the MTMIS record show?",
        a: "The owner's name and father or husband name, make, model and year, chassis and engine numbers, colour, vehicle category, the token tax paid up to, and any pending tax.",
      },
      {
        q: "The record doesn't match the car. What do I do?",
        a: "Stop the deal. Check the chassis and engine numbers stamped on the car itself against the registration book, and contact the district Excise office — the Excise helpline is 1035. Never pay for a vehicle whose book, plate and MTMIS record do not agree.",
      },
      {
        q: "How do I pay Punjab token tax online?",
        a: "In the e-Pay Punjab app, choose Excise & Taxation, then Token Tax, enter the registration number and generate the PSID. Pay the PSID through internet or mobile banking, an ATM, JazzCash or Easypaisa, or over the counter at a bank. Pay the full year's tax by 31 August for a 10% rebate.",
      },
      {
        q: "What are the Punjab token tax rates for 2026–27?",
        a: "Cars up to 1,000cc pay Rs 20,000 once; cars from 1,001 to 2,000cc pay 0.3% of the invoice price every year; cars above 2,000cc pay 0.4% every year; motorcycles pay a one-time lifetime token.",
      },
    ],
  }),
  /* ---------------------------------------------------------------- */
  /* Sindh Vehicle Verification (Excise Sindh)                         */
  /* Portal: excise.gos.pk/online-services/vehicle-verification —     */
  /* category (two/four-wheeler) + plate + security check (urdupoint,  */
  /* 9 Nov 2026, official link). Call centre (021) 111-374-634; CPLC  */
  /* stolen check 1102 / 021-35662222 / 021-35682222. No SMS option.   */
  /* ---------------------------------------------------------------- */
  infoRoute({
    path: "/sindh-vehicle-verification/",
    label: "Sindh Vehicle Verification",
    title: "Sindh Vehicle Verification Online 2026 | MyBillPak",
    description:
      "Verify a Sindh vehicle online by registration number on the official Excise Sindh portal. Check the owner and record for Karachi and all Sindh plates.",
    hubLabel: "Vehicle & Challan Checks",
    hubHref: "/vehicle-challan/",
    siblings: VEHICLE_SIBLINGS,
    usesUrdu: true,
    howTo: {
      name: "How to verify a Sindh vehicle",
      steps: [
        "Open excise.gos.pk and choose Vehicle Verification under Online Services.",
        "Pick the vehicle category — four-wheeler for a car, two-wheeler for a motorcycle.",
        "Enter the registration number as on the plate and complete the security check — or search by the owner's CNIC to list every vehicle in that name.",
      ],
    },
    content: [
      { type: "handoff", provider: "sindh-vehicle" },
      {
        type: "heading",
        level: 2,
        text: "What does the Sindh record show?",
      },
      {
        type: "paragraph",
        text: "The Excise Sindh record shows the owner's name, the make, model year and engine number, the tax payment status, and the CPLC, safe-custody and HPA status — whether the vehicle is clear with the police. It does not show the registration date or the chassis number, so match those two from the registration book itself, and from the numbers stamped on the vehicle.",
      },
      {
        type: "heading",
        level: 2,
        text: "Plates now belong to the owner, not the car",
      },
      {
        type: "paragraph",
        text: "Since 16 February 2026, Sindh number plates are linked to the owner's CNIC under the Provincial Motor Vehicles (Amendment) Act 2024, and the seller may keep the plate when the car is sold. That makes the chassis number — not the plate — the car's real identity. When you buy, trust the chassis number stamped on the body over anything on the plate.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to check a Sindh vehicle in 3 steps",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Open excise.gos.pk and choose Vehicle Verification under Online Services.",
          "Pick the vehicle category — four-wheeler for a car, two-wheeler for a motorcycle.",
          "Enter the registration number as on the plate and complete the security check — or search by the owner's CNIC to list every vehicle in that name.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "How to pay Sindh motor vehicle tax",
      },
      {
        type: "paragraph",
        text: "Pay through the Excise Department's online portal and banking apps, or the Epayment GOS app. The record's tax status shows whether the tax is paid or pending — check it before you buy, and keep the receipt after you pay. The Sindh Excise call centre is (021) 111-374-634.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "A clean Excise record does not prove a vehicle is not stolen. For a stolen-vehicle check, call the Citizens-Police Liaison Committee (CPLC) Karachi on 1102, 021-35662222 or 021-35682222 with the registration, engine and chassis numbers.",
      },
      {
        type: "links",
        items: [
          { label: "Punjab Vehicle Verification", href: "/punjab-vehicle-verification/" },
          { label: "Punjab e-Challan", href: "/punjab-e-challan/" },
          { label: "Islamabad e-Challan", href: "/islamabad-e-challan/" },
          { label: "Vehicle & Challan Checks", href: "/vehicle-challan/" },
        ],
      },
    ],
    findId: [
      {
        type: "paragraph",
        text: "You need the registration number as printed on the number plate (e.g. ABC-123 or KHI-1234). On the portal you also pick the vehicle category — two-wheeler or four-wheeler — before the search. The portal also offers a search by CNIC, if you know the owner's 13-digit number.",
      },
      {
        type: "heading",
        level: 2,
        text: "گاڑی کی تصدیق کیسے کریں",
        lang: "ur",
      },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "گاڑی کی نمبر پلیٹ دیکھیں اور رجسٹریشن نمبر ویسا ہی لکھیں — مثلاً ABC-123 یا KHI-1234۔",
          "اوپر والے خانے میں نمبر لکھ کر بٹن دبائیں — آپ کا نمبر کاپی ہو جائے گا اور سندھ ایکسائز کا پورٹل کھل جائے گا۔",
          "پورٹل پر گاڑی کی قسم منتخب کریں — دو پہیہ یا چار پہیہ — اور نمبر پیسٹ کریں۔",
          "شناختی کارڈ سے بھی تلاش ممکن ہے — پورٹل پر CNIC والا آپشن استعمال کریں۔",
        ],
      },
    ],
    faq: [
      {
        q: "Can I check a Sindh vehicle on MyBillPak?",
        a: "No. Sindh vehicle records live on the Excise Department's portal, which asks for the vehicle category and registration number plus a security check — another website cannot read it. This page checks your number format, copies it, and opens the official Excise Sindh portal, where you paste it and complete the check.",
      },
      {
        q: "What do I enter on the Sindh portal?",
        a: "Pick the vehicle category — two-wheeler or four-wheeler — then enter the registration number as on the plate. The portal also offers a search by the owner's CNIC if you know the 13-digit number.",
      },
      {
        q: "Does it work for Karachi plates?",
        a: "Yes. Karachi, Hyderabad and all other Sindh registrations are checked on the same Excise Sindh portal.",
      },
      {
        q: "Sindh vehicle verification kaise karein?",
        a: "Registration number tayyar rakhein, oopar wale form mein likhein — button aap ko Excise Sindh ke official portal par le jayega, jahan category chunein, number paste karein aur security check mukammal karein.",
      },
      {
        q: "How do I check if a Sindh vehicle is stolen?",
        a: "A clean Excise record does not prove a vehicle is not stolen — always check the chassis and engine numbers on the vehicle itself. For a stolen-vehicle check, call the Citizens-Police Liaison Committee (CPLC) Karachi on 1102, 021-35662222 or 021-35682222 with the registration, engine and chassis numbers.",
      },
      {
        q: "How do I pay Sindh motor vehicle tax?",
        a: "Through the Excise Department's online portal and banking apps, or the Epayment GOS app. The Sindh Excise call centre is (021) 111-374-634.",
      },
      {
        q: "What does the Sindh vehicle record show — and what doesn't it?",
        a: "It shows the owner's name, make, model year and engine number, the tax status, and the CPLC, safe-custody and HPA status. It does not show the registration date or the chassis number — match those from the registration book and the numbers stamped on the vehicle.",
      },
      {
        q: "Do Sindh number plates stay with the car when it is sold?",
        a: "No. Since 16 February 2026, Sindh plates are linked to the owner's CNIC and the seller may keep the plate. The chassis number is now the car's real identity — trust it over the plate.",
      },
    ],
  }),
];
