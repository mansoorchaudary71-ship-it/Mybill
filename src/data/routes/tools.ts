/**
 * The five /tools/ routes (Wave 2D + Peak Hours tool). All kind 'tool', all lookup
 * 'informational' — none of them performs a bill lookup or fetches a
 * bill; the meter tracker and bill calculator estimate from typed-in
 * figures, the payment status tool is a manual calculator, and the
 * net metering calculator nets typed-in import/export units.
 *
 * Each record's `faq` feeds the FAQPage JSON-LD (via useSeo) and is
 * rendered on the page by the tool component itself — App renders a
 * route component directly and does not render record content/faq for
 * component routes, so the two lists must stay in sync (the FAQ arrays
 * live in the component files and are imported here).
 */

import type { RouteRecord } from "../../router/routes";
import { SITE_URL } from "../../router/router";
import { MeterTrackerTool, METER_TRACKER_FAQS } from "../../components/tools/MeterTrackerTool";
import { BillCalculatorTool, BILL_CALCULATOR_FAQS } from "../../components/tools/BillCalculatorTool";
import { PaymentStatusTool, PAYMENT_STATUS_FAQS } from "../../components/tools/PaymentStatusTool";
import { NetMeteringTool, NET_METERING_FAQS } from "../../components/tools/NetMeteringTool";
import { PeakHoursTool, PEAK_HOURS_TOOL_FAQS } from "../../components/tools/PeakHoursTool";

const TOOL_SIBLINGS = [
  { label: "Meter Reading Tracker", href: "/tools/meter-reading-tracker/" },
  { label: "Bill Calculator", href: "/tools/electricity-bill-calculator/" },
  { label: "Payment Status", href: "/tools/bill-payment-status/" },
  { label: "Net Metering Calculator", href: "/tools/net-metering-calculator/" },
  { label: "Peak Hours", href: "/tools/peak-hours/" },
];

function toolJsonLd(path: string, name: string, faqs: Array<{ q: string; a: string }>) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: `${name} — MyBillPak`,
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
  ];
}

function toolBreadcrumbs(label: string) {
  return [
    { label: "Home", href: "/" },
    { label: "Tools" },
    { label },
  ];
}

export const routes: RouteRecord[] = [
  {
    path: "/tools/meter-reading-tracker/",
    title: "Meter Reading Tracker & Bill Predictor 2026 | MyBillPak",
    description:
      "Track your meter readings and forecast your month-end units and bill before you cross the 200-unit protected limit. Free — readings stay on your device.",
    canonical: `${SITE_URL}/tools/meter-reading-tracker/`,
    ogTitle: "Meter Reading Tracker & Bill Predictor 2026 | MyBillPak",
    ogDescription:
      "Track your meter readings and forecast your month-end units and bill before you cross the 200-unit protected limit. Free — readings stay on your device.",
    jsonLd: toolJsonLd(
      "/tools/meter-reading-tracker/",
      "Meter Reading Tracker",
      METER_TRACKER_FAQS,
    ),
    kind: "tool",
    component: MeterTrackerTool,
    breadcrumbs: toolBreadcrumbs("Meter Reading Tracker"),
    siblings: TOOL_SIBLINGS,
    faq: METER_TRACKER_FAQS,
    lookup: "informational",
  },
  {
    path: "/tools/electricity-bill-calculator/",
    title: "Electricity Bill Calculator 2026 | MyBillPak",
    description:
      "Estimate your Pakistani electricity bill from units, consumer type and sanctioned load — energy, fixed charge, FPA, QTA and taxes, line by line, for 2026.",
    canonical: `${SITE_URL}/tools/electricity-bill-calculator/`,
    ogTitle: "Electricity Bill Calculator 2026 | MyBillPak",
    ogDescription:
      "Estimate your Pakistani electricity bill from units, consumer type and sanctioned load — energy, fixed charge, FPA, QTA and taxes, line by line, for 2026.",
    jsonLd: toolJsonLd(
      "/tools/electricity-bill-calculator/",
      "Electricity Bill Calculator",
      BILL_CALCULATOR_FAQS,
    ),
    kind: "tool",
    component: BillCalculatorTool,
    breadcrumbs: toolBreadcrumbs("Electricity Bill Calculator"),
    siblings: TOOL_SIBLINGS,
    faq: BILL_CALCULATOR_FAQS,
    lookup: "informational",
  },
  {
    path: "/tools/bill-payment-status/",
    title: "Bill Payment Status 2026 — Due Date | MyBillPak",
    description:
      "Work out a bill's payment status from its details: days left before the due date and the late surcharge after it. Manual — it does not fetch your bill.",
    canonical: `${SITE_URL}/tools/bill-payment-status/`,
    ogTitle: "Bill Payment Status 2026 — Due Date | MyBillPak",
    ogDescription:
      "Work out a bill's payment status from its details: days left before the due date and the late surcharge after it. Manual — it does not fetch your bill.",
    jsonLd: toolJsonLd(
      "/tools/bill-payment-status/",
      "Bill Payment Status",
      PAYMENT_STATUS_FAQS,
    ),
    kind: "tool",
    component: PaymentStatusTool,
    breadcrumbs: toolBreadcrumbs("Bill Payment Status"),
    siblings: TOOL_SIBLINGS,
    faq: PAYMENT_STATUS_FAQS,
    lookup: "informational",
  },
  {
    path: "/tools/net-metering-calculator/",
    title: "Net Metering Calculator 2026 | MyBillPak",
    description:
      "Work out a month of rooftop solar in 2026: import and export units, the export credit and the payable balance — under net billing or old net metering.",
    canonical: `${SITE_URL}/tools/net-metering-calculator/`,
    ogTitle: "Net Metering Calculator 2026 | MyBillPak",
    ogDescription:
      "Work out a month of rooftop solar in 2026: import and export units, the export credit and the payable balance — under net billing or old net metering.",
    jsonLd: toolJsonLd(
      "/tools/net-metering-calculator/",
      "Net Metering Calculator",
      NET_METERING_FAQS,
    ),
    kind: "tool",
    component: NetMeteringTool,
    breadcrumbs: toolBreadcrumbs("Net Metering Calculator"),
    siblings: TOOL_SIBLINGS,
    siblingHeading: "More tools — Net Metering Calculator",
    faq: NET_METERING_FAQS,
    lookup: "informational",
  },
  {
    path: "/tools/peak-hours/",
    title: "Peak & Off-Peak Hours 2026 | MyBillPak",
    description:
      "Live peak-hours status and the seasonal time-of-use timetable for all DISCOs and K-Electric in 2026, plus energy-saving tips for the expensive hours.",
    canonical: `${SITE_URL}/tools/peak-hours/`,
    ogTitle: "Peak & Off-Peak Hours 2026 | MyBillPak",
    ogDescription:
      "Live peak-hours status and the seasonal time-of-use timetable for all DISCOs and K-Electric in 2026, plus energy-saving tips for the expensive hours.",
    jsonLd: toolJsonLd(
      "/tools/peak-hours/",
      "Peak Hours",
      PEAK_HOURS_TOOL_FAQS,
    ),
    kind: "tool",
    component: PeakHoursTool,
    breadcrumbs: toolBreadcrumbs("Peak Hours"),
    siblings: TOOL_SIBLINGS,
    faq: PEAK_HOURS_TOOL_FAQS,
    lookup: "informational",
  },
];
