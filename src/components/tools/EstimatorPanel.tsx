/**
 * The ONE shared Electricity Bill & Slab Estimator, used by both the
 * /tools/electricity-bill-calculator/ route and the home page's
 * estimator section — one copy of the logic, so the two can never
 * drift apart.
 *
 * Efficient by design: the total updates live as you type; the
 * primary row is only units, consumer type and sanctioned load; a
 * meter-reading mode fills the units in from two readings; FPA, QTA,
 * duty and filer live behind a "Fine-tune" disclosure, pre-filled
 * with the current verified figures. The last-used consumer type and
 * sanctioned load are remembered in `mybill_estimator_prefs_v1` and
 * restored on load. The tariff math is untouched — it all goes
 * through calculateElectricityEstimate on the verified Feb 2026
 * NEPRA tariff.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import { formatPKR } from "../../utils/providers";
import {
  calculateElectricityEstimate,
  CURRENT_FPA_RATE,
  CURRENT_QTA_RATE,
  TARIFF_SOURCE,
  type ConsumerType,
} from "../../utils/calculator";
import {
  clearEstimatorPrefs,
  loadEstimatorPrefs,
  saveEstimatorPrefs,
} from "../../utils/meterReadings";
import { inputClass, labelClass } from "./ToolShell";

/** Slab bands drawn on the bar, on a 0–750 unit scale. */
const SLAB_SEGMENTS: Array<{
  from: number;
  to: number;
  label: string;
  color: string;
}> = [
  { from: 0, to: 50, label: "Lifeline to 50", color: "#BBF7D0" },
  { from: 50, to: 100, label: "51–100", color: "#86EFAC" },
  { from: 100, to: 200, label: "Protected 101–200", color: "#4ADE80" },
  { from: 200, to: 300, label: "201–300", color: "#FDE68A" },
  { from: 300, to: 400, label: "301–400", color: "#FCD34D" },
  { from: 400, to: 500, label: "401–500", color: "#FDBA74" },
  { from: 500, to: 600, label: "501–600", color: "#FCA5A5" },
  { from: 600, to: 700, label: "601–700", color: "#F87171" },
  { from: 700, to: 750, label: "Above 700", color: "#EF4444" },
];
const BAR_MAX = 750;
const CLIFF_UNITS = 200;

const TYPE_OPTIONS = [
  { id: "lifeline", label: "Lifeline (≤ 100)" },
  { id: "protected", label: "Protected (≤ 200)" },
  { id: "unprotected", label: "Unprotected" },
] as const;

const TYPE_BLURBS: Record<ConsumerType, string> = {
  lifeline:
    "Lifeline: 100 units or less, month after month. No fixed charge, no GST, no fuel or quarterly adjustment. Minimum bill Rs 75.",
  protected:
    "Protected: 200 units or less in each of the last 6 months. Above 200 units in a month, that month is billed as unprotected.",
  unprotected:
    "Unprotected: every unit is charged at the rate of the slab the month's total reaches — crossing a slab line re-prices all units.",
};

export function EstimatorPanel({ idPrefix }: { idPrefix: string }) {
  const [units, setUnits] = useState("300");
  const [type, setType] = useState<ConsumerType>("unprotected");
  const [load, setLoad] = useState("1");
  const [fpa, setFpa] = useState(String(CURRENT_FPA_RATE));
  const [qta, setQta] = useState(String(CURRENT_QTA_RATE));
  const [dutyPct, setDutyPct] = useState("0");
  const [filer, setFiler] = useState(false);
  const [mode, setMode] = useState<"units" | "readings">("units");
  const [prevReading, setPrevReading] = useState("");
  const [currReading, setCurrReading] = useState("");
  const [fineTuneOpen, setFineTuneOpen] = useState(false);
  const prefsLoaded = useRef(false);

  // Restore last-used type + load after mount (keeps server HTML and
  // the first client render identical — no hydration mismatch).
  useEffect(() => {
    const prefs = loadEstimatorPrefs();
    if (prefs) {
      setType(prefs.consumerType);
      setLoad(prefs.sanctionedLoadKw);
    }
    prefsLoaded.current = true;
  }, []);
  useEffect(() => {
    if (prefsLoaded.current) {
      saveEstimatorPrefs({ consumerType: type, sanctionedLoadKw: load });
    }
  }, [type, load]);

  const derivedUnits =
    mode === "readings"
      ? Math.max(
          0,
          (Number(currReading) || 0) - (Number(prevReading) || 0),
        )
      : null;
  const unitsNumber = mode === "readings" ? derivedUnits ?? 0 : Number(units) || 0;
  const readingsInvalid =
    mode === "readings" &&
    prevReading !== "" &&
    currReading !== "" &&
    (Number(currReading) || 0) <= (Number(prevReading) || 0);

  const estimate = useMemo(
    () =>
      calculateElectricityEstimate({
        units: unitsNumber,
        consumerType: type,
        sanctionedLoadKw: Math.max(0, Number(load) || 0),
        fpaRatePerUnit: Math.max(0, Number(fpa) || 0),
        qtaRatePerUnit: Math.max(0, Number(qta) || 0),
        electricityDutyRate: Math.max(0, Number(dutyPct) || 0) / 100,
        isFiler: filer,
      }),
    [unitsNumber, type, load, fpa, qta, dutyPct, filer],
  );

  // The 200-unit cliff, priced live with the same settings: what 200
  // protected units cost versus what the entered units cost.
  const cliffProtected200 = useMemo(
    () =>
      calculateElectricityEstimate({
        units: CLIFF_UNITS,
        consumerType: "protected",
        sanctionedLoadKw: Math.max(0, Number(load) || 0),
        fpaRatePerUnit: Math.max(0, Number(fpa) || 0),
        qtaRatePerUnit: Math.max(0, Number(qta) || 0),
        electricityDutyRate: Math.max(0, Number(dutyPct) || 0) / 100,
        isFiler: filer,
      }).totalEstimatedBill,
    [load, fpa, qta, dutyPct, filer],
  );
  const cliffJump = estimate.totalEstimatedBill - cliffProtected200;
  const markerPct = Math.min(100, (unitsNumber / BAR_MAX) * 100);

  const handleReset = () => {
    setUnits("300");
    setType("unprotected");
    setLoad("1");
    setFpa(String(CURRENT_FPA_RATE));
    setQta(String(CURRENT_QTA_RATE));
    setDutyPct("0");
    setFiler(false);
    setMode("units");
    setPrevReading("");
    setCurrReading("");
    clearEstimatorPrefs();
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-4">
          {/* Mode: units, or two meter readings that fill the units in. */}
          <div
            role="group"
            aria-label="How to enter your usage"
            className="inline-flex flex-wrap gap-1 rounded-lg bg-[#F1F5F9] dark:bg-white/5 border border-line p-1"
          >
            {(
              [
                { id: "units", label: "Enter units" },
                { id: "readings", label: "From meter readings" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={mode === opt.id}
                data-testid={`${idPrefix}-mode-${opt.id}`}
                onClick={() => setMode(opt.id)}
                className={`h-9 px-3.5 rounded-lg text-xs font-medium transition-colors ${
                  mode === opt.id
                    ? "bg-white dark:bg-surface-2 text-ink shadow-sm ring-1 ring-line"
                    : "text-ink-2 hover:text-ink"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {mode === "units" ? (
            <div className="space-y-1.5">
              <label htmlFor={`${idPrefix}-units`} className={labelClass}>
                Units consumed (kWh)
              </label>
              <input
                id={`${idPrefix}-units`}
                data-testid={`${idPrefix}-units`}
                type="number"
                inputMode="numeric"
                min={0}
                max={5000}
                value={units}
                onChange={(e) => setUnits(e.target.value)}
                placeholder="e.g. 300"
                className={inputClass}
              />
            </div>
          ) : (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor={`${idPrefix}-prev-reading`}
                    className={labelClass}
                  >
                    Previous reading
                  </label>
                  <input
                    id={`${idPrefix}-prev-reading`}
                    data-testid={`${idPrefix}-prev-reading`}
                    type="number"
                    inputMode="numeric"
                    min={0}
                    value={prevReading}
                    onChange={(e) => setPrevReading(e.target.value)}
                    placeholder="e.g. 18420"
                    className={inputClass}
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor={`${idPrefix}-curr-reading`}
                    className={labelClass}
                  >
                    Current reading
                  </label>
                  <input
                    id={`${idPrefix}-curr-reading`}
                    data-testid={`${idPrefix}-curr-reading`}
                    type="number"
                    inputMode="numeric"
                    min={0}
                    value={currReading}
                    onChange={(e) => setCurrReading(e.target.value)}
                    placeholder="e.g. 18720"
                    className={inputClass}
                  />
                </div>
              </div>
              {readingsInvalid ? (
                <p role="alert" className="text-xs font-semibold text-oneui-red">
                  The current reading must be higher than the previous
                  reading.
                </p>
              ) : (
                <p className="text-sm text-ink-2">
                  Units used:{" "}
                  <span
                    data-testid={`${idPrefix}-derived-units`}
                    className="font-mono-tabular font-semibold text-ink"
                  >
                    {derivedUnits ?? 0} units
                  </span>{" "}
                  — filled in from your readings.
                </p>
              )}
            </div>
          )}

          <div className="space-y-1.5">
            <span
              className="block text-sm font-medium"
              id={`${idPrefix}-type-label`}
            >
              Consumer type
            </span>
            <div
              role="group"
              aria-labelledby={`${idPrefix}-type-label`}
              className="inline-flex flex-wrap gap-1 rounded-lg bg-[#F1F5F9] dark:bg-white/5 border border-line p-1"
            >
              {TYPE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={type === opt.id}
                  data-testid={`${idPrefix}-type-${opt.id}`}
                  onClick={() => setType(opt.id)}
                  className={`h-9 px-3.5 rounded-lg text-xs font-medium transition-colors ${
                    type === opt.id
                      ? "bg-white dark:bg-surface-2 text-ink shadow-sm ring-1 ring-line"
                      : "text-ink-2 hover:text-ink"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-ink-3">{TYPE_BLURBS[type]}</p>
          </div>

          <div className="space-y-1.5">
            <label htmlFor={`${idPrefix}-load`} className={labelClass}>
              Sanctioned load (kW){" "}
              <span className="font-medium text-ink-3">
                (printed on your bill)
              </span>
            </label>
            <input
              id={`${idPrefix}-load`}
              data-testid={`${idPrefix}-load`}
              type="number"
              inputMode="decimal"
              min={0}
              max={10}
              step={0.5}
              value={load}
              onChange={(e) => setLoad(e.target.value)}
              placeholder="e.g. 1"
              className={inputClass}
            />
            {Number(load) >= 5 && (
              <p className="text-xs font-semibold text-oneui-amber">
                5 kW or more is billed on time-of-use rates — this estimate
                does not fit those connections.
              </p>
            )}
          </div>

          {/* Fine-tune: FPA / QTA / duty / filer, behind a disclosure. */}
          <div className="rounded-2xl border border-line bg-surface-2">
            <button
              type="button"
              aria-expanded={fineTuneOpen}
              aria-controls={`${idPrefix}-fine-tune`}
              data-testid={`${idPrefix}-fine-tune-toggle`}
              onClick={() => setFineTuneOpen((v) => !v)}
              className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left text-sm font-medium text-ink"
            >
              <span>
                Fine-tune{" "}
                <span className="font-medium text-ink-3">
                  — FPA Rs {fpa || CURRENT_FPA_RATE}, QTA Rs{" "}
                  {qta || CURRENT_QTA_RATE}, duty {dutyPct || "0"}%
                  {filer ? ", filer" : ""}
                </span>
              </span>
              <span
                aria-hidden="true"
                className={`shrink-0 transition-transform ${fineTuneOpen ? "rotate-180" : ""}`}
              >
                ▾
              </span>
            </button>
            {fineTuneOpen && (
              <div
                id={`${idPrefix}-fine-tune`}
                className="px-4 pb-4 space-y-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1.5">
                    <label
                      htmlFor={`${idPrefix}-fpa`}
                      className="block text-xs font-medium"
                    >
                      FPA (Rs/unit)
                    </label>
                    <input
                      id={`${idPrefix}-fpa`}
                      data-testid={`${idPrefix}-fpa`}
                      type="number"
                      inputMode="decimal"
                      min={0}
                      step={0.0001}
                      value={fpa}
                      onChange={(e) => setFpa(e.target.value)}
                      className="w-full min-h-[48px] px-3 rounded-xl bg-surface border border-line font-mono-tabular text-sm font-semibold focus:outline-none focus:border-oneui"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor={`${idPrefix}-qta`}
                      className="block text-xs font-medium"
                    >
                      QTA (Rs/unit)
                    </label>
                    <input
                      id={`${idPrefix}-qta`}
                      data-testid={`${idPrefix}-qta`}
                      type="number"
                      inputMode="decimal"
                      min={0}
                      step={0.0001}
                      value={qta}
                      onChange={(e) => setQta(e.target.value)}
                      className="w-full min-h-[48px] px-3 rounded-xl bg-surface border border-line font-mono-tabular text-sm font-semibold focus:outline-none focus:border-oneui"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor={`${idPrefix}-duty`}
                      className="block text-xs font-medium"
                    >
                      Duty (%)
                    </label>
                    <input
                      id={`${idPrefix}-duty`}
                      data-testid={`${idPrefix}-duty`}
                      type="number"
                      inputMode="decimal"
                      min={0}
                      max={10}
                      step={0.1}
                      value={dutyPct}
                      onChange={(e) => setDutyPct(e.target.value)}
                      className="w-full min-h-[48px] px-3 rounded-xl bg-surface border border-line font-mono-tabular text-sm font-semibold focus:outline-none focus:border-oneui"
                    />
                  </div>
                </div>
                <label className="flex items-start gap-2 text-xs text-ink-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filer}
                    onChange={(e) => setFiler(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#2FB457]"
                  />
                  <span>
                    I am on the FBR Active Taxpayers List (filer) — no 7.5%
                    income tax above Rs 25,000.
                  </span>
                </label>
                <p className="text-xs text-ink-3">
                  FPA and QTA are pre-filled with the November 2026 figures
                  (Rs 2.3673 and Rs 0.5194 per unit). Duty defaults to 0% — it
                  was removed from most Punjab bills in July 2025; add 1.5%
                  only if your bill still shows a duty line.
                </p>
              </div>
            )}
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
          <div
            data-testid={`${idPrefix}-total`}
            className="text-3xl font-semibold font-mono-tabular text-oneui"
          >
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

      {/* Slab visualization + the 200-unit cliff, priced live. */}
      <div data-testid={`${idPrefix}-slab-bar`} className="mt-8 space-y-3">
        <div className="flex items-baseline justify-between gap-3 flex-wrap">
          <h3 className="text-sm font-medium text-ink">
            Where your units fall on the slabs
          </h3>
          <p className="text-xs text-ink-3">
            Green is the protected side (200 units or less) — amber and red
            are the unprotected slabs.
          </p>
        </div>
        <div className="relative pt-7">
          <div
            aria-hidden="true"
            className="absolute top-0 whitespace-nowrap rounded-md bg-ink text-white dark:bg-white dark:text-black px-2 py-0.5 text-xs font-mono-tabular font-semibold"
            style={{
              left: `${markerPct}%`,
              transform: `translateX(${markerPct > 85 ? "-100%" : markerPct < 8 ? "0%" : "-50%"})`,
            }}
          >
            {unitsNumber} units
          </div>
          <div className="relative flex h-3 overflow-hidden rounded-lg">
            {SLAB_SEGMENTS.map((seg) => (
              <div
                key={seg.label}
                title={seg.label}
                style={{
                  width: `${((seg.to - seg.from) / BAR_MAX) * 100}%`,
                  backgroundColor: seg.color,
                }}
              />
            ))}
            {/* Marker at the entered units. */}
            <div
              aria-hidden="true"
              className="absolute top-[-2px] bottom-[-2px] w-0.5 bg-ink dark:bg-white"
              style={{ left: `${markerPct}%` }}
            />
            {/* The 200-unit cliff line. */}
            <div
              aria-hidden="true"
              className="absolute top-[-4px] bottom-[-4px] w-0 border-l-2 border-dashed border-oneui-amber"
              style={{ left: `${(CLIFF_UNITS / BAR_MAX) * 100}%` }}
            />
          </div>
          <div className="mt-1.5 flex justify-between text-[11px] font-mono-tabular text-ink-3">
            <span>0</span>
            <span>100</span>
            <span className="font-semibold text-oneui-amber">200 — cliff</span>
            <span>400</span>
            <span>700+</span>
          </div>
        </div>
        <p
          data-testid={`${idPrefix}-cliff`}
          className={`text-sm leading-relaxed px-4 py-3 rounded-2xl ${
            unitsNumber > CLIFF_UNITS
              ? "bg-oneui-amber-soft text-oneui-amber font-semibold"
              : "bg-oneui-green-soft text-oneui-green font-semibold"
          }`}
        >
          {unitsNumber > CLIFF_UNITS ? (
            <>
              The 200-unit cliff: 200 protected units cost{" "}
              {formatPKR(cliffProtected200)}, but your {unitsNumber} units
              cost {formatPKR(estimate.totalEstimatedBill)} —{" "}
              {formatPKR(cliffJump)} more, because every unit is re-priced at
              the unprotected slab.
            </>
          ) : (
            <>
              200 protected units cost {formatPKR(cliffProtected200)} — your{" "}
              {unitsNumber} units cost{" "}
              {formatPKR(estimate.totalEstimatedBill)}. You have{" "}
              {CLIFF_UNITS - unitsNumber} units of headroom before the cliff.
            </>
          )}
        </p>
        <p className="text-xs text-ink-3">
          <strong>Estimate only; your official bill is the amount to
          pay.</strong> The fuel and quarterly adjustments change every month
          or quarter — if your bill shows different figures, open Fine-tune
          above and type them in.
        </p>
      </div>
    </>
  );
}
