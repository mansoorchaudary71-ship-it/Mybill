/**
 * Informational utility pages (Wave 2C).
 *
 * 13 pages, all kind 'info', lookup 'informational'. None of these pages
 * fetches a bill: MyBill's live lookup covers the 11 PITC electricity
 * companies only. Each page explains what ID the provider asks for, links
 * to that provider's OFFICIAL portal (where the bill is actually checked),
 * lists verified helplines, and answers page-specific FAQs.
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
  const h1 = (route?.title ?? "MyBill").replace(/ \| MyBill$/, "");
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
    title: "AJK Electricity Bill Check Online 2026 | MyBill",
    description:
      "How to check your AJK electricity bill online in 2026: the 18-digit reference number, the official PITC AJK portal, helpline 1912, and how to pay it.",
    hubLabel: "Electricity Bills",
    hubHref: "/electricity-bills/",
    siblings: ELECTRICITY_SIBLINGS,
    content: [
      {
        type: "paragraph",
        text: "This page explains how to check an AJK electricity bill online on the official PITC AJK portal. You need the 18-digit reference number, or the 10-digit Customer ID, from any old bill, plus the security code shown on the portal. MyBill does not fetch AJK bills — the check happens on PITC’s own page, linked below, free and without sign-up.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBill does not fetch AJK bills. The electricity lookup on this site covers the 11 PITC electricity companies (LESCO, IESCO, GEPCO and the rest) only. AJK bills run on PITC's separate AJK page — check yours on the official link below.",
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
        text: "These bills are checked there, not on MYBILL.PK — PITC's AJK page is the system AJKED prints its bills from.",
        label: "Open the official AJK bill portal",
        href: "https://bill.pitc.com.pk/ajkbill",
      },
            { type: "heading", level: 2, text: "Bill Check Karne Ka Tarika (Roman Urdu)" },
      {
        type: "list",
        ordered: true,
        items: [
          "Apna purana AJK bill nikalein aur upar wale hisse mein Reference No. dekhein — maujooda bill par 18 digit ka number hota hai, purane bill par 14 digit bhi ho sakta hai.",
          "Official PITC AJK page kholein (link neeche diya gaya hai).",
          "18 digit ka reference number likhein, ya 10 digit ka Customer ID — baghair space ya dash ke.",
          "Page par dikhai dene wala security code waisa hi type karein jaisa nazar aa raha hai.",
          "Aap ka bill screen par khul jayega — billing month, units, raqam aur due date check karein, aur browser ke print option se PDF save kar lein.",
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
        text: "MyBill checks duplicate bills for the 11 PITC electricity companies, and explains the ones it does not cover.",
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
        q: "Can I check an AJK bill on MyBill?",
        a: "No. MyBill's live lookup covers the 11 PITC electricity companies (DISCOs) only, and AJKED is a separate government department, not a DISCO. Use the official PITC AJK page linked above.",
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
    title: "K-Electric Bill Check Online 2026 | MyBill",
    description:
      "How to check your K-Electric bill online with the 13-digit account number: the official ke.com.pk portal, WhatsApp and SMS options, and helplines.",
    hubLabel: "Electricity Bills",
    hubHref: "/electricity-bills/",
    siblings: ELECTRICITY_SIBLINGS,
    content: [
      {
        type: "paragraph",
        text: "This page explains how to check a K-Electric bill online with the 13-digit account number printed at the top right of any KE bill. Use the official ke.com.pk portal, the KE Live app, WhatsApp or SMS — MyBill does not fetch KE bills, because K-Electric runs its own billing system, separate from PITC. Checking is free and needs no sign-up.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBill does not fetch K-Electric bills. The electricity lookup on this site covers the 11 PITC electricity companies only. K-Electric is a private company with its own billing system, separate from PITC — check your bill on its official site below.",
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
        type: "cta",
        title: "Check your bill on the official K-Electric portal",
        text: "These bills are checked there, not on MYBILL.PK — ke.com.pk is K-Electric's own site.",
        label: "Open the official K-Electric portal",
        href: "https://www.ke.com.pk",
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
            { type: "heading", level: 2, text: "Bill Check Karne Ka Tarika (Roman Urdu)" },
      {
        type: "list",
        ordered: true,
        items: [
          "Apna purana K-Electric bill nikalein aur upar right side par 13 digit ka account number dekhein.",
          "ke.com.pk kholein aur Bills & e-Payments section mein jayein.",
          "13 digit ka account number likhein — 8 digit ka consumer number yahan kaam nahi aayega.",
          "Aap ka bill screen par khul jayega — billing month, units, due date ke andar aur baad ki raqam dekhein.",
          "Bill download karne ke liye KE Live app use karein, ya WhatsApp par 0348-0000118 ko Hi bhej kar duplicate bill mangwayein.",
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
        text: "MyBill checks duplicate bills for the 11 PITC electricity companies, and explains the ones it does not cover.",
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
        q: "Can I check a K-Electric bill on MyBill?",
        a: "No. K-Electric runs its own billing system, separate from the PITC system MyBill's checker uses for the 11 DISCOs. Check your bill on ke.com.pk, in the KE Live app, or on WhatsApp.",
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
    title: "SNGPL Gas Bill Check Online 2026 | MyBill",
    description:
      "How to check your SNGPL gas bill online with the 11-digit consumer number on sngpl.com.pk, plus helpline 1199, the OGRA tariff and gas safety advice.",
    hubLabel: "Gas Bills",
    hubHref: "/gas-bills/",
    siblings: GAS_SIBLINGS,
    content: [
      {
        type: "paragraph",
        text: "This page explains how to check an SNGPL gas bill online on sngpl.com.pk with the 11-digit consumer number from any old bill. Enter the number and the captcha, and the bill opens. MyBill does not fetch gas bills — they are not on the PITC electricity system — so the check happens on SNGPL’s own site, free, no sign-up.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBill does not fetch SNGPL bills. The electricity lookup on this site covers the 11 PITC electricity companies only — gas bills are not on the PITC system at all. Check your gas bill on SNGPL's official site below.",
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
        type: "cta",
        title: "Check your bill on the official SNGPL portal",
        text: "These bills are checked there, not on MYBILL.PK — sngpl.com.pk is SNGPL's own site.",
        label: "Open the official SNGPL portal",
        href: "https://www.sngpl.com.pk",
      },
      {
        type: "callout",
        tone: "warning",
        text: "If you smell gas: do not switch any light or appliance on or off, do not light a match, and do not use your phone inside the house. Turn the stove off, open the windows and doors, leave the house, and call 1199 from outside. Never try to fix a gas leak yourself.",
      },
            { type: "heading", level: 2, text: "Bill Check Karne Ka Tarika (Roman Urdu)" },
      {
        type: "list",
        ordered: true,
        items: [
          "Apna purana SNGPL bill nikalein aur upar wale hisse mein 11 digit ka consumer number dekhein.",
          "sngpl.com.pk kholein, Customer Services mein jayein aur Get Your Gas Bill chunein.",
          "11 digit ka consumer number likhein — baghair space ya dash ke.",
          "Captcha mein dikhai dene wale harf waisa hi type karein; mushkil lage to refresh button dabayein.",
          "Submit dabayein — bill nayi window mein khulega, use print karein ya PDF save kar lein.",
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
        q: "Can I check an SNGPL bill on MyBill?",
        a: "No. Gas bills are not on the PITC electricity system that MyBill's checker uses. Check your bill on sngpl.com.pk under Get Your Gas Bill, or in the SNGPL ConnectOn app.",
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
    title: "SSGC Gas Bill Check Online 2026 | MyBill",
    description:
      "How to check your SSGC gas bill online in 2026 with the 10-digit customer number at viewbill.ssgc.com.pk, plus helpline 1199 and gas safety advice.",
    hubLabel: "Gas Bills",
    hubHref: "/gas-bills/",
    siblings: GAS_SIBLINGS,
    content: [
      {
        type: "paragraph",
        text: "This page explains how to check an SSGC gas bill at viewbill.ssgc.com.pk with the 10-digit customer number from any old bill. Type the number and the bill opens as a PDF to download or print. MyBill does not fetch gas bills — they are not on the PITC system — so the check happens on SSGC’s portal, free, no sign-up.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBill does not fetch SSGC bills. The electricity lookup on this site covers the 11 PITC electricity companies only — gas bills are not on the PITC system at all. Check your gas bill on SSGC's official portal below.",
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
        type: "cta",
        title: "Check your bill on the official SSGC portal",
        text: "These bills are checked there, not on MYBILL.PK — viewbill.ssgc.com.pk is SSGC's own billing portal.",
        label: "Open the official SSGC bill portal",
        href: "https://viewbill.ssgc.com.pk",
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
            { type: "heading", level: 2, text: "Bill Check Karne Ka Tarika (Roman Urdu)" },
      {
        type: "list",
        ordered: true,
        items: [
          "Apna purana SSGC bill nikalein aur upar wale hisse mein 10 digit ka customer number dekhein.",
          "viewbill.ssgc.com.pk kholein.",
          "10 digit ka customer number likhein — meter ka serial number yahan kaam nahi karega.",
          "Submit dabayein — bill PDF mein khulega.",
          "Naam aur pata check karein, phir bill download karein ya print kar lein.",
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
        q: "Can I check an SSGC bill on MyBill?",
        a: "No. Gas bills are not on the PITC electricity system that MyBill's checker uses. Check your bill at viewbill.ssgc.com.pk with your 10-digit customer number.",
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
    title: "WASA Lahore Water Bill Check Online 2026 | MyBill",
    description:
      "How to check your WASA Lahore water bill online in 2026 with the 8-digit account number on wasa.punjab.gov.pk, plus helpline 1334 and payment options.",
    hubLabel: "Water Bills",
    hubHref: "/water-bills/",
    siblings: WATER_SIBLINGS,
    content: [
      {
        type: "paragraph",
        text: "This page explains how to check a WASA Lahore water bill online on wasa.punjab.gov.pk with the 8-digit account number from any old bill. Open Billing, then Duplicate Bills, and enter the number. MyBill does not fetch WASA bills — each WASA keeps its own billing records — so the check happens on WASA Lahore’s own portal, free, no sign-up.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBill does not fetch WASA bills. The electricity lookup on this site covers the 11 PITC electricity companies only. Every WASA bills separately, so a Lahore bill is checked on WASA Lahore's own portal below — a Lahore account number will not work on any other city's portal.",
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
        type: "cta",
        title: "Check your bill on the official WASA Lahore portal",
        text: "These bills are checked there, not on MYBILL.PK — wasa.punjab.gov.pk is WASA Lahore's own site.",
        label: "Open the official WASA Lahore portal",
        href: "https://wasa.punjab.gov.pk",
      },
            { type: "heading", level: 2, text: "Bill Check Karne Ka Tarika (Roman Urdu)" },
      {
        type: "list",
        ordered: true,
        items: [
          "Apna purana WASA Lahore bill nikalein aur upar 8 digit ka account number dekhein.",
          "wasa.punjab.gov.pk kholein, Billing mein jayein aur Duplicate Bills chunein.",
          "8 digit ka account number baghair space ke likhein aur submit karein.",
          "Aap ka bill screen par aa jayega — raqam, due date aur arrears dekhein.",
          "Bill download karein ya print kar lein; ya bill par chhapa Raast QR code scan kar ke seedha pay karein.",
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
        q: "Can I check a WASA Lahore bill on MyBill?",
        a: "No. MyBill's live lookup covers the 11 PITC electricity companies only, and each WASA keeps its own billing records. Check your bill on wasa.punjab.gov.pk under Billing and then Duplicate Bills.",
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
    title: "WASA Rawalpindi Water Bill Check Online 2026 | MyBill",
    description:
      "How to check your WASA Rawalpindi water bill online in 2026 with your consumer code (C-Code) on wasarwp.gop.pk, plus helpline 1334 and payment options.",
    hubLabel: "Water Bills",
    hubHref: "/water-bills/",
    siblings: WATER_SIBLINGS,
    content: [
      {
        type: "paragraph",
        text: "This page explains how to check a WASA Rawalpindi water bill on wasarwp.gop.pk with your consumer code, the C-Code: one letter followed by digits, up to 10 characters. Enter the code, letter first, and the bill opens on WASA’s own site. MyBill does not fetch WASA bills — each WASA bills separately — the check happens there, free.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBill does not fetch WASA bills. The electricity lookup on this site covers the 11 PITC electricity companies only. Every WASA bills separately, so a Rawalpindi bill is checked on WASA Rawalpindi's own portal below.",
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
        type: "cta",
        title: "Check your bill on the official WASA Rawalpindi portal",
        text: "These bills are checked there, not on MYBILL.PK — wasarwp.gop.pk is WASA Rawalpindi's own site.",
        label: "Open the official WASA Rawalpindi portal",
        href: "https://wasarwp.gop.pk",
      },
            { type: "heading", level: 2, text: "Bill Check Karne Ka Tarika (Roman Urdu)" },
      {
        type: "list",
        ordered: true,
        items: [
          "Apna purana WASA Rawalpindi bill nikalein aur us par chhapa C-Code dekhein — ek harf aur phir digit, kul 10 harf tak, jaise A123456789.",
          "wasarwp.gop.pk kholein aur bill section mein jayein.",
          "C-Code likhein — harf bara (capital) likhein, jaisa bill par chhapa hai.",
          "Bill seedha WASA ki apni site par khul jayega.",
          "Browser ke print option se Save as PDF chunein aur digital copy save kar lein.",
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
        q: "Can I check a WASA Rawalpindi bill on MyBill?",
        a: "No. MyBill's live lookup covers the 11 PITC electricity companies only, and each WASA keeps its own billing records. Check your bill on wasarwp.gop.pk with your C-Code.",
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
    title: "WASA Faisalabad Water Bill Check Online 2026 | MyBill",
    description:
      "How to check your WASA Faisalabad water bill online with the 10-digit account number on wasafaisalabad.gop.pk, plus helpline 1334 and payment options.",
    hubLabel: "Water Bills",
    hubHref: "/water-bills/",
    siblings: WATER_SIBLINGS,
    content: [
      {
        type: "paragraph",
        text: "This page explains how to check a WASA Faisalabad water bill online on wasafaisalabad.gop.pk with the 10-digit account number from any old bill. Open the Duplicate Bill page, enter the number, and your current bill appears. MyBill does not fetch WASA bills — each WASA bills separately — so the check happens on WASA Faisalabad’s own portal, free, no sign-up.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBill does not fetch WASA bills. The electricity lookup on this site covers the 11 PITC electricity companies only. Every WASA bills separately, so a Faisalabad bill is checked on WASA Faisalabad's own portal below — a Faisalabad account number does not work on the Lahore or Rawalpindi portal.",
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
        type: "cta",
        title: "Check your bill on the official WASA Faisalabad portal",
        text: "These bills are checked there, not on MYBILL.PK — wasafaisalabad.gop.pk is WASA Faisalabad's own site.",
        label: "Open the official WASA Faisalabad portal",
        href: "https://wasafaisalabad.gop.pk",
      },
            { type: "heading", level: 2, text: "Bill Check Karne Ka Tarika (Roman Urdu)" },
      {
        type: "list",
        ordered: true,
        items: [
          "Apna purana WASA Faisalabad bill nikalein aur upar ke qareeb 10 digit ka account number dekhein.",
          "wasafaisalabad.gop.pk kholein aur Duplicate Bill page kholein.",
          "10 digit ka account number baghair space ke likhein aur submit karein.",
          "Aap ka current water bill screen par aa jayega.",
          "Bill print karein ya PDF save kar lein — bank, WASA counter ya mobile wallet se pay karne ke liye.",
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
        q: "Can I check a WASA Faisalabad bill on MyBill?",
        a: "No. MyBill's live lookup covers the 11 PITC electricity companies only, and each WASA keeps its own billing records. Check your bill on wasafaisalabad.gop.pk under Duplicate Bill.",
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
    title: "WASA Multan Water Bill Check Online 2026 | MyBill",
    description:
      "How to check your WASA Multan water bill online with your account number (three digits, a slash, six digits) on cms.wasamultan.gop.pk, plus helpline 1334.",
    hubLabel: "Water Bills",
    hubHref: "/water-bills/",
    siblings: WATER_SIBLINGS,
    content: [
      {
        type: "paragraph",
        text: "This page explains how to check a WASA Multan water bill online at cms.wasamultan.gop.pk/online_bill with your account number: three digits, a slash, then six digits, for example 001/000006. Type it exactly as printed, slash included, and the bill opens free with no login. MyBill does not fetch WASA bills — each WASA bills separately.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBill does not fetch WASA bills. The electricity lookup on this site covers the 11 PITC electricity companies only. Every WASA bills separately, so a Multan bill is checked on WASA Multan's own portal below.",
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
        type: "cta",
        title: "Check your bill on the official WASA Multan portal",
        text: "These bills are checked there, not on MYBILL.PK — cms.wasamultan.gop.pk is WASA Multan's own billing system.",
        label: "Open the official WASA Multan bill page",
        href: "https://cms.wasamultan.gop.pk/online_bill",
      },
            { type: "heading", level: 2, text: "Bill Check Karne Ka Tarika (Roman Urdu)" },
      {
        type: "list",
        ordered: true,
        items: [
          "Apna purana WASA Multan bill nikalein aur account number dekhein — teen digit, slash, phir chhe digit, jaise 001/000006.",
          "cms.wasamultan.gop.pk/online_bill kholein.",
          "Account number bilkul waisa hi likhein jaisa bill par chhapa hai — slash samet; slash ke baghair search kuch nahi dikhata.",
          "Aap ka current water aur sewerage bill muft mein khul jayega — login ki zaroorat nahi.",
          "Bill download karein ya PDF print kar lein.",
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
        q: "Can I check a WASA Multan bill on MyBill?",
        a: "No. MyBill's live lookup covers the 11 PITC electricity companies only, and each WASA keeps its own billing records. Check your bill at cms.wasamultan.gop.pk/online_bill.",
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
    title: "WASA Gujranwala Water Bill Check Online 2026 | MyBill",
    description:
      "How to check your WASA Gujranwala water bill online in 2026 with the 6-digit account number on onlinebill.wasagujranwala.gop.pk, plus helpline 1334.",
    hubLabel: "Water Bills",
    hubHref: "/water-bills/",
    siblings: WATER_SIBLINGS,
    content: [
      {
        type: "paragraph",
        text: "This page explains how to check a WASA Gujranwala water bill online at onlinebill.wasagujranwala.gop.pk with the 6-digit account number from any old bill — or the registration number in the second search box. Enter the number and your current bill appears. MyBill does not fetch WASA bills, so the check happens on WASA Gujranwala’s own bill site, free, no sign-up.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBill does not fetch WASA bills. The electricity lookup on this site covers the 11 PITC electricity companies only. Every WASA bills separately, so a Gujranwala bill is checked on WASA Gujranwala's own bill site below.",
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
        type: "cta",
        title: "Check your bill on the official WASA Gujranwala portal",
        text: "These bills are checked there, not on MYBILL.PK — onlinebill.wasagujranwala.gop.pk is WASA Gujranwala's own bill site.",
        label: "Open the official WASA Gujranwala bill site",
        href: "https://onlinebill.wasagujranwala.gop.pk",
      },
            { type: "heading", level: 2, text: "Bill Check Karne Ka Tarika (Roman Urdu)" },
      {
        type: "list",
        ordered: true,
        items: [
          "Apna purana WASA Gujranwala bill nikalein aur us par chhapa 6 digit ka account number dekhein.",
          "onlinebill.wasagujranwala.gop.pk kholein.",
          "6 digit ka account number likhein — ya doosre box mein registration number (00/00-000000) likhein.",
          "Aap ka current bill screen par aa jayega.",
          "Bill download karein ya print kar lein, aur bank, WASA counter ya mobile wallet se pay karein.",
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
        q: "Can I check a WASA Gujranwala bill on MyBill?",
        a: "No. MyBill's live lookup covers the 11 PITC electricity companies only, and each WASA keeps its own billing records. Check your bill at onlinebill.wasagujranwala.gop.pk.",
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
    title: "KWSC Karachi Water Bill Check Online 2026 | MyBill",
    description:
      "How to check your KWSC Karachi water bill online in 2026 with the 12-character consumer number on kwsc.gos.pk, plus helpline 1334 and payment options.",
    hubLabel: "Water Bills",
    hubHref: "/water-bills/",
    siblings: WATER_SIBLINGS,
    content: [
      {
        type: "paragraph",
        text: "This page explains how to check a KWSC Karachi water bill online on kwsc.gos.pk with the 12-character consumer number from any old paper bill — it starts with a letter, for example H0020635000A. Press Get Your Bill, enter the number, and the full bill loads with a 12-month payment history. MyBill does not fetch KWSC bills.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBill does not fetch KWSC bills. The electricity lookup on this site covers the 11 PITC electricity companies only. Karachi's water bills live on KWSC's own website — check yours on the official link below.",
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
        type: "cta",
        title: "Check your bill on the official KWSC portal",
        text: "These bills are checked there, not on MYBILL.PK — kwsc.gos.pk is KWSC's own website.",
        label: "Open the official KWSC portal",
        href: "https://kwsc.gos.pk",
      },
            { type: "heading", level: 2, text: "Bill Check Karne Ka Tarika (Roman Urdu)" },
      {
        type: "list",
        ordered: true,
        items: [
          "Apna purana KWSC bill nikalein aur us par chhapa 12 harf ka consumer number dekhein — pehle ek harf, jaise H0020635000A.",
          "kwsc.gos.pk kholein aur Get Your Bill dabayein.",
          "Consumer number bilkul waisa hi likhein jaisa bill par chhapa hai — pehle harf, baghair space ke.",
          "Submit dabayein — poora bill khul jayega: naam, town, billing period, charges aur arrears.",
          "Download Bill ya Print dabakar copy save kar lein.",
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
        q: "Can I check a KWSC bill on MyBill?",
        a: "No. MyBill's live lookup covers the 11 PITC electricity companies only. Check your Karachi water bill on kwsc.gos.pk under Get Your Bill.",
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
    title: "Suthra Punjab Bill Check Online 2026 | MyBill",
    description:
      "How to check your Suthra Punjab sanitation bill online in 2026 with the 20-digit PSID on suthra.punjab.gov.pk, plus the fee table and helpline 1139.",
    hubLabel: "Water Bills",
    hubHref: "/water-bills/",
    siblings: WATER_SIBLINGS,
    content: [
      {
        type: "paragraph",
        text: "This page explains how to check a Suthra Punjab sanitation bill online on suthra.punjab.gov.pk with the 20-digit PSID printed on your sanitation bill. Enter all 20 digits and the portal shows the billing month, amount due, due date and service category. MyBill does not fetch Suthra bills — the sanitation fee is billed separately from electricity, gas and water.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBill does not fetch Suthra Punjab bills. The electricity lookup on this site covers the 11 PITC electricity companies only. The sanitation fee is billed separately from electricity, gas and water — check it on the official Suthra Punjab portal below, using the 20-digit PSID from your bill.",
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
        type: "cta",
        title: "Check your bill on the official Suthra Punjab portal",
        text: "These bills are checked there, not on MYBILL.PK — suthra.punjab.gov.pk is the programme's own government site.",
        label: "Open the official Suthra Punjab bill check",
        href: "https://suthra.punjab.gov.pk/bill-check.php",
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
            { type: "heading", level: 2, text: "Bill Check Karne Ka Tarika (Roman Urdu)" },
      {
        type: "list",
        ordered: true,
        items: [
          "Apna chhapa hua Suthra Punjab bill (ya us ki saaf photo) samne rakhein aur 20 digit ka PSID dekhein.",
          "Official Bill Check page kholein (link neeche diya gaya hai).",
          "20 digit ka PSID bilkul waisa hi likhein jaisa bill par chhapa hai, aur submit karein.",
          "Portal billing month, raqam, due date aur service category dikhayega.",
          "Due date ke baad 10% surcharge lagta hai, is liye waqt par pay karein — ePay Punjab se PSID ke zariye.",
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
        q: "Can I check a Suthra Punjab bill on MyBill?",
        a: "No. MyBill's live lookup covers the 11 PITC electricity companies only. Check your sanitation bill on suthra.punjab.gov.pk/bill-check.php with your 20-digit PSID.",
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
    title: "PTCL Bill Check Online 2026 | MyBill",
    description:
      "How to check your PTCL bill online in 2026: the 10-digit Account ID, the DBill portal, the bill inquiry page, helpline 1218, and payment options.",
    hubLabel: "Internet Bills",
    hubHref: "/internet-bills/",
    siblings: INTERNET_SIBLINGS,
    content: [
      {
        type: "paragraph",
        text: "This page explains how to check a PTCL bill with your phone number and 10-digit Account ID from an old bill. The DBill portal at dbill.ptcl.net.pk gives the duplicate bill as a PDF, while the Bill Inquiry page on ptcl.com.pk shows the amount due. MyBill does not fetch PTCL bills — the check happens on PTCL’s pages, free, no sign-up.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBill does not fetch PTCL bills. The electricity lookup on this site covers the 11 PITC electricity companies only. PTCL bills are checked on PTCL's own pages — the duplicate-bill portal linked below, or the bill inquiry page on ptcl.com.pk.",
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
        type: "cta",
        title: "Check your bill on the official PTCL portal",
        text: "These bills are checked there, not on MYBILL.PK — dbill.ptcl.net.pk is PTCL's own duplicate-bill service.",
        label: "Open the official PTCL DBill portal",
        href: "https://dbill.ptcl.net.pk",
      },
            { type: "heading", level: 2, text: "Bill Check Karne Ka Tarika (Roman Urdu)" },
      {
        type: "list",
        ordered: true,
        items: [
          "Apna purana PTCL bill nikalein aur upar right corner mein 10 digit ka Account ID dekhein.",
          "Printable duplicate bill ke liye dbill.ptcl.net.pk kholein aur Search PTCL Bill chunein.",
          "Apna PTCL phone number (area code ke baghair) aur Account ID likhein, captcha hal karein aur Search dabayein.",
          "Bill PDF mein khulega — use print karein ya save kar lein.",
          "Sirf raqam dekhni ho to ptcl.com.pk par Bill Inquiry page use karein.",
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
        q: "Can I check a PTCL bill on MyBill?",
        a: "No. MyBill's live lookup covers the 11 PITC electricity companies only. Check your PTCL bill on dbill.ptcl.net.pk or the Bill Inquiry page on ptcl.com.pk.",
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
    title: "Nayatel Bill Check Online 2026 | MyBill",
    description:
      "How to check your Nayatel bill online in 2026 in the Customer Portal with your User ID and NTL number, plus helpline 1441, payment options and support.",
    hubLabel: "Internet Bills",
    hubHref: "/internet-bills/",
    siblings: INTERNET_SIBLINGS,
    content: [
      {
        type: "paragraph",
        text: "This page explains how to check a Nayatel bill at customer.nayatel.com with your User ID and password, or the current bill without logging in using your User ID and NTL number. Both numbers are printed at the top right of your invoice. MyBill does not fetch Nayatel bills — a bill lives behind your own account login.",
      },
      {
        type: "callout",
        tone: "info",
        text: "MyBill does not fetch Nayatel bills. The electricity lookup on this site covers the 11 PITC electricity companies only. A Nayatel bill lives behind your own account login — never type your Nayatel password into any website except Nayatel's own Customer Portal, linked below.",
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
        type: "cta",
        title: "Check your bill on the official Nayatel portal",
        text: "These bills are checked there, not on MYBILL.PK — customer.nayatel.com is Nayatel's own Customer Portal.",
        label: "Open the official Nayatel Customer Portal",
        href: "https://customer.nayatel.com",
      },
            { type: "heading", level: 2, text: "Bill Check Karne Ka Tarika (Roman Urdu)" },
      {
        type: "list",
        ordered: true,
        items: [
          "Apna Nayatel invoice nikalein aur upar right side par User ID aur NTL number dekhein.",
          "customer.nayatel.com kholein.",
          "Apna User ID aur password likh kar login karein — password sirf Nayatel ki apni site par likhein.",
          "Billing ya Invoices section kholein — wahan poori billing history hoti hai.",
          "Login ke baghair current bill dekhna ho to Nayatel ke online bill payment page par User ID aur NTL number likh kar Review Details dabayein.",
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
        q: "Can I check a Nayatel bill on MyBill?",
        a: "No. MyBill's live lookup covers the 11 PITC electricity companies only, and a Nayatel bill lives behind your own account login. MyBill never asks for your password — use customer.nayatel.com directly.",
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
];
