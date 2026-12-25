/* K-Electric — electricity distribution company, kept in DISCO-only scope. */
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

export const routes: RouteRecord[] = [
  infoRoute({
    path: "/k-electric-bill/",
    label: "K-Electric Bill",
    title: "K-Electric Bill Check Online 2026 | MyBillPak",
    description:
      "How to check your K-Electric bill online with the 13-digit account number: the official ke.com.pk portal, WhatsApp and SMS options, and helplines.",
    hubLabel: "DISCO Bills",
    hubHref: "/",
    siblings: [{ label: "LESCO Bill", href: "/lesco-bill/" }, { label: "IESCO Bill", href: "/iesco-bill/" }, { label: "MEPCO Bill", href: "/mepco-bill/" }],
    content: [
      {
        type: "handoff",
        provider: "ke",
      },
      { type: "heading", level: 2, text: "K-Electric bill check online: the routes that actually work" },
      {
        type: "paragraph",
        text: "Karachi homes searching for a K-Electric duplicate bill online have more choices than most electricity consumers in Pakistan, because KE runs its own billing system rather than the PITC system behind the 11 DISCOs. The website at ke.com.pk, the KE Live app, WhatsApp and SMS all read the same account record, so whichever route you pick, the amount and due date should match. MyBillPak's part is narrower: this page checks that your 13-digit account number is in the right shape, copies it, and hands you to KE's official portal, where the bill itself is shown.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Find the 13-digit account number at the top right of any old KE bill — it usually starts with 0400.",
          "Type it in the Check Bill tab above and open the official KE portal, then paste the number there.",
          "Prefer your phone? Save 0348-0000118, send Hi on WhatsApp, and follow the menu to the duplicate bill option.",
          "For SMS, text REG plus your account number to 8119 once, then text BILL to 8119 whenever you need the latest details.",
        ],
      },
      {
        type: "image",
        src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Karachi_Chundrigar_skyline.jpg/960px-Karachi_Chundrigar_skyline.jpg",
        alt: "I. I. Chundrigar Road skyline in Karachi",
        caption: "The I. I. Chundrigar Road skyline, Karachi. Photo: Swerveut, Public domain, via Wikimedia Commons.",
        width: 900,
        height: 396,
        variant: "wide",
      },
      { type: "heading", level: 2, text: "Why a KE bill sometimes refuses to open" },
      {
        type: "paragraph",
        text: "The commonest Karachi mix-up is typing the 8-digit consumer number instead of the 13-digit account number; both sit near each other on the bill, but only the longer one opens the online duplicate. The shorter number still matters for manual complaints and new-connection applications, so do not throw it away — just keep the two apart. If the long number is correct and the portal still shows nothing, compare every digit against a recent paper bill rather than a photograph of an old one, because a single transposed pair is enough for KE's system to return no record. A brand-new connection can also lag behind the portal until its first bill is generated.",
      },
      { type: "heading", level: 2, text: "Paying a K-Electric bill and getting help in Karachi" },
      {
        type: "paragraph",
        text: "Once the duplicate bill is on screen, payment can stay inside KE's own channels — the KE Live app or ke.com.pk by card or bank account — or move to your bank app or mobile wallet, where the 13-digit account number identifies the bill. Keep the payment receipt until the next bill arrives, since it is your proof if a paid amount ever reappears as arrears. For a wrong reading, a missing bill or a number the portal will not accept, KE's helplines are 118 and 99000, and a KE customer experience centre can sort out account problems that a phone call cannot.",
      },
      {
        type: "links",
        items: [
          { label: "LESCO Bill", href: "/lesco-bill/" },
          { label: "IESCO Bill", href: "/iesco-bill/" },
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
];
