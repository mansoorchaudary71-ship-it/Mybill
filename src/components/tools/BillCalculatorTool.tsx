/**
 * Electricity Bill Calculator — standalone route for the estimator.
 * The estimator itself lives in EstimatorPanel, shared with the home
 * page so the two can never drift apart.
 */

import {
  GuideLink,
  ManualNotice,
  ToolFaq,
  ToolHead,
} from "./ToolShell";
import { EstimatorPanel } from "./EstimatorPanel";

export const BILL_CALCULATOR_FAQS = [
  {
    q: "Is this the exact amount on my bill?",
    a: "No — it is an estimate on the current NEPRA tariff. Your official bill is the amount to pay. Arrears, late surcharge and instalments are not included, and the fuel and quarterly adjustments change every month or quarter.",
  },
  {
    q: "What is the difference between protected and unprotected?",
    a: "Protected homes used 200 units or less in each of the last 6 months and pay lower per-unit rates. Above 200 units in a month, that month is billed as unprotected — and every unit is re-priced at the unprotected slab rate.",
  },
  {
    q: "What is lifeline?",
    a: "Lifeline is for homes using 100 units or less, month after month: 3.95/unit up to 50 units and 7.74/unit for 51–100, with no fixed charge, no GST and no fuel or quarterly adjustment. The minimum bill is Rs 75.",
  },
  {
    q: "Can I estimate from my meter readings instead of units?",
    a: "Yes — choose “From meter readings”, type your previous and current readings, and the units are worked out for you. The total updates live, the same as typing units directly.",
  },
  {
    q: "What does the slab bar show?",
    a: "Where your month falls on the tariff slabs. Green is the protected side (200 units or less); amber and red are the unprotected slabs. The dashed line at 200 units is the cliff — crossing it re-prices every unit, and the note under the bar prices that jump for your exact figures.",
  },
  {
    q: "Why can I change the FPA and QTA figures?",
    a: "The fuel adjustment changes every month and the quarterly adjustment every quarter. They are pre-filled with the November 2026 figures (FPA Rs 2.3673, QTA Rs 0.5194 per unit) under Fine-tune — if your bill shows different figures, type them in for an exact match.",
  },
  {
    q: "Why is electricity duty 0% by default?",
    a: "The duty was removed from most Punjab bills in July 2025. Add 1.5% only if your own bill still shows a duty line.",
  },
  {
    q: "When does the 7.5% income tax apply?",
    a: "Only when the bill reaches Rs 25,000 and the consumer is not on the FBR Active Taxpayers List. Tick the filer box if you are a filer and it is left out.",
  },
  {
    q: "Can I estimate a 1600-unit electricity bill?",
    a: "Yes — type any unit count, including 1600, and the calculator works it out from the February 2026 NEPRA tariff: the unprotected slab rate for the month's total, the fixed charge for your sanctioned load, FPA, QTA, FC surcharge and 18% GST. At 1600 units every unit is priced at the top unprotected slab rate, so check the slab bar to see where the month falls.",
  },
];

export function BillCalculatorTool() {
  return (
    <div className="space-y-8">
      <ToolHead
        eyebrow="Estimate"
        title={
          <>
            Electricity Bill &amp;{" "}
            <span className="text-oneui-text">Slab Calculator</span>
          </>
        }
        intro="Type your units — or two meter readings — and see what the month's electricity bill should cost: energy, fixed charge, adjustments and taxes, line by line, on the current NEPRA tariff. The calculator total updates as you type."
      />

      <div className="bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-6 sm:p-8">
        <EstimatorPanel idPrefix="calc" />
      </div>

      <ManualNotice text="This calculator estimates a bill from the units and rates you type in. It does not fetch your bill from any company — for the real amount, check your bill with your 14-digit reference number." />
      <GuideLink
        href="/guides/electricity-bill-taxes-fca-qta-explained/"
        title="Electricity bill taxes, FCA and QTA — explained"
        text="What each line on your bill means: fuel adjustment, quarterly adjustment, FC surcharge, GST and the taxes that only some homes pay."
      />
      <ToolFaq
        items={BILL_CALCULATOR_FAQS}
        heading="Frequently asked questions about the electricity bill calculator"
      />
    </div>
  );
}
