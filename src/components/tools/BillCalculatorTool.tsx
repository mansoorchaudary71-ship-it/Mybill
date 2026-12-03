/**
 * Electricity Bill Calculator — standalone route for the estimator.
 * Same logic as the home page (calculateElectricityEstimate, the single
 * tariff source of truth); the total updates live as you type.
 */

import { useMemo, useState } from "react";
import { formatPKR } from "../../utils/providers";
import {
  calculateElectricityEstimate,
  CURRENT_FPA_RATE,
  CURRENT_QTA_RATE,
  TARIFF_SOURCE,
  type ConsumerType,
} from "../../utils/calculator";
import {
  GuideLink,
  ManualNotice,
  ToolFaq,
  ToolHead,
  inputClass,
  labelClass,
} from "./ToolShell";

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
    q: "Why can I change the FPA and QTA figures?",
    a: "The fuel adjustment changes every month and the quarterly adjustment every quarter. They are pre-filled with the November 2026 figures (FPA Rs 2.3673, QTA Rs 0.5194 per unit) — if your bill shows different figures, type them in for an exact match.",
  },
  {
    q: "Why is electricity duty 0% by default?",
    a: "The duty was removed from most Punjab bills in July 2025. Add 1.5% only if your own bill still shows a duty line.",
  },
  {
    q: "When does the 7.5% income tax apply?",
    a: "Only when the bill reaches Rs 25,000 and the consumer is not on the FBR Active Taxpayers List. Tick the filer box if you are a filer and it is left out.",
  },
];

export function BillCalculatorTool() {
  const [estUnits, setEstUnits] = useState("300");
  const [estType, setEstType] = useState<ConsumerType>("unprotected");
  const [estLoad, setEstLoad] = useState("1");
  const [estFpa, setEstFpa] = useState(String(CURRENT_FPA_RATE));
  const [estQta, setEstQta] = useState(String(CURRENT_QTA_RATE));
  const [estDutyPct, setEstDutyPct] = useState("0");
  const [estFiler, setEstFiler] = useState(false);

  const estimate = useMemo(
    () =>
      calculateElectricityEstimate({
        units: Number(estUnits) || 0,
        consumerType: estType,
        sanctionedLoadKw: Math.max(0, Number(estLoad) || 0),
        fpaRatePerUnit: Math.max(0, Number(estFpa) || 0),
        qtaRatePerUnit: Math.max(0, Number(estQta) || 0),
        electricityDutyRate: Math.max(0, Number(estDutyPct) || 0) / 100,
        isFiler: estFiler,
      }),
    [estUnits, estType, estLoad, estFpa, estQta, estDutyPct, estFiler],
  );

  const handleReset = () => {
    setEstUnits("300");
    setEstType("unprotected");
    setEstLoad("1");
    setEstFpa(String(CURRENT_FPA_RATE));
    setEstQta(String(CURRENT_QTA_RATE));
    setEstDutyPct("0");
    setEstFiler(false);
  };

  return (
    <div className="space-y-8">
      <ToolHead
        eyebrow="Estimate"
        title={
          <>
            Electricity Bill &amp;{" "}
            <span className="text-oneui">Slab Calculator</span>
          </>
        }
        intro="Type your units and see what the month should cost — energy, fixed charge, adjustments and taxes, line by line, on the current NEPRA tariff. The total updates as you type."
      />

      <div className="bg-surface rounded-3xl border border-line shadow-oneui p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="calc-units" className={labelClass}>
                Units consumed (kWh)
              </label>
              <input
                id="calc-units"
                type="number"
                inputMode="numeric"
                min={0}
                max={5000}
                value={estUnits}
                onChange={(e) => setEstUnits(e.target.value)}
                placeholder="e.g. 300"
                className={inputClass}
              />
            </div>

            <div className="space-y-1.5">
              <span className="block text-sm font-medium" id="calc-type-label">
                Consumer type
              </span>
              <div
                role="group"
                aria-labelledby="calc-type-label"
                className="inline-flex flex-wrap gap-1 rounded-full bg-[#F1F5F9] dark:bg-white/5 border border-line p-1"
              >
                {(
                  [
                    { id: "lifeline", label: "Lifeline (≤ 100)" },
                    { id: "protected", label: "Protected (≤ 200)" },
                    { id: "unprotected", label: "Unprotected" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={estType === opt.id}
                    onClick={() => setEstType(opt.id)}
                    className={`h-9 px-3.5 rounded-full text-xs font-medium transition-colors ${
                      estType === opt.id
                        ? "bg-white dark:bg-surface-2 text-ink shadow-sm ring-1 ring-line"
                        : "text-ink-2 hover:text-ink"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <p className="text-xs text-ink-3">
                {estType === "lifeline" &&
                  "Lifeline: 100 units or less, month after month. No fixed charge, no GST, no fuel or quarterly adjustment. Minimum bill Rs 75."}
                {estType === "protected" &&
                  "Protected: 200 units or less in each of the last 6 months. Above 200 units in a month, that month is billed as unprotected."}
                {estType === "unprotected" &&
                  "Unprotected: every unit is charged at the rate of the slab the month's total reaches — crossing a slab line re-prices all units."}
              </p>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="calc-load" className={labelClass}>
                Sanctioned load (kW){" "}
                <span className="font-medium text-ink-3">
                  (printed on your bill)
                </span>
              </label>
              <input
                id="calc-load"
                type="number"
                inputMode="decimal"
                min={0}
                max={10}
                step={0.5}
                value={estLoad}
                onChange={(e) => setEstLoad(e.target.value)}
                placeholder="e.g. 1"
                className={inputClass}
              />
              {Number(estLoad) >= 5 && (
                <p className="text-xs font-semibold text-oneui-amber">
                  5 kW or more is billed on time-of-use rates — this estimate
                  does not fit those connections.
                </p>
              )}
            </div>

            <div className="space-y-3 rounded-2xl border border-line bg-surface-2 p-4">
              <div className="text-sm font-medium text-ink">Adjustments</div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <label htmlFor="calc-fpa" className="block text-xs font-medium">
                    FPA (Rs/unit)
                  </label>
                  <input
                    id="calc-fpa"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step={0.0001}
                    value={estFpa}
                    onChange={(e) => setEstFpa(e.target.value)}
                    className="w-full min-h-[48px] px-3 rounded-xl bg-surface border border-line font-mono-tabular text-sm font-semibold focus:outline-none focus:border-oneui"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="calc-qta" className="block text-xs font-medium">
                    QTA (Rs/unit)
                  </label>
                  <input
                    id="calc-qta"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step={0.0001}
                    value={estQta}
                    onChange={(e) => setEstQta(e.target.value)}
                    className="w-full min-h-[48px] px-3 rounded-xl bg-surface border border-line font-mono-tabular text-sm font-semibold focus:outline-none focus:border-oneui"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="calc-duty" className="block text-xs font-medium">
                    Duty (%)
                  </label>
                  <input
                    id="calc-duty"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    max={10}
                    step={0.1}
                    value={estDutyPct}
                    onChange={(e) => setEstDutyPct(e.target.value)}
                    className="w-full min-h-[48px] px-3 rounded-xl bg-surface border border-line font-mono-tabular text-sm font-semibold focus:outline-none focus:border-oneui"
                  />
                </div>
              </div>
              <label className="flex items-start gap-2 text-xs text-ink-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={estFiler}
                  onChange={(e) => setEstFiler(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[#2FB457]"
                />
                <span>
                  I am on the FBR Active Taxpayers List (filer) — no 7.5%
                  income tax above Rs 25,000.
                </span>
              </label>
              <p className="text-xs text-ink-3">
                FPA and QTA are pre-filled with the November 2026 figures (Rs
                2.3673 and Rs 0.5194 per unit). Duty defaults to 0% — it was
                removed from most Punjab bills in July 2025; add 1.5% only if
                your bill still shows a duty line.
              </p>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="min-h-[40px] px-5 rounded-full bg-surface-2 border border-line text-sm font-medium text-ink-2 hover:text-ink transition-colors"
            >
              Reset to November 2026 defaults
            </button>
          </div>

          <div
            aria-live="polite"
            className="bg-surface-2 rounded-2xl border border-line p-6 space-y-4"
          >
            <div>
              <div className="text-base font-medium text-ink">
                Your estimated bill
              </div>
              <div className="text-xs text-ink-3 mt-0.5">
                {estimate.slabLabel}
              </div>
            </div>
            <div className="text-3xl font-semibold font-mono-tabular text-oneui">
              {formatPKR(estimate.totalEstimatedBill)}
            </div>
            <div className="text-sm text-ink-2">
              About{" "}
              <span className="font-mono-tabular font-semibold text-ink">
                Rs {estimate.effectiveRatePerUnit}
              </span>{" "}
              per unit
            </div>
            <dl className="divide-y divide-line text-sm">
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-ink-2">Energy cost</dt>
                <dd className="font-mono-tabular font-semibold text-ink">
                  {formatPKR(estimate.energyCost)}
                </dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-ink-2">Fixed charge</dt>
                <dd className="font-mono-tabular font-semibold text-ink">
                  {estimate.fixedCharges > 0
                    ? formatPKR(estimate.fixedCharges)
                    : "Rs 0 — no fixed charge"}
                </dd>
              </div>
              {estimate.fpaAmount > 0 && (
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-ink-2">Fuel adjustment (FPA)</dt>
                  <dd className="font-mono-tabular font-semibold text-ink">
                    {formatPKR(estimate.fpaAmount)}
                  </dd>
                </div>
              )}
              {estimate.qtaAmount > 0 && (
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-ink-2">Quarterly adjustment (QTA)</dt>
                  <dd className="font-mono-tabular font-semibold text-ink">
                    {formatPKR(estimate.qtaAmount)}
                  </dd>
                </div>
              )}
              {estimate.fcSurcharge > 0 && (
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-ink-2">FC surcharge</dt>
                  <dd className="font-mono-tabular font-semibold text-ink">
                    {formatPKR(estimate.fcSurcharge)}
                  </dd>
                </div>
              )}
              {estimate.electricityDuty > 0 && (
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-ink-2">Electricity duty</dt>
                  <dd className="font-mono-tabular font-semibold text-ink">
                    {formatPKR(estimate.electricityDuty)}
                  </dd>
                </div>
              )}
              {estimate.gstAmount > 0 && (
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-ink-2">GST (18%)</dt>
                  <dd className="font-mono-tabular font-semibold text-ink">
                    {formatPKR(estimate.gstAmount)}
                  </dd>
                </div>
              )}
              {estimate.incomeTax > 0 && (
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-ink-2">Income tax (7.5%, non-filer)</dt>
                  <dd className="font-mono-tabular font-semibold text-ink">
                    {formatPKR(estimate.incomeTax)}
                  </dd>
                </div>
              )}
            </dl>
            {estimate.minimumChargeApplied && (
              <p className="text-xs font-semibold text-ink-2">
                Lifeline minimum bill of Rs 75 applies.
              </p>
            )}
            <p className="text-xs text-ink-3">
              Last verified: 2 Dec 2026 · Source:{" "}
              <a
                href="https://www.nepra.org.pk"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-oneui hover:underline"
              >
                NEPRA
              </a>
              . {TARIFF_SOURCE}. Lifeline homes pay no GST, fuel or quarterly
              adjustment. Arrears, late surcharge and instalments are not
              included.
            </p>
          </div>
        </div>
        <p className="text-xs text-ink-3 mt-6">
          <strong>Estimate only; your official bill is the amount to
          pay.</strong> The fuel and quarterly adjustments change every month
          or quarter — if your bill shows different figures, type them in
          above.
        </p>
      </div>

      <ManualNotice text="This calculator estimates a bill from the units and rates you type in. It does not fetch your bill from any company — for the real amount, check your bill with your 14-digit reference number." />
      <GuideLink
        href="/guides/electricity-bill-taxes-fca-qta-explained/"
        title="Electricity bill taxes, FCA and QTA — explained"
        text="What each line on your bill means: fuel adjustment, quarterly adjustment, FC surcharge, GST and the taxes that only some homes pay."
      />
      <ToolFaq items={BILL_CALCULATOR_FAQS} />
    </div>
  );
}
