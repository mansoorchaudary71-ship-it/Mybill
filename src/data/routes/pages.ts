/**
 * Site pages (Wave 2D): About, Contact, Privacy Policy, Terms of Use,
 * Disclaimer.
 *
 * 5 pages, all kind 'info', lookup 'informational'. Plain, honest
 * content: who runs MyBillPak, that it is independent and not affiliated
 * with PITC or any DISCO, how bills are fetched from the official
 * portal, that the security code is typed by the visitor (never solved
 * or bypassed), and that saved bills live only in the visitor's browser.
 *
 * Contact email: support@mybillpak.com (decided 2026-12-04; the mailbox
 * itself is set up separately via free email forwarding). Never use
 * another site's address here (e.g. support@easygradetool.com, which
 * belongs to a different site).
 *
 * Rendering: each record points at the tiny generic `PageView` below
 * (same pattern as InfoPage in info.ts), which renders the record's
 * own H1 + content through ContentBlocks.
 */

import { createElement, type ReactElement } from "react";
import { ContentBlocks } from "../../components/ContentBlocks";
import { HelpCenter } from "../../components/HelpCenter";
import {
  getRoute,
  type ContentBlock,
  type RouteRecord,
} from "../../router/routes";
import { SITE_URL, useRouteLocation } from "../../router/router";

/**
 * Generic renderer for these pages. Reads the current route record (via
 * the router context, so SSR prerender and client agree) and renders its
 * H1 + content blocks.
 */
function PageView(): ReactElement {
  const { path } = useRouteLocation();
  const route = getRoute(path);
  const content = route?.content ?? [];
  const h1 =
    route?.heading ?? (route?.title ?? "MyBillPak").replace(/ \| MyBillPak$/, "");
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
      createElement(
        "p",
        {
          className:
            "text-[15px] leading-relaxed text-ink-2 max-w-[68ch]",
        },
        route?.description ?? "",
      ),
    ),
    content.length > 0
      ? createElement(
          "section",
          {
            className:
              "bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-6 sm:p-8",
          },
          createElement(ContentBlocks, { blocks: content }),
        )
      : null,
  );
}

interface PageSpec {
  path: string;
  label: string;
  heading: string;
  title: string;
  description: string;
  /** JSON-LD @type for the page itself. */
  pageType: "AboutPage" | "ContactPage" | "WebPage";
  content: ContentBlock[];
  /** Optional FAQs — rendered by the page component and as FAQPage JSON-LD. */
  faq?: Array<{ q: string; a: string }>;
  /** Optional override for the sibling-pills section heading. */
  siblingHeading?: string;
}

const PAGE_SIBLINGS = [
  { label: "About MyBillPak", href: "/about/" },
  { label: "Contact", href: "/contact/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms of Use", href: "/terms/" },
  { label: "Disclaimer", href: "/disclaimer/" },
  { label: "Help Center", href: "/help-center/" },
];

function pageRoute(spec: PageSpec): RouteRecord {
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
            name: spec.label,
            item: `${SITE_URL}${spec.path}`,
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": spec.pageType,
        name: spec.label,
        url: `${SITE_URL}${spec.path}`,
        description: spec.description,
      },
      ...(spec.faq
        ? [
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: spec.faq.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
    kind: "info",
    component: PageView,
    breadcrumbs: [{ label: "Home", href: "/" }, { label: spec.label }],
    siblings: PAGE_SIBLINGS.filter((s) => s.href !== spec.path),
    heading: spec.heading,
    content: spec.content,
    ...(spec.faq ? { faq: spec.faq } : {}),
    ...(spec.siblingHeading
      ? { siblingHeading: spec.siblingHeading }
      : {}),
    lookup: "informational",
  };
}

const HELP_CENTER_FAQS = [
  {
    q: "Which number do I call for any electricity complaint in Pakistan?",
    a: "Dial 118 — the universal, toll-free electricity helpline for all 11 distribution companies, available 24 hours a day. You can also complain by SMS to 8118 or online at ccms.pitc.com.pk. Always note the complaint reference number you are given.",
  },
  {
    q: "What is the SMS code for electricity complaints?",
    a: "8118. Send your complaint by SMS to 8118 and keep the complaint reference number. K-Electric customers in Karachi use 8119 instead — send REG followed by your 13-digit account number once to register, then BILL for the current bill.",
  },
  {
    q: "Who do I call for a gas leak?",
    a: "Call 1199 at once from outside the house — the helpline for both SNGPL and SSGC. Do not touch electric switches or use a phone inside the room, and get everyone out first. For a gas fire, call Rescue 1122.",
  },
  {
    q: "What is the Suthra Punjab helpline?",
    a: "1139, toll-free. Call it for sanitation complaints such as missed rubbish collection, and for billing help on the sanitation fee — a PSID that is not accepted, a missing bill, or a wrong amount.",
  },
  {
    q: "What do I do if my utility does not resolve my complaint?",
    a: "Escalate to the regulator: NEPRA on 051-2013200 for electricity, OGRA at complaint.ogra.org.pk for gas, or PTA on 0800-55055 for telecom. For maladministration by a federal body — delay, neglect or unfair treatment — the Wafaqi Mohtasib on 1055 is free and takes complaints within 3 months of the problem.",
  },
  {
    q: "What are the emergency numbers in Pakistan?",
    a: "Rescue 1122 for an electric shock, a fire, fallen wires or a sparking pole, and Police 15 for a crime or an immediate danger to people. The utility helplines in the table above are for billing, faults and service problems — they are not emergency lines.",
  },
];

export const routes: RouteRecord[] = [
  {
    path: "/help-center/",
    title: "Help Center 2026 — Helplines & Complaints | MyBillPak",
    description:
      "Every Pakistani utility helpline in one searchable table: electricity 118, gas 1199, PTCL 1218, WASA 1334, Suthra Punjab 1139, plus SMS codes and more.",
    canonical: `${SITE_URL}/help-center/`,
    ogTitle: "Help Center 2026 — Helplines & Complaints | MyBillPak",
    ogDescription:
      "Every Pakistani utility helpline in one searchable table: electricity 118, gas 1199, PTCL 1218, WASA 1334, Suthra Punjab 1139, plus SMS codes and more.",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Help Center",
            item: `${SITE_URL}/help-center/`,
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: HELP_CENTER_FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
    kind: "info",
    component: HelpCenter,
    breadcrumbs: [{ label: "Home", href: "/" }, { label: "Help Center" }],
    siblings: PAGE_SIBLINGS.filter((s) => s.href !== "/help-center/"),
    siblingHeading: "More bills in this category — Help Center",
    heading: "Help Center",
    faq: HELP_CENTER_FAQS,
    lookup: "informational",
  },
  pageRoute({
    path: "/about/",
    label: "About MyBillPak",
    heading: "About MyBillPak",
    title: "About MyBillPak 2026 — Who Runs This Site | MyBillPak",
    description:
      "MyBillPak is a free, independent bill checker run by Muhammad Mansoor Haidar. It is not affiliated with PITC or any DISCO — learn who runs it and why.",
    pageType: "AboutPage",
    content: [
      { type: "heading", level: 2, text: "Who runs MyBillPak?" },
      {
        type: "paragraph",
        text: "MyBillPak is run by Muhammad Mansoor Haidar, a building inspector in Punjab, Pakistan. He built it because checking a duplicate electricity bill meant a trip to the office or a confusing portal — this site puts the real bill on one page, for free.",
      },
      { type: "heading", level: 2, text: "Independent — not affiliated" },
      {
        type: "paragraph",
        text: "MyBillPak is independent. It is not run by, affiliated with, or endorsed by PITC (whose portal serves the bills), WAPDA, or any of the 11 electricity distribution companies (DISCOs). The bill you see is fetched live from the official portal at bill.pitc.com.pk.",
      },
      { type: "heading", level: 2, text: "How a bill is fetched" },
      {
        type: "list",
        items: [
          "You enter your 14-digit reference number and choose your DISCO.",
          "MyBillPak asks the official PITC portal for that bill.",
          "The portal shows a security code — you type the 6 characters yourself. MyBillPak never solves or bypasses it.",
          "Your bill appears on this site, with a download-PDF and print option.",
        ],
      },
      { type: "heading", level: 2, text: "What is stored — and what is not" },
      {
        type: "paragraph",
        text: "Saved bills and reference numbers are stored only in your own browser (localStorage on your device). MyBillPak has no accounts and no database. The server that talks to PITC processes your reference number and security code to fetch the bill and keeps nothing after the check.",
      },
      {
        type: "paragraph",
        text: "Questions about the site itself can be emailed to support@mybillpak.com.",
      },
      {
        type: "links",
        items: [
          { label: "Check your electricity bill", href: "/" },
          { label: "Bill guides", href: "/guides/" },
          { label: "Contact MyBillPak", href: "/contact/" },
          { label: "Privacy Policy", href: "/privacy-policy/" },
          { label: "Terms of Use", href: "/terms/" },
        ],
      },
    ],
  }),
  pageRoute({
    path: "/contact/",
    label: "Contact",
    heading: "Contact MyBillPak",
    title: "Contact MyBillPak 2026 — Get in Touch | MyBillPak",
    description:
      "How to reach the person behind MyBillPak — email support@mybillpak.com for site questions. For bill problems, use the helpline numbers listed here.",
    pageType: "ContactPage",
    siblingHeading: "More bills in this category — Contact MyBillPak",
    content: [
      {
        type: "paragraph",
        text: "MyBillPak is a one-person project run by Muhammad Mansoor Haidar. There is no support team and no call centre.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Contact email: support@mybillpak.com. Email here only about the site itself — for bill problems, call the electricity helpline 118 or your DISCO's complaint number.",
      },
      {
        type: "heading",
        level: 2,
        text: "For bill problems, contact your DISCO",
      },
      {
        type: "paragraph",
        text: "MyBillPak cannot fix a bill, change a reading, or confirm a payment. For wrong readings, high bills, or payment questions, call the electricity helpline 118 or your DISCO's complaint number — see the helplines guide.",
      },
      {
        type: "heading",
        level: 2,
        text: "What to include in your email",
      },
      {
        type: "paragraph",
        text: "Say which page you were on, what you tried to do, and what happened instead. If the problem is about a bill checker, include the company name — and never send a full reference number or a photo of a bill by email; the first few digits are enough for us to find the page.",
      },
      {
        type: "heading",
        level: 2,
        text: "What MyBillPak can and cannot do",
      },
      {
        type: "paragraph",
        text: "MyBillPak can answer questions about the site, fix a page that does not load, and take suggestions for a new company or guide. It cannot change a bill amount, correct a meter reading, confirm a payment, or speed up a complaint — only your distribution company can do that, through helpline 118.",
      },
      {
        type: "links",
        items: [
          { label: "Email MyBillPak", href: "mailto:support@mybillpak.com" },
          {
            label: "Utility helplines & complaint numbers",
            href: "/guides/utility-helplines-complaint-numbers/",
          },
          { label: "About MyBillPak", href: "/about/" },
          { label: "Privacy Policy", href: "/privacy-policy/" },
        ],
      },
    ],
  }),
  pageRoute({
    path: "/privacy-policy/",
    label: "Privacy Policy",
    heading: "Privacy Policy",
    title: "Privacy Policy 2026 | MyBillPak",
    description:
      "MyBillPak stores your saved bills and reference numbers only in your browser. No accounts, no database, no tracking cookies. Read the full 2026 policy.",
    pageType: "WebPage",
    content: [
      { type: "heading", level: 2, text: "What MyBillPak stores" },
      {
        type: "list",
        items: [
          "Saved bills and reference numbers — only in your browser (localStorage on your device). You can clear them any time from the Payment Status tab.",
          "No accounts. MyBillPak has no sign-up, no login, and no user database.",
          "No tracking cookies. MyBillPak does not set advertising or analytics cookies.",
        ],
      },
      { type: "heading", level: 2, text: "What the server sees" },
      {
        type: "paragraph",
        text: "When you check a bill, the MyBillPak server (a Cloudflare Worker) sends your reference number to the official PITC portal at bill.pitc.com.pk and returns the bill to your browser. It keeps nothing after the check — no log of reference numbers, no stored bills, no database.",
      },
      { type: "heading", level: 2, text: "The security code" },
      {
        type: "paragraph",
        text: "The portal shows a security code that you type yourself. MyBillPak never solves or bypasses it, and the code is never stored.",
      },
      { type: "heading", level: 2, text: "Third parties" },
      {
        type: "paragraph",
        text: "The bill comes from bill.pitc.com.pk. Fonts are loaded from Google Fonts. No other third party receives your data.",
      },
      {
        type: "callout",
        tone: "info",
        text: "This policy was last updated on 3 Dec 2026.",
      },
    ],
  }),
  pageRoute({
    path: "/terms/",
    label: "Terms of Use",
    heading: "Terms of Use",
    title: "Terms of Use 2026 — MyBillPak Utility Bills",
    description:
      "MyBillPak is a free, independent tool provided as-is. Bills come from the official PITC portal; estimates are estimates only. Read the full terms here.",
    pageType: "WebPage",
    content: [
      { type: "heading", level: 2, text: "The service" },
      {
        type: "paragraph",
        text: "MyBillPak is a free, independent tool for checking duplicate electricity bills from the 11 PITC distribution companies. It is provided as-is, with no guarantee that the official portal is available at any given time.",
      },
      { type: "heading", level: 2, text: "Bills and estimates" },
      {
        type: "paragraph",
        text: "Bills shown are fetched live from bill.pitc.com.pk. MyBillPak does not create, alter, or guarantee bill figures. The bill calculator and meter tracker give estimates based on the published NEPRA tariff — an estimate is not your bill.",
      },
      { type: "heading", level: 2, text: "Fair use" },
      {
        type: "paragraph",
        text: "Use MyBillPak for your own bills. Do not use it to bulk-check other people's bills, scrape the site, or automate checks against the official portal.",
      },
      { type: "heading", level: 2, text: "Independence" },
      {
        type: "paragraph",
        text: "MyBillPak is not affiliated with PITC, WAPDA, or any DISCO. The security code on the portal is typed by you, the visitor — it is never solved or bypassed by MyBillPak.",
      },
      {
        type: "callout",
        tone: "info",
        text: "These terms were last updated on 3 Dec 2026.",
      },
    ],
  }),
  pageRoute({
    path: "/disclaimer/",
    label: "Disclaimer",
    heading: "Disclaimer",
    title: "Disclaimer 2026 — MyBillPak Utility Bill Checker",
    description:
      "MyBillPak is an independent tool, not an official portal. Bills come from bill.pitc.com.pk; figures are not guaranteed and estimates are estimates only.",
    pageType: "WebPage",
    content: [
      { type: "heading", level: 2, text: "Not an official portal" },
      {
        type: "paragraph",
        text: "MyBillPak is an independent, free tool. It is not run by, affiliated with, or endorsed by PITC, WAPDA, NEPRA, OGRA, or any electricity, gas, water or telecom company. Bills shown on this site are fetched live from the official PITC portal at bill.pitc.com.pk, and gas, water and telecom bills are checked on those utilities' own official portals — MyBillPak does not issue any bill itself.",
      },
      { type: "heading", level: 2, text: "Bill figures are not guaranteed" },
      {
        type: "paragraph",
        text: "MyBillPak shows the bill exactly as the official portal returns it, and does not create, alter, or guarantee any figure on it — the amount, due date, units, or surcharge. If a figure on your bill looks wrong, confirm it with your distribution company or on the official portal before paying, and use the complaint numbers in the helplines guide.",
      },
      { type: "heading", level: 2, text: "Estimates are estimates only" },
      {
        type: "paragraph",
        text: "The bill calculator, the estimator and the bill predictor give estimates from the published NEPRA uniform tariff (S.R.O. 279(I)/2026) and your own meter readings. An estimate is not your bill: fuel and quarterly adjustments, surcharges, taxes and your meter's actual reading can move the real total. Tariffs change by government notification, so a figure on this site can go out of date — your bill is always the final word.",
      },
      { type: "heading", level: 2, text: "No professional advice" },
      {
        type: "paragraph",
        text: "Nothing on this site is legal, financial, or engineering advice. The guides explain bills in plain words; for a dispute, a connection, or a safety problem, contact your utility or the regulator (NEPRA on 051-2013200 for electricity, OGRA for gas). For a gas leak or an electrical emergency, call 1199 or Rescue 1122 at once — do not rely on a website.",
      },
      { type: "heading", level: 2, text: "Availability and accuracy" },
      {
        type: "paragraph",
        text: "MyBillPak is provided as-is. The official portal can be down, slow, or slow to update, and this site cannot fix that. External links go to the utilities' own sites, whose content MyBillPak does not control. Saved bills and reference numbers live only in your own browser — MyBillPak keeps no copy.",
      },
      {
        type: "callout",
        tone: "info",
        text: "This disclaimer was last updated on 4 Dec 2026.",
      },
      {
        type: "links",
        items: [
          { label: "About MyBillPak", href: "/about/" },
          { label: "Terms of Use", href: "/terms/" },
          { label: "Privacy Policy", href: "/privacy-policy/" },
          { label: "Contact MyBillPak", href: "/contact/" },
        ],
      },
    ],
    faq: [
      {
        q: "Is MyBillPak an official government website?",
        a: "No. MyBillPak is an independent tool run by Muhammad Mansoor Haidar. Bills are fetched live from the official PITC portal at bill.pitc.com.pk — MyBillPak itself issues no bill and is not affiliated with PITC, WAPDA, or any DISCO.",
      },
      {
        q: "Can I rely on the bill amount shown here to pay?",
        a: "The amount shown is the bill exactly as the official portal returns it, but MyBillPak does not guarantee any figure. If a figure looks wrong, confirm it with your distribution company or on the official portal before paying.",
      },
      {
        q: "Are the calculator and estimator results my real bill?",
        a: "No — they are estimates from the published NEPRA tariff and your own readings. Fuel and quarterly adjustments, surcharges, taxes and the actual meter reading can move the real total. Your bill is always the final word.",
      },
    ],
  }),
];
