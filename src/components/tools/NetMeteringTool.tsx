/**
 * Net Metering Calculator — import/export netting with a monthly
 * credit/payable balance, under BOTH regimes, because NEPRA changed
 * the rules in 2026:
 *
 * NEW CONNECTIONS — net billing (NEPRA (Prosumer) Regulations, 2026,
 * SRO 251(I)/2026, 9 February 2026): imports are billed at the normal
 * tariff; exports are credited separately at the national average
 * energy purchase price. Default export rate Rs 8.13/unit — NEPRA's
 * figure for April–June 2026 (SRO 1501(I)/2026). EDITABLE: NEPRA
 * revises the rate by notification.
 *
 * EXISTING AGREEMENTS — old net metering: agreements signed before
 * 9 February 2026 keep the old terms until they expire. Units net
 * one-for-one; a surplus is credited at the old rate. Default
 * Rs 25.32/unit — NEPRA's figure for April–June 2026
 * (SRO 1501(I)/2026). EDITABLE.
 *
 * Import costs come from calculateElectricityEstimate (the single
 * tariff source). No rate here is asserted as fixed — both export
 * rates are editable fields with their dated source shown.
 */

import { useMemo, useState } from "react";
import { formatPKR } from "../../utils/providers";
import {
  LEGACY_EXPORT_RATE_DEFAULT,
  NET_BILLING_EXPORT_RATE_DEFAULT,
  calculateLegacyNetMetering,
  calculateNetBilling,
} from "../../utils/netMetering";
import {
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

export const NET_METERING_FAQS = [
  {
    q: "Is net metering still available for new solar connections?",
    a: "No. Since 9 February 2026, new connections are on net billing under NEPRA's (Prosumer) Regulations, 2026. Imports are billed at your normal tariff and exports are credited separately at the national average energy purchase price — units are no longer swapped one for one.",
  },
  {
    q: "What are exported units worth now?",
    a: "For new connections, the national average energy purchase price — NEPRA used Rs 8.13 per unit for April–June 2026. Early reports quoted Rs 10–11. NEPRA can revise the rate by notification, so this tool leaves the rate editable and shows the source.",
  },
  {
    q: "I already have a net metering agreement — do the new rules apply to me?",
    a: "Agreements signed before 9 February 2026 keep the old terms until they expire, under the April 2026 amendment. That means one-for-one netting and the old export rate — NEPRA used Rs 25.32 per unit for April–June 2026. Use the 'existing agreement' mode here.",
  },
  {
    q: "How long do the new agreements last?",
    a: "Five years for new prosumers under the 2026 regulations, against seven years under the old net metering rules. Existing agreements run to the end of their original term.",
  },
  {
    q: "What happens to a surplus credit I cannot use this month?",
    a: "Under net billing the balance is credited to the next bill or paid out each quarter. This tool shows the surplus credit carried forward from the month you enter.",
  },
  {
    q: "Why is the import bill worked out on the full tariff?",
    a: "Under net billing every unit you take from the grid is billed at your normal tariff — slab rate, fixed charge, fuel and quarterly adjustments and GST — exactly as if you had no solar. The export credit is then set against that bill.",
  },
];

type Mode = "new" | "existing";

export function NetMeteringTool() {
  const [mode, setMode] = useState<Mode>("new");
  const [importUnits, setImportUnits] = useState("300");
  const [exportUnits, setExportUnits] = useState("200");
  const [consumerType, setConsumerType] = useState<ConsumerType>("unprotected");
  const [loadKw, setLoadKw] = useState("1");
  const [isFiler, setIsFiler] = useState(true);
  const [newRate, setNewRate] = useState(String(NET_BILLING_EXPORT_RATE_DEFAULT));
  const [legacyRate, setLegacyRate] = useState(String(LEGACY_EXPORT_RATE_DEFAULT));

  const exportRate = mode === "new" ? Number(newRate) || 0 : Number(legacyRate) || 0;

  const netBilling = useMemo(
    () =>
      calculateNetBilling({
        importUnits: Number(importUnits) || 0,
        exportUnits: Number(exportUnits) || 0,
        consumerType,
        sanctionedLoadKw: Math.max(0, Number(loadKw) || 0),
        isFiler,
        exportRatePerUnit: Number(newRate) || 0,
      }),
    [importUnits, exportUnits, consumerType, loadKw, isFiler, newRate],
  );

  const legacy = useMemo(
    () =>
      calculateLegacyNetMetering({
        importUnits: Number(importUnits) || 0,
        exportUnits: Number(exportUnits) || 0,
        consumerType,
        sanctionedLoadKw: Math.max(0, Number(loadKw) || 0),
        isFiler,
        exportRatePerUnit: Number(legacyRate) || 0,
      }),
    [importUnits, exportUnits, consumerType, loadKw, isFiler, legacyRate],
  );

  const handleReset = () => {
    setImportUnits("300");
    setExportUnits("200");
    setConsumerType("unprotected");
    setLoadKw("1");
    setIsFiler(true);
    setNewRate(String(NET_BILLING_EXPORT_RATE_DEFAULT));
    setLegacyRate(String(LEGACY_EXPORT_RATE_DEFAULT));
  };

  return (
    <div className="space-y-8">
      <ToolHead
        eyebrow="Solar Tool"
        title={
          <>
            Net Metering <span className="text-oneui-text">Calculator</span>
          </>
        }
        intro="Work out what a month of rooftop solar is worth: units imported from the grid, units exported to it, and the monthly credit or payable balance — under the net billing rules for new connections, or the old net metering terms for existing agreements."
      />

      <div className="bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <div className="space-y-1.5">
              <span className="block text-sm font-medium" id="net-mode-label">
                Which rules apply to you?
              </span>
              <div
                role="group"
                aria-labelledby="net-mode-label"
                className="inline-flex flex-wrap gap-1 rounded-xl bg-[#F1F5F9] dark:bg-white/5 border border-line p-1"
              >
                {(
                  [
                    { id: "new", label: "New connection — net billing" },
                    { id: "existing", label: "Existing agreement — net metering" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={mode === opt.id}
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
              <p className="text-xs text-ink-3">
                {mode === "new"
                  ? "Net billing (from 9 February 2026): imports and exports are priced separately — no one-for-one swap."
                  : "Old net metering: agreements signed before 9 February 2026 keep one-for-one netting until they expire."}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="net-import" className={labelClass}>
                  Units imported (kWh)
                </label>
                <input
                  id="net-import"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  value={importUnits}
                  onChange={(e) => setImportUnits(e.target.value)}
                  placeholder="e.g. 300"
                  className={inputClass}
                />
                <p className="text-xs text-ink-3">
                  Units taken from the grid this month.
                </p>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="net-export" className={labelClass}>
                  Units exported (kWh)
                </label>
                <input
                  id="net-export"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  value={exportUnits}
                  onChange={(e) => setExportUnits(e.target.value)}
                  placeholder="e.g. 200"
                  className={inputClass}
                />
                <p className="text-xs text-ink-3">
                  Units your solar system sent to the grid.
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="block text-sm font-medium" id="net-type-label">
                Consumer type (for the import bill)
              </span>
              <div
                role="group"
                aria-labelledby="net-type-label"
                className="inline-flex flex-wrap gap-1 rounded-xl bg-[#F1F5F9] dark:bg-white/5 border border-line p-1"
              >
                {(
                  [
                    { id: "protected", label: "Protected (≤ 200)" },
                    { id: "unprotected", label: "Unprotected" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={consumerType === opt.id}
                    onClick={() => setConsumerType(opt.id)}
                    className={`h-9 px-3.5 rounded-lg text-xs font-medium transition-colors ${
                      consumerType === opt.id
                        ? "bg-white dark:bg-surface-2 text-ink shadow-sm ring-1 ring-line"
                        : "text-ink-2 hover:text-ink"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="net-load" className={labelClass}>
                  Sanctioned load (kW)
                </label>
                <input
                  id="net-load"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={10}
                  step={0.5}
                  value={loadKw}
                  onChange={(e) => setLoadKw(e.target.value)}
                  placeholder="e.g. 1"
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="net-rate" className={labelClass}>
                  Export rate (Rs/unit){" "}
                  <span className="font-medium text-ink-3">(editable)</span>
                </label>
                <input
                  id="net-rate"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step={0.01}
                  value={mode === "new" ? newRate : legacyRate}
                  onChange={(e) =>
                    mode === "new"
                      ? setNewRate(e.target.value)
                      : setLegacyRate(e.target.value)
                  }
                  className={inputClass}
                />
              </div>
            </div>
            <label className="flex items-start gap-2 text-xs text-ink-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isFiler}
                onChange={(e) => setIsFiler(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[#2FB457]"
              />
              <span>
                I am on the FBR Active Taxpayers List (filer) — no 7.5%
                income tax above Rs 25,000 on the import bill.
              </span>
            </label>
            <p className="text-xs text-ink-3">
              {mode === "new"
                ? `Export rate defaults to Rs ${NET_BILLING_EXPORT_RATE_DEFAULT}/unit — NEPRA's national average energy purchase price for April–June 2026 (SRO 1501(I)/2026). NEPRA revises it by notification; change it if your DISCO quotes a different figure.`
                : `Export rate defaults to Rs ${LEGACY_EXPORT_RATE_DEFAULT}/unit — NEPRA's old net-metering figure for April–June 2026 (SRO 1501(I)/2026). Change it if your agreement states a different rate.`}
            </p>

            <button
              type="button"
              onClick={handleReset}
              className="min-h-[40px] px-5 rounded-full bg-surface-2 border border-line text-sm font-medium text-ink-2 hover:text-ink transition-colors"
            >
              Reset to defaults
            </button>
          </div>

          <div
            aria-live="polite"
            className="bg-surface-2 rounded-2xl border border-line p-6 space-y-4"
          >
            {mode === "new" ? (
              <>
                <div>
                  <div className="text-base font-medium text-ink">
                    Your net billing balance
                  </div>
                  <div className="text-xs text-ink-3 mt-0.5">
                    {netBilling.importSlabLabel} — imports at the normal
                    tariff, exports at Rs {exportRate}/unit
                  </div>
                </div>
                <dl className="divide-y divide-line text-sm">
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-ink-2">Import bill (grid units)</dt>
                    <dd className="font-mono-tabular font-semibold text-ink">
                      {formatPKR(netBilling.importBill)}
                    </dd>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-ink-2">Export credit</dt>
                    <dd className="font-mono-tabular font-semibold text-ink">
                      − {formatPKR(netBilling.exportCredit)}
                    </dd>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-ink-2">Payable this month</dt>
                    <dd className="font-mono-tabular font-semibold text-oneui-text text-base">
                      {formatPKR(netBilling.netPayable)}
                    </dd>
                  </div>
                  {netBilling.surplusCredit > 0 && (
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="text-ink-2">Surplus credit carried forward</dt>
                      <dd className="font-mono-tabular font-semibold text-oneui-green-text">
                        {formatPKR(netBilling.surplusCredit)}
                      </dd>
                    </div>
                  )}
                </dl>
                <p className="text-xs text-ink-3">
                  Under net billing your exports are worth far less per unit
                  than your imports cost — the saving comes from using your
                  own solar during the day, not from exporting it.
                </p>
              </>
            ) : (
              <>
                <div>
                  <div className="text-base font-medium text-ink">
                    Your net metering balance
                  </div>
                  <div className="text-xs text-ink-3 mt-0.5">
                    {legacy.billSlabLabel} — units netted one-for-one
                  </div>
                </div>
                <dl className="divide-y divide-line text-sm">
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-ink-2">Net units to pay for</dt>
                    <dd className="font-mono-tabular font-semibold text-ink">
                      {legacy.netUnits > 0
                        ? `${legacy.netUnits} units`
                        : "0 — surplus month"}
                    </dd>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-ink-2">Estimated bill</dt>
                    <dd className="font-mono-tabular font-semibold text-oneui-text text-base">
                      {formatPKR(legacy.bill)}
                    </dd>
                  </div>
                  {legacy.surplusUnits > 0 && (
                    <>
                      <div className="py-2.5 flex items-center justify-between gap-4">
                        <dt className="text-ink-2">Surplus units</dt>
                        <dd className="font-mono-tabular font-semibold text-ink">
                          {legacy.surplusUnits} units
                        </dd>
                      </div>
                      <div className="py-2.5 flex items-center justify-between gap-4">
                        <dt className="text-ink-2">
                          Surplus credit (Rs {exportRate}/unit)
                        </dt>
                        <dd className="font-mono-tabular font-semibold text-oneui-green-text">
                          {formatPKR(legacy.surplusCredit)}
                        </dd>
                      </div>
                    </>
                  )}
                </dl>
                <p className="text-xs text-ink-3">
                  Old net metering only: the estimate covers the netted units.
                  Fixed charges and taxes on a real bill still apply — check
                  your agreement and your DISCO for the exact treatment.
                </p>
              </>
            )}
            <p className="text-xs text-ink-3">
              {TARIFF_SOURCE}. Import bill uses the November 2026 fuel
              adjustment (Rs {CURRENT_FPA_RATE}/unit) and the
              September–November 2026 quarterly adjustment (Rs {CURRENT_QTA_RATE}
              /unit). Estimate only — your official bill is the amount to pay.
            </p>
            <p className="text-xs text-ink-3">
              Source:{" "}
              <a
                href="https://nmp.pitc.com.pk"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-oneui-text hover:underline"
              >
                PITC net billing portal — apply for net billing
              </a>
              .
            </p>
          </div>
        </div>
      </div>

      <ManualNotice text="This calculator estimates a month from the import and export units you type in. It does not read your meter or your DISCO account — for the real figures, use your bidirectional meter readings or your DISCO bill." />
      <GuideLink
        href="/guides/electricity-bill-taxes-fca-qta-explained/"
        title="Electricity bill taxes, FCA and QTA — explained"
        text="How the import side of a solar bill is worked out: slab rates, fixed charge, fuel and quarterly adjustments, and GST."
      />
      <ToolFaq
        items={NET_METERING_FAQS}
        heading="Frequently asked questions about net metering"
      />
    </div>
  );
}
