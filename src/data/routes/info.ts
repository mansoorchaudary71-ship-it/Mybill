/**
 * Informational utility pages (Wave 2C).
 *
 * 21 pages, all kind 'info', lookup 'informational'. None of these pages
 * fetches a bill: MyBillPak's live lookup covers the 11 PITC electricity
 * companies only. Each page explains what ID the provider asks for, links
 * to that provider's OFFICIAL portal (where the bill is actually checked),
 * lists verified helplines, and answers page-specific FAQs. The 20
 * registry providers (everything except AJK) carry a Mode B handoff
 * block: a validated ID input, a save toggle, and a button that copies
 * the ID and opens the verified official portal.
 *
 * Verification rule applied throughout: every ID format, portal URL,
 * helpline and tariff figure below was checked against a citable source
 * (web search, Dec 2026). Anything that could not be verified was left
 * out in general terms instead of guessed — see the per-page notes.
 *
 * Rendering note (Wave 1 contract gap): src/router/routes.ts says a
 * route may omit `component` and render from content+faq, but App.tsx
 * only renders routes that HAVE a component (otherwise it shows the 404
 * page). So each record here points at the tiny generic `InfoPage`
 * below, defined in this file, which renders the record's own content +
 * faq through ContentBlocks. No App.tsx change was needed.
 */

import { createElement, type ReactElement } from "react";
import { ContentBlocks } from "../../components/ContentBlocks";
import {
  getRoute,
  type ContentBlock,
  type RouteRecord,
} from "../../router/routes";
import { SITE_URL, useRouteLocation } from "../../router/router";

/**
 * Generic renderer for content+faq info pages. Reads the current route
 * record (via the router context, so SSR prerender and client agree)
 * and renders its H1, content blocks and FAQ accordion. Mirrors the
 * layout DiscoPage uses for its content/FAQ sections.
 */
function InfoPage(): ReactElement {
  const { path } = useRouteLocation();
  const route = getRoute(path);
  const content = route?.content ?? [];
  const faq = route?.faq ?? [];
  const h1 = (route?.title ?? "MyBillPak").replace(/ \| MyBillPak$/, "");
  return createElement(
    "div",
    { className: "space-y-8" },
    createElement(
      "section",
      { className: "pt-2 space-y-3" },
      createElement(
        "h1",
        {
          className:
            "text-2xl sm:text-3xl font-semibold tracking-[-0.01em] text-ink",
        },
        h1,
      ),
    ),
    content.length > 0
      ? createElement(
          "section",
          {
            className:
              "bg-surface rounded-3xl border border-line shadow-oneui p-6 sm:p-8",
          },
          createElement(ContentBlocks, { blocks: content }),
        )
      : null,
    faq.length > 0
      ? createElement(
          "section",
          { className: "space-y-4" },
          createElement(
            "h2",
            { className: "text-2xl font-semibold tracking-[-0.01em] text-ink" },
            "Frequently asked questions",
          ),
          createElement(ContentBlocks, {
            blocks: [{ type: "faq", items: faq } as ContentBlock],
          }),
        )
      : null,
  );
}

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
  faq: Array<{ q: string; a: string }>;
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
    faq: spec.faq,
    lookup: "informational",
    /** The Urdu bill guide on this page needs the Nastaliq fallback font. */
    usesUrdu: true,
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
          { label: "Bill Payment Status Checker", href: "/tools/bill-payment-status/" },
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
        type: "paragraph",
        text: "This page explains how to check a K-Electric bill online with the 13-digit account number printed at the top right of any KE bill. Use the official ke.com.pk portal, the KE Live app, WhatsApp or SMS — MyBillPak does not fetch KE bills, because K-Electric runs its own billing system, separate from PITC. Checking is free and needs no sign-up.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBillPak does not fetch K-Electric bills. The electricity lookup on this site covers the 11 PITC electricity companies only. K-Electric is a private company with its own billing system, separate from PITC — check your bill on its official site below.",
      },
      { type: "heading", level: 2, text: "What you need: your 13-digit account number" },
      {
        type: "paragraph",
        text: "Every K-Electric bill prints a 13-digit account number at the top right — the single number KE asks for online, in its app, on WhatsApp and by SMS. An 8-digit consumer number is printed near it, but that one is mainly for manual complaints and new-connection applications, not for the online check. The account number never changes from month to month, so keep a photo of an old bill on your phone.",
      },
      {
        type: "table",
        headers: ["What you need", "Details"],
        rows: [
          ["Account number", "13 digits, top right of any KE bill"],
          ["Consumer number", "8 digits, printed nearby — not needed for the online check"],
          ["Where to find it", "Top right of any old K-Electric bill"],
          ["Sign-up or fee", "None for the website check — checking is free"],
        ],
      },
      { type: "heading", level: 2, text: "How to check your K-Electric bill on the official portal" },
      {
        type: "list",
        ordered: true,
        items: [
          "Open ke.com.pk and go to the Bills & e-Payments (Digital Bills and Payments) section.",
          "Enter your 13-digit account number.",
          "Your bill loads on screen, showing the billing month, units consumed, the amount payable within the due date and the higher amount payable after it, plus meter reading details.",
          "The same bill is also in the KE Live app, which adds a download button and lets one login hold several accounts.",
        ],
      },
      {
        type: "handoff",
        provider: "ke",
      },
      { type: "heading", level: 2, text: "Other official ways to get your KE bill" },
      {
        type: "list",
        items: [
          "WhatsApp: save 0348-0000118, send Hi and follow the menu for a duplicate bill.",
          "SMS: text REG followed by your 13-digit account number to 8119 to register once, then text BILL for the amount. You can also text LS for the load-shedding schedule.",
          "KE Live app: sign up once, add the account number, and open the bill or download the last six months of bills.",
        ],
      },
            { type: "heading", level: 2, text: "بل چیک کرنے کا طریقہ", lang: "ur" },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "اپنا پرانا K-Electric بل نکالیں اور اوپر دائیں جانب 13 ہندسوں کا اکاؤنٹ نمبر دیکھیں۔",
          "ke.com.pk کھولیں اور Bills & e-Payments سیکشن میں جائیں۔",
          "13 ہندسوں کا اکاؤنٹ نمبر لکھیں — 8 ہندسوں کا کنزیومر نمبر یہاں کام نہیں آئے گا۔",
          "آپ کا بل اسکرین پر کھل جائے گا — بلنگ کا مہینہ، یونٹ، آخری تاریخ کے اندر اور بعد کی رقم دیکھیں۔",
          "بل ڈاؤن لوڈ کرنے کے لیے KE Live ایپ استعمال کریں، یا واٹس ایپ پر 0348-0000118 کو Hi بھیج کر ڈپلیکیٹ بل منگوائیں۔",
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
          ["Official portal", "ke.com.pk"],
          ["Helpline", "118 or 99000"],
          ["WhatsApp", "0348-0000118 — send Hi for a duplicate bill"],
          ["SMS", "Text REG + account number to 8119"],
        ],
      },
{ type: "heading", level: 2, text: "Helpline and help" },
      {
        type: "paragraph",
        text: "If the number is correct and still does not work, call the electricity complaints helpline 118, or K-Electric on 99000. K-Electric also runs customer experience centres across Karachi for in-person help.",
      },
      { type: "heading", level: 2, text: "How to pay a K-Electric bill" },
      {
        type: "paragraph",
        text: "Pay the full bill in the KE Live app or on ke.com.pk by card or bank account, or through your bank's mobile app or wallet using the 13-digit account number.",
      },
            { type: "heading", level: 2, text: "Related bill checks and tools" },
      {
        type: "links",
        items: [
          { label: "AJK Electricity Bill", href: "/ajk-electricity-bill/" },
          { label: "LESCO Bill", href: "/lesco-bill/" },
          { label: "IESCO Bill", href: "/iesco-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
          { label: "Bill Payment Status Checker", href: "/tools/bill-payment-status/" },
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
        type: "paragraph",
        text: "This page explains how to check an SNGPL gas bill online on sngpl.com.pk with the 11-digit consumer number from any old bill. Enter the number and the captcha, and the bill opens. MyBillPak does not fetch gas bills — they are not on the PITC electricity system — so the check happens on SNGPL’s own site, free, no sign-up.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBillPak does not fetch SNGPL bills. The electricity lookup on this site covers the 11 PITC electricity companies only — gas bills are not on the PITC system at all. Check your gas bill on SNGPL's official site below.",
      },
      { type: "heading", level: 2, text: "What you need: your 11-digit consumer number" },
      {
        type: "paragraph",
        text: "Sui Northern Gas Pipelines Limited (SNGPL) supplies gas in Punjab, Khyber Pakhtunkhwa and Islamabad. Its bill form asks for exactly 11 digits — the consumer number printed in the top part of every bill, near your name and address. Some bills label it Account ID or Consumer No. If you are typing 14 digits, that is an electricity reference number, and it will not work here.",
      },
      {
        type: "table",
        headers: ["What you need", "Details"],
        rows: [
          ["Consumer number", "Exactly 11 digits, from the top of any old bill"],
          ["Security code", "The captcha shown on the form — type it once"],
          ["Where to find it", "Top part of any old SNGPL bill, near name and address"],
          ["Sign-up or fee", "None — checking is free"],
        ],
      },
      { type: "heading", level: 2, text: "How to check your SNGPL bill on the official portal" },
      {
        type: "list",
        ordered: true,
        items: [
          "Open sngpl.com.pk and choose Customer Services, then Get Your Gas Bill. The form is titled Consumer Bill.",
          "Type your 11-digit consumer number, digits only, with no spaces or dashes.",
          "Type the letters and numbers shown in the captcha image. If it is hard to read, press the refresh button beside it.",
          "Press Submit. The bill opens in a new window — print it or save it as a PDF. If nothing happens, your browser has probably blocked the pop-up; allow pop-ups for sngpl.com.pk and try again.",
        ],
      },
      {
        type: "handoff",
        provider: "sngpl",
      },
      {
        type: "callout",
        tone: "warning",
        text: "If you smell gas: do not switch any light or appliance on or off, do not light a match, and do not use your phone inside the house. Turn the stove off, open the windows and doors, leave the house, and call 1199 from outside. Never try to fix a gas leak yourself.",
      },
            { type: "heading", level: 2, text: "بل چیک کرنے کا طریقہ", lang: "ur" },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "اپنا پرانا SNGPL بل نکالیں اور اوپر والے حصے میں 11 ہندسوں کا کنزیومر نمبر دیکھیں۔",
          "sngpl.com.pk کھولیں، Customer Services میں جائیں اور Get Your Gas Bill منتخب کریں۔",
          "11 ہندسوں کا کنزیومر نمبر لکھیں — بغیر اسپیس یا ڈیش کے۔",
          "کیپچا میں نظر آنے والے حروف ویسے ہی ٹائپ کریں؛ مشکل لگے تو ریفریش بٹن دبائیں۔",
          "Submit دبائیں — بل نئی ونڈو میں کھلے گا، اسے پرنٹ کریں یا PDF محفوظ کر لیں۔",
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
          ["Official portal", "sngpl.com.pk"],
          ["Helpline", "1199 — round the clock"],
        ],
      },
{ type: "heading", level: 2, text: "Helpline and help" },
      {
        type: "paragraph",
        text: "For a gas leak, low pressure, no gas or a billing complaint, call SNGPL's helpline on 1199 — it runs round the clock. If you have no old bill at all, call 1199 or visit your nearest SNGPL office with your CNIC and address to get your consumer number. The SNGPL ConnectOn app also shows bills and takes complaints.",
      },
      { type: "heading", level: 2, text: "How to pay an SNGPL bill" },
      {
        type: "paragraph",
        text: "SNGPL lists internet banking, mobile banking, the SNGPL mobile app, Easypaisa, JazzCash and other wallets, ATMs, NADRA kiosks, any scheduled bank and post offices. The duplicate bill printout works at a bank counter.",
      },
            { type: "heading", level: 2, text: "Related bill checks and tools" },
      {
        type: "links",
        items: [
          { label: "SSGC Bill", href: "/ssgc-bill/" },
          { label: "AJK Electricity Bill", href: "/ajk-electricity-bill/" },
          { label: "K-Electric Bill", href: "/k-electric-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
          { label: "Bill Payment Status Checker", href: "/tools/bill-payment-status/" },
        ],
      },
{
        type: "cta",
        title: "More gas bills",
        text: "SNGPL covers the north; SSGC covers Sindh and Balochistan. See both gas bill guides.",
        label: "See all gas bills",
        href: "/gas-bills/",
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
        type: "paragraph",
        text: "This page explains how to check an SSGC gas bill at viewbill.ssgc.com.pk with the 10-digit customer number from any old bill. Type the number and the bill opens as a PDF to download or print. MyBillPak does not fetch gas bills — they are not on the PITC system — so the check happens on SSGC’s portal, free, no sign-up.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBillPak does not fetch SSGC bills. The electricity lookup on this site covers the 11 PITC electricity companies only — gas bills are not on the PITC system at all. Check your gas bill on SSGC's official portal below.",
      },
      { type: "heading", level: 2, text: "What you need: your 10-digit customer number" },
      {
        type: "paragraph",
        text: "Sui Southern Gas Company (SSGC) supplies piped gas in Sindh and Balochistan, including Karachi, Hyderabad, Sukkur, Larkana, Quetta and Gwadar. Its bill page asks for only one thing: the 10-digit customer number printed in the top section of any old bill, above the billing period. Do not use the meter serial number — the portal rejects it.",
      },
      {
        type: "table",
        headers: ["What you need", "Details"],
        rows: [
          ["Customer number", "Exactly 10 digits, from the top of any old bill"],
          ["Where to find it", "Top section of any old SSGC bill, above the billing period"],
          ["What opens", "Your current bill as a PDF — download or print it"],
          ["Sign-up or fee", "None — checking is free"],
        ],
      },
      { type: "heading", level: 2, text: "How to check your SSGC bill on the official portal" },
      {
        type: "list",
        ordered: true,
        items: [
          "Open viewbill.ssgc.com.pk — from SSGC's main site, the same page sits under Customer Management, then View Bill.",
          "Find the line asking for your 10-digit Customer Number to pay or download your gas bill.",
          "Type the customer number in the box and submit.",
          "Check that the name and address on the bill are yours, then download the bill or print it. A printed duplicate is valid for payment at any bank or franchise.",
        ],
      },
      {
        type: "handoff",
        provider: "ssgc",
      },
      {
        type: "callout",
        tone: "warning",
        text: "If you smell gas: do not switch any light or appliance on or off, do not light a match, and do not use your phone inside the house. Open the windows and doors, leave the house, and call 1199 from outside. Never try to fix a gas leak yourself.",
      },
      { type: "heading", level: 2, text: "Fixed charges on an SSGC bill" },
      {
        type: "paragraph",
        text: "Under the OGRA notification effective 1 July 2025, the monthly fixed charge is Rs 600 for protected consumers, and Rs 1,500 for non-protected consumers using up to 1.5 hm3, or Rs 3,000 above that, plus Rs 40 meter rent. Per-unit slab rates change by OGRA notification, so confirm the current rates on your bill or on ssgc.com.pk.",
      },
            { type: "heading", level: 2, text: "بل چیک کرنے کا طریقہ", lang: "ur" },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "اپنا پرانا SSGC بل نکالیں اور اوپر والے حصے میں 10 ہندسوں کا کسٹمر نمبر دیکھیں۔",
          "viewbill.ssgc.com.pk کھولیں۔",
          "10 ہندسوں کا کسٹمر نمبر لکھیں — میٹر کا سیریل نمبر یہاں کام نہیں کرے گا۔",
          "Submit دبائیں — بل PDF میں کھلے گا۔",
          "نام اور پتہ چیک کریں، پھر بل ڈاؤن لوڈ کریں یا پرنٹ کر لیں۔",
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
          ["Official bill portal", "viewbill.ssgc.com.pk"],
          ["Helpline", "1199 or 021-99021000"],
        ],
      },
{ type: "heading", level: 2, text: "Helpline and help" },
      {
        type: "paragraph",
        text: "For a gas leak, low pressure or a billing problem, call SSGC on 1199, or on 021-99021000 from a landline or mobile. If you have lost every old bill, call with your CNIC and the exact address of the connection, or visit a Customer Facilitation Centre with your original CNIC.",
      },
      { type: "heading", level: 2, text: "How to pay an SSGC bill" },
      {
        type: "paragraph",
        text: "Pay through your bank's mobile app or a wallet such as Easypaisa or JazzCash using your customer number, or at a bank counter or franchise with the printed duplicate bill.",
      },
            { type: "heading", level: 2, text: "Related bill checks and tools" },
      {
        type: "links",
        items: [
          { label: "SNGPL Bill", href: "/sngpl-bill/" },
          { label: "AJK Electricity Bill", href: "/ajk-electricity-bill/" },
          { label: "K-Electric Bill", href: "/k-electric-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
          { label: "Bill Payment Status Checker", href: "/tools/bill-payment-status/" },
        ],
      },
{
        type: "cta",
        title: "More gas bills",
        text: "SSGC covers the south; SNGPL covers Punjab, Khyber Pakhtunkhwa and Islamabad. See both gas bill guides.",
        label: "See all gas bills",
        href: "/gas-bills/",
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
  /* ID: 8-digit account number. Portal: wasa.punjab.gov.pk, Billing   */
  /* → Duplicate Bills (search also at cms.wasalhr.pk). Helpline 1334; */
  /* WhatsApp 0334-1334470. No tariff figures published — omitted.     */
  /* ---------------------------------------------------------------- */
  infoRoute({
    path: "/wasa-lahore-bill/",
    label: "WASA Lahore Bill",
    title: "WASA Lahore Water Bill Check Online 2026 | MyBillPak",
    description:
      "How to check your WASA Lahore water bill online in 2026 with the 8-digit account number on wasa.punjab.gov.pk, plus helpline 1334 and payment options.",
    hubLabel: "Water Bills",
    hubHref: "/water-bills/",
    siblings: WATER_SIBLINGS,
    content: [
      {
        type: "paragraph",
        text: "This page explains how to check a WASA Lahore water bill online on wasa.punjab.gov.pk with the 8-digit account number from any old bill. Open Billing, then Duplicate Bills, and enter the number. MyBillPak does not fetch WASA bills — each WASA keeps its own billing records — so the check happens on WASA Lahore’s own portal, free, no sign-up.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBillPak does not fetch WASA bills. The electricity lookup on this site covers the 11 PITC electricity companies only. Every WASA bills separately, so a Lahore bill is checked on WASA Lahore's own portal below — a Lahore account number will not work on any other city's portal.",
      },
      { type: "heading", level: 2, text: "What you need: your 8-digit account number" },
      {
        type: "paragraph",
        text: "WASA Lahore's duplicate-bill system was built by the Punjab Information Technology Board (PITB). You only need the 8-digit account number printed at the top of any old bill. Keep one old bill — the site cannot find a bill by CNIC, name or address.",
      },
      {
        type: "table",
        headers: ["What you need", "Details"],
        rows: [
          ["Account number", "8 digits, from the top of any old bill"],
          ["Where to find it", "Top of any old WASA Lahore bill"],
          ["Sign-up or fee", "None — checking is free"],
        ],
      },
      { type: "heading", level: 2, text: "How to check your WASA Lahore bill on the official portal" },
      {
        type: "list",
        ordered: true,
        items: [
          "Open wasa.punjab.gov.pk and go to Billing, then Duplicate Bills.",
          "Type your 8-digit account number without spaces and submit.",
          "Your current bill appears with the amount, due date and any arrears. Download or print it.",
          "If the main site is under maintenance, the duplicate-bill search also runs at cms.wasalhr.pk — or send your account number on WASA Lahore's WhatsApp (below) and call 1334 for the amount due.",
        ],
      },
      {
        type: "handoff",
        provider: "wasa-lahore",
      },
            { type: "heading", level: 2, text: "بل چیک کرنے کا طریقہ", lang: "ur" },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "اپنا پرانا WASA Lahore بل نکالیں اور اوپر 8 ہندسوں کا اکاؤنٹ نمبر دیکھیں۔",
          "wasa.punjab.gov.pk کھولیں، Billing میں جائیں اور Duplicate Bills منتخب کریں۔",
          "8 ہندسوں کا اکاؤنٹ نمبر بغیر اسپیس کے لکھیں اور سبمٹ کریں۔",
          "آپ کا بل اسکرین پر آ جائے گا — رقم، آخری تاریخ اور بقایا جات دیکھیں۔",
          "بل ڈاؤن لوڈ کریں یا پرنٹ کر لیں؛ یا بل پر چھپا Raast QR کوڈ اسکین کر کے سیدھا ادائیگی کریں۔",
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
          ["Official portal", "wasa.punjab.gov.pk"],
          ["Helpline", "1334"],
          ["WhatsApp", "0334-1334470"],
        ],
      },
{ type: "heading", level: 2, text: "Helpline and help" },
      {
        type: "paragraph",
        text: "Call the Punjab WASA helpline on 1334 for water supply failures, sewer blockages, open manholes and billing complaints. WASA Lahore also takes complaints on WhatsApp at 0334-1334470. If you have lost every old bill, the number is also on old payment receipts and in your bank app's saved billers — otherwise visit a WASA office with your CNIC and house address.",
      },
      { type: "heading", level: 2, text: "How to pay a WASA Lahore bill" },
      {
        type: "paragraph",
        text: "Pay through the ePay Punjab app, JazzCash or Easypaisa (under water bills), your bank's mobile app through 1Bill, or at a bank counter. Lahore bills also carry a Raast QR code you can scan in your bank or wallet app to pay without typing anything. WASA does not publish its current domestic tariff on its website, so the amount on your bill is the figure to pay.",
      },
            { type: "heading", level: 2, text: "Related bill checks and tools" },
      {
        type: "links",
        items: [
          { label: "WASA Rawalpindi Bill", href: "/wasa-rawalpindi-bill/" },
          { label: "WASA Faisalabad Bill", href: "/wasa-faisalabad-bill/" },
          { label: "WASA Multan Bill", href: "/wasa-multan-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
          { label: "Bill Payment Status Checker", href: "/tools/bill-payment-status/" },
        ],
      },
{
        type: "cta",
        title: "More water bills",
        text: "Every city runs its own water authority with its own portal. See the other Punjab WASAs, KWSC Karachi and Suthra Punjab.",
        label: "See all water bills",
        href: "/water-bills/",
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
        a: "No. MyBillPak's live lookup covers the 11 PITC electricity companies only, and each WASA keeps its own billing records. Check your bill on wasa.punjab.gov.pk under Billing and then Duplicate Bills.",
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
        type: "paragraph",
        text: "This page explains how to check a WASA Rawalpindi water bill on wasarwp.gop.pk with your consumer code, the C-Code: one letter followed by digits, up to 10 characters. Enter the code, letter first, and the bill opens on WASA’s own site. MyBillPak does not fetch WASA bills — each WASA bills separately — the check happens there, free.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBillPak does not fetch WASA bills. The electricity lookup on this site covers the 11 PITC electricity companies only. Every WASA bills separately, so a Rawalpindi bill is checked on WASA Rawalpindi's own portal below.",
      },
      { type: "heading", level: 2, text: "What you need: your consumer code (C-Code)" },
      {
        type: "paragraph",
        text: "WASA Rawalpindi labels its bill number the C-Code (consumer code). It is one letter followed by digits, up to 10 characters in total, such as A123456789. Type the letter in capitals, exactly as it appears on the bill. Note: if you live in a cantonment area such as Chaklala or Westridge, your water bill may come from the Cantonment Board, not WASA.",
      },
      {
        type: "table",
        headers: ["What you need", "Details"],
        rows: [
          ["Consumer code (C-Code)", "One letter followed by digits, up to 10 characters, e.g. A123456789"],
          ["Where to find it", "Printed on any old WASA Rawalpindi bill"],
          ["Sign-up or fee", "None — checking is free"],
        ],
      },
      { type: "heading", level: 2, text: "How to check your WASA Rawalpindi bill on the official portal" },
      {
        type: "list",
        ordered: true,
        items: [
          "Open wasarwp.gop.pk and go to the bill section.",
          "Enter the C-Code from your bill, letter first, in capitals.",
          "The bill opens straight away on WASA's own site. Use your browser's print option and choose Save as PDF for a digital copy.",
        ],
      },
      {
        type: "handoff",
        provider: "wasa-rwp",
      },
            { type: "heading", level: 2, text: "بل چیک کرنے کا طریقہ", lang: "ur" },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "اپنا پرانا WASA Rawalpindi بل نکالیں اور اس پر چھپا C-Code دیکھیں — ایک حرف اور پھر ہندسے، کل 10 حروف تک، جیسے A123456789۔",
          "wasarwp.gop.pk کھولیں اور بل سیکشن میں جائیں۔",
          "C-Code لکھیں — حرف بڑا (capital) لکھیں، جیسا بل پر چھپا ہے۔",
          "بل سیدھا WASA کی اپنی سائٹ پر کھل جائے گا۔",
          "براؤزر کے پرنٹ آپشن سے Save as PDF منتخب کریں اور ڈیجیٹل کاپی محفوظ کر لیں۔",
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
          ["Official portal", "wasarwp.gop.pk"],
          ["Helpline", "1334 — 24-hour"],
          ["WhatsApp", "0334-1334480"],
        ],
      },
{ type: "heading", level: 2, text: "Helpline and help" },
      {
        type: "paragraph",
        text: "Call 1334, the 24-hour helpline, for water supply failures, sewer blockages, billing complaints and water tanker (bowser) requests. WASA Rawalpindi also takes complaints on WhatsApp at 0334-1334480. If you have lost every old bill, visit the WASA office with your CNIC and house address.",
      },
      { type: "heading", level: 2, text: "How to pay a WASA Rawalpindi bill" },
      {
        type: "paragraph",
        text: "Pay through the ePay Punjab app, JazzCash or Easypaisa (under water bills), your bank's mobile app through 1Bill, or at a bank counter with the printed duplicate bill.",
      },
            { type: "heading", level: 2, text: "Related bill checks and tools" },
      {
        type: "links",
        items: [
          { label: "WASA Lahore Bill", href: "/wasa-lahore-bill/" },
          { label: "WASA Faisalabad Bill", href: "/wasa-faisalabad-bill/" },
          { label: "WASA Gujranwala Bill", href: "/wasa-gujranwala-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
          { label: "Bill Payment Status Checker", href: "/tools/bill-payment-status/" },
        ],
      },
{
        type: "cta",
        title: "More water bills",
        text: "Every city runs its own water authority with its own portal. See the other Punjab WASAs, KWSC Karachi and Suthra Punjab.",
        label: "See all water bills",
        href: "/water-bills/",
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
        type: "paragraph",
        text: "This page explains how to check a WASA Faisalabad water bill online on wasafaisalabad.gop.pk with the 10-digit account number from any old bill. Open the Duplicate Bill page, enter the number, and your current bill appears. MyBillPak does not fetch WASA bills — each WASA bills separately — so the check happens on WASA Faisalabad’s own portal, free, no sign-up.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBillPak does not fetch WASA bills. The electricity lookup on this site covers the 11 PITC electricity companies only. Every WASA bills separately, so a Faisalabad bill is checked on WASA Faisalabad's own portal below — a Faisalabad account number does not work on the Lahore or Rawalpindi portal.",
      },
      { type: "heading", level: 2, text: "What you need: your 10-digit account number" },
      {
        type: "paragraph",
        text: "WASA Faisalabad, working under the Faisalabad Development Authority since 1978, prints a 10-digit account number near the top of every bill, with your name and address. Some bills label the same number the consumer number or the reference number — all three labels mean the same thing on a Faisalabad bill. The number belongs to the water connection of the property, so it stays the same month after month.",
      },
      {
        type: "table",
        headers: ["What you need", "Details"],
        rows: [
          ["Account number", "10 digits, near the top of any old bill"],
          ["Also labelled", "Consumer number or reference number — the same number"],
          ["Where to find it", "Near the top of any old WASA Faisalabad bill"],
          ["Sign-up or fee", "None — checking is free"],
        ],
      },
      { type: "heading", level: 2, text: "How to check your WASA Faisalabad bill on the official portal" },
      {
        type: "list",
        ordered: true,
        items: [
          "Open wasafaisalabad.gop.pk and open the Duplicate Bill page.",
          "Type your 10-digit account number exactly as printed, with no spaces.",
          "Submit the form. Your current water bill appears on screen — print it or save it as a PDF for your record.",
        ],
      },
      {
        type: "handoff",
        provider: "wasa-fsd",
      },
            { type: "heading", level: 2, text: "بل چیک کرنے کا طریقہ", lang: "ur" },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "اپنا پرانا WASA Faisalabad بل نکالیں اور اوپر کے قریب 10 ہندسوں کا اکاؤنٹ نمبر دیکھیں۔",
          "wasafaisalabad.gop.pk کھولیں اور Duplicate Bill صفحہ کھولیں۔",
          "10 ہندسوں کا اکاؤنٹ نمبر بغیر اسپیس کے لکھیں اور سبمٹ کریں۔",
          "آپ کا موجودہ واٹر بل اسکرین پر آ جائے گا۔",
          "بل پرنٹ کریں یا PDF محفوظ کر لیں — بینک، WASA کاؤنٹر یا موبائل والیٹ سے ادائیگی کے لیے۔",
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
          ["Official portal", "wasafaisalabad.gop.pk"],
          ["Helpline", "1334"],
          ["WhatsApp", "0321-9991334"],
          ["Head office", "(041) 9210049"],
        ],
      },
{ type: "heading", level: 2, text: "Helpline and help" },
      {
        type: "paragraph",
        text: "For no water, low pressure, a blocked sewerage line or a billing problem, call 1334 and register the complaint with your account number. WASA Faisalabad also takes complaints on WhatsApp at 0321-9991334 and through the complaint form on its own website, and its head office near Allied Hospital, Jail Road, can be reached on (041) 9210049. If all your paper bills are lost, the number is also on old payment receipts and in the saved billers of the bank app you paid with.",
      },
      { type: "heading", level: 2, text: "How to pay a WASA Faisalabad bill" },
      {
        type: "paragraph",
        text: "Pay through the ePay Punjab app, JazzCash or Easypaisa (under water bills), your bank's mobile app through 1Bill, or at a bank counter with the printed duplicate bill.",
      },
            { type: "heading", level: 2, text: "Related bill checks and tools" },
      {
        type: "links",
        items: [
          { label: "WASA Lahore Bill", href: "/wasa-lahore-bill/" },
          { label: "WASA Rawalpindi Bill", href: "/wasa-rawalpindi-bill/" },
          { label: "WASA Multan Bill", href: "/wasa-multan-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
          { label: "Bill Payment Status Checker", href: "/tools/bill-payment-status/" },
        ],
      },
{
        type: "cta",
        title: "More water bills",
        text: "Every city runs its own water authority with its own portal. See the other Punjab WASAs, KWSC Karachi and Suthra Punjab.",
        label: "See all water bills",
        href: "/water-bills/",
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
        type: "paragraph",
        text: "This page explains how to check a WASA Multan water bill online at cms.wasamultan.gop.pk/online_bill with your account number: three digits, a slash, then six digits, for example 001/000006. Type it exactly as printed, slash included, and the bill opens free with no login. MyBillPak does not fetch WASA bills — each WASA bills separately.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBillPak does not fetch WASA bills. The electricity lookup on this site covers the 11 PITC electricity companies only. Every WASA bills separately, so a Multan bill is checked on WASA Multan's own portal below.",
      },
      { type: "heading", level: 2, text: "What you need: your account number, with the slash" },
      {
        type: "paragraph",
        text: "WASA Multan's account number has a shape no other WASA uses: three digits, a forward slash, then six digits — for example 001/000006. Type it exactly as printed on an old bill, including the slash. Leaving the slash out is the commonest reason a Multan lookup returns nothing.",
      },
      {
        type: "table",
        headers: ["What you need", "Details"],
        rows: [
          ["Account number", "Three digits, a slash, six digits — e.g. 001/000006"],
          ["Where to find it", "Printed on any old WASA Multan bill"],
          ["Sign-up or fee", "None — checking is free"],
        ],
      },
      { type: "heading", level: 2, text: "How to check your WASA Multan bill on the official portal" },
      {
        type: "list",
        ordered: true,
        items: [
          "Open the online bill page at cms.wasamultan.gop.pk/online_bill.",
          "Type your account number exactly as printed, slash included.",
          "Your current water and sewerage bill appears, free, with no login. Download or print it as a PDF.",
          "If the page does not open, try again later — WASA's own sites go down for maintenance from time to time — or call 1334 for the amount due.",
        ],
      },
      {
        type: "handoff",
        provider: "wasa-multan",
      },
            { type: "heading", level: 2, text: "بل چیک کرنے کا طریقہ", lang: "ur" },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "اپنا پرانا WASA Multan بل نکالیں اور اکاؤنٹ نمبر دیکھیں — تین ہندسے، سلیش، پھر چھ ہندسے، جیسے 001/000006۔",
          "cms.wasamultan.gop.pk/online_bill کھولیں۔",
          "اکاؤنٹ نمبر بالکل ویسا ہی لکھیں جیسا بل پر چھپا ہے — سلیش سمیت؛ سلیش کے بغیر سرچ کچھ نہیں دکھاتا۔",
          "آپ کا موجودہ واٹر اور سیوریج بل مفت میں کھل جائے گا — لاگ ان کی ضرورت نہیں۔",
          "بل ڈاؤن لوڈ کریں یا PDF پرنٹ کر لیں۔",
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
          ["Official bill page", "cms.wasamultan.gop.pk/online_bill"],
          ["Helpline", "1334 — 24/7 emergency"],
          ["Head office", "061-9330051"],
        ],
      },
{ type: "heading", level: 2, text: "Helpline and help" },
      {
        type: "paragraph",
        text: "Call 1334, WASA Multan's 24/7 emergency and complaint number, for supply faults, leaks or urgent billing issues. For billing queries during office hours, the head office at 316A Shamsabad Colony is on 061-9330051. Online complaints go through the Complaint Management System at cms.wasamultan.gop.pk, which asks you to sign up first with your CNIC, mobile number and WASA account number.",
      },
      { type: "heading", level: 2, text: "How to pay a WASA Multan bill" },
      {
        type: "paragraph",
        text: "Pay with the 17-digit 1Link PSID generated on your duplicate bill, through ePay Punjab on any mobile banking app, Easypaisa or JazzCash, or over the counter at a 1Link bank branch. If the amount looks wrong, call 1334 before paying and ask for a bill correction, with your last few bills and receipts ready.",
      },
            { type: "heading", level: 2, text: "Related bill checks and tools" },
      {
        type: "links",
        items: [
          { label: "WASA Lahore Bill", href: "/wasa-lahore-bill/" },
          { label: "WASA Faisalabad Bill", href: "/wasa-faisalabad-bill/" },
          { label: "WASA Gujranwala Bill", href: "/wasa-gujranwala-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
          { label: "Bill Payment Status Checker", href: "/tools/bill-payment-status/" },
        ],
      },
{
        type: "cta",
        title: "More water bills",
        text: "Every city runs its own water authority with its own portal. See the other Punjab WASAs, KWSC Karachi and Suthra Punjab.",
        label: "See all water bills",
        href: "/water-bills/",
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
        type: "paragraph",
        text: "This page explains how to check a WASA Gujranwala water bill online at onlinebill.wasagujranwala.gop.pk with the 6-digit account number from any old bill — or the registration number in the second search box. Enter the number and your current bill appears. MyBillPak does not fetch WASA bills, so the check happens on WASA Gujranwala’s own bill site, free, no sign-up.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBillPak does not fetch WASA bills. The electricity lookup on this site covers the 11 PITC electricity companies only. Every WASA bills separately, so a Gujranwala bill is checked on WASA Gujranwala's own bill site below.",
      },
      { type: "heading", level: 2, text: "What you need: your 6-digit account number" },
      {
        type: "paragraph",
        text: "WASA Gujranwala's bill page searches by the 6-digit account number printed on your bill. The same page has a second box for the registration number printed on the bill, in the form 00/00-000000 — use whichever number you have.",
      },
      {
        type: "table",
        headers: ["What you need", "Details"],
        rows: [
          ["Account number", "6 digits, printed on any old bill"],
          ["Or registration number", "Second search box on the same page, e.g. 00/00-000000"],
          ["Where to find it", "Printed on any old WASA Gujranwala bill"],
          ["Sign-up or fee", "None — checking is free"],
        ],
      },
      { type: "heading", level: 2, text: "How to check your WASA Gujranwala bill on the official portal" },
      {
        type: "list",
        ordered: true,
        items: [
          "Open the online bill site at onlinebill.wasagujranwala.gop.pk.",
          "Enter your 6-digit account number — or your registration number in the second box.",
          "Your current bill appears. Download or print it to pay at a bank, at a WASA counter, or through your mobile wallet.",
        ],
      },
      {
        type: "handoff",
        provider: "wasa-gujranwala",
      },
            { type: "heading", level: 2, text: "بل چیک کرنے کا طریقہ", lang: "ur" },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "اپنا پرانا WASA Gujranwala بل نکالیں اور اس پر چھپا 6 ہندسوں کا اکاؤنٹ نمبر دیکھیں۔",
          "onlinebill.wasagujranwala.gop.pk کھولیں۔",
          "6 ہندسوں کا اکاؤنٹ نمبر لکھیں — یا دوسرے خانے میں رجسٹریشن نمبر (00/00-000000) لکھیں۔",
          "آپ کا موجودہ بل اسکرین پر آ جائے گا۔",
          "بل ڈاؤن لوڈ کریں یا پرنٹ کر لیں، اور بینک، WASA کاؤنٹر یا موبائل والیٹ سے ادائیگی کریں۔",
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
          ["Official bill site", "onlinebill.wasagujranwala.gop.pk"],
          ["Helpline", "1334"],
          ["WhatsApp", "0330-0001334"],
        ],
      },
{ type: "heading", level: 2, text: "Helpline and help" },
      {
        type: "paragraph",
        text: "Call 1334 for water supply failures, sewer blockages, open manholes and billing complaints, or message WASA Gujranwala on WhatsApp at 0330-0001334. WASA Gujranwala lists six complaint centres across the city, and its office is in X-Block, Peoples Colony, Gujranwala.",
      },
      { type: "heading", level: 2, text: "How to pay a WASA Gujranwala bill" },
      {
        type: "paragraph",
        text: "Pay through the ePay Punjab app, JazzCash or Easypaisa (under water bills), your bank's mobile app through 1Bill, or at a bank counter with the printed duplicate bill.",
      },
            { type: "heading", level: 2, text: "Related bill checks and tools" },
      {
        type: "links",
        items: [
          { label: "WASA Lahore Bill", href: "/wasa-lahore-bill/" },
          { label: "WASA Rawalpindi Bill", href: "/wasa-rawalpindi-bill/" },
          { label: "WASA Faisalabad Bill", href: "/wasa-faisalabad-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
          { label: "Bill Payment Status Checker", href: "/tools/bill-payment-status/" },
        ],
      },
{
        type: "cta",
        title: "More water bills",
        text: "Every city runs its own water authority with its own portal. See the other Punjab WASAs, KWSC Karachi and Suthra Punjab.",
        label: "See all water bills",
        href: "/water-bills/",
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
        type: "paragraph",
        text: "This page explains how to check a KWSC Karachi water bill online on kwsc.gos.pk with the 12-character consumer number from any old paper bill — it starts with a letter, for example H0020635000A. Press Get Your Bill, enter the number, and the full bill loads with a 12-month payment history. MyBillPak does not fetch KWSC bills.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBillPak does not fetch KWSC bills. The electricity lookup on this site covers the 11 PITC electricity companies only. Karachi's water bills live on KWSC's own website — check yours on the official link below.",
      },
      { type: "heading", level: 2, text: "What you need: your 12-character consumer number" },
      {
        type: "paragraph",
        text: "The Karachi Water and Sewerage Corporation (KWSC — formerly KWSB, the Karachi Water and Sewerage Board) supplies piped water and runs the sewerage system for all of Karachi. Your consumer number is 12 characters long and starts with a letter, followed by letters or digits — KWSC's own example is H0020635000A. It is printed on any old paper bill, usually as Consumer # or Consumer No. The number belongs to the property, not the person paying the bill, and no account is needed to view it.",
      },
      {
        type: "table",
        headers: ["What you need", "Details"],
        rows: [
          ["Consumer number", "12 characters, starts with a letter — e.g. H0020635000A"],
          ["Where to find it", "Any old paper bill, labelled Consumer # or Consumer No"],
          ["Sign-up or fee", "None — checking is free"],
        ],
      },
      { type: "heading", level: 2, text: "How to check your KWSC bill on the official portal" },
      {
        type: "list",
        ordered: true,
        items: [
          "Open kwsc.gos.pk on your phone or computer.",
          "Press Get Your Bill. It sits near the top of the home page, next to the tanker booking and complaint tracking buttons.",
          "Type your consumer number exactly as printed, letter first, with no spaces.",
          "Press submit. The full bill loads with your name, town, billing period, charges and arrears, plus a 12-month payment history. Press Download Bill or Print to keep a copy.",
        ],
      },
      {
        type: "handoff",
        provider: "kwsc",
      },
            { type: "heading", level: 2, text: "بل چیک کرنے کا طریقہ", lang: "ur" },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "اپنا پرانا KWSC بل نکالیں اور اس پر چھپا 12 حروف کا کنزیومر نمبر دیکھیں — پہلے ایک حرف، جیسے H0020635000A۔",
          "kwsc.gos.pk کھولیں اور Get Your Bill دبائیں۔",
          "کنزیومر نمبر بالکل ویسا ہی لکھیں جیسا بل پر چھپا ہے — پہلا حرف، بغیر اسپیس کے۔",
          "Submit دبائیں — پورا بل کھل جائے گا: نام، ٹاؤن، بلنگ کی مدت، چارجز اور بقایا جات۔",
          "Download Bill یا Print دبا کر کاپی محفوظ کر لیں۔",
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
          ["Official portal", "kwsc.gos.pk"],
          ["Helpline", "1334"],
          ["Head office", "021 111 597 200"],
        ],
      },
{ type: "heading", level: 2, text: "Helpline and help" },
      {
        type: "paragraph",
        text: "Call 1334 for help with your bill. KWSC's head office at 9th Mile Karsaz, Shahrah-e-Faisal, is on 021 111 597 200 (Monday to Friday, 9 am to 5 pm). If the site answers “please check your consumer ID”, the number was typed wrong — check for a missing letter, a zero typed as the letter O, or an extra space. Without the number, no KWSC bill check will return your bill; visit a KWSC customer centre with your property papers and CNIC.",
      },
      { type: "heading", level: 2, text: "How to pay a KWSC bill" },
      {
        type: "paragraph",
        text: "The fastest way is straight from the bill page on kwsc.gos.pk through the Pay Via JazzCash button. The bill itself also lists the other payment details. KWSC bills every two months, not monthly.",
      },
            { type: "heading", level: 2, text: "Related bill checks and tools" },
      {
        type: "links",
        items: [
          { label: "WASA Lahore Bill", href: "/wasa-lahore-bill/" },
          { label: "WASA Rawalpindi Bill", href: "/wasa-rawalpindi-bill/" },
          { label: "Suthra Punjab Bill", href: "/suthra-punjab-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
          { label: "Bill Payment Status Checker", href: "/tools/bill-payment-status/" },
        ],
      },
{
        type: "cta",
        title: "More water bills",
        text: "Karachi's water is KWSC; Punjab's cities each run their own WASA. See all the water bill guides.",
        label: "See all water bills",
        href: "/water-bills/",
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
    title: "Suthra Punjab Bill Check Online 2026 | MyBillPak",
    description:
      "How to check your Suthra Punjab sanitation bill online in 2026 with the 20-digit PSID on suthra.punjab.gov.pk, plus the fee table and helpline 1139.",
    hubLabel: "Water Bills",
    hubHref: "/water-bills/",
    siblings: WATER_SIBLINGS,
    content: [
      {
        type: "paragraph",
        text: "This page explains how to check a Suthra Punjab sanitation bill online on suthra.punjab.gov.pk with the 20-digit PSID printed on your sanitation bill. Enter all 20 digits and the portal shows the billing month, amount due, due date and service category. MyBillPak does not fetch Suthra bills — the sanitation fee is billed separately from electricity, gas and water.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBillPak does not fetch Suthra Punjab bills. The electricity lookup on this site covers the 11 PITC electricity companies only. The sanitation fee is billed separately from electricity, gas and water — check it on the official Suthra Punjab portal below, using the 20-digit PSID from your bill.",
      },
      { type: "heading", level: 2, text: "What you need: your 20-digit PSID" },
      {
        type: "paragraph",
        text: "Suthra Punjab is the Punjab government's province-wide sanitation programme — door-to-door waste collection, street sweeping, drain cleaning and waste disposal. Since 1 July 2025, property owners in Punjab pay a monthly sanitation fee (also called the cleanliness fee) for this service. The only thing the bill check asks for is the 20-digit PSID (Payment Slip ID) printed on your sanitation bill — look for a field labelled PSID, Payment Slip ID or consumer reference. You do not need your CNIC, mobile number or consumer number to check the bill.",
      },
      {
        type: "table",
        headers: ["What you need", "Details"],
        rows: [
          ["PSID", "20 digits, printed on your Suthra Punjab bill"],
          ["Where to find it", "On the paper bill delivered to your door, labelled PSID"],
          ["Sign-up or fee", "None for checking — the fee itself is the monthly sanitation charge"],
        ],
      },
      { type: "heading", level: 2, text: "How to check your Suthra Punjab bill on the official portal" },
      {
        type: "list",
        ordered: true,
        items: [
          "Keep your printed Suthra Punjab bill (or a clear photo of it) in front of you and find the 20-digit PSID.",
          "Open the official Bill Check page (link below).",
          "Enter the 20-digit PSID exactly as printed — all 20 digits — and submit.",
          "The portal shows the billing month, the amount due, the due date and your service category (residential or commercial, and the property size). A 10% surcharge applies after the due date.",
        ],
      },
      {
        type: "handoff",
        provider: "suthra-punjab",
      },
      { type: "heading", level: 2, text: "Monthly sanitation fee (urban residential)" },
      {
        type: "paragraph",
        text: "The fee depends on property size and category. The urban residential rates below are from the Government of Punjab (Local Government and Community Development Department) notification of 21 September 2026, effective 1 July 2026. Rural rates are lower, and commercial rates depend on the type and scale of the business. Fee rates can be revised — your printed bill is always the final word on what you owe.",
      },
      {
        type: "table",
        headers: ["Urban residential property", "Monthly fee"],
        rows: [
          ["Up to 5 marla", "Rs 300"],
          ["Above 5 to 10 marla", "Rs 500"],
          ["Above 10 to 20 marla (1 kanal)", "Rs 1,000"],
          ["Above 20 to 40 marla (2 kanal)", "Rs 2,000"],
          ["Above 40 marla (2+ kanal)", "Rs 5,000"],
        ],
      },
            { type: "heading", level: 2, text: "بل چیک کرنے کا طریقہ", lang: "ur" },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "اپنا چھپا ہوا Suthra Punjab بل (یا اس کی صاف تصویر) سامنے رکھیں اور 20 ہندسوں کا PSID دیکھیں۔",
          "آفیشل Bill Check صفحہ کھولیں (لنک نیچے دیا گیا ہے)۔",
          "20 ہندسوں کا PSID بالکل ویسا ہی لکھیں جیسا بل پر چھپا ہے، اور سبمٹ کریں۔",
          "پورٹل بلنگ کا مہینہ، رقم، آخری تاریخ اور سروس کیٹیگری دکھائے گا۔",
          "آخری تاریخ کے بعد 10% سرچارج لگتا ہے، اس لیے وقت پر ادائیگی کریں — ePay Punjab سے PSID کے ذریعے۔",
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
          ["Official bill check", "suthra.punjab.gov.pk/bill-check.php"],
          ["Helpline", "1139 — toll-free"],
        ],
      },
{ type: "heading", level: 2, text: "Helpline and help" },
      {
        type: "paragraph",
        text: "Call the citizen helpline on 1139 (toll-free) for billing help — including a PSID that is not accepted, a missing bill, or a wrong amount. You can also scan the QR code printed on your bill, which opens the official bill-verification page. Never enter your PSID on any unofficial website, and never pay cash to field staff — all Suthra Punjab bills are paid digitally through ePay Punjab with the PSID.",
      },
      { type: "heading", level: 2, text: "How to pay a Suthra Punjab bill" },
      {
        type: "paragraph",
        text: "Pay through the ePay Punjab app or web portal (Local Government and Community Development section, then Suthra Punjab Sanitation Fee) using the 20-digit PSID, or through JazzCash, Easypaisa or another wallet under Government Payments. There are no transaction charges through ePay Punjab — you pay only the amount on the bill.",
      },
            { type: "heading", level: 2, text: "Related bill checks and tools" },
      {
        type: "links",
        items: [
          { label: "Suthra Punjab — Sanitation Fee", href: "/suthra-punjab/" },
          { label: "WASA Lahore Bill", href: "/wasa-lahore-bill/" },
          { label: "KWSC Karachi Bill", href: "/kwsc-karachi-bill/" },
          { label: "WASA Multan Bill", href: "/wasa-multan-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
          { label: "Bill Payment Status Checker", href: "/tools/bill-payment-status/" },
        ],
      },
{
        type: "cta",
        title: "More water and sanitation bills",
        text: "Suthra Punjab covers sanitation across the province; the WASAs and KWSC cover water and sewerage by city. See all the water bill guides.",
        label: "See all water bills",
        href: "/water-bills/",
      },
    ],
    faq: [
      {
        q: "What is the PSID on a Suthra Punjab bill?",
        a: "The PSID (Payment Slip ID) is a 20-digit number printed on your sanitation bill, in a field labelled PSID, Payment Slip ID or consumer reference. It is the only thing the official bill check asks for.",
      },
      {
        q: "What is the Suthra Punjab fee?",
        a: "A monthly sanitation fee for door-to-door waste collection, street sweeping, drain cleaning and waste disposal, charged since 1 July 2025. It is billed separately — it is not added to your electricity, gas or water bill.",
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
        type: "paragraph",
        text: "This page explains how to check a PTCL bill with your phone number and 10-digit Account ID from an old bill. The DBill portal at dbill.ptcl.net.pk gives the duplicate bill as a PDF, while the Bill Inquiry page on ptcl.com.pk shows the amount due. MyBillPak does not fetch PTCL bills — the check happens on PTCL’s pages, free, no sign-up.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBillPak does not fetch PTCL bills. The electricity lookup on this site covers the 11 PITC electricity companies only. PTCL bills are checked on PTCL's own pages — the duplicate-bill portal linked below, or the bill inquiry page on ptcl.com.pk.",
      },
      { type: "heading", level: 2, text: "What you need: your phone number and 10-digit Account ID" },
      {
        type: "paragraph",
        text: "PTCL's duplicate bill service, called DBill, needs two things: your PTCL phone number (without the area code) and your 10-digit Account ID. The Account ID is printed on every PTCL bill, usually in the top right corner, and it stays the same every month. In Lahore and Karachi, landline numbers start with 3, so type the full number with that 3. If you only need the amount due, the Bill Inquiry page on ptcl.com.pk works with your area code and number, or your Account ID.",
      },
      {
        type: "table",
        headers: ["What you need", "Details"],
        rows: [
          ["Phone number", "Without the area code (Lahore/Karachi numbers start with 3)"],
          ["Account ID", "10 digits, printed in the top right of any old bill"],
          ["Where to find it", "Any old PTCL bill, or your e-bill email"],
          ["Sign-up or fee", "None — checking is free, no login needed"],
        ],
      },
      { type: "heading", level: 2, text: "How to check your PTCL bill on the official portal" },
      {
        type: "list",
        ordered: true,
        items: [
          "For a printable duplicate bill: open dbill.ptcl.net.pk, choose Search PTCL Bill, enter your phone number without the area code and your Account ID, solve the captcha and press Search. The bill opens as a PDF you can print or save.",
          "For the amount only: open the Bill Inquiry page on ptcl.com.pk (under Bill Payment and Recharge), choose PTCL Landline/VFone Postpaid, pick your area code, enter your number or Account ID, and type the security code.",
          "If DBill does not load, use the Bill Inquiry page above or the UPTCL app (Bill Inquiry and Payment, then D-Bill) — both reach the same bill.",
        ],
      },
      {
        type: "handoff",
        provider: "ptcl",
      },
            { type: "heading", level: 2, text: "بل چیک کرنے کا طریقہ", lang: "ur" },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "اپنا پرانا PTCL بل نکالیں اور اوپر دائیں کونے میں 10 ہندسوں کا Account ID دیکھیں۔",
          "پرنٹ ایبل ڈپلیکیٹ بل کے لیے dbill.ptcl.net.pk کھولیں اور Search PTCL Bill منتخب کریں۔",
          "اپنا PTCL فون نمبر (ایریا کوڈ کے بغیر) اور Account ID لکھیں، کیپچا حل کریں اور Search دبائیں۔",
          "بل PDF میں کھلے گا — اسے پرنٹ کریں یا محفوظ کر لیں۔",
          "صرف رقم دیکھنی ہو تو ptcl.com.pk پر Bill Inquiry صفحہ استعمال کریں۔",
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
          ["Official duplicate-bill portal", "dbill.ptcl.net.pk"],
          ["Bill inquiry", "ptcl.com.pk — Bill Payment and Recharge"],
          ["Helpline", "1218; 1200 from a PTCL landline; UAN 111-20-20-20"],
        ],
      },
{ type: "heading", level: 2, text: "Helpline and help" },
      {
        type: "paragraph",
        text: "Call 1218 for help on any PTCL service, including a wrong or missing bill. From a PTCL landline, 1200 gives billing information. You can also call the UAN 111-20-20-20, write to care@ptcl.net.pk, or message PTCL on WhatsApp at 0331 2181218. If you have lost your Account ID, call 1218 with your registered number and CNIC — after verification they give it to you — or use Know your Account ID on the eBill Registration page.",
      },
      { type: "heading", level: 2, text: "How to pay a PTCL bill" },
      {
        type: "paragraph",
        text: "Pay through the UPTCL app, on ptcl.com.pk by card, through your bank's mobile app, or through Easypaisa, JazzCash or UPaisa. Only enter your phone number and Account ID on PTCL's official pages — dbill.ptcl.net.pk or ptcl.com.pk.",
      },
            { type: "heading", level: 2, text: "Related bill checks and tools" },
      {
        type: "links",
        items: [
          { label: "Nayatel Bill", href: "/nayatel-bill/" },
          { label: "AJK Electricity Bill", href: "/ajk-electricity-bill/" },
          { label: "K-Electric Bill", href: "/k-electric-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
          { label: "Bill Payment Status Checker", href: "/tools/bill-payment-status/" },
        ],
      },
{
        type: "cta",
        title: "More internet bills",
        text: "PTCL is the national landline and broadband operator; Nayatel is the fibre provider in several cities. See both internet bill guides.",
        label: "See all internet bills",
        href: "/internet-bills/",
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
        type: "paragraph",
        text: "This page explains how to check a Nayatel bill at customer.nayatel.com with your User ID and password, or the current bill without logging in using your User ID and NTL number. Both numbers are printed at the top right of your invoice. MyBillPak does not fetch Nayatel bills — a bill lives behind your own account login.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBillPak does not fetch Nayatel bills. The electricity lookup on this site covers the 11 PITC electricity companies only. A Nayatel bill lives behind your own account login — never type your Nayatel password into any website except Nayatel's own Customer Portal, linked below.",
      },
      { type: "heading", level: 2, text: "What you need: your User ID and NTL number" },
      {
        type: "paragraph",
        text: "Nayatel is a fibre internet, cable TV and phone provider in Islamabad, Rawalpindi, Faisalabad, Peshawar, Gujranwala, Sargodha, Multan, Muzaffargarh, Lahore and Sialkot. Your bill is tied to two identifiers, both printed at the top-right of your invoice, under the Nayatel logo: your User ID — the login handle created when the connection was installed, such as isb_john — and your NTL number, Nayatel's own account number for your connection. Your User ID was also sent in the welcome email and SMS when the connection was installed, and Nayatel's monthly bill alert SMS carries it too.",
      },
      {
        type: "table",
        headers: ["What you need", "Details"],
        rows: [
          ["User ID", "Your login handle, e.g. isb_john — printed top-right of the invoice"],
          ["NTL number", "Nayatel's account number for your connection — same place on the invoice"],
          ["Password", "Needed for the Customer Portal login — only ever on nayatel.com"],
          ["Sign-up or fee", "None for checking — the bill is in your own account"],
        ],
      },
      { type: "heading", level: 2, text: "How to check your Nayatel bill on the official portal" },
      {
        type: "list",
        ordered: true,
        items: [
          "Open the Customer Portal at customer.nayatel.com.",
          "Log in with your User ID and password. If you forgot either, use the Forgot User ID? or Forgot Password? link on the same page.",
          "Open the Billing or Invoices section of your account. The portal holds your full billing history, so it is the method to use when you want more than the current month's amount.",
          "To see the current bill without logging in: open Nayatel's online bill payment page, enter your User ID and NTL number, and press Review Details. The bill loads with the amount and due date.",
        ],
      },
      {
        type: "handoff",
        provider: "nayatel",
      },
            { type: "heading", level: 2, text: "بل چیک کرنے کا طریقہ", lang: "ur" },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "اپنا Nayatel انوائس نکالیں اور اوپر دائیں جانب User ID اور NTL نمبر دیکھیں۔",
          "customer.nayatel.com کھولیں۔",
          "اپنا User ID اور پاس ورڈ لکھ کر لاگ ان کریں — پاس ورڈ صرف Nayatel کی اپنی سائٹ پر لکھیں۔",
          "Billing یا Invoices سیکشن کھولیں — وہاں پوری بلنگ ہسٹری ہوتی ہے۔",
          "لاگ ان کے بغیر موجودہ بل دیکھنا ہو تو Nayatel کے آن لائن بل پیمنٹ صفحے پر User ID اور NTL نمبر لکھ کر Review Details دبائیں۔",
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
          ["Official Customer Portal", "customer.nayatel.com"],
          ["Helpline", "1441 — billing is extension 3"],
          ["SMS helpline", "8116"],
        ],
      },
{ type: "heading", level: 2, text: "Helpline and help" },
      {
        type: "paragraph",
        text: "Call the Nayatel helpline on 1441 — billing is extension 3, technical support runs 24/7 on extension 1. There is also an SMS helpline on 8116. If you have forgotten your User ID, check your registered SMS inbox for a previous monthly bill alert, or send ID to the SMS helpline.",
      },
      { type: "heading", level: 2, text: "How to pay a Nayatel bill" },
      {
        type: "paragraph",
        text: "Pay by card in the Customer Portal or the My Nayatel app, or through your bank's mobile app, Easypaisa or JazzCash using your NTL number. Keep both numbers on nayatel.com only — never type them into a random bill-check website.",
      },
            { type: "heading", level: 2, text: "Related bill checks and tools" },
      {
        type: "links",
        items: [
          { label: "PTCL Bill", href: "/ptcl-bill/" },
          { label: "AJK Electricity Bill", href: "/ajk-electricity-bill/" },
          { label: "K-Electric Bill", href: "/k-electric-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
          { label: "Bill Payment Status Checker", href: "/tools/bill-payment-status/" },
        ],
      },
{
        type: "cta",
        title: "More internet bills",
        text: "Nayatel is the fibre provider in several cities; PTCL is the national landline and broadband operator. See both internet bill guides.",
        label: "See all internet bills",
        href: "/internet-bills/",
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
        type: "paragraph",
        text: "This page explains how to check a StormFiber bill online at my.stormfiber.com, the self-care portal, with your registered mobile number and password. StormFiber runs paperless billing, so the portal is the official copy of every bill. MyBillPak does not fetch StormFiber bills — a bill lives behind your own account login.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBillPak does not fetch StormFiber bills. The electricity lookup on this site covers the 11 PITC electricity companies only. A StormFiber bill lives behind your own account login — never type your password into any website except StormFiber's own portal, linked below.",
      },
      { type: "heading", level: 2, text: "What you need: your registered mobile number" },
      {
        type: "paragraph",
        text: "StormFiber is a fibre internet provider in Karachi, Lahore, Islamabad, Rawalpindi and other cities. Your registered mobile number is your portal username — StormFiber does not issue a separate account ID for bill checks. Bills are generated on the 1st of every month and are due on or before the 10th of the same month. Your invoice lists the monthly package charges, and the portal also stores your advance tax certificates.",
      },
      {
        type: "table",
        headers: ["What you need", "Details"],
        rows: [
          ["Registered mobile number", "Your portal username — the number you registered with StormFiber"],
          ["Password", "Needed for the portal login — only ever on my.stormfiber.com"],
          ["Billing cycle", "Bills on the 1st, due by the 10th of the same month"],
          ["Sign-up or fee", "None for checking — the bill is in your own account"],
        ],
      },
      { type: "heading", level: 2, text: "How to check your StormFiber bill on the official portal" },
      {
        type: "list",
        ordered: true,
        items: [
          "Check your email first — StormFiber emails a copy of your bill to your registered address every month automatically.",
          "Open my.stormfiber.com in a browser.",
          "Enter your registered mobile number (or username) and your password.",
          "If you forgot the password, click “Forgot your password?” and verify your mobile number with the code StormFiber sends.",
          "Open your invoice to see the amount under “Total Amount Due” and the due date. You can download the invoice and your tax certificates from the same portal.",
        ],
      },
      {
        type: "handoff",
        provider: "stormfiber",
      },
            { type: "heading", level: 2, text: "بل چیک کرنے کا طریقہ", lang: "ur" },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "اپنا StormFiber بل چیک کرنے کے لیے my.stormfiber.com کھولیں۔",
          "اپنا رجسٹرڈ موبائل نمبر اور پاس ورڈ لکھ کر لاگ ان کریں — موبائل نمبر ہی آپ کا یوزر نیم ہے۔",
          "Invoice کھولیں — Total Amount Due اور آخری تاریخ دیکھیں۔",
          "بل کی کاپی ای میل پر بھی آتی ہے، اس لیے پہلے اپنا ای میل ان باکس چیک کر لیں۔",
          "پاس ورڈ بھول گئے ہوں تو Forgot your password? پر کلک کریں اور موبائل پر آنے والا کوڈ لکھیں۔",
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
          ["Official self-care portal", "my.stormfiber.com"],
          ["Helpline", "(your city code) 111-1-78676 — 24/7"],
          ["Billing email", "billing@stormfiber.com"],
          ["Support email", "helpdesk@stormfiber.com"],
        ],
      },
{ type: "heading", level: 2, text: "Helpline and help" },
      {
        type: "paragraph",
        text: "Call the StormFiber helpline on 111-1-78676 with your city's area code in front — 021 in Karachi, 042 in Lahore, 051 in Islamabad and Rawalpindi. The line runs 24 hours a day. For billing, suspension or termination requests, email billing@stormfiber.com; for technical support, helpdesk@stormfiber.com. A bill dispute must reach StormFiber in writing within 5 days of the billing statement date, or the bill is treated as final.",
      },
      { type: "heading", level: 2, text: "How to pay a StormFiber bill" },
      {
        type: "paragraph",
        text: "Pay by debit or credit card in the portal (MasterCard and Visa through the HBL gateway), through the NayaPay app — StormFiber's official wallet partner — or at MCB branches with the MF-71 slip. In JazzCash, use Pay Bills > Internet > StormFiber; in Easypaisa, use Bill Payment > Internet > StormFiber, entering your registered number to fetch the amount.",
      },
            { type: "heading", level: 2, text: "Related bill checks and tools" },
      {
        type: "links",
        items: [
          { label: "PTCL Bill", href: "/ptcl-bill/" },
          { label: "Nayatel Bill", href: "/nayatel-bill/" },
          { label: "Transworld Bill", href: "/transworld-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
          { label: "Bill Payment Status Checker", href: "/tools/bill-payment-status/" },
        ],
      },
{
        type: "cta",
        title: "More internet bills",
        text: "StormFiber is the fibre provider in several cities; PTCL is the national landline and broadband operator. See both internet bill guides.",
        label: "See all internet bills",
        href: "/internet-bills/",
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
        type: "paragraph",
        text: "This page explains how to check a Transworld Home bill online in the Self-Care portal at customer.transworld-home.com with your Customer ID and password. Transworld is a fibre internet provider in Karachi, Lahore and Islamabad. MyBillPak does not fetch Transworld bills — a bill lives behind your own account login.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBillPak does not fetch Transworld bills. The electricity lookup on this site covers the 11 PITC electricity companies only. A Transworld bill lives behind your own account login — never type your password into any website except Transworld's own portal, linked below.",
      },
      { type: "heading", level: 2, text: "What you need: your Customer ID" },
      {
        type: "paragraph",
        text: "Transworld Home runs on prepaid billing: you pay in advance, then use the service. Your Customer ID is printed on your Transworld bill and in the welcome email from when the connection was installed. The Self-Care portal holds your invoices — download the last 3 months, check your remaining balance, and pay by card.",
      },
      {
        type: "table",
        headers: ["What you need", "Details"],
        rows: [
          ["Customer ID", "Printed on your Transworld bill and in the welcome email"],
          ["Password", "Needed for the portal login — only ever on transworld-home.com"],
          ["Billing", "Prepaid — pay in advance, then use the service"],
          ["Sign-up or fee", "None for checking — the bill is in your own account"],
        ],
      },
      { type: "heading", level: 2, text: "How to check your Transworld bill on the official portal" },
      {
        type: "list",
        ordered: true,
        items: [
          "Open the Self-Care portal at customer.transworld-home.com/login.php.",
          "Enter your Customer ID and password, then sign in.",
          "Open the Billing or Invoices section to see your invoices — download the last 3 months, check your remaining balance, and pay by card.",
          "If you forgot your password, use the forgot-password link on the login page and follow the reset email.",
        ],
      },
      {
        type: "handoff",
        provider: "transworld",
      },
            { type: "heading", level: 2, text: "بل چیک کرنے کا طریقہ", lang: "ur" },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "customer.transworld-home.com/login.php کھولیں۔",
          "اپنا Customer ID اور پاس ورڈ لکھ کر سائن ان کریں۔",
          "Billing یا Invoices سیکشن کھولیں — پچھلے 3 مہینوں کے بل اور بقیہ بیلنس وہیں ملے گا۔",
          "پاس ورڈ بھول گئے ہوں تو لاگ ان صفحے پر forgot-password لنک استعمال کریں۔",
          "بل سے متعلق مدد کے لیے 1837 پر کال کریں۔",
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
          ["Official Self-Care portal", "customer.transworld-home.com"],
          ["Helpline", "1837"],
          ["Website", "transworld-home.com"],
        ],
      },
{ type: "heading", level: 2, text: "Helpline and help" },
      {
        type: "paragraph",
        text: "Call Transworld on 1837 for billing, complaints and support. Because billing is prepaid, a missed payment usually means the service stops until the next payment — check your remaining balance in the portal before raising a complaint.",
      },
      { type: "heading", level: 2, text: "How to pay a Transworld bill" },
      {
        type: "paragraph",
        text: "Pay by card in the Self-Care portal, or through the payment options Transworld lists in the portal. Keep your Customer ID and password on transworld-home.com only — never type them into a random bill-check website.",
      },
            { type: "heading", level: 2, text: "Related bill checks and tools" },
      {
        type: "links",
        items: [
          { label: "PTCL Bill", href: "/ptcl-bill/" },
          { label: "Nayatel Bill", href: "/nayatel-bill/" },
          { label: "StormFiber Bill", href: "/stormfiber-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
          { label: "Bill Payment Status Checker", href: "/tools/bill-payment-status/" },
        ],
      },
{
        type: "cta",
        title: "More internet bills",
        text: "Transworld is the fibre provider in Karachi, Lahore and Islamabad; PTCL is the national landline and broadband operator. See both internet bill guides.",
        label: "See all internet bills",
        href: "/internet-bills/",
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
        type: "paragraph",
        text: "This page explains how to check a WorldCall bill online in My Portal at worldcall.net.pk with your customer username or account ID and password. WorldCall is a broadband, cable TV and phone provider in Lahore, Karachi, Islamabad and other cities. MyBillPak does not fetch WorldCall bills — a bill lives behind your own account login.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBillPak does not fetch WorldCall bills. The electricity lookup on this site covers the 11 PITC electricity companies only. A WorldCall bill lives behind your own account login — never type your password into any website except WorldCall's own portal, linked below.",
      },
      { type: "heading", level: 2, text: "What you need: your customer username or account ID" },
      {
        type: "paragraph",
        text: "WorldCall's My Portal asks for your city, your customer username or account ID, and your password. All three are printed on your WorldCall bill or in the welcome message from when the connection was installed. The portal holds your bills, package details and payment history, and the WorldCall app offers the same.",
      },
      {
        type: "table",
        headers: ["What you need", "Details"],
        rows: [
          ["Customer username / account ID", "Printed on your WorldCall bill"],
          ["City", "Select your city on the login page"],
          ["Password", "Needed for the portal login — only ever on worldcall.net.pk"],
          ["Sign-up or fee", "None for checking — the bill is in your own account"],
        ],
      },
      { type: "heading", level: 2, text: "How to check your WorldCall bill on the official portal" },
      {
        type: "list",
        ordered: true,
        items: [
          "Open My Portal at worldcall.net.pk/login.php.",
          "Select your city, enter your customer username or account ID and your password, then log in.",
          "Open the billing section to see your current bill, the amount and the due date.",
          "The WorldCall app shows the same bill if you prefer a phone.",
        ],
      },
      {
        type: "handoff",
        provider: "worldcall",
      },
            { type: "heading", level: 2, text: "بل چیک کرنے کا طریقہ", lang: "ur" },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "worldcall.net.pk/login.php کھولیں۔",
          "اپنا شہر منتخب کریں، پھر customer username یا account ID اور پاس ورڈ لکھیں۔",
          "لاگ ان کے بعد billing سیکشن میں موجودہ بل، رقم اور آخری تاریخ دیکھیں۔",
          "WorldCall ایپ میں بھی وہی بل دیکھا جا سکتا ہے۔",
          "مدد کے لیے 111-111-965 پر کال کریں۔",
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
          ["Official My Portal", "worldcall.net.pk/login.php"],
          ["Helpline", "111-111-965"],
          ["Website", "worldcall.net.pk"],
        ],
      },
{ type: "heading", level: 2, text: "Helpline and help" },
      {
        type: "paragraph",
        text: "Call WorldCall on 111-111-965 for billing and support. If you forgot your username or password, use the forgot-password link on the login page or call the helpline with an old bill in hand.",
      },
      { type: "heading", level: 2, text: "How to pay a WorldCall bill" },
      {
        type: "paragraph",
        text: "Pay by card in My Portal or the WorldCall app, or through the payment options WorldCall lists in the portal. Keep your login details on worldcall.net.pk only — never type them into a random bill-check website.",
      },
            { type: "heading", level: 2, text: "Related bill checks and tools" },
      {
        type: "links",
        items: [
          { label: "PTCL Bill", href: "/ptcl-bill/" },
          { label: "Nayatel Bill", href: "/nayatel-bill/" },
          { label: "StormFiber Bill", href: "/stormfiber-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
          { label: "Bill Payment Status Checker", href: "/tools/bill-payment-status/" },
        ],
      },
{
        type: "cta",
        title: "More internet bills",
        text: "WorldCall is the broadband and cable provider in several cities; PTCL is the national landline and broadband operator. See both internet bill guides.",
        label: "See all internet bills",
        href: "/internet-bills/",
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
        type: "paragraph",
        text: "This page explains how to check a Wi-Tribe bill in 2026. Wi-Tribe's customer portal no longer exists — the company's PTA licence was revoked in October 2021 and the brand was later acquired and repositioned as a web-hosting and ISP-information site. There is no working online bill-check page to link to, so this guide covers the routes that still work: the helpline, email and SMS.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "There is no working Wi-Tribe bill portal. Any website that claims to check your Wi-Tribe bill online is not Wi-Tribe's own service — do not type your Customer ID or password into it. MyBillPak lists no portal link on this page for that reason.",
      },
      { type: "heading", level: 2, text: "What you need: your Customer ID" },
      {
        type: "paragraph",
        text: "Wi-Tribe bills were checked with your Customer ID — printed on your Wi-Tribe bill — and by SMS. When Wi-Tribe was operating, you could text your Customer ID to 9143 to get your bill by SMS, and check data usage by texting USE to 9143. Those SMS routes were the company's own; if they no longer answer, the helpline is the next step.",
      },
      {
        type: "table",
        headers: ["What you need", "Details"],
        rows: [
          ["Customer ID", "Printed on your Wi-Tribe bill"],
          ["SMS bill check", "Text your Customer ID to 9143 (the company's own short code — may no longer answer)"],
          ["Helpline", "111-187-423"],
          ["Online portal", "None — the portal no longer exists"],
        ],
      },
      { type: "heading", level: 2, text: "How to check your Wi-Tribe bill" },
      {
        type: "list",
        ordered: true,
        items: [
          "Find your Customer ID on any old Wi-Tribe bill.",
          "Try the SMS route first: text your Customer ID to 9143 and wait for the reply with your bill.",
          "If there is no reply, call the helpline on 111-187-423 with your Customer ID ready.",
          "Check your registered email — Wi-Tribe emailed monthly bills to the address on the account.",
        ],
      },
      {
        type: "handoff",
        provider: "wi-tribe",
      },
            { type: "heading", level: 2, text: "بل چیک کرنے کا طریقہ", lang: "ur" },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "اپنے پرانے Wi-Tribe بل سے Customer ID دیکھیں۔",
          "پہلے SMS آزمائیں: اپنا Customer ID لکھ کر 9143 پر بھیجیں۔",
          "جواب نہ آئے تو 111-187-423 پر کال کریں اور Customer ID تیار رکھیں۔",
          "اپنا رجسٹرڈ ای میل بھی چیک کریں — Wi-Tribe ماہانہ بل ای میل پر بھیجتا تھا۔",
          "Wi-Tribe کا کوئی آن لائن بل پورٹل نہیں رہا، اس لیے کسی اور سائٹ پر پاس ورڈ نہ لکھیں۔",
        ],
      },
      { type: "heading", level: 2, text: "Save a bill you receive by email or SMS" },
      {
        type: "paragraph",
        text: "If a bill reaches you by email, save the message and download any attached PDF for your records. If it arrives by SMS, screenshot the message before it is deleted. On a computer, press Ctrl+P (Windows) or Cmd+P (Mac) and choose Save as PDF as the printer to keep a copy of anything that opens in the browser.",
      },
      { type: "heading", level: 2, text: "Official contacts" },
      {
        type: "table",
        headers: ["Where to go", "Details"],
        rows: [
          ["Helpline", "111-187-423"],
          ["SMS", "9143 — text your Customer ID for the bill, USE for usage"],
          ["Website", "wi-tribe.pk — now a hosting/ISP-information site, not a bill portal"],
        ],
      },
{ type: "heading", level: 2, text: "Helpline and help" },
      {
        type: "paragraph",
        text: "Call 111-187-423 with your Customer ID ready. If the line does not resolve a billing question, ask for the complaint number and keep it — and check whether your connection was moved to another provider when the brand changed hands.",
      },
      { type: "heading", level: 2, text: "How to pay a Wi-Tribe bill" },
      {
        type: "paragraph",
        text: "Wi-Tribe bills were paid through the banks and wallets listed on the bill itself. If you still receive a Wi-Tribe bill, pay only through the channels printed on that bill, and never through a third-party site that asks for your password.",
      },
            { type: "heading", level: 2, text: "Related bill checks and tools" },
      {
        type: "links",
        items: [
          { label: "PTCL Bill", href: "/ptcl-bill/" },
          { label: "Nayatel Bill", href: "/nayatel-bill/" },
          { label: "StormFiber Bill", href: "/stormfiber-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
          { label: "Bill Payment Status Checker", href: "/tools/bill-payment-status/" },
        ],
      },
{
        type: "cta",
        title: "More internet bills",
        text: "Wi-Tribe no longer runs a bill portal; PTCL is the national landline and broadband operator. See the internet bill guides that still work.",
        label: "See all internet bills",
        href: "/internet-bills/",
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
        type: "paragraph",
        text: "This page explains how to check a Jazz postpaid bill in 2026. Jazz does not publish a public web page where you type a number and see your bill — postpaid bills are checked by free SMS, on WhatsApp, or in the Jazz World app. MyBillPak does not fetch Jazz bills.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBillPak does not fetch Jazz bills. The electricity lookup on this site covers the 11 PITC electricity companies only. A Jazz postpaid bill is checked on Jazz's own channels below — never type your Jazz password or OTP into any other website.",
      },
      { type: "heading", level: 2, text: "What you need: your Jazz mobile number" },
      {
        type: "paragraph",
        text: "Your postpaid bill is tied to your 11-digit Jazz mobile number (starting with 03). The same number is your Jazz World app login. Jazz sends a bill SMS every month to the registered number, so check your messages first — the amount and due date are usually already there.",
      },
      {
        type: "table",
        headers: ["What you need", "Details"],
        rows: [
          ["Mobile number", "Your 11-digit Jazz postpaid number, starting with 03"],
          ["Bill SMS", "Dial *1111# for a free bill SMS"],
          ["WhatsApp", "0300-3008000 — message Jazz for your bill"],
          ["App", "Jazz World (SIMOSA) app"],
          ["Sign-up or fee", "None — the SMS is free"],
        ],
      },
      { type: "heading", level: 2, text: "How to check your Jazz postpaid bill" },
      {
        type: "list",
        ordered: true,
        items: [
          "Dial *1111# from your Jazz number — Jazz texts your postpaid bill free.",
          "Or message Jazz on WhatsApp at 0300-3008000 and ask for your bill.",
          "Or open the Jazz World app, sign in with your number, and open the bill section.",
          "To pay online, open jazz.com.pk/bill-payments and follow the payment steps for your postpaid number.",
        ],
      },
      {
        type: "handoff",
        provider: "jazz",
      },
            { type: "heading", level: 2, text: "بل چیک کرنے کا طریقہ", lang: "ur" },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "اپنے Jazz نمبر سے *1111# ڈائل کریں — بل کی SMS مفت آئے گی۔",
          "یا WhatsApp پر 0300-3008000 پر میسج کر کے بل مانگیں۔",
          "یا Jazz World ایپ کھولیں اور بل سیکشن میں موجودہ بل دیکھیں۔",
          "آن لائن ادائیگی کے لیے jazz.com.pk/bill-payments کھولیں۔",
          "مدد کے لیے 111 پر کال کریں۔",
        ],
      },
      { type: "heading", level: 2, text: "Save or print your bill" },
      {
        type: "paragraph",
        text: "Once the bill opens in the app or arrives by SMS, save a copy for your records — screenshot the SMS, or use the app's share or download option for the bill. On a computer, press Ctrl+P (Windows) or Cmd+P (Mac) and choose Save as PDF as the printer to keep a copy of anything that opens in the browser.",
      },
      { type: "heading", level: 2, text: "Official channels and helpline" },
      {
        type: "table",
        headers: ["Where to go", "Details"],
        rows: [
          ["Free bill SMS", "*1111#"],
          ["WhatsApp", "0300-3008000"],
          ["Bill payments online", "jazz.com.pk/bill-payments"],
          ["Helpline", "111"],
        ],
      },
{ type: "heading", level: 2, text: "Helpline and help" },
      {
        type: "paragraph",
        text: "Call Jazz on 111 for billing and support. If the *1111# SMS does not arrive, check that you are dialling from the Jazz number itself, then try the WhatsApp number or the app.",
      },
      { type: "heading", level: 2, text: "How to pay a Jazz postpaid bill" },
      {
        type: "paragraph",
        text: "Pay at jazz.com.pk/bill-payments or jazz.com.pk/postpay/payment-option, in the Jazz World app, or through your bank's mobile app, Easypaisa or JazzCash using your mobile number. Keep your OTPs private — Jazz never asks for them by call or message.",
      },
            { type: "heading", level: 2, text: "Related bill checks and tools" },
      {
        type: "links",
        items: [
          { label: "Zong Bill", href: "/zong-bill/" },
          { label: "Telenor Bill", href: "/telenor-bill/" },
          { label: "Ufone Bill", href: "/ufone-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
          { label: "Bill Payment Status Checker", href: "/tools/bill-payment-status/" },
        ],
      },
{
        type: "cta",
        title: "More bill help",
        text: "Jazz is one of Pakistan's four mobile operators. See the bill guides for the other three, and the help center.",
        label: "See the Help Center",
        href: "/help-center/",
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
    title: "Zong Postpaid Bill Check Online 2026 | MyBillPak",
    description:
      "Check your Zong postpaid bill in 2026: use the My Zong app, dial *222# for your balance, or the postpaid page — plus helpline 310 and payment options.",
    hubLabel: "Help Center",
    hubHref: "/help-center/",
    siblings: CELLULAR_SIBLINGS,
    content: [
      {
        type: "paragraph",
        text: "This page explains how to check a Zong postpaid bill in 2026: the My Zong app, the *222# balance check, or the postpaid page at zong.com.pk/postpaid. MyBillPak does not fetch Zong bills.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBillPak does not fetch Zong bills. The electricity lookup on this site covers the 11 PITC electricity companies only. A Zong postpaid bill is checked on Zong's own channels below — never type your Zong password or OTP into any other website.",
      },
      { type: "heading", level: 2, text: "What you need: your Zong mobile number" },
      {
        type: "paragraph",
        text: "Your postpaid bill is tied to your 11-digit Zong mobile number (starting with 03). The My Zong app shows the current bill, the due date and your usage; the same number signs you in. Zong also sends a bill SMS every month to the registered number.",
      },
      {
        type: "table",
        headers: ["What you need", "Details"],
        rows: [
          ["Mobile number", "Your 11-digit Zong postpaid number, starting with 03"],
          ["Balance check", "*222#"],
          ["App", "My Zong app"],
          ["Postpaid page", "zong.com.pk/postpaid"],
          ["Sign-up or fee", "None for checking"],
        ],
      },
      { type: "heading", level: 2, text: "How to check your Zong postpaid bill" },
      {
        type: "list",
        ordered: true,
        items: [
          "Open the My Zong app and sign in with your number — the current bill, due date and usage are on the home screen.",
          "Or dial *222# to check your balance.",
          "Or open zong.com.pk/postpaid in a browser and follow the postpaid bill link.",
          "Zong also sends a bill SMS every month to the registered number — check your messages first.",
        ],
      },
      {
        type: "handoff",
        provider: "zong",
      },
            { type: "heading", level: 2, text: "بل چیک کرنے کا طریقہ", lang: "ur" },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "My Zong ایپ کھولیں اور اپنے نمبر سے سائن ان کریں۔",
          "یا *222# ڈائل کر کے بیلنس چیک کریں۔",
          "یا zong.com.pk/postpaid کھولیں اور postpaid بل کا لنک استعمال کریں۔",
          "بل کی SMS ہر مہینے رجسٹرڈ نمبر پر آتی ہے۔",
          "مدد کے لیے 310 پر کال کریں۔",
        ],
      },
      { type: "heading", level: 2, text: "Save or print your bill" },
      {
        type: "paragraph",
        text: "Once the bill opens in the app or arrives by SMS, save a copy for your records — screenshot the SMS, or use the app's share or download option for the bill. On a computer, press Ctrl+P (Windows) or Cmd+P (Mac) and choose Save as PDF as the printer to keep a copy of anything that opens in the browser.",
      },
      { type: "heading", level: 2, text: "Official channels and helpline" },
      {
        type: "table",
        headers: ["Where to go", "Details"],
        rows: [
          ["My Zong app", "The bill, usage and due date"],
          ["Balance USSD", "*222#"],
          ["Postpaid page", "zong.com.pk/postpaid"],
          ["Helpline", "310"],
        ],
      },
{ type: "heading", level: 2, text: "Helpline and help" },
      {
        type: "paragraph",
        text: "Call Zong on 310 for billing and support. If the app does not show your bill, check that you are signed in with the postpaid number itself, then try *222#.",
      },
      { type: "heading", level: 2, text: "How to pay a Zong postpaid bill" },
      {
        type: "paragraph",
        text: "Pay in the My Zong app, on the postpaid page, or through your bank's mobile app, Easypaisa or JazzCash using your mobile number. Keep your OTPs private — Zong never asks for them by call or message.",
      },
            { type: "heading", level: 2, text: "Related bill checks and tools" },
      {
        type: "links",
        items: [
          { label: "Jazz Bill", href: "/jazz-bill/" },
          { label: "Telenor Bill", href: "/telenor-bill/" },
          { label: "Ufone Bill", href: "/ufone-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
          { label: "Bill Payment Status Checker", href: "/tools/bill-payment-status/" },
        ],
      },
{
        type: "cta",
        title: "More bill help",
        text: "Zong is one of Pakistan's four mobile operators. See the bill guides for the other three, and the help center.",
        label: "See the Help Center",
        href: "/help-center/",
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
        type: "paragraph",
        text: "This page explains how to check a Telenor postpaid bill in 2026: the My Telenor app, the *444# balance check, or the postpaid page at telenor.com.pk/postpaid. MyBillPak does not fetch Telenor bills.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBillPak does not fetch Telenor bills. The electricity lookup on this site covers the 11 PITC electricity companies only. A Telenor postpaid bill is checked on Telenor's own channels below — never type your Telenor password or OTP into any other website.",
      },
      { type: "heading", level: 2, text: "What you need: your Telenor mobile number" },
      {
        type: "paragraph",
        text: "Your postpaid bill is tied to your 11-digit Telenor mobile number (starting with 03). The My Telenor app shows the current bill, the due date and your usage; the same number signs you in. Telenor also sends a bill SMS every month to the registered number.",
      },
      {
        type: "table",
        headers: ["What you need", "Details"],
        rows: [
          ["Mobile number", "Your 11-digit Telenor postpaid number, starting with 03"],
          ["Balance check", "*444#"],
          ["App", "My Telenor app"],
          ["Postpaid page", "telenor.com.pk/postpaid"],
          ["Sign-up or fee", "None for checking"],
        ],
      },
      { type: "heading", level: 2, text: "How to check your Telenor postpaid bill" },
      {
        type: "list",
        ordered: true,
        items: [
          "Open the My Telenor app and sign in with your number — the current bill, due date and usage are on the home screen.",
          "Or dial *444# to check your balance.",
          "Or open telenor.com.pk/postpaid in a browser and follow the postpaid bill link.",
          "Telenor also sends a bill SMS every month to the registered number — check your messages first.",
        ],
      },
      {
        type: "handoff",
        provider: "telenor",
      },
            { type: "heading", level: 2, text: "بل چیک کرنے کا طریقہ", lang: "ur" },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "My Telenor ایپ کھولیں اور اپنے نمبر سے سائن ان کریں۔",
          "یا *444# ڈائل کر کے بیلنس چیک کریں۔",
          "یا telenor.com.pk/postpaid کھولیں۔",
          "بل کی SMS ہر مہینے رجسٹرڈ نمبر پر آتی ہے۔",
          "مدد کے لیے 345 پر کال کریں۔",
        ],
      },
      { type: "heading", level: 2, text: "Save or print your bill" },
      {
        type: "paragraph",
        text: "Once the bill opens in the app or arrives by SMS, save a copy for your records — screenshot the SMS, or use the app's share or download option for the bill. On a computer, press Ctrl+P (Windows) or Cmd+P (Mac) and choose Save as PDF as the printer to keep a copy of anything that opens in the browser.",
      },
      { type: "heading", level: 2, text: "Official channels and helpline" },
      {
        type: "table",
        headers: ["Where to go", "Details"],
        rows: [
          ["My Telenor app", "The bill, usage and due date"],
          ["Balance USSD", "*444#"],
          ["Postpaid page", "telenor.com.pk/postpaid"],
          ["Helpline", "345"],
        ],
      },
{ type: "heading", level: 2, text: "Helpline and help" },
      {
        type: "paragraph",
        text: "Call Telenor on 345 for billing and support. If the app does not show your bill, check that you are signed in with the postpaid number itself, then try *444#.",
      },
      { type: "heading", level: 2, text: "How to pay a Telenor postpaid bill" },
      {
        type: "paragraph",
        text: "Pay in the My Telenor app, on the postpaid page, or through your bank's mobile app, Easypaisa or JazzCash using your mobile number. Keep your OTPs private — Telenor never asks for them by call or message.",
      },
            { type: "heading", level: 2, text: "Related bill checks and tools" },
      {
        type: "links",
        items: [
          { label: "Jazz Bill", href: "/jazz-bill/" },
          { label: "Zong Bill", href: "/zong-bill/" },
          { label: "Ufone Bill", href: "/ufone-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
          { label: "Bill Payment Status Checker", href: "/tools/bill-payment-status/" },
        ],
      },
{
        type: "cta",
        title: "More bill help",
        text: "Telenor is one of Pakistan's four mobile operators. See the bill guides for the other three, and the help center.",
        label: "See the Help Center",
        href: "/help-center/",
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
        type: "paragraph",
        text: "This page explains how to check a Ufone postpaid bill in 2026: the My Ufone app, the *124# balance check, or the postpaid page at ufone.com/postpaid. MyBillPak does not fetch Ufone bills.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBillPak does not fetch Ufone bills. The electricity lookup on this site covers the 11 PITC electricity companies only. A Ufone postpaid bill is checked on Ufone's own channels below — never type your Ufone password or OTP into any other website.",
      },
      { type: "heading", level: 2, text: "What you need: your Ufone mobile number" },
      {
        type: "paragraph",
        text: "Your postpaid bill is tied to your 11-digit Ufone mobile number (starting with 03). The My Ufone app shows the current bill, the due date and your usage; the same number signs you in. Ufone also sends a bill SMS every month to the registered number.",
      },
      {
        type: "table",
        headers: ["What you need", "Details"],
        rows: [
          ["Mobile number", "Your 11-digit Ufone postpaid number, starting with 03"],
          ["Balance check", "*124#"],
          ["App", "My Ufone app"],
          ["Postpaid page", "ufone.com/postpaid"],
          ["Sign-up or fee", "None for checking"],
        ],
      },
      { type: "heading", level: 2, text: "How to check your Ufone postpaid bill" },
      {
        type: "list",
        ordered: true,
        items: [
          "Open the My Ufone app and sign in with your number — the current bill, due date and usage are on the home screen.",
          "Or dial *124# to check your balance.",
          "Or open ufone.com/postpaid in a browser and follow the postpaid bill link.",
          "Ufone also sends a bill SMS every month to the registered number — check your messages first.",
        ],
      },
      {
        type: "handoff",
        provider: "ufone",
      },
            { type: "heading", level: 2, text: "بل چیک کرنے کا طریقہ", lang: "ur" },
      {
        type: "list",
        ordered: true,
        lang: "ur",
        items: [
          "My Ufone ایپ کھولیں اور اپنے نمبر سے سائن ان کریں۔",
          "یا *124# ڈائل کر کے بیلنس چیک کریں۔",
          "یا ufone.com/postpaid کھولیں۔",
          "بل کی SMS ہر مہینے رجسٹرڈ نمبر پر آتی ہے۔",
          "مدد کے لیے 333 پر کال کریں۔",
        ],
      },
      { type: "heading", level: 2, text: "Save or print your bill" },
      {
        type: "paragraph",
        text: "Once the bill opens in the app or arrives by SMS, save a copy for your records — screenshot the SMS, or use the app's share or download option for the bill. On a computer, press Ctrl+P (Windows) or Cmd+P (Mac) and choose Save as PDF as the printer to keep a copy of anything that opens in the browser.",
      },
      { type: "heading", level: 2, text: "Official channels and helpline" },
      {
        type: "table",
        headers: ["Where to go", "Details"],
        rows: [
          ["My Ufone app", "The bill, usage and due date"],
          ["Balance USSD", "*124#"],
          ["Postpaid page", "ufone.com/postpaid"],
          ["Helpline", "333"],
        ],
      },
{ type: "heading", level: 2, text: "Helpline and help" },
      {
        type: "paragraph",
        text: "Call Ufone on 333 for billing and support. If the app does not show your bill, check that you are signed in with the postpaid number itself, then try *124#.",
      },
      { type: "heading", level: 2, text: "How to pay a Ufone postpaid bill" },
      {
        type: "paragraph",
        text: "Pay in the My Ufone app, on the postpaid page, or through your bank's mobile app, Easypaisa or JazzCash using your mobile number. Keep your OTPs private — Ufone never asks for them by call or message.",
      },
            { type: "heading", level: 2, text: "Related bill checks and tools" },
      {
        type: "links",
        items: [
          { label: "Jazz Bill", href: "/jazz-bill/" },
          { label: "Zong Bill", href: "/zong-bill/" },
          { label: "Telenor Bill", href: "/telenor-bill/" },
          { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
          { label: "Bill Payment Status Checker", href: "/tools/bill-payment-status/" },
        ],
      },
{
        type: "cta",
        title: "More bill help",
        text: "Ufone is one of Pakistan's four mobile operators. See the bill guides for the other three, and the help center.",
        label: "See the Help Center",
        href: "/help-center/",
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
];
