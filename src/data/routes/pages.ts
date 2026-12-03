/**
 * Site pages (Wave 2D): About, Contact, Privacy Policy, Terms of Use.
 *
 * 4 pages, all kind 'info', lookup 'informational'. Plain, honest
 * content: who runs MyBill, that it is independent and not affiliated
 * with PITC or any DISCO, how bills are fetched from the official
 * portal, that the security code is typed by the visitor (never solved
 * or bypassed), and that saved bills live only in the visitor's browser.
 *
 * Contact page note: MyBill has NO contact email yet. The placeholder
 * below is deliberately obvious — do not replace it with another
 * site's address (e.g. support@easygradetool.com, which belongs to a
 * different site). Fill it in once a MyBill address exists.
 *
 * Rendering: each record points at the tiny generic `PageView` below
 * (same pattern as InfoPage in info.ts), which renders the record's
 * own H1 + content through ContentBlocks.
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
 * Generic renderer for these pages. Reads the current route record (via
 * the router context, so SSR prerender and client agree) and renders its
 * H1 + content blocks.
 */
function PageView(): ReactElement {
  const { path } = useRouteLocation();
  const route = getRoute(path);
  const content = route?.content ?? [];
  const h1 =
    route?.heading ?? (route?.title ?? "MyBill").replace(/ \| MyBill$/, "");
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
              "bg-surface rounded-3xl border border-line shadow-oneui p-6 sm:p-8",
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
}

const PAGE_SIBLINGS = [
  { label: "About MyBill", href: "/about/" },
  { label: "Contact", href: "/contact/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms of Use", href: "/terms/" },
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
    ],
    kind: "info",
    component: PageView,
    breadcrumbs: [{ label: "Home", href: "/" }, { label: spec.label }],
    siblings: PAGE_SIBLINGS.filter((s) => s.href !== spec.path),
    heading: spec.heading,
    content: spec.content,
    lookup: "informational",
  };
}

export const routes: RouteRecord[] = [
  pageRoute({
    path: "/about/",
    label: "About MyBill",
    heading: "About MyBill",
    title: "About MyBill — Who Runs This Site | MyBill",
    description:
      "MyBill is a free, independent bill checker run by Muhammad Mansoor Haidar. It is not affiliated with PITC or any DISCO.",
    pageType: "AboutPage",
    content: [
      { type: "heading", level: 2, text: "Who runs MyBill?" },
      {
        type: "paragraph",
        text: "MyBill is run by Muhammad Mansoor Haidar, a building inspector in Punjab, Pakistan. He built it because checking a duplicate electricity bill meant a trip to the office or a confusing portal — this site puts the real bill on one page, for free.",
      },
      { type: "heading", level: 2, text: "Independent — not affiliated" },
      {
        type: "paragraph",
        text: "MyBill is independent. It is not run by, affiliated with, or endorsed by PITC (whose portal serves the bills), WAPDA, or any of the 11 electricity distribution companies (DISCOs). The bill you see is fetched live from the official portal at bill.pitc.com.pk.",
      },
      { type: "heading", level: 2, text: "How a bill is fetched" },
      {
        type: "list",
        items: [
          "You enter your 14-digit reference number and choose your DISCO.",
          "MyBill asks the official PITC portal for that bill.",
          "The portal shows a security code — you type the 6 characters yourself. MyBill never solves or bypasses it.",
          "Your bill appears on this site, with a download-PDF and print option.",
        ],
      },
      { type: "heading", level: 2, text: "What is stored — and what is not" },
      {
        type: "paragraph",
        text: "Saved bills and reference numbers are stored only in your own browser (localStorage on your device). MyBill has no accounts and no database. The server that talks to PITC processes your reference number and security code to fetch the bill and keeps nothing after the check.",
      },
      {
        type: "links",
        items: [
          { label: "Check your electricity bill", href: "/" },
          { label: "Bill guides", href: "/guides/" },
          { label: "Contact MyBill", href: "/contact/" },
          { label: "Privacy Policy", href: "/privacy-policy/" },
          { label: "Terms of Use", href: "/terms/" },
        ],
      },
    ],
  }),
  pageRoute({
    path: "/contact/",
    label: "Contact",
    heading: "Contact MyBill",
    title: "Contact MyBill — Get in Touch | MyBill",
    description:
      "How to reach the person behind MyBill. The contact email is being set up — until then, use the helpline numbers listed here.",
    pageType: "ContactPage",
    content: [
      {
        type: "paragraph",
        text: "MyBill is a one-person project run by Muhammad Mansoor Haidar. There is no support team and no call centre.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Contact email — to be added. MyBill does not have a contact email yet. The email address will be published here as soon as one is set up. Do not email any other address expecting a MyBill reply.",
      },
      {
        type: "heading",
        level: 2,
        text: "For bill problems, contact your DISCO",
      },
      {
        type: "paragraph",
        text: "MyBill cannot fix a bill, change a reading, or confirm a payment. For wrong readings, high bills, or payment questions, call the electricity helpline 118 or your DISCO's complaint number — see the helplines guide.",
      },
      {
        type: "links",
        items: [
          {
            label: "Utility helplines & complaint numbers",
            href: "/guides/utility-helplines-complaint-numbers/",
          },
          { label: "About MyBill", href: "/about/" },
          { label: "Privacy Policy", href: "/privacy-policy/" },
        ],
      },
    ],
  }),
  pageRoute({
    path: "/privacy-policy/",
    label: "Privacy Policy",
    heading: "Privacy Policy",
    title: "Privacy Policy | MyBill",
    description:
      "MyBill stores your saved bills and reference numbers only in your browser. No accounts, no database, no tracking cookies. Read the full policy.",
    pageType: "WebPage",
    content: [
      { type: "heading", level: 2, text: "What MyBill stores" },
      {
        type: "list",
        items: [
          "Saved bills and reference numbers — only in your browser (localStorage on your device). You can clear them any time from the Payment Status tab.",
          "No accounts. MyBill has no sign-up, no login, and no user database.",
          "No tracking cookies. MyBill does not set advertising or analytics cookies.",
        ],
      },
      { type: "heading", level: 2, text: "What the server sees" },
      {
        type: "paragraph",
        text: "When you check a bill, the MyBill server (a Cloudflare Worker) sends your reference number to the official PITC portal at bill.pitc.com.pk and returns the bill to your browser. It keeps nothing after the check — no log of reference numbers, no stored bills, no database.",
      },
      { type: "heading", level: 2, text: "The security code" },
      {
        type: "paragraph",
        text: "The portal shows a security code that you type yourself. MyBill never solves or bypasses it, and the code is never stored.",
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
    title: "Terms of Use | MyBill",
    description:
      "MyBill is a free, independent tool provided as-is. Bills come from the official PITC portal; estimates are estimates. Read the terms.",
    pageType: "WebPage",
    content: [
      { type: "heading", level: 2, text: "The service" },
      {
        type: "paragraph",
        text: "MyBill is a free, independent tool for checking duplicate electricity bills from the 11 PITC distribution companies. It is provided as-is, with no guarantee that the official portal is available at any given time.",
      },
      { type: "heading", level: 2, text: "Bills and estimates" },
      {
        type: "paragraph",
        text: "Bills shown are fetched live from bill.pitc.com.pk. MyBill does not create, alter, or guarantee bill figures. The bill calculator and meter tracker give estimates based on the published NEPRA tariff — an estimate is not your bill.",
      },
      { type: "heading", level: 2, text: "Fair use" },
      {
        type: "paragraph",
        text: "Use MyBill for your own bills. Do not use it to bulk-check other people's bills, scrape the site, or automate checks against the official portal.",
      },
      { type: "heading", level: 2, text: "Independence" },
      {
        type: "paragraph",
        text: "MyBill is not affiliated with PITC, WAPDA, or any DISCO. The security code on the portal is typed by you, the visitor — it is never solved or bypassed by MyBill.",
      },
      {
        type: "callout",
        tone: "info",
        text: "These terms were last updated on 3 Dec 2026.",
      },
    ],
  }),
];
