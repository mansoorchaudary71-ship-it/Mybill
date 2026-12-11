/**
 * The four /tools/ routes. All kind 'tool', all lookup 'informational'
 * — none of them performs a bill lookup or fetches a bill; the meter
 * tracker and bill calculator estimate from typed-in figures, and the
 * net metering calculator nets typed-in import/export units.
 *
 * Each record's `faq` is rendered on the page by the tool component
 * itself — App renders a route component directly and does not render
 * record content/faq for component routes. The FAQs are NOT in the
 * JSON-LD: ToolShell's ToolFaq renders an answer only when its item is
 * open, so only the first answer is in the served HTML and a FAQPage
 * block would claim answers the page does not show. If ToolShell ever
 * renders answers collapsed-in-DOM like FaqAccordion does, the FAQPage
 * block can come back (the FAQ arrays live in the component files and
 * are imported here).
 */

import type { ContentBlock, RouteRecord } from "../../router/routes";
import { SITE_URL } from "../../router/router";
import { MeterTrackerTool, METER_TRACKER_FAQS } from "../../components/tools/MeterTrackerTool";
import { BillCalculatorTool, BILL_CALCULATOR_FAQS } from "../../components/tools/BillCalculatorTool";
import { NetMeteringTool, NET_METERING_FAQS } from "../../components/tools/NetMeteringTool";
import { PeakHoursTool, PEAK_HOURS_TOOL_FAQS } from "../../components/tools/PeakHoursTool";

const TOOL_SIBLINGS = [
  { label: "Meter Reading Tracker", href: "/tools/meter-reading-tracker/" },
  { label: "Bill Calculator", href: "/tools/electricity-bill-calculator/" },
  { label: "Net Metering Calculator", href: "/tools/net-metering-calculator/" },
  { label: "Peak Hours", href: "/tools/peak-hours/" },
];

function toolJsonLd(path: string, name: string) {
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
  ];
}

/**
 * Visible breadcrumb trail for the tool pages. It has no "Tools"
 * crumb: there is no /tools/ landing page, so a middle crumb would
 * be an unlinked plain-text item with no URL — and the schema
 * BreadcrumbList above (Home / tool) must match the visible trail.
 */
function toolBreadcrumbs(label: string) {
  return [{ label: "Home", href: "/" }, { label }];
}

/**
 * In-content guide sections for each tool page (photo + topical prose),
 * carried on the record as `content`. NOTE for the components worker:
 * App currently renders only the tool component, so these blocks appear
 * once ToolShell/App renders record.content below the tool — the same
 * pattern DiscoPage and the hub pages already use.
 */
const BILL_CALCULATOR_CONTENT: ContentBlock[] = [
  { type: "heading", level: 2, text: "How the electricity bill calculator works" },
  {
    type: "paragraph",
    text: "The calculator builds your bill line by line from the NEPRA uniform tariff (S.R.O. 279(I)/2026). Enter units, consumer type and sanctioned load in kW, and it works out the energy charge, fixed charge per kW, Fuel Price Adjustment (FPA), Quarterly Tariff Adjustment (QTA), FC surcharge and 18% GST. Lifeline homes up to 100 units pay energy only. No TV fee is added: it was removed in July 2025.",
  },
  {
    type: "image",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Desktop_with_laptop_and_calculator_%28Unsplash%29.jpg/960px-Desktop_with_laptop_and_calculator_%28Unsplash%29.jpg",
    variant: "card",
    alt: "A laptop and calculator on a desk, ready to work out a bill",
    caption: "Work out the lines of your bill before it arrives. Photo: Unsplash, CC0, via Wikimedia Commons.",
    width: 900,
    height: 675,
  },
  { type: "heading", level: 2, text: "Protected, unprotected and the 200-unit line" },
  {
    type: "paragraph",
    text: "A protected home used 200 units or fewer in each of the previous six months, and gets one previous slab's benefit: first 100 units at the lower protected rate, the rest at the next. Cross 200 and that month is unprotected, every unit at the slab rate for the total — why 201 units can cost far more than 199.",
  },
  { type: "heading", level: 2, text: "Worked example: 100 protected units" },
  {
    type: "paragraph",
    text: "Example: a protected home using 100 units at 1 kW sanctioned load pays energy at the protected rate, the fixed charge for 1 kW, FPA and QTA per unit, the protected FC surcharge of Rs 0.43 per unit, and 18% GST on those lines — about Rs 1,871 on current adjustment rates. FPA changes monthly and QTA quarterly, so copy both from your own bill. The result is an estimate, never the bill itself.",
  },
  {
    type: "links",
    items: [
      { label: "Protected vs unprotected slabs \u2014 the full guide", href: "/guides/protected-vs-unprotected-electricity-slabs/" },
      { label: "Electricity bill taxes, FCA and QTA explained", href: "/guides/electricity-bill-taxes-fca-qta-explained/" },
      { label: "Meter Reading Tracker", href: "/tools/meter-reading-tracker/" },
      { label: "Electricity bills in Pakistan", href: "/electricity-bills/" },
    ],
  },
];

const NET_METERING_CONTENT: ContentBlock[] = [
  { type: "heading", level: 2, text: "How the net metering calculator works" },
  {
    type: "paragraph",
    text: "Solar makes two flows: units imported from the grid, and units exported when panels generate more than the house uses. Imports are billed on the full tariff — slab rate, fixed charge, FPA, QTA and GST — as if you had no solar. Exports earn a credit of exported units × export rate. Payable is the import bill minus that credit; surplus carries forward.",
  },
  {
    type: "image",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Rooftop_solar_panels_in_Caldicot_-_geograph.org.uk_-_6388281.jpg/960px-Rooftop_solar_panels_in_Caldicot_-_geograph.org.uk_-_6388281.jpg",
    variant: "wide",
    alt: "Rooftop solar panels on a house in Caldicot, Wales",
    caption: "Rooftop solar panels in Caldicot, Wales: units you export are credited against the units you import. Photo: Jaggery, CC BY-SA 2.0, via Wikimedia Commons.",
    width: 900,
    height: 595,
  },
  { type: "heading", level: 2, text: "Net billing for new connections, old terms for existing agreements" },
  {
    type: "paragraph",
    text: "Since 9 February 2026, new connections are on net billing under NEPRA's (Prosumer) Regulations, 2026: exports credited at the national average energy purchase price, Rs 8.13 per unit for April–June 2026, no one-for-one swap. Older agreements keep old net metering terms until expiry, at Rs 25.32 per unit that quarter. Both rates are editable — NEPRA revises them by notification.",
  },
  { type: "heading", level: 2, text: "Worked example: 300 imported, 200 exported" },
  {
    type: "paragraph",
    text: "Example: importing 300 units and exporting 200 on net billing earns a credit of 200 × Rs 8.13 = Rs 1,626, while all 300 imported units pay the unprotected slab rate plus fixed charge, FPA, QTA, FC surcharge and GST. That gap is net billing's economics: a unit used yourself saves the full tariff; an exported unit earns only the purchase price. The guide below explains the import/export meter readings.",
  },
  {
    type: "links",
    items: [
      { label: "Solar import and export readings explained", href: "/guides/net-metering-solar-import-export-readings/" },
      { label: "Apply for net metering with LESCO", href: "/guides/net-metering-apply-lesco/" },
      { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
      { label: "Electricity bills in Pakistan", href: "/electricity-bills/" },
    ],
  },
];

const METER_TRACKER_CONTENT: ContentBlock[] = [
  { type: "heading", level: 2, text: "How the meter reading tracker works" },
  {
    type: "paragraph",
    text: "Note the reading when your billing month starts (the reading date on your last bill), then add readings as you pass the meter. The tracker divides units used by days elapsed for a daily pace, stretches it to month-end, and prices the projection on the bill calculator's tariff lines. Readings stay in your browser, no sign-up.",
  },
  {
    type: "image",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/India_-_Kolkata_electricity_meters_-_3832.jpg/960px-India_-_Kolkata_electricity_meters_-_3832.jpg",
    variant: "card",
    alt: "Electricity meters and wiring on a building in Kolkata, India",
    caption: "Electricity meters in Kolkata, India \u2014 your meter is the source of every figure on the bill, so read it weekly. Photo: Jorge Royan, CC BY-SA 3.0, via Wikimedia Commons.",
    width: 900,
    height: 598,
  },
  { type: "heading", level: 2, text: "Why the pace matters: the protected limit" },
  {
    type: "paragraph",
    text: "Watch 200 units: a protected home (200 or fewer in each of the previous six months) pays far lower rates, but one month over 200 is billed unprotected on every unit. Sixty units in 10 days is 6 a day — near 180 in a 30-day month, safely protected with little room for a hot final week. Catching the pace early is what saves the bill.",
  },
  {
    type: "links",
    items: [
      { label: "Protected vs unprotected slabs \u2014 the full guide", href: "/guides/protected-vs-unprotected-electricity-slabs/" },
      { label: "How to reduce your electricity bill", href: "/guides/how-to-reduce-electricity-bill/" },
      { label: "Electricity Bill Calculator", href: "/tools/electricity-bill-calculator/" },
      { label: "Peak & Off-Peak Hours", href: "/tools/peak-hours/" },
    ],
  },
];

const PEAK_HOURS_CONTENT: ContentBlock[] = [
  { type: "heading", level: 2, text: "Reading the peak-hours timetable" },
  {
    type: "paragraph",
    text: "Peak hours are the expensive evening window when demand on the grid is highest, and time-of-use connections pay a higher rate for units used inside it. The timetable above follows the seasonal pattern: the window moves with the time of year, so the hours that cost most in summer are not the same as in winter. Even on a normal domestic connection, shifting the washing machine, the water pump and the iron out of the evening peak is the simplest saving there is — the units still get used, just at the cheaper end of the day. Pair this page with the meter reading tracker to see whether the shift actually moved your monthly total.",
  },
  {
    type: "image",
    src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Electricity_pylons%2C_sunset_03.jpg/960px-Electricity_pylons%2C_sunset_03.jpg",
    variant: "wide",
    alt: "Electricity pylons silhouetted against a sunset sky",
    caption: "Peak hours are the expensive evening hours \u2014 shift heavy loads out of them. Photo: Novoklimov, CC BY 4.0, via Wikimedia Commons.",
    width: 900,
    height: 675,
  },
  {
    type: "links",
    items: [
      { label: "WAPDA peak hours schedule \u2014 the full guide", href: "/guides/wapda-peak-hours-schedule/" },
      { label: "Meter Reading Tracker", href: "/tools/meter-reading-tracker/" },
      { label: "How to reduce your electricity bill", href: "/guides/how-to-reduce-electricity-bill/" },
    ],
  },
];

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
    jsonLd: toolJsonLd("/tools/meter-reading-tracker/", "Meter Reading Tracker"),
    kind: "tool",
    component: MeterTrackerTool,
    breadcrumbs: toolBreadcrumbs("Meter Reading Tracker"),
    siblings: TOOL_SIBLINGS,
    faq: METER_TRACKER_FAQS,
    content: METER_TRACKER_CONTENT,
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
    jsonLd: toolJsonLd("/tools/electricity-bill-calculator/", "Electricity Bill Calculator"),
    kind: "tool",
    component: BillCalculatorTool,
    breadcrumbs: toolBreadcrumbs("Electricity Bill Calculator"),
    siblings: TOOL_SIBLINGS,
    faq: BILL_CALCULATOR_FAQS,
    content: BILL_CALCULATOR_CONTENT,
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
    jsonLd: toolJsonLd("/tools/net-metering-calculator/", "Net Metering Calculator"),
    kind: "tool",
    component: NetMeteringTool,
    breadcrumbs: toolBreadcrumbs("Net Metering Calculator"),
    siblings: TOOL_SIBLINGS,
    siblingHeading: "More tools — Net Metering Calculator",
    faq: NET_METERING_FAQS,
    content: NET_METERING_CONTENT,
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
    jsonLd: toolJsonLd("/tools/peak-hours/", "Peak Hours"),
    kind: "tool",
    component: PeakHoursTool,
    breadcrumbs: toolBreadcrumbs("Peak Hours"),
    siblings: TOOL_SIBLINGS,
    faq: PEAK_HOURS_TOOL_FAQS,
    content: PEAK_HOURS_CONTENT,
    lookup: "informational",
  },
];
