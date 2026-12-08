/**
 * The 11 PITC DISCO pages — full working lookup via DiscoPage.
 *
 * Every fact comes from src/utils/providers.ts (region, helpline,
 * smsCode, officialUrl, idHint) or from site copy that already exists
 * (HomeView guides, GuidesView FAQS, the LESCO proof page). Nothing is
 * invented: no rate, helpline, coverage area or portal URL appears here
 * that is not in one of those two sources.
 *
 * Each page carries 6 FAQs (7 where a GSC query needed one more).
 * The sets are built from the same verified
 * fact pool but each company mixes different angles (coverage, helpline,
 * lost bill, security code, late payment, SMS alerts, arrears, payment
 * status, duplicate-bill acceptance) so no two pages share a set.
 *
 * SEO overrides: a few pages need query wording the generated title /
 * description cannot carry (QESCO = "Quetta electricity", IESCO =
 * "Rawalpindi"). DISCO_SEO_OVERRIDES below holds them; everything else
 * keeps the generated title/description.
 */

import { createElement } from "react";
import { PROVIDERS, type ProviderInfo } from "../../utils/providers";
import type { ContentBlock, RouteRecord } from "../../router/routes";
import { SITE_URL } from "../../router/router";
import { DiscoPage } from "../../components/DiscoPage";

const ELECTRICITY_HUB = "/electricity-bills/";

function discoSiblings(selfId: string) {
  return PROVIDERS.filter((p) => p.id !== selfId).map((p) => ({
    label: `${p.name} Bill`,
    href: p.route,
  }));
}

/** The 4 steps under "How to check your {name} bill" — shared by the
 * visible ordered list in discoContent and the HowTo JSON-LD below, so
 * the schema always matches the visible steps verbatim. */
function discoCheckSteps(p: ProviderInfo): string[] {
  return [
    `Find your 14-digit reference number in the top-left box of any previous ${p.name} bill.`,
    "Enter the 14 digits in the checker above — no spaces, no dashes, no trailing R/U letter.",
    "Type the security code shown by the checker, exactly as it appears.",
    "Your real bill appears on this page, with the amount, due date and a Download PDF button.",
  ];
}

function discoJsonLd(p: ProviderInfo, faqs: Array<{ q: string; a: string }>) {
  return [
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
          name: "Electricity Bills",
          item: `${SITE_URL}${ELECTRICITY_HUB}`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: `${p.name} Bill`,
          item: `${SITE_URL}/${p.id}-bill/`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: `${p.name} Bill Checker — MyBillPak`,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web",
      offers: { "@type": "Offer", price: "0", priceCurrency: "PKR" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: `How to check your ${p.name} bill`,
      step: discoCheckSteps(p).map((text, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        text,
      })),
    },
  ];
}

function discoContent(p: ProviderInfo): ContentBlock[] {
  const directLine = p.helpline.split(" / ")[1] ?? p.helpline;
  const siblingLinks = PROVIDERS.filter((q) => q.id !== p.id)
    .slice(0, 3)
    .map((q) => ({ label: `${q.name} Bill`, href: q.route }));
  return [
    {
      type: "paragraph",
      text: `Check your ${p.name} electricity bill free on this page with the 14-digit reference number from any old bill. Type the number and the security code shown, and your real bill — amount, due date and units — appears straight from the official PITC portal, with a Download PDF button. No sign-up, no fee, and no visit to an office.`,
    },
    { type: "heading", level: 2, text: `How to check your ${p.name} bill` },
    {
      type: "list",
      ordered: true,
      items: discoCheckSteps(p),
    },
    {
      type: "heading",
      level: 2,
      text: "بل چیک کرنے کا طریقہ",
      lang: "ur",
    },
    {
      type: "list",
      ordered: true,
      lang: "ur",
      items: [
        `اپنا پرانا ${p.name} بل نکالیں اور اوپر بائیں جانب والے خانے میں Reference No. دیکھیں — یہ 14 ہندسوں کا نمبر ہے۔`,
        `اوپر چیکر میں 14 ہندسے لکھیں، بغیر اسپیس یا ڈیش کے، اور آخر میں لکھا ہوا R یا U نہ لکھیں۔`,
        `چیکر پر نظر آنے والا 6 حرفوں کا سیکیورٹی کوڈ ویسا ہی ٹائپ کریں جیسا نظر آ رہا ہے۔`,
        `آپ کا اصل بل اسکرین پر آ جائے گا — رقم، آخری تاریخ اور یونٹ دیکھیں، اور Download PDF بٹن سے PDF محفوظ کریں۔`,
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Where to find your 14-digit reference number",
    },
    {
      type: "paragraph",
      text: `Every ${p.name} bill carries the reference number in the top-left summary box, labelled Reference No. It is 14 digits long (${p.idHint}). Enter all 14 digits without spaces or dashes, and leave off the trailing R or U letter printed after the number — the checker only needs the digits. The letter after the 14 digits says whether the connection is urban (U) or rural (R); it is not part of the number, so leave it off. The same top-left box also prints a 10-digit consumer ID directly below the reference number, and the official PITC portal accepts that instead if the reference number is faded or torn. The reference number is printed again in the payment block at the foot of the bill, beside the barcode. Lost all your bills? Check a past JazzCash, Easypaisa or bank payment receipt — the reference number is on it. Or visit your local subdivision office with your CNIC and address, or call 118 and search by the mobile number or CNIC linked to the connection.`,
    },
    {
      type: "image",
      src: "/guides/sample-bill-reference.svg",
      alt: `Sample ${p.name} electricity bill with an arrow pointing to the Reference No. box in the top-left corner`,
      width: 800,
      height: 520,
      caption:
        "The reference number sits in the top-left box of your bill, labelled Reference No.",
    },
    {
      type: "heading",
      level: 2,
      text: `Which areas does ${p.name} cover?`,
    },
    {
      type: "paragraph",
      text: `${p.fullName} supplies electricity to ${p.region}. If your bill is issued by ${p.name}, this page checks it — no matter which of those districts you live in.`,
    },
    {
      type: "table",
      headers: ["What you need", "Details"],
      rows: [
        ["Reference number", "14 digits, from the top-left of your bill"],
        ["Security code", "Shown by the checker — type it once"],
        ["Helpline", p.helpline],
        ["SMS alerts", p.smsCode],
        ["Sign-up or fee", "None — checking is free"],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Official portal, helpline and complaints",
    },
    {
      type: "table",
      headers: ["Where to go", "Details"],
      rows: [
        ["Official bill portal", "bill.pitc.com.pk"],
        ["Official company site", p.officialUrl.replace(/^https?:\/\//, "")],
        ["Electricity helpline", "118 — toll-free, 24 hours a day, 7 days a week"],
        ["Company direct line", directLine],
        ["Complaints online", "ccms.pitc.com.pk"],
        ["SMS bill information", "Text your reference number to 8118"],
      ],
    },
    { type: "heading", level: 2, text: "Save or print your bill as a PDF" },
    {
      type: "paragraph",
      text: "After your bill opens, press Download PDF on the bill itself for a clean one-page copy. Or use your browser: on a computer press Ctrl+P (Windows) or Cmd+P (Mac) and choose Save as PDF as the printer. On a phone in Chrome, tap the three-dot menu, then Share, then Print, and choose Save as PDF. In Safari, tap Share, then Print, then share the preview to save it as a PDF.",
    },
    {
      type: "heading",
      level: 2,
      text: `How to pay your ${p.name} bill`,
    },
    {
      type: "paragraph",
      text: "Pay the bill at any bank counter with the printed duplicate, or through JazzCash, Easypaisa or your bank’s mobile app using the 14-digit reference number. A duplicate bill is usually accepted for payment if it shows your reference number — confirm with your bank first if you are unsure. Keep the payment receipt until the next bill shows the payment; MyBillPak cannot confirm whether a bill has been paid, so check your receipt or call the electricity helpline 118.",
    },
    { type: "heading", level: 2, text: "Related bill checks and tools" },
    {
      type: "links",
      items: [
        ...siblingLinks,
        { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
        { label: "Pay your bill in installments", href: "/guides/electricity-bill-installment-plan/" },
        { label: "Check your bill by CNIC", href: "/guides/check-electricity-bill-by-cnic/" },
        { label: "Bijli ka bill check karne ka tarika (Urdu guide)", href: "/bijli-ka-bill-check-karne-ka-tariqa/" },
        ...(p.id === "lesco"
          ? [
              { label: "LESCO detection bill — extra units explained", href: "/guides/lesco-detection-bill/" },
              { label: "Apply for net metering with LESCO", href: "/guides/net-metering-apply-lesco/" },
            ]
          : []),
      ],
    },
    {
      type: "callout",
      tone: "info",
      text: `MyBillPak is an independent helper site. It is not affiliated with, authorised or endorsed by ${p.name}, PITC, NEPRA or any government body. All bills are issued by ${p.name} and checked here from its official portal.`,
    },
    {
      type: "cta",
      title: `Visit the official ${p.name} website`,
      text: "For new connections, complaints and the official duplicate-bill portal, go to the company's own site.",
      label: p.officialUrl.replace(/^https?:\/\//, ""),
      href: p.officialUrl,
    },
  ];
}

/* ------------------------------------------------------------------ */
/* Per-company FAQs — 6 each, different angles per company.            */
/* ------------------------------------------------------------------ */

const DISCO_FAQS: Record<string, Array<{ q: string; a: string }>> = {
  lesco: [
    {
      q: "Where is the 14-digit reference number on a LESCO bill?",
      a: "Look at the top-left summary box on any previous LESCO bill, labelled Reference No. Enter all 14 digits without spaces or the trailing R/U letter.",
    },
    {
      q: "Why does the checker ask for a security code?",
      a: "The official bill portal asks for the security code shown on its page before it releases a bill. MyBillPak shows you the portal's own code and you type it once here — no other website opens.",
    },
    {
      q: "How do I pay my LESCO bill after checking it?",
      a: "Your bill sheet shows your Reference Number, Consumer ID, and the Payable Within Due Date and After Due Date totals. A duplicate bill is usually accepted for payment if it shows your reference number \u2014 confirm with your bank first if you are unsure. You can download it as a PDF with the Download PDF button.",
    },
    {
      q: "How can I check whether my LESCO bill has been paid?",
      a: "MyBillPak cannot confirm whether a bill has been paid. To confirm payment, check your bank, JazzCash or Easypaisa receipt, or call the electricity helpline 118.",
    },
    {
      q: "How do I get free SMS alerts before my LESCO due date?",
      a: "MyBillPak does not send SMS alerts. 8118 is PITC's SMS short code: text your reference number to 8118 for bill information by SMS, or use it to lodge a complaint. To track due dates, save the bill in Saved Bills on this site.",
    },
    {
      q: "Who do I call if my LESCO bill has a wrong reading or never arrived?",
      a: "Call the electricity complaints helpline 118, or LESCO directly on 042-99204811.",
    },
  ],
  iesco: [
    {
      q: "How do I check my IESCO bill for a previous month, like August 2026?",
      a: "The checker shows the current bill for your reference number — the latest billing month the official portal returns. For an earlier month such as August 2026, use a past JazzCash, Easypaisa or bank payment receipt, which shows the reference number and the amount paid, or a saved copy of that month's bill. IESCO serves Islamabad, Rawalpindi, Attock, Chakwal and Jhelum.",
    },
    {
      q: "Where is the 14-digit reference number on an IESCO bill?",
      a: "Look at the top-left summary box on any previous IESCO bill, labelled Reference No. Enter 14 digits printed at top-left of your IESCO bill, without spaces or the trailing R/U letter.",
    },
    {
      q: "Which areas does IESCO cover?",
      a: "Islamabad Electric Supply Company serves Islamabad, Rawalpindi, Attock, Chakwal and Jhelum. If your bill is issued by IESCO, this page checks it.",
    },
    {
      q: "What happens if I pay my IESCO bill after the due date?",
      a: "Paying late adds a 10% surcharge. Your bill prints the Payable Within Due Date and After Due Date amounts side by side, so you can see the difference before you pay.",
    },
    {
      q: "I lost my IESCO bill — how do I find my reference number?",
      a: "Check a past JazzCash, Easypaisa or bank payment receipt — the reference number is on it. Or visit your local subdivision office with your CNIC and address, or call 118 and search by the mobile number or CNIC linked to the connection.",
    },
    {
      q: "How do I get free SMS alerts before my IESCO due date?",
      a: "MyBillPak does not send SMS alerts. 8118 is PITC's SMS short code: text your reference number to 8118 for bill information by SMS, or use it to lodge a complaint. To track due dates, save the bill in Saved Bills on this site.",
    },
    {
      q: "Who do I call about a wrong meter reading on my IESCO bill?",
      a: "Call the electricity complaints helpline 118, or IESCO directly on 051-9252933.",
    },
  ],
  mepco: [
    {
      q: "Where is the 14-digit reference number on a MEPCO bill?",
      a: "Look at the top-left summary box on any previous MEPCO bill, labelled Reference No. Enter the 14-digit Reference No without spaces or the trailing R/U letter.",
    },
    {
      q: "Which districts does MEPCO serve?",
      a: "Multan Electric Power Company serves Multan, Bahawalpur, DG Khan, Sahiwal and Vehari. If your bill is issued by MEPCO, this page checks it.",
    },
    {
      q: "Can I check my MEPCO bill without the paper bill?",
      a: "Yes, if you know the 14-digit reference number — it is printed on past JazzCash, Easypaisa or bank payment receipts. Saved bills also appear in Saved Bills. If you have no record of it, visit your subdivision office with your CNIC and address, or call 118.",
    },
    {
      q: "What is the security code the checker asks for?",
      a: "The official bill portal asks for the security code shown on its page before it releases a bill. MyBillPak shows you the portal's own code and you type it once here — no other website opens.",
    },
    {
      q: "Is the duplicate MEPCO bill from MyBillPak accepted for payment?",
      a: "A duplicate bill is usually accepted if it shows your reference number. The bill sheet shows your Reference Number, Consumer ID, and the Payable Within Due Date and After Due Date totals, and can be downloaded as a PDF with the Download PDF button. Confirm with your bank first if you are unsure.",
    },
    {
      q: "How do I get SMS alerts before my MEPCO due date?",
      a: "MyBillPak does not send SMS alerts. 8118 is PITC's SMS short code: text your reference number to 8118 for bill information by SMS, or use it to lodge a complaint. To track due dates, save the bill in Saved Bills on this site.",
    },
  ],
  fesco: [
    {
      q: "Where is the 14-digit reference number on a FESCO bill?",
      a: "Look at the top-left summary box on any previous FESCO bill, labelled Reference No. Enter the 14-digit Reference No without spaces or the trailing R/U letter.",
    },
    {
      q: "Which areas does FESCO cover?",
      a: "Faisalabad Electric Supply Company serves Faisalabad, Jhang, Sargodha, Mianwali and Toba Tek Singh. If your bill is issued by FESCO, this page checks it.",
    },
    {
      q: "Why is my FESCO bill different from last month with the same units?",
      a: "The Fuel Price Adjustment (FPA) changes every month with fuel costs, so two months with the same units can cost differently. Crossing a slab boundary also changes the rate on every unit, because unprotected billing charges all units at the rate of the slab the month's total falls into.",
    },
    {
      q: "How do I pay my FESCO bill after checking it?",
      a: "Your bill sheet shows your Reference Number, Consumer ID, and the Payable Within Due Date and After Due Date totals. A duplicate bill is usually accepted for payment if it shows your reference number \u2014 confirm with your bank first if you are unsure. You can download it as a PDF with the Download PDF button.",
    },
    {
      q: "My FESCO bill never arrived — what do I do?",
      a: "Check it here with your 14-digit reference number — the bill is fetched live from the official portal, so a missing paper bill does not stop you. If the bill never arrives for several months, call the electricity complaints helpline 118, or FESCO directly on 041-9220229.",
    },
    {
      q: "How do I check whether my FESCO bill is paid?",
      a: "MyBillPak cannot confirm whether a bill has been paid. To confirm payment, check your bank, JazzCash or Easypaisa receipt, or call the electricity helpline 118.",
    },
  ],
  gepco: [
    {
      q: "Where is the 14-digit reference number on a GEPCO bill?",
      a: "Look at the top-left summary box on any previous GEPCO bill, labelled Reference No. Enter the 14-digit Reference No without spaces or dashes.",
    },
    {
      q: "Which districts does GEPCO serve?",
      a: "Gujranwala Electric Power Company serves Gujranwala, Sialkot, Gujrat, Narowal and Mandi Bahauddin. If your bill is issued by GEPCO, this page checks it.",
    },
    {
      q: "Do I type the R or U letter after my GEPCO reference number?",
      a: "No. Enter the 14 digits only and leave off the trailing R or U letter printed after the number — the checker only needs the digits.",
    },
    {
      q: "How do I get free SMS alerts for my GEPCO bill?",
      a: "MyBillPak does not send SMS alerts. 8118 is PITC's SMS short code: text your reference number to 8118 for bill information by SMS, or use it to lodge a complaint. To track due dates, save the bill in Saved Bills on this site.",
    },
    {
      q: "What happens if I pay my GEPCO bill after the due date?",
      a: "Paying late adds a 10% surcharge. Your bill prints the Payable Within Due Date and After Due Date amounts side by side, so you can see the difference before you pay.",
    },
    {
      q: "Who do I call if my GEPCO bill has a wrong reading?",
      a: "Call the electricity complaints helpline 118, or GEPCO directly on 055-9200516.",
    },
  ],
  pesco: [
    {
      q: "Where is the 14-digit reference number on a PESCO bill?",
      a: "Look at the top-left summary box on any previous PESCO bill, labelled Reference No. Enter the 14-digit Reference No without spaces or the trailing R/U letter.",
    },
    {
      q: "Which areas does PESCO cover?",
      a: "Peshawar Electric Supply Company serves Peshawar, Mardan, Swat and Kohat. If your bill is issued by PESCO, this page checks it. Abbottabad and the rest of Hazara Division are served by HAZECO since 1 July 2025.",
    },
    {
      q: "How do I check my PESCO bill if I lost the paper bill?",
      a: "Your reference number is printed on past JazzCash, Easypaisa or bank payment receipts. Or visit your local subdivision office with your CNIC and address, or call 118 and search by the mobile number or CNIC linked to the connection.",
    },
    {
      q: "Is the duplicate PESCO bill from MyBillPak accepted at banks?",
      a: "A duplicate bill is usually accepted if it shows your reference number. The bill sheet shows your Reference Number, Consumer ID, and the Payable Within Due Date and After Due Date totals, and can be downloaded as a PDF with the Download PDF button. Confirm with your bank first if you are unsure.",
    },
    {
      q: "How do I check whether my PESCO bill has been paid?",
      a: "MyBillPak cannot confirm whether a bill has been paid. To confirm payment, check your bank, JazzCash or Easypaisa receipt, or call the electricity helpline 118.",
    },
    {
      q: "Who do I call for a PESCO billing complaint?",
      a: "Call the electricity complaints helpline 118, or PESCO directly on 091-9212010.",
    },
  ],
  hesco: [
    {
      q: "Where is the 14-digit reference number on a HESCO bill?",
      a: "Look at the top-left summary box on any previous HESCO bill, labelled Reference No. Enter the 14-digit Reference No without spaces or the trailing R/U letter.",
    },
    {
      q: "Which districts does HESCO serve?",
      a: "Hyderabad Electric Supply Company serves Hyderabad, Mirpurkhas, Nawabshah, Thatta and Badin. If your bill is issued by HESCO, this page checks it.",
    },
    {
      q: "Why does the checker ask for a security code?",
      a: "The official bill portal asks for the security code shown on its page before it releases a bill. MyBillPak shows you the portal's own code and you type it once here — no other website opens.",
    },
    {
      q: "How do I pay my HESCO bill after checking it?",
      a: "Your bill sheet shows your Reference Number, Consumer ID, and the Payable Within Due Date and After Due Date totals. A duplicate bill is usually accepted for payment if it shows your reference number \u2014 confirm with your bank first if you are unsure. You can download it as a PDF with the Download PDF button.",
    },
    {
      q: "How do I get SMS alerts before my HESCO due date?",
      a: "MyBillPak does not send SMS alerts. 8118 is PITC's SMS short code: text your reference number to 8118 for bill information by SMS, or use it to lodge a complaint. To track due dates, save the bill in Saved Bills on this site.",
    },
    {
      q: "What should I do if my HESCO bill shows arrears?",
      a: "Arrears are amounts unpaid from previous months, carried into this bill. Pay the full payable amount shown. If the arrears are wrong — for example a bill you already paid — call the electricity complaints helpline 118, or HESCO directly on 022-9260161, with your payment receipt ready.",
    },
  ],
  hazeco: [
    {
      q: "Where is the 14-digit reference number on a HAZECO bill?",
      a: "Look at the top-left summary box on any previous HAZECO bill, labelled Reference No. Enter the 14-digit HAZECO Reference No without spaces or the trailing R/U letter.",
    },
    {
      q: "Which areas does HAZECO cover?",
      a: "Hazara Electric Supply Company serves Abbottabad, Mansehra, Haripur, Battagram and Kohistan. If your bill is issued by HAZECO, this page checks it.",
    },
    {
      q: "My old bill says PESCO — can I still check it here?",
      a: "Check the bill on the page of the company that issued it. If the bill header says HAZECO, use this page. If it still says PESCO, use the PESCO bill page instead — the reference number works on the issuing company's page.",
    },
    {
      q: "How do I get free SMS alerts for my HAZECO bill?",
      a: "MyBillPak does not send SMS alerts. 8118 is PITC's SMS short code: text your reference number to 8118 for bill information by SMS, or use it to lodge a complaint. To track due dates, save the bill in Saved Bills on this site.",
    },
    {
      q: "What happens if I pay my HAZECO bill late?",
      a: "Paying late adds a 10% surcharge. Your bill prints the Payable Within Due Date and After Due Date amounts side by side, so you can see the difference before you pay.",
    },
    {
      q: "Who do I call about a wrong reading on my HAZECO bill?",
      a: "Call the electricity complaints helpline 118, or HAZECO directly on 0992-9310124.",
    },
  ],
  sepco: [
    {
      q: "Where is the 14-digit reference number on a SEPCO bill?",
      a: "Look at the top-left summary box on any previous SEPCO bill, labelled Reference No. Enter the 14-digit Reference No without spaces or the trailing R/U letter.",
    },
    {
      q: "Which districts does SEPCO serve?",
      a: "Sukkur Electric Power Company serves Sukkur, Larkana, Shikarpur, Jacobabad and Dadu. If your bill is issued by SEPCO, this page checks it.",
    },
    {
      q: "How do I check my SEPCO bill without the paper bill?",
      a: "Your reference number is printed on past JazzCash, Easypaisa or bank payment receipts. Or visit your local subdivision office with your CNIC and address, or call 118 and search by the mobile number or CNIC linked to the connection.",
    },
    {
      q: "Why does the checker ask for a security code?",
      a: "The official bill portal asks for the security code shown on its page before it releases a bill. MyBillPak shows you the portal's own code and you type it once here — no other website opens.",
    },
    {
      q: "How do I check whether my SEPCO bill has been paid?",
      a: "MyBillPak cannot confirm whether a bill has been paid. To confirm payment, check your bank, JazzCash or Easypaisa receipt, or call the electricity helpline 118.",
    },
    {
      q: "Who do I call if my SEPCO bill never arrived?",
      a: "Call the electricity complaints helpline 118, or SEPCO directly on 071-9310801. You can still check the bill here with your 14-digit reference number while you wait.",
    },
  ],
  qesco: [
    {
      q: "How do I check my Quetta electricity bill online?",
      a: "Open the QESCO bill page and enter the 14-digit reference number from the top-left box of any previous QESCO bill, then type the security code shown. Your real bill — amount, due date and units — appears from the official PITC portal, with a Download PDF button. QESCO serves Quetta, Gwadar, Turbat, Khuzdar and Sibi.",
    },
    {
      q: "Where is the 14-digit reference number on a QESCO bill?",
      a: "Look at the top-left summary box on any previous QESCO bill, labelled Reference No. Enter the 14-digit Reference No without spaces or the trailing R/U letter.",
    },
    {
      q: "Which areas does QESCO cover?",
      a: "Quetta Electric Supply Company serves Quetta, Gwadar, Turbat, Khuzdar and Sibi. If your bill is issued by QESCO, this page checks it.",
    },
    {
      q: "How do I pay my QESCO bill after checking it?",
      a: "Your bill sheet shows your Reference Number, Consumer ID, and the Payable Within Due Date and After Due Date totals. A duplicate bill is usually accepted for payment if it shows your reference number \u2014 confirm with your bank first if you are unsure. You can download it as a PDF with the Download PDF button.",
    },
    {
      q: "How do I get SMS alerts before my QESCO due date?",
      a: "MyBillPak does not send SMS alerts. 8118 is PITC's SMS short code: text your reference number to 8118 for bill information by SMS, or use it to lodge a complaint. To track due dates, save the bill in Saved Bills on this site.",
    },
    {
      q: "What is the security code the checker asks for?",
      a: "The official bill portal asks for the security code shown on its page before it releases a bill. MyBillPak shows you the portal's own code and you type it once here — no other website opens.",
    },
    {
      q: "Who do I call if my QESCO bill has a wrong reading?",
      a: "Call the electricity complaints helpline 118, or QESCO directly on 081-9202211.",
    },
  ],
  tesco: [
    {
      q: "Where is the 14-digit reference number on a TESCO bill?",
      a: "Look at the top-left summary box on any previous TESCO bill, labelled Reference No. Enter the 14-digit Reference No without spaces or the trailing R/U letter.",
    },
    {
      q: "Which areas does TESCO cover?",
      a: "Tribal Areas Electric Supply Company serves Khyber, Bajaur, Kurram, Mohmand and Waziristan. If your bill is issued by TESCO, this page checks it.",
    },
    {
      q: "I lost my TESCO bill — how do I find my reference number?",
      a: "Check a past JazzCash, Easypaisa or bank payment receipt — the reference number is on it. Or visit your local subdivision office with your CNIC and address, or call 118 and search by the mobile number or CNIC linked to the connection.",
    },
    {
      q: "Is the duplicate TESCO bill from MyBillPak accepted for payment?",
      a: "A duplicate bill is usually accepted if it shows your reference number. The bill sheet shows your Reference Number, Consumer ID, and the Payable Within Due Date and After Due Date totals, and can be downloaded as a PDF with the Download PDF button. Confirm with your bank first if you are unsure.",
    },
    {
      q: "What happens if I pay my TESCO bill after the due date?",
      a: "Paying late adds a 10% surcharge. Your bill prints the Payable Within Due Date and After Due Date amounts side by side, so you can see the difference before you pay.",
    },
    {
      q: "Who do I call about a TESCO billing problem?",
      a: "Call the electricity complaints helpline 118, or TESCO directly on 091-9217065.",
    },
  ],
};

/* Per-company SEO overrides (GSC query wording the generated
 * title/description cannot carry). Title/description fall back to the
 * generated values when a field is absent here. */
const DISCO_SEO_OVERRIDES: Record<
  string,
  { title?: string; description?: string; heading?: string }
> = {
  qesco: {
    title: "Quetta Electricity Bill Check Online 2026 | MyBillPak",
    heading: "Quetta Electricity Bill (QESCO) — Check Duplicate Bill Online",
    description:
      "Check your Quetta electricity bill online — QESCO duplicate bill with the 14-digit reference no. Quetta and nearby areas, free, no sign-up.",
  },
  iesco: {
    description:
      "Check your IESCO bill online — 14-digit reference no. Islamabad, Rawalpindi and nearby areas, free, no sign-up; your real bill from the official portal.",
  },
};

function buildDiscoRecord(p: ProviderInfo): RouteRecord {
  const faqs = DISCO_FAQS[p.id];
  // First city of the verified service region, for the meta description.
  const area = p.region.split(",")[0];
  if (!faqs || faqs.length < 6) {
    throw new Error(`disco.ts: missing FAQs for ${p.id}`);
  }
  const override = DISCO_SEO_OVERRIDES[p.id] ?? {};
  const title =
    override.title ?? `${p.name} Bill Check Online 2026 | MyBillPak`;
  const description =
    override.description ??
    `Check your ${p.name} duplicate bill online — 14-digit reference no. ${area} and nearby areas, free, no sign-up; your real bill from the official portal.`;
  return {
    path: `/${p.id}-bill/`,
    title,
    description,
    heading: override.heading,
    canonical: `${SITE_URL}/${p.id}-bill/`,
    ogTitle: title,
    ogDescription: description,
    jsonLd: discoJsonLd(p, faqs),
    kind: "disco",
    component: (props) =>
      createElement(DiscoPage, { providerId: p.id, ...props }),
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Electricity Bills", href: ELECTRICITY_HUB },
      { label: `${p.name} Bill` },
    ],
    siblings: discoSiblings(p.id),
    content: discoContent(p),
    faq: faqs,
    lookup: "working",
    /** The Urdu bill guide below needs the Nastaliq fallback font. */
    usesUrdu: true,
  };
}

export const routes: RouteRecord[] = PROVIDERS.filter((p) =>
  [
    "lesco",
    "iesco",
    "mepco",
    "fesco",
    "gepco",
    "pesco",
    "hazeco",
    "hesco",
    "sepco",
    "qesco",
    "tesco",
  ].includes(p.id),
).map(buildDiscoRecord);
