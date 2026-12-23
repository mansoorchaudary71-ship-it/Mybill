/**
 * Site pages (Wave 2D): About, Contact, Privacy Policy, Terms of Use,
 * Disclaimer, Cookie Policy, Methodology.
 *
 * 7 pages, all kind 'info', lookup 'informational'. Plain, honest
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
 * Storage facts (verified from the repo, not assumed): MyBillPak sets
 * no advertising cookies. Google Analytics 4 (G-7RZLTTJG1W) loads
 * only after the visitor accepts the consent banner
 * (mybill_cookie_consent_v1 === "accepted"); declining or not
 * answering loads no analytics at all. Everything else the site
 * remembers lives in the visitor's browser under the keys listed in
 * STORAGE_TABLE below (localStorage) plus one sessionStorage key. The
 * Cloudflare Worker that fetches a bill keeps nothing after the check:
 * no KV, no Durable Objects, no log of reference numbers. Fonts load
 * from Google Fonts and cdnfonts; the bill itself comes from
 * bill.pitc.com.pk.
 *
 * Rendering: each record points at the tiny generic `PageView` below
 * (same pattern as InfoPage in info.ts), which renders the record's
 * own H1 + content through ContentBlocks.
 */

import { createElement, useState, type ReactElement } from "react";
import { ContentBlocks } from "../../components/ContentBlocks";
import { HelpCenter } from "../../components/HelpCenter";
import { EmailIcon, ContactIconButtons } from "../../components/ContactIcons";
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

const ENTITY = {
  founder: "Muhammad Mansoor Haidar",
  email: "support@mybillpak.com",
  phoneDisplay: "03409290101",
  phoneIntl: "+92 340 9290101",
  tel: "tel:+923409290101",
  wa: "https://wa.me/923409290101",
  address: "H3, Johar Town, Lahore, Pakistan",
};
function FounderCard(): ReactElement {
  return createElement("section",{className:"bbb-panel rounded-[28px] border border-line bg-white dark:bg-surface p-6 sm:p-8 space-y-3"},
    createElement("h2",{className:"text-xl font-semibold text-ink"},"Founder & Editorial Transparency"),
    createElement("p",{className:"text-[15px] leading-[1.7] text-ink-2"},`${ENTITY.founder} — Founder & Lead Operator, MyBillPak.`),
    createElement("ul",{className:"text-[15px] leading-[1.7] text-ink-2 space-y-1"},
      createElement("li",null,`Address: ${ENTITY.address}`),
      createElement("li",null,`Call / WhatsApp: ${ENTITY.phoneDisplay} (${ENTITY.phoneIntl})`),
      createElement("li",null,`Email: ${ENTITY.email}`),
      createElement("li",null,"Support hours: Monday – Saturday, 9:00 AM – 6:00 PM PKT")),
    createElement("div",{className:"pt-1"},
      createElement(ContactIconButtons,{email:ENTITY.email,tel:ENTITY.tel,wa:ENTITY.wa,phoneDisplay:ENTITY.phoneDisplay})));
}
function ContactForm(): ReactElement {
  const [name,setName]=useState(""); const [email,setEmail]=useState("");
  const [subject,setSubject]=useState("General Inquiry"); const [msg,setMsg]=useState("");
  const [error,setError]=useState(""); const [opened,setOpened]=useState(false);
  const field="w-full rounded-2xl border border-line bg-white dark:bg-surface px-4 py-3 text-[15px] text-ink";
  const onSubmit=(e:any)=>{
    e.preventDefault();
    // Validate before handing off to the visitor's email app: an empty
    // or malformed message would otherwise open a blank email with no
    // explanation. Errors are announced (role="alert") and the fields
    // are marked aria-invalid until the problem is fixed.
    if(!name.trim()){setError("Please enter your name.");return;}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())){setError("Please enter a valid email address so we can reply.");return;}
    if(msg.trim().length<10){setError("Please write a message of at least 10 characters.");return;}
    setError("");
    const href=`mailto:${ENTITY.email}?subject=${encodeURIComponent(subject+" \u2014 MyBillPak")}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`)}`;
    setOpened(true);
    window.location.href=href;
  };
  const invalid=(bad:boolean)=>error&&bad?{"aria-invalid":true,"aria-describedby":"contact-form-error"}:{};
  return createElement("section",{className:"bbb-panel rounded-[28px] border border-line bg-white dark:bg-surface p-6 sm:p-8 space-y-4"},
    createElement("h2",{className:"text-xl font-semibold text-ink"},"Send a message"),
    createElement("p",{className:"text-[15px] leading-[1.7] text-ink-2"},"This form opens your own email app with the message addressed to support@mybillpak.com \u2014 MyBillPak has no form server and stores nothing you type here."),
    opened?createElement("p",{role:"status",className:"rounded-2xl border border-[#166534]/30 bg-[#166534]/10 px-4 py-3 text-[15px] font-medium text-ink"},"Thank you \u2014 your email app should now be open with your message ready. Please press Send there to deliver it to support@mybillpak.com."):null,
    error?createElement("p",{id:"contact-form-error",role:"alert",className:"rounded-2xl border border-red-300 bg-red-50 px-4 py-3 text-[15px] font-medium text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200"},error):null,
    createElement("form",{onSubmit,noValidate:true,className:"space-y-4"},
      createElement("label",{className:"block space-y-1 text-sm font-medium text-ink"},"Name",createElement("input",{className:field,value:name,onChange:(e:any)=>setName(e.target.value),autoComplete:"name",required:true,...invalid(!name.trim())})),
      createElement("label",{className:"block space-y-1 text-sm font-medium text-ink"},"Email",createElement("input",{className:field,type:"email",value:email,onChange:(e:any)=>setEmail(e.target.value),autoComplete:"email",required:true,...invalid(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))})),
      createElement("label",{className:"block space-y-1 text-sm font-medium text-ink"},"Subject",createElement("select",{className:field,value:subject,onChange:(e:any)=>setSubject(e.target.value)},
        ["Bill Lookup Issue","Broken Portal Link","Tariff & Calculator Query","General Inquiry"].map(o=>createElement("option",{key:o,value:o},o)))),
      createElement("label",{className:"block space-y-1 text-sm font-medium text-ink"},"Message",createElement("textarea",{className:field,rows:5,value:msg,onChange:(e:any)=>setMsg(e.target.value),required:true,...invalid(msg.trim().length<10)})),
      createElement("button",{type:"submit",className:"btn-soft inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-2.5 text-[15px] font-medium"},createElement(EmailIcon,{className:"h-5 w-5"}),"Open email app & send")));
}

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
            "text-[15px] leading-[1.7] text-ink-2 max-w-[68ch]",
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
    path === "/about" || path === "/contact"
      ? createElement(FounderCard)
      : null,
    path === "/contact" ? createElement(ContactForm) : null,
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
  /**
   * Optional HowTo schema: steps must match a visible ordered list on
   * the page, transcribed verbatim — the same rule as GuideDef.howTo.
   */
  howTo?: { name: string; steps: string[] };
  /** Optional override for the sibling-pills section heading. */
  siblingHeading?: string;
  /**
   * Honest last-content-change date (YYYY-MM-DD). When set it is the
   * sitemap <lastmod> and the JSON-LD dateModified; the page content
   * must show the same date in words.
   */
  lastmod?: string;
}

const PAGE_SIBLINGS = [
  { label: "About MyBillPak", href: "/about/" },
  { label: "Contact", href: "/contact/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms of Use", href: "/terms/" },
  { label: "Disclaimer", href: "/disclaimer/" },
  { label: "Cookie Policy", href: "/cookie-policy/" },
  { label: "Help Center", href: "/help-center/" },
  { label: "Methodology", href: "/methodology/" },
];

/**
 * Every key the site stores in the visitor's browser, with what it holds
 * and why. One source of truth, shared by the Privacy Policy and the
 * Cookie Policy so the two pages can never drift apart. Verified against
 * src/utils/billStorage.ts, src/utils/meterReadings.ts, src/App.tsx,
 * src/components/tools/PaymentStatusTool.tsx and
 * src/utils/chunkReload.ts.
 */
const STORAGE_TABLE: ContentBlock = {
  type: "table",
  headers: ["Stored in your browser", "What it holds", "Why it is there"],
  rows: [
    [
      "mybill_saved_refs_v1",
      "Reference numbers and account IDs you saved, with the provider and the nickname you gave them",
      "One-click chips, so you don't retype the number next month",
    ],
    [
      "mybill_last_bill_v1",
      "The last bill you fetched for a reference number: the bill details and the bill page, with the date you fetched it",
      "So you can view your last fetched bill again without typing the security code",
    ],
    [
      "billcheck_pk_tracked_bills_v1",
      "Bills you saved in the Saved Bills view: nickname, provider, reference number, amount, due date, reminder days",
      "So you can track what you owe",
    ],
    [
      "mybill_meter_readings_v1",
      "Meter readings you entered: date and reading",
      "The meter tracker and bill forecast",
    ],
    [
      "mybill_meter_tracker_tool_v1",
      "An older pair of meter readings from the first version of the tracker",
      "Read once, if present, to carry your old readings into the new log",
    ],
    [
      "mybill_meter_tracker_v1",
      "An older pair of meter readings with no dates, from the first home tracker",
      "No longer read by the site; it can only be removed by clearing your browser data",
    ],
    [
      "mybill_estimator_prefs_v1",
      "The consumer type and sanctioned load you last used in the bill estimator",
      "So the estimator opens with your last choices",
    ],
    [
      "billcheck_pk_a11y_v1",
      "Your light or dark theme choice",
      "So the site keeps the look you picked",
    ],
    [
      "mybill_cookie_consent_v1",
      "Whether you accepted or declined the cookie banner",
      "So the banner is shown only once, and Google Analytics loads only if you accepted",
    ],
    [
      "_ga and _ga_7RZLTTJG1W (cookies, only after Accept)",
      "A random visitor ID and session details set by Google Analytics",
      "To count visits and see which pages are used; never set if you decline",
    ],
    [
      "mbp-chunk-reload-at (session storage)",
      "The time of the last automatic reload after a site update",
      "Stops the page reloading in a loop if a file is missing after an update; gone when you close the tab",
    ],
  ],
};

function pageRoute(spec: PageSpec): RouteRecord {
  return {
    path: spec.path,
    title: spec.title,
    description: spec.description,
    canonical: `${SITE_URL}${spec.path}`,
    ogTitle: spec.title,
    ogDescription: spec.description,
    ...(spec.lastmod ? { lastmod: spec.lastmod } : {}),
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
        ...(spec.lastmod ? { dateModified: spec.lastmod } : {}),
      },
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "MyBillPak",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/favicon.svg`,
        email: "support@mybillpak.com",
        telephone: "+92-340-9290101",
        founder: { "@type": "Person", name: "Muhammad Mansoor Haidar" },
        address: {
          "@type": "PostalAddress",
          streetAddress: "H3, Johar Town",
          addressLocality: "Lahore",
          addressCountry: "PK",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: "support@mybillpak.com",
          telephone: "+92-340-9290101",
          areaServed: "PK",
          availableLanguage: ["en", "ur"],
        },
        sameAs: [`${SITE_URL}/`],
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
    content: [
      {
        type: "image",
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Aeroporti_di_Roma_spA_-_information_desk_at_Rome_Fiumicino_Int%27l.JPG/960px-Aeroporti_di_Roma_spA_-_information_desk_at_Rome_Fiumicino_Int%27l.JPG",
        variant: "card",
        alt: "An information desk where visitors ask for help",
        caption: "Start with the helpline table above \u2014 the right number saves a trip to an office. Photo: Mattes, Public domain, via Wikimedia Commons.",
        width: 900,
        height: 675,
      },
      {
        type: "paragraph",
        text: "Every helpline in the table above belongs to the utility itself — electricity on 118, gas on 1199, WASA on 1334, Suthra Punjab on 1139. MyBillPak has no phone number of its own; for a problem with this site, email support@mybillpak.com.",
      },
    ],
    lookup: "informational",
  },
  pageRoute({
    path: "/about/",
    label: "About MyBillPak",
    heading: "About MyBillPak: Pakistan’s Independent Utility Bill & Digital E-Services Directory",
    title: "About MyBillPak — Independent Utility Directory",
    description:
      "About MyBillPak, Pakistan’s independent utility bill and e-services directory by Muhammad Mansoor Haidar — free duplicate bill checks, no sign-up.",
    pageType: "AboutPage",
    lastmod: "2026-12-23",
    howTo: {
      name: "How a DISCO bill check works, step by step",
      steps: [
        "Pick your electricity company from the list on the home page.",
        "Enter the 14-digit reference number from any previous bill.",
        "Read the 6-character security code shown by the official PITC portal and type it in yourself.",
        "Your live bill appears on this site — the same bill the portal returns.",
        "Download it as a PDF, print it, or save the reference number for next month.",
      ],
    },
    content: [
      { type: "heading", level: 2, text: "Our Mission & What We Offer" },
      {
        type: "paragraph",
        text: "MyBillPak is a free, independent checker for Pakistani utility bills. It covers 35 providers — electricity, gas, water, telecom, cellular, sanitation, vehicle record and traffic e-challan — and shows you the real bill or record from the official source, not a sample and not a guess. There is no sign-up, no account and no payment: open the site, enter the number from your bill, and check it.",
      },
      { type: "heading", level: 2, text: "The two ways a bill is checked" },
      {
        type: "paragraph",
        text: "The 11 electricity distribution companies (LESCO, IESCO, MEPCO, FESCO, GEPCO, PESCO, HESCO, HAZECO, SEPCO, QESCO and TESCO) are checked directly on this site: you enter the 14-digit reference number, read the 6-character security code from the official PITC portal yourself, and the live bill appears here — with a download-PDF and print option. The other 20 providers (K-Electric, SNGPL, SSGC, the five WASA companies, KWSC Karachi, Suthra Punjab, PTCL, Nayatel, StormFiber, Transworld, WorldCall, Wi-Tribe, Jazz, Zong, Telenor and Ufone) work by portal handoff: this site checks the ID you typed, saves it in your browser if you ask, copies it to your clipboard, and opens that provider's own official portal in a new tab — you check the bill there.",
      },
      { type: "heading", level: 2, text: "How a DISCO bill check works, step by step" },
      {
        type: "list",
        ordered: true,
        items: [
          "Pick your electricity company from the list on the home page.",
          "Enter the 14-digit reference number from any previous bill.",
          "Read the 6-character security code shown by the official PITC portal and type it in yourself.",
          "Your live bill appears on this site — the same bill the portal returns.",
          "Download it as a PDF, print it, or save the reference number for next month.",
        ],
      },
      { type: "heading", level: 2, text: "Verification Standards" },
      {
        type: "paragraph",
        text: "MyBillPak is founded and operated by Muhammad Mansoor Haidar (H3, Johar Town, Lahore, Pakistan; call/WhatsApp 03409290101; support@mybillpak.com). Reference-number guides, tariff calculators and official portal links are verified against authoritative sources — PITC, DISCO, NEPRA, OGRA and provincial portal publications — before they are published, and corrected when a source changes.",
      },
      { type: "heading", level: 2, text: "Independent — not affiliated" },
      {
        type: "paragraph",
        text: "MyBillPak is independent. It is not run by, affiliated with, or endorsed by PITC (whose portal serves the bills), WAPDA, NEPRA, or any electricity, gas, water or telecom company. The bill you see is fetched live from the official portal — MyBillPak issues no bill itself.",
      },
      { type: "heading", level: 2, text: "What MyBillPak does NOT do" },
      {
        type: "list",
        items: [
          "Never fakes a bill — if a bill cannot be fetched from the official portal, this site shows nothing instead of inventing one.",
          "Never solves or bypasses the security code — you always type the 6 characters yourself.",
          "Never takes a payment — bills are paid on the official portal, at a bank, or through JazzCash or Easypaisa, never here.",
          "Never changes a bill figure — the amount, due date and units are shown exactly as the official portal returns them.",
          "Cannot fix a wrong reading, a high bill, or a missing bill — only your utility can do that, through helpline 118.",
        ],
      },
      { type: "heading", level: 2, text: "Free, and built to stay free" },
      {
        type: "paragraph",
        text: "The whole service runs on free tiers — GitHub Pages for the site and Cloudflare Workers Free for the bill lookup. There is no paid service, no card on file and no advertising. Google Analytics runs only if you accept the cookie banner, to count visits; decline and it never loads. What is free today stays free.",
      },
      {
        type: "image",
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Minar-e-Pakistan%2C_Lahore..jpg/960px-Minar-e-Pakistan%2C_Lahore..jpg",
        variant: "wide",
        alt: "Minar-e-Pakistan in Lahore, Pakistan",
        caption: "Minar-e-Pakistan, Lahore. MyBillPak is built in Punjab, for bill-payers across Pakistan. Photo: Kamran Aslam, CC BY-SA 4.0, via Wikimedia Commons.",
        width: 900,
        height: 600,
      },
      {
        type: "callout",
        tone: "info",
        text: "This page was last updated on 23 December 2026.",
      },
      {
        type: "links",
        items: [
          { label: "Electricity Bills", href: "/electricity-bills/" },
          { label: "Gas Bills", href: "/gas-bills/" },
          { label: "Net Metering Calculator", href: "/tools/net-metering-calculator/" },
          { label: "Peak Hours", href: "/tools/peak-hours/" },
          { label: "Helplines & Complaints", href: "/help-center/" },
          { label: "Pakistan Portal", href: "/pak-portal/" },
          { label: "Punjab Portal", href: "/punjab-portal/" },
          { label: "Sindh Portal", href: "/sindh-portal/" },
          { label: "KPK Portal", href: "/kpk-portal/" },
          { label: "Balochistan Portal", href: "/balochistan-portal/" },
          { label: "Contact MyBillPak", href: "/contact/" },
          { label: "Privacy Policy", href: "/privacy-policy/" },
          { label: "Terms of Use", href: "/terms/" },
          { label: "Cookie Policy", href: "/cookie-policy/" },
          {
            label: "Bills are fetched from the official PITC portal",
            href: "https://bill.pitc.com.pk",
          },
        ],
      },
    ],
  }),
  pageRoute({
    path: "/contact/",
    label: "Contact",
    heading: "Contact MyBillPak – Support, Corrections & Portal Inquiries",
    title: "Contact MyBillPak — Support & Corrections",
    description:
      "Contact MyBillPak: call or WhatsApp 03409290101, email support@mybillpak.com, H3 Johar Town Lahore. Mon–Sat 9am–6pm PKT for support and corrections.",
    pageType: "ContactPage",
    lastmod: "2026-12-17",
    siblingHeading: "More bills in this category — Contact MyBillPak",
    faq: [
      {
        q: "How do I find my 14-digit reference number?",
        a: "It is printed on any previous electricity bill, usually near the top under Reference No. Type all 14 digits without spaces or dashes. For gas, water and internet bills, use the consumer/account ID printed on that bill instead.",
      },
      {
        q: "Can MyBillPak change or correct my bill?",
        a: "No. MyBillPak is an independent directory — it cannot alter utility bills, readings or payments. Only your utility can, via helpline 118 for electricity, 1199 for gas, or 1334 for WASA.",
      },
      {
        q: "When will you hear back?",
        a: "Every email is read and answered as soon as possible. There is one person behind this site, so there is no fixed response-time promise — but no email goes unread. If your problem is urgent, such as a wrong bill or a disconnection, do not wait for an email reply: call helpline 118.",
      },
    ],
    content: [
      {
        type: "paragraph",
        text: "MyBillPak is founded and operated by Muhammad Mansoor Haidar, H3, Johar Town, Lahore, Pakistan. Call or WhatsApp 03409290101 (+92 340 9290101), email support@mybillpak.com. Support hours: Monday – Saturday, 9:00 AM – 6:00 PM PKT.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "For site support, corrections and portal inquiries: call/WhatsApp 03409290101 or email support@mybillpak.com. Utility helplines (118, 1199, 1334) belong to the utilities — MyBillPak cannot alter your utility bill directly.",
      },
      {
        type: "heading",
        level: 2,
        text: "What to include in your email",
      },
      {
        type: "list",
        items: [
          "Which bill or provider the problem is about — for example LESCO, SNGPL or PTCL.",
          "What you tried to do, and what happened instead.",
          "A screenshot, if it helps show the problem.",
          "If the problem is about a bill checker, the first few digits of the reference number are enough — never send the full number, and never send a photo of a whole bill by email.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Never send passwords, bank details, card numbers or full CNIC numbers by email — to MyBillPak or to anyone else. MyBillPak will never ask you for any of them.",
      },
      {
        type: "heading",
        level: 2,
        text: "What MyBillPak can help with",
      },
      {
        type: "list",
        items: [
          "A page that does not load, or a checker that will not accept a valid number.",
          "A wrong link, a mistake in a guide, or a figure on the site that looks out of date.",
          "A suggestion for a new company, tool or guide.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "What must go to your utility",
      },
      {
        type: "paragraph",
        text: "MyBillPak cannot change a bill amount, correct a meter reading, confirm a payment, or speed up a complaint — only your utility can do that. For a billing error, a wrong meter reading, a new connection, a bill that never arrived, or a disconnection, contact the utility directly: electricity helpline 118 (universal, toll-free, 24 hours a day), SMS complaints to 8118, gas (SNGPL and SSGC) on 1199, WASA on 1334, and the Wafaqi Mohtasib on 1055 if the utility does not resolve it. For electricity regulation, NEPRA is on 051-2013200. The full helpline table is in the helplines guide.",
      },
      {
        type: "heading",
        level: 2,
        text: "When will you hear back?",
      },
      {
        type: "paragraph",
        text: "Every email is read and answered as soon as possible. There is one person behind this site, so there is no fixed response-time promise — but no email goes unread. If your problem is urgent, such as a wrong bill or a disconnection, do not wait for an email reply: call helpline 118.",
      },
      { type: "heading", level: 2, text: "Before you email — the fastest route to an answer" },
      {
        type: "paragraph",
        text: "Most messages are one of two kinds. If this site is broken — a checker rejecting a valid number, a page that will not load, a wrong figure in a guide — email support@mybillpak.com with the provider name, what you tried and what happened. If the problem is the bill itself — amount, reading, unregistered payment, disconnection — only your utility can change it, on the helplines above. Emailing MyBillPak cannot fix a bill, and calling 118 cannot fix a web page; sending each problem to the right place is the quickest route to solving it.",
      },
      {
        type: "image",
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Polish_Post%2C_mailbox.jpg/960px-Polish_Post%2C_mailbox.jpg",
        variant: "inset",
        alt: "A post box for letters",
        caption: "Call, WhatsApp or email MyBillPak for support and corrections. Photo: Zalasem1, CC BY 4.0, via Wikimedia Commons.",
        width: 900,
        height: 675,
      },
      {
        type: "callout",
        tone: "info",
        text: "This page was last updated on 17 December 2026.",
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
    heading: "Privacy Policy – MyBillPak",
    title: "Privacy Policy – MyBillPak",
    description:
      "MyBillPak Privacy Policy: bill reference numbers and Saved Bills stay only in your browser. No server storage, no accounts, full cookie disclosure.",
    pageType: "WebPage",
    lastmod: "2026-12-23",
    content: [
      { type: "heading", level: 2, text: "Privacy at a glance" },
      {
        type: "paragraph",
        text: "MyBillPak has no accounts, no database and no advertising. Nothing you type is kept on a server. What the site remembers — saved reference numbers, meter readings and tracked bills — lives only in your own browser, and you can erase it any time by clearing your browser data. The one exception is Google Analytics, which loads only if you accept the cookie banner and counts visits in aggregate; decline and it never loads.",
      },
      { type: "heading", level: 2, text: "What MyBillPak collects" },
      {
        type: "list",
        items: [
          "The reference number or account ID you type, and the security code you read from the official portal — sent to the portal to fetch your bill, and not stored anywhere after the check.",
          "Your email address, only if you write to support@mybillpak.com — used only to reply to you.",
          "Only if you accept the cookie banner: Google Analytics visit data — pages viewed on this site, device and browser type, and approximate location from your IP address — used to count visits and see which pages help people. Decline and none of this is collected.",
          "Nothing else. There is no sign-up form and no profile to fill in.",
        ],
      },
      { type: "heading", level: 2, text: "What is stored in your browser" },
      {
        type: "paragraph",
        text: "Everything below is stored in your browser's local storage (or, for the last row, session storage) on your own device. None of it is sent to MyBillPak's servers.",
      },
      STORAGE_TABLE,
      { type: "heading", level: 2, text: "What is NOT collected" },
      {
        type: "list",
        items: [
          "No name, address, phone number, CNIC number or bank details — the site never asks for them.",
          "No precise location and no browsing history beyond this site. Pages you visit here are counted by Google Analytics only if you accepted the cookie banner.",
          "No analytics without consent — Google Analytics never loads unless you accept the cookie banner, and no advertising cookies are set at all.",
          "No advertising — there are no ads on the site, and no advertiser receives anything about you.",
        ],
      },
      { type: "heading", level: 2, text: "The bill check: what the server sees" },
      {
        type: "paragraph",
        text: "When you check a DISCO bill, a Cloudflare Worker (the free service that fetches the bill) sends your reference number and the security code you typed to the official PITC portal at bill.pitc.com.pk and returns the bill to your browser. It keeps nothing after the check — no log of reference numbers, no stored bills, no database. For the other 20 providers, nothing is sent anywhere at all: the ID stays in your browser and the provider's own portal opens in your tab.",
      },
      { type: "heading", level: 2, text: "Third parties" },
      {
        type: "paragraph",
        text: "Three other services are involved, and nothing else: the official PITC portal at bill.pitc.com.pk, which supplies the bill; Cloudflare, which runs the Worker that fetches it; and — only if you accept the cookie banner — Google Analytics, which receives the visit data described above. Fonts are self-hosted on mybillpak.com. No other third party receives your data.",
      },
      {
        type: "image",
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Padlock_7642.jpg/960px-Padlock_7642.jpg",
        variant: "card",
        alt: "A heavy padlock securing a gate",
        caption: "Saved bills stay locked in your own browser \u2014 nothing is kept on a server. Photo: ImagePerson, CC BY-SA 4.0, via Wikimedia Commons.",
        width: 900,
        height: 615,
      },
      { type: "heading", level: 2, text: "Third-Party Advertising & Cookies (Google AdSense)" },
      {
        type: "paragraph",
        text: "MyBillPak does not currently run advertising and sets no advertising cookies today. It does run Google Analytics, but only after you accept the cookie banner; advertising personalisation signals are switched off, so analytics data is not used to personalise ads. If Google AdSense or a similar ad network is enabled in future, Google and its partners may use cookies (including the DoubleClick DART cookie) to serve ads based on your visits to this and other sites; you will be able to opt out of personalised advertising in Google Ads Settings, and this policy and the Cookie Policy will be updated before any such change takes effect. Standard hosting server logs (GitHub Pages / Cloudflare) and Google Search Console aggregate search data may be used to keep the site working and measure search performance.",
      },
      {
        type: "richParagraph",
        segments: [
          {
            text: "You can review and change how Google personalises ads for you, or turn personalised advertising off, at ",
          },
          { label: "Google Ads Settings (adssettings.google.com)", href: "https://adssettings.google.com" },
          { text: "." },
        ],
      },
      { type: "heading", level: 2, text: "External Government & Utility Portals" },
      {
        type: "paragraph",
        text: "Clicking an official lookup link (such as PITC or a provincial portal) takes you to an external official endpoint governed by that organisation's own privacy policy. MyBillPak does not control those sites.",
      },
      { type: "heading", level: 2, text: "Data Privacy Contact" },
      {
        type: "paragraph",
        text: "Muhammad Mansoor Haidar, H3, Johar Town, Lahore, Pakistan — call/WhatsApp 03409290101, email support@mybillpak.com.",
      },
      { type: "heading", level: 2, text: "Cookies" },
      {
        type: "paragraph",
        text: "Apart from Google Analytics — which sets its _ga cookies only after you accept the cookie banner — MyBillPak sets no cookies and no advertising cookies at all. Everything else the site stores is browser storage (the table above), not cookies. The full detail is on the Cookie Policy page.",
      },
      { type: "heading", level: 2, text: "Children's privacy" },
      {
        type: "paragraph",
        text: "MyBillPak is a general tool for checking utility bills. It asks for no personal data from anyone, including children, and nothing on the site is aimed at children. If you are under 18, please ask a parent or guardian before using the site to check a household bill.",
      },
      { type: "heading", level: 2, text: "Your rights — deleting everything" },
      {
        type: "paragraph",
        text: "There is no account to delete and nothing stored on a server. Clearing your browser's site data for mybillpak.com erases everything in the table above, including the analytics cookies and your consent choice — the banner will ask again, and analytics stays off unless you accept again. To remove one saved number, use the delete button next to it on the site; to remove one meter reading or tracked bill, use the delete button on that tool. Questions about this policy: support@mybillpak.com.",
      },
      { type: "heading", level: 2, text: "Changes to this policy" },
      {
        type: "paragraph",
        text: "This policy may be updated when the site changes — for example, if a new tool stores something new in your browser. The date below shows the current version; if the storage table changes, it will be updated here first.",
      },
      {
        type: "callout",
        tone: "info",
        text: "This policy was last updated on 23 December 2026.",
      },
      {
        type: "links",
        items: [
          { label: "Cookie Policy", href: "/cookie-policy/" },
          { label: "Terms of Use", href: "/terms/" },
          { label: "About MyBillPak", href: "/about/" },
          { label: "Contact MyBillPak", href: "/contact/" },
        ],
      },
    ],
  }),
  pageRoute({
    path: "/terms/",
    label: "Terms of Use",
    heading: "Terms of Use – MyBillPak",
    title: "Terms of Use – MyBillPak",
    description:
      "MyBillPak Terms of Use: free personal duplicate bill checks, no scraping, calculator estimates explained, Pakistan law and Lahore jurisdiction apply.",
    pageType: "WebPage",
    content: [
      { type: "heading", level: 2, text: "The service" },
      {
        type: "paragraph",
        text: "MyBillPak is a free, independent tool for checking duplicate utility bills in Pakistan. It covers 35 providers: the 11 PITC electricity distribution companies, checked directly on this site, and 24 other providers (K-Electric, gas, water, telecom, cellular, sanitation, vehicle record and traffic e-challan), checked by opening each provider's own official portal. The service is provided as-is, with no sign-up, no account and no payment.",
      },
      { type: "heading", level: 2, text: "Permitted Personal Use vs. Automated Scraping" },
      {
        type: "list",
        items: [
          "Use MyBillPak for your own bills, or for a household bill you are responsible for.",
          "Read the security code from the official portal yourself — never try to bypass the portal's security or the code.",
          "Do not bulk-check other people's bills, scrape the site, or automate checks against the official portal.",
          "Do not use the site to mislead anyone about a bill, a payment, or a meter reading.",
        ],
      },
      { type: "heading", level: 2, text: "Accuracy of Estimates & Calculators" },
      {
        type: "paragraph",
        text: "Bills shown are fetched live from the official portals and displayed exactly as returned. MyBillPak does not create, alter, or guarantee any figure on a bill — the amount, due date, units or surcharges. Always verify on the official portal or with your utility before paying. The bill calculator, the estimator, the meter tracker and the bill predictor give estimates from the published NEPRA uniform tariff (S.R.O. 279(I)/2026) and your own readings: an estimate is not your bill.",
      },
      { type: "heading", level: 2, text: "Availability" },
      {
        type: "paragraph",
        text: "The service is free and may change: pages, tools and providers can be added, changed or removed. The official portal can be down or slow, and this site cannot fix that. There is no guarantee of uninterrupted access.",
      },
      { type: "heading", level: 2, text: "Intellectual property" },
      {
        type: "paragraph",
        text: "The site's text, guides, tools and design are MyBillPak's. Utility names, logos and bill formats belong to their owners. You may share a link to any page on this site.",
      },
      { type: "heading", level: 2, text: "Limitation of liability" },
      {
        type: "paragraph",
        text: "MyBillPak is provided as-is. It is not liable for portal downtime, bill errors, late fees, surcharges, disconnection, or any loss from relying on an estimate or on a figure shown here. The bill issued by your utility is always the final word.",
      },
      { type: "heading", level: 2, text: "Governing law" },
      {
        type: "paragraph",
        text: "Original guides, UI and custom tools belong to MyBillPak (Muhammad Mansoor Haidar). These terms are governed by the laws of Pakistan, with Lahore jurisdiction. Effective / last updated: December 2026. Contact: H3, Johar Town, Lahore, Pakistan; 03409290101; support@mybillpak.com.",
      },
      { type: "heading", level: 2, text: "Changes to these terms" },
      {
        type: "paragraph",
        text: "These terms may be updated when the service changes. The date below shows the current version, and continued use of the site after a change means you accept the updated terms.",
      },
      {
        type: "callout",
        tone: "info",
        text: "These terms were last updated in December 2026.",
      },
      { type: "heading", level: 2, text: "These terms in plain words" },
      {
        type: "paragraph",
        text: "In short: a free helper showing bills from official portals and estimates from the published tariff. Use it for your own bills, type the security code yourself, and do not automate checks or bulk-check others' bills. Figures shown are the portal's — verify before paying; a calculator result is an estimate, not your bill. The service can change or be down with a portal, and your utility's bill is the final word. This summary adds nothing to the sections above.",
      },
      {
        type: "image",
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Legal_Contract_%26_Signature_-_Warm_Tones.jpg/960px-Legal_Contract_%26_Signature_-_Warm_Tones.jpg",
        variant: "inset",
        alt: "A contract being signed with a pen",
        caption: "Plain-language terms: a free tool, provided as-is, and your bill is the final word. Photo: Blogtrepreneur, CC BY 2.0, via Wikimedia Commons.",
        width: 900,
        height: 675,
      },
      {
        type: "links",
        items: [
          { label: "About MyBillPak", href: "/about/" },
          { label: "Privacy Policy", href: "/privacy-policy/" },
          { label: "Disclaimer", href: "/disclaimer/" },
          { label: "Cookie Policy", href: "/cookie-policy/" },
          { label: "Contact MyBillPak", href: "/contact/" },
          {
            label: "NEPRA Consumer Service Manual — the rules these terms refer to",
            href: "https://nepra.org.pk/Legislation/7-Manuals/Amendment%20in%20Consumer%20Service%20Mannual%20CSM-2021%2014-05-2025.PDF",
          },
        ],
      },
    ],
  }),
  pageRoute({
    path: "/disclaimer/",
    label: "Disclaimer",
    heading: "Official Disclaimer – MyBillPak",
    title: "Official Disclaimer – MyBillPak",
    description:
      "MyBillPak Disclaimer: independent directory, not affiliated with PITC, NEPRA, DISCOs or government. Bills come from official utility portals only.",
    pageType: "WebPage",
    content: [
      { type: "heading", level: 2, text: "Not an official portal" },
      {
        type: "paragraph",
        text: "MyBillPak is an independent informational and utility facilitation directory operated by Muhammad Mansoor Haidar (H3, Johar Town, Lahore, Pakistan; 03409290101; support@mybillpak.com). It is not affiliated with, endorsed by, or an official agency of PITC, NEPRA, OGRA, MEPCO, LESCO, FESCO, IESCO, GEPCO, PESCO, HESCO, SEPCO, QESCO, K-Electric, SNGPL, SSGC, WASA, PTCL, or any Federal/Provincial Government department of Pakistan. Bills shown on this site are fetched live from the official PITC portal at bill.pitc.com.pk, and gas, water and telecom bills are checked on those utilities' own official portals — MyBillPak does not issue any bill itself.",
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
      { type: "heading", level: 2, text: "No Liability for Payment Delays or Disconnections" },
      {
        type: "paragraph",
        text: "MyBillPak is not responsible for late fees, surcharges or disconnection. Due dates and surcharges come from the bill itself — pay by the due date shown on the official bill. If a bill arrived late, ask your sub-divisional officer for a date extension before the due date passes.",
      },
      { type: "heading", level: 2, text: "No professional advice" },
      {
        type: "paragraph",
        text: "Nothing on this site is legal, financial, or engineering advice. The guides explain bills in plain words; for a dispute, a connection, or a safety problem, contact your utility or the regulator (NEPRA on 051-2013200 for electricity, OGRA for gas). For a gas leak or an electrical emergency, call 1199 or Rescue 1122 at once — do not rely on a website.",
      },
      {
        type: "image",
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Ehnen_Signposts_R01.jpg/960px-Ehnen_Signposts_R01.jpg",
        variant: "card",
        alt: "Road signposts pointing in different directions",
        caption: "MyBillPak points you to the official source \u2014 it does not issue bills itself. Photo: Marc Ryckaert, CC BY 3.0, via Wikimedia Commons.",
        width: 900,
        height: 620,
      },
      { type: "heading", level: 2, text: "Availability and accuracy" },
      {
        type: "paragraph",
        text: "MyBillPak is provided as-is. The official portal can be down, slow, or slow to update, and this site cannot fix that. External links go to the utilities' own sites, whose content MyBillPak does not control. Saved bills and reference numbers live only in your own browser — MyBillPak keeps no copy.",
      },
      {
        type: "callout",
        tone: "info",
        text: "This disclaimer was last updated in December 2026.",
      },
      {
        type: "faq",
        items: [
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
      },
      {
        type: "links",
        items: [
          { label: "About MyBillPak", href: "/about/" },
          { label: "Terms of Use", href: "/terms/" },
          { label: "Privacy Policy", href: "/privacy-policy/" },
          { label: "Cookie Policy", href: "/cookie-policy/" },
          { label: "Contact MyBillPak", href: "/contact/" },
          {
            label: "Check a bill on the official PITC portal",
            href: "https://bill.pitc.com.pk",
          },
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
  pageRoute({
    path: "/cookie-policy/",
    label: "Cookie Policy",
    heading: "Cookie Policy – MyBillPak",
    title: "Cookie Policy – MyBillPak",
    description:
      "MyBillPak Cookie Policy: essential local storage for Saved Bills and theme, analytics and advertising cookies explained, with clear/delete steps.",
    pageType: "WebPage",
    lastmod: "2026-12-23",
    content: [
      { type: "heading", level: 2, text: "What Are Cookies & Local Storage" },
      {
        type: "paragraph",
        text: "MyBillPak sets no advertising cookies, and its only analytics cookies — Google Analytics' _ga cookies — are set only if you accept the cookie banner. Decline, or do not answer, and no analytics loads at all. What the site always uses is your browser's local storage and session storage: small pieces of data kept on your own device, listed in full below. Nothing in that list is ever sent to MyBillPak's servers; analytics visit data, when you accept, goes to Google.",
      },
      { type: "heading", level: 2, text: "What is stored in your browser" },
      {
        type: "paragraph",
        text: "Every key below is stored in your browser only, on your own device. MyBillPak has no account system and no server copy of any of it.",
      },
      STORAGE_TABLE,
      { type: "heading", level: 2, text: "Session storage" },
      {
        type: "paragraph",
        text: "Session storage is like local storage, except it is cleared when you close the tab. The site uses one session-storage key: mbp-chunk-reload-at, the time of the last automatic reload after a site update. After an update, a tab opened before the update can point at files that no longer exist; the site reloads the page once so the fresh files load, and this timestamp stops it reloading in a loop. It never leaves your browser and it is gone when the tab closes.",
      },
      {
        type: "image",
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Plate_of_chocolate_chip_cookies%2C_ready_to_munch.jpg/960px-Plate_of_chocolate_chip_cookies%2C_ready_to_munch.jpg",
        variant: "inset",
        alt: "A plate of chocolate chip cookies",
        caption: "Saved numbers stay in your browser; analytics cookies exist only if you accepted the banner. Photo: The-Wuje, CC BY-SA 4.0, via Wikimedia Commons.",
        width: 900,
        height: 675,
      },
      { type: "heading", level: 2, text: "Third-party cookies" },
      {
        type: "paragraph",
        text: "Only one, and only with your consent: if you accept the cookie banner, Google Analytics sets _ga and _ga_7RZLTTJG1W cookies through mybillpak.com to count visits, with advertising personalisation switched off. No third party sets an advertising cookie through this site. Bill images and styles load from bill.pitc.com.pk; fonts are self-hosted — those are plain file downloads, and MyBillPak does not use them to store anything about you.",
      },
      { type: "heading", level: 2, text: "Advertising cookies and opting out" },
      {
        type: "paragraph",
        text: "No advertising cookies are set through this site today, because MyBillPak does not currently run advertising. If an ad network such as Google AdSense is enabled in future, this policy will be updated before it takes effect, and the ads.txt file at mybillpak.com/ads.txt will list the authorised seller before any ad runs.",
      },
      {
        type: "richParagraph",
        segments: [
          {
            text: "You can review and change how Google personalises ads for you, or turn personalised advertising off, at ",
          },
          { label: "Google Ads Settings (adssettings.google.com)", href: "https://adssettings.google.com" },
          { text: "." },
        ],
      },
      { type: "heading", level: 2, text: "How to Manage or Clear Cookies" },
      {
        type: "list",
        items: [
          "Chrome/Edge: Settings → Privacy → Clear browsing data → Cookies and other site data (or Site settings → mybillpak.com → Clear data). Safari: Settings → Safari → Clear History and Website Data. Mobile browsers: site settings for mybillpak.com → Clear & reset. This clears cookies and local storage together.",
          "Remove one saved number: use the delete button next to it in the saved-numbers bar or on the provider page.",
          "Remove one meter reading or tracked bill: use the delete button on the Meter Reading Tracker or in Saved Bills.",
          "Block them entirely: turn off local storage for this site in your browser settings. The bill checker still works — you just re-enter the number every time, and nothing is remembered.",
        ],
      },
      { type: "heading", level: 2, text: "What happens if you clear them" },
      {
        type: "paragraph",
        text: "Your saved reference numbers, tracked bills, meter readings and estimator choices disappear from this browser, the site forgets your theme choice, and the analytics cookies and your consent choice are erased too — the banner will ask again, and Google Analytics stays off unless you accept again. The site itself still works exactly as before — you just type the number again next time.",
      },
      { type: "heading", level: 2, text: "Changes to this policy" },
      {
        type: "paragraph",
        text: "This policy may be updated when the site changes — for example, if a new tool stores something new in your browser. The date below shows the current version; if the storage table changes, it will be updated here first.",
      },
      {
        type: "callout",
        tone: "info",
        text: "This policy was last updated on 23 December 2026.",
      },
      {
        type: "links",
        items: [
          { label: "Privacy Policy", href: "/privacy-policy/" },
          { label: "Terms of Use", href: "/terms/" },
          { label: "About MyBillPak", href: "/about/" },
          { label: "Contact MyBillPak", href: "/contact/" },
        ],
      },
    ],
  }),
  pageRoute({
    path: "/methodology/",
    label: "Methodology",
    heading: "Methodology — How MyBillPak Checks Bills",
    title: "Methodology — How MyBillPak Checks Bills",
    description:
      "How MyBillPak works: direct PITC bill checks for the 11 DISCOs with a security code you type yourself, official-portal handoffs for other utilities.",
    pageType: "WebPage",
    lastmod: "2026-12-17",
    siblingHeading: "More bills in this category — Methodology",
    faq: [
      {
        q: "Does MyBillPak solve the security code for me?",
        a: "No. The 6-character security code is shown by the official PITC portal and you read and type it yourself. MyBillPak never solves, bypasses or guesses it.",
      },
      {
        q: "Why do some bills open on another website?",
        a: "Only the 11 electricity distribution companies served by the PITC portal are checked directly on this site. Every other utility is checked on its own official portal — this site prepares your ID and opens that portal, and never presents a made-up lookup as a real one.",
      },
      {
        q: "What should I do if a figure on this site looks wrong?",
        a: "Email support@mybillpak.com with the page address and the figure that looks wrong. The page is checked against the official source and corrected if the source says otherwise, and the page date is updated when a correction is made.",
      },
    ],
    content: [
      {
        type: "paragraph",
        text: "This page explains, in plain words, how a bill check on MyBillPak actually works, where the figures on this site come from, what the site cannot do, and how to report a mistake. MyBillPak is run by Muhammad Mansoor Haidar, H3, Johar Town, Lahore, Pakistan — call or WhatsApp +92 340 9290101, email support@mybillpak.com, Monday to Saturday, 9:00 AM to 6:00 PM PKT. It is independent: it is not run by, affiliated with, or endorsed by PITC, WAPDA, NEPRA, or any electricity, gas, water or telecom company.",
      },
      { type: "heading", level: 2, text: "Electricity bills: checked directly through the PITC portal" },
      {
        type: "paragraph",
        text: "The 11 electricity distribution companies — IESCO, LESCO, MEPCO, FESCO, GEPCO, PESCO, HESCO, HAZECO, SEPCO, QESCO and TESCO — are checked directly on this site. Their bills are served by the official PITC portal at bill.pitc.com.pk, and MyBillPak fetches the bill from that portal when you ask for it. Nothing is stored on a server after the check: the reference number and security code are sent to the portal, the bill comes back to your browser, and that is the end of it.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Pick your electricity company and enter the 14-digit reference number printed on any previous bill, as digits only, without spaces.",
          "The official PITC portal shows a 6-character security code (a CAPTCHA). You read those 6 characters and type them yourself.",
          "Your reference number and the code you typed are sent to the PITC portal, and the live bill the portal returns is shown on this site, with print and download-PDF options.",
        ],
      },
      {
        type: "paragraph",
        text: "The security code is the portal's own lock, and it stays in place. MyBillPak never solves it, never bypasses it and never guesses it — if the code is typed wrong, the portal rejects the check and you type a fresh code, exactly as you would on the portal itself. The bill is shown exactly as the portal returns it: the amount, due date and units are the portal's figures, not figures worked out or adjusted by this site. If the portal cannot return a bill, this site shows nothing rather than inventing one.",
      },
      { type: "heading", level: 2, text: "Other utilities: handed off to the official portal" },
      {
        type: "paragraph",
        text: "Every other service on this site works by portal handoff. That covers K-Electric, SNGPL and SSGC gas, the five WASA companies and KWSC Karachi for water, Suthra Punjab, internet providers such as PTCL, Nayatel, StormFiber, Transworld, WorldCall and Wi-Tribe, cellular postpaid bills for Jazz, Zong, Telenor and Ufone, and the traffic e-challan and vehicle verification pages. These utilities do not offer a public lookup this site can call, so MyBillPak does not pretend to check them here.",
      },
      {
        type: "list",
        items: [
          "You type the consumer or account ID from your bill, and the site checks its format in your browser so a typing mistake is caught early.",
          "If you ask, the ID is saved in your own browser for next month and copied to your clipboard.",
          "The provider's own official portal opens in a new tab, and you check and pay the bill there, under that provider's own rules.",
        ],
      },
      { type: "heading", level: 2, text: "How pages are checked before they are published" },
      {
        type: "paragraph",
        text: "Guides, reference-number formats, helpline numbers, tariff figures and portal links are checked against the official source before they are published — PITC and DISCO publications for electricity, NEPRA for tariff and consumer rules, OGRA for gas, and the provincial and federal portals for government services. A fact that cannot be confirmed from an official source is left out, or the page says plainly to check the official portal, instead of printing a guessed number. When an official source changes, the page is corrected and its date is updated.",
      },
      { type: "heading", level: 2, text: "Calculators and estimates" },
      {
        type: "paragraph",
        text: "The bill calculator, estimator, meter tracker and net metering tools work from the published tariff and the readings you enter. Their results are estimates to help you plan, not your bill. Fuel and quarterly adjustments, surcharges, taxes and the meter's actual reading can move the real total, and tariffs change by government notification. The bill issued by your utility is always the final word.",
      },
      { type: "heading", level: 2, text: "Limitations" },
      {
        type: "list",
        items: [
          "MyBillPak cannot change a bill amount, correct a meter reading, confirm a payment or speed up a complaint — only your utility can do that.",
          "MyBillPak takes no payment. Bills are paid on the official portal, at a bank, or through JazzCash or Easypaisa.",
          "A direct electricity check needs the 14-digit reference number and the 6-character security code typed by you. Without them, no bill can be fetched.",
          "The official portals can be down, slow or late to update. When that happens this site cannot fix it, and a bill that the portal has not issued yet will not appear here.",
          "Figures in guides can go out of date when a tariff or fee changes by notification. The date on each page shows when it was last checked and updated.",
        ],
      },
      { type: "heading", level: 2, text: "Corrections" },
      {
        type: "paragraph",
        text: "If a figure, helpline number, link or step on this site looks wrong, email support@mybillpak.com with the page address, what the page says, and what you believe is correct. The page is checked against the official source; if the source confirms the mistake, the page is corrected and its last-updated date is changed. Never send a full reference number, a photo of a whole bill, passwords, bank details or a full CNIC number by email — the first few digits of a reference number are enough to describe a checker problem.",
      },
      {
        type: "faq",
        items: [
          {
            q: "Does MyBillPak solve the security code for me?",
            a: "No. The 6-character security code is shown by the official PITC portal and you read and type it yourself. MyBillPak never solves, bypasses or guesses it.",
          },
          {
            q: "Why do some bills open on another website?",
            a: "Only the 11 electricity distribution companies served by the PITC portal are checked directly on this site. Every other utility is checked on its own official portal — this site prepares your ID and opens that portal, and never presents a made-up lookup as a real one.",
          },
          {
            q: "What should I do if a figure on this site looks wrong?",
            a: "Email support@mybillpak.com with the page address and the figure that looks wrong. The page is checked against the official source and corrected if the source says otherwise, and the page date is updated when a correction is made.",
          },
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "This page was last updated on 17 December 2026.",
      },
      {
        type: "links",
        items: [
          { label: "About MyBillPak", href: "/about/" },
          { label: "Contact MyBillPak", href: "/contact/" },
          { label: "Privacy Policy", href: "/privacy-policy/" },
          { label: "Cookie Policy", href: "/cookie-policy/" },
          { label: "Disclaimer", href: "/disclaimer/" },
          {
            label: "Official PITC bill portal",
            href: "https://bill.pitc.com.pk",
          },
        ],
      },
    ],
  }),
];
