/**
 * Home-page FAQs — the 3 questions shown in the home page's FAQs section
 * (HomeView) and in the Help Center tab (GuidesView).
 *
 * Lives in its own data module (not inside GuidesView.tsx) so the Help
 * Center tab component can be lazy-loaded: HomeView needs these FAQs on
 * the home page's initial render, but the GuidesView component itself only
 * renders when the visitor opens the Help tab.
 *
 * Answers stay verbatim — HomeView and GuidesView both render them as-is.
 */
export const FAQS = [
  {
    q: "How do I find my 14-digit WAPDA / DISCO reference number?",
    a: "Look at the top-left summary box on any previous IESCO, LESCO, MEPCO, FESCO, GEPCO, PESCO, HESCO, HAZECO, SEPCO, QESCO, or TESCO bill. Enter all 14 digits without spaces or the trailing R/U letter.",
  },
  {
    q: "Are duplicate bills printed from MyBillPak accepted at banks and JazzCash/Easypaisa?",
    a: "Usually, yes — a duplicate bill is accepted if it shows your reference number. Every duplicate bill sheet displays your Reference Number, Consumer ID, Payable Within Due Date, and After Due Date totals, and can be downloaded as a PDF via the Download PDF button. Confirm with your bank first if you are unsure.",
  },
  {
    q: "How do I get free SMS alerts before my due date?",
    a: "MyBillPak does not send SMS alerts. 8118 is PITC's SMS short code: text your reference number to 8118 for bill information by SMS, or use it to lodge a complaint. To track due dates, save the bill in Saved Bills on this site.",
  },
];
