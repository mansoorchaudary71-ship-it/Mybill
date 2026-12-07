/**
 * "Your readings" log + live Bill Predictor — one component shared by
 * the home tracker section and the Meter Reading Tracker tool page, so
 * a reading added in either place shows up in the other.
 *
 * The predictor is driven by the LOG, not by any submit form: every
 * add or delete re-forecasts instantly from the two most recent
 * readings at least a day apart (see forecastFromReadings). With too
 * few readings it says so plainly and never invents a forecast.
 * Readings stay in this browser only (mybill_meter_readings_v1).
 */

import { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, Plus, Trash2 } from "lucide-react";
import { formatPKR } from "../../utils/providers";
import {
  CURRENT_FPA_RATE,
  CURRENT_QTA_RATE,
  TARIFF_SOURCE,
} from "../../utils/calculator";
import { forecastFromReadings } from "../../utils/meterForecast";
import { inputClass, labelClass } from "./ToolShell";
import { useMeterReadings, type MeterLog } from "./useMeterReadings";

function todayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function prettyDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function MeterLogPredictor({
  idPrefix,
  log: providedLog,
}: {
  idPrefix: string;
  /** When the host page also writes to the log (the tool page's pair
   * form), pass its hook instance so both write to the same state. */
  log?: MeterLog;
}) {
  // One hook instance per mounted predictor: when a log is provided,
  // no second hook is created (two writers to the same storage key
  // could clobber each other). The own-log case is a separate
  // component so the hook call stays unconditional within it.
  if (providedLog) {
    return <PredictorInner idPrefix={idPrefix} log={providedLog} />;
  }
  return <PredictorWithOwnLog idPrefix={idPrefix} />;
}

function PredictorWithOwnLog({ idPrefix }: { idPrefix: string }) {
  const log = useMeterReadings();
  return <PredictorInner idPrefix={idPrefix} log={log} />;
}

function PredictorInner({
  idPrefix,
  log,
}: {
  idPrefix: string;
  log: MeterLog;
}) {
  const { readings, loaded, migrated } = log;

  const [addDate, setAddDate] = useState(todayIso());
  const [addReading, setAddReading] = useState("");
  const [addError, setAddError] = useState<string | null>(null);
  const [targetUnits, setTargetUnits] = useState<number>(200);

  const forecast = useMemo(
    () => (loaded ? forecastFromReadings(readings, targetUnits) : null),
    [loaded, readings, targetUnits],
  );

  const handleAdd = () => {
    const reading = Number(addReading);
    if (addReading.trim() === "" || !Number.isInteger(reading)) {
      setAddError("Enter the meter reading in whole units only.");
      return;
    }
    const error = log.addReading(addDate, reading);
    if (error) {
      setAddError(error);
      return;
    }
    setAddError(null);
    setAddReading("");
    setAddDate(todayIso());
  };

  return (
    <div className="space-y-6">
      {/* Quick add + log */}
      <div className="space-y-4">
        <div className="flex items-baseline justify-between gap-3 flex-wrap">
          <h2 className="text-base font-medium text-ink">Your readings</h2>
          <p className="text-xs text-ink-3">
            Stored only in this browser — nothing is sent anywhere.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-3 items-end">
          <div className="space-y-1.5">
            <label htmlFor={`${idPrefix}-log-date`} className={labelClass}>
              Date
            </label>
            <input
              id={`${idPrefix}-log-date`}
              data-testid={`${idPrefix}-log-date`}
              type="date"
              value={addDate}
              onChange={(e) => setAddDate(e.target.value)}
              className={inputClass}
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor={`${idPrefix}-log-reading`} className={labelClass}>
              Meter reading (whole units)
            </label>
            <input
              id={`${idPrefix}-log-reading`}
              data-testid={`${idPrefix}-log-reading`}
              type="number"
              inputMode="numeric"
              min={0}
              step={1}
              value={addReading}
              onChange={(e) => setAddReading(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAdd();
                }
              }}
              placeholder="e.g. 18605"
              className={inputClass}
            />
          </div>
          <button
            type="button"
            onClick={handleAdd}
            data-testid={`${idPrefix}-log-add`}
            className="btn-gradient min-h-[52px] px-5 rounded-full text-sm font-medium inline-flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Add reading</span>
          </button>
        </div>
        {addError && (
          <p
            role="alert"
            className="flex items-center gap-2 bg-oneui-red-soft text-oneui-red-text font-semibold text-sm px-4 py-2 rounded-[14px]"
          >
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{addError}</span>
          </p>
        )}
        {migrated && (
          <p className="text-xs text-ink-3">
            We brought in the two readings from your previous tracker — they
            are now part of this log.
          </p>
        )}
        {loaded && readings.length > 0 && (
          <ul
            data-testid={`${idPrefix}-readings-log`}
            className="divide-y divide-line rounded-2xl border border-line bg-surface-2 overflow-hidden"
          >
            {[...readings].reverse().map((r) => (
              <li
                key={r.date}
                className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm"
              >
                <span className="text-ink-2">{prettyDate(r.date)}</span>
                <span className="font-mono-tabular font-semibold text-ink">
                  {r.reading.toLocaleString("en-US")} units
                </span>
                <button
                  type="button"
                  onClick={() => log.deleteReading(r.date)}
                  aria-label={`Delete reading ${r.reading} on ${r.date}`}
                  data-testid={`${idPrefix}-delete-${r.date}`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-ink-3 hover:text-oneui-red-text transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Delete</span>
                </button>
              </li>
            ))}
          </ul>
        )}
        {loaded && readings.length > 0 && (
          <button
            type="button"
            onClick={log.clearAll}
            className="text-xs font-medium text-ink-3 hover:text-oneui-red-text transition-colors"
          >
            Clear all readings
          </button>
        )}
      </div>

      {/* Live predictor, driven by the log */}
      <div
        aria-live="polite"
        data-testid={`${idPrefix}-predictor-panel`}
        className="bg-surface-2 rounded-2xl border border-line p-6 space-y-4"
      >
        <div className="flex items-baseline justify-between gap-3 flex-wrap">
          <div className="text-base font-medium text-ink">
            Live bill predictor
          </div>
          <div className="flex items-center gap-2 text-xs">
            <label htmlFor={`${idPrefix}-target`} className="text-ink-2 font-medium">
              Stay under
            </label>
            <select
              id={`${idPrefix}-target`}
              data-testid={`${idPrefix}-target`}
              value={targetUnits}
              onChange={(e) => setTargetUnits(Number(e.target.value))}
              className="min-h-[36px] px-2.5 rounded-lg bg-surface border border-line text-xs font-semibold focus:outline-none focus:border-oneui"
            >
              <option value={200}>200 units</option>
              <option value={300}>300 units</option>
              <option value={400}>400 units</option>
              <option value={500}>500 units</option>
            </select>
          </div>
        </div>

        {!loaded || !forecast ? (
          <p className="text-sm text-ink-2 leading-relaxed">
            Loading your readings…
          </p>
        ) : !forecast.ok ? (
          <>
            <p className="text-sm text-ink-2 leading-relaxed">
              {forecast.code === "empty" &&
                "No readings saved yet — add your first reading above and the forecast appears here, live. A second reading on another day is needed before a forecast can be made."}
              {forecast.code === "single" &&
                "Only one reading saved — add a second reading on another day and the forecast appears here, live."}
              {forecast.code === "same-day" &&
                "Your readings are all from the same day — add a reading from another day and the forecast appears here, live."}
            </p>
            <p className="text-xs text-ink-3">
              Tip: your start reading is printed on last month&apos;s bill as
              the current reading — or read the meter on the day the new bill
              arrives.
            </p>
          </>
        ) : (
          <>
            <dl className="divide-y divide-line text-sm">
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-ink-2">Daily average</dt>
                <dd className="font-mono-tabular font-semibold text-ink">
                  {forecast.result.dailyAvg.toFixed(1)} units / day
                </dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-ink-2">Used so far</dt>
                <dd className="font-mono-tabular font-semibold text-ink">
                  {forecast.result.used} units in {forecast.result.daysElapsed}{" "}
                  days
                </dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-ink-2">Month-end forecast</dt>
                <dd className="font-mono-tabular font-semibold text-ink">
                  {Math.round(forecast.result.forecastUnits)} units
                  <span className="block text-xs font-medium text-ink-3">
                    Range {Math.round(forecast.result.forecastLowUnits)}–
                    {Math.round(forecast.result.forecastHighUnits)} units
                    (29–31-day cycle)
                  </span>
                </dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-ink-2">Estimated bill</dt>
                <dd className="font-mono-tabular font-semibold text-oneui-text text-base">
                  about {formatPKR(forecast.result.estimatedBill)}
                  <span className="block text-xs font-medium text-ink-3">
                    {formatPKR(forecast.result.billLow)}–
                    {formatPKR(forecast.result.billHigh)}
                  </span>
                </dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-ink-2">Standing</dt>
                <dd
                  className={`font-semibold ${
                    forecast.result.protectedPace
                      ? "text-oneui-green-text"
                      : "text-oneui-amber-text"
                  }`}
                >
                  {forecast.result.protectedPace
                    ? "Protected pace (≤ 200 units)"
                    : "Unprotected pace (> 200 units)"}
                </dd>
              </div>
            </dl>
            {forecast.result.overTarget &&
            forecast.result.dailyBudget !== null ? (
              <p
                role="alert"
                className="flex items-start gap-2 bg-oneui-amber-soft text-oneui-amber-text font-semibold text-sm px-4 py-3 rounded-2xl"
              >
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  Your pace points past your {targetUnits}-unit target. Keep
                  usage under {forecast.result.dailyBudget.toFixed(1)} units a
                  day for the remaining {forecast.result.remainingDays} days to
                  stay under it.
                </span>
              </p>
            ) : (
              <p className="flex items-start gap-2 bg-oneui-green-soft text-oneui-green-text font-semibold text-sm px-4 py-3 rounded-2xl">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  Your pace stays under your {targetUnits}-unit target. Keep
                  it up and the month ends where you planned.
                </span>
              </p>
            )}
            {forecast.result.cliffProtected200 !== null && (
              <p
                role="alert"
                className="flex items-start gap-2 bg-oneui-amber-soft text-oneui-amber-text font-semibold text-sm px-4 py-3 rounded-2xl"
              >
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  The 200-unit cliff: as a protected home, 200 units costs
                  about {formatPKR(forecast.result.cliffProtected200)}. At
                  your forecast of {Math.round(forecast.result.forecastUnits)}{" "}
                  units you lose protected status and the same month costs
                  about {formatPKR(forecast.result.estimatedBill)} — every
                  unit is re-priced at the unprotected slab.
                  {forecast.result.crossDay !== null &&
                    ` At this pace you will cross 200 units around day ${forecast.result.crossDay} of the billing cycle.`}
                </span>
              </p>
            )}
            <p className="text-xs text-ink-3 leading-relaxed">
              Based on {prettyDate(forecast.result.startDate)} →{" "}
              {prettyDate(forecast.result.endDate)}. Assumes a 30-day billing
              cycle (range covers 29–31 days), your pace holds steady, 1 kW
              load, Nov 2026 FPA (Rs {CURRENT_FPA_RATE}/unit) and Sep–Nov 2026
              QTA (Rs {CURRENT_QTA_RATE}/unit). Arrears excluded. Estimate
              only — never a guaranteed bill.
            </p>
          </>
        )}
        {(!forecast || !forecast.ok) && (
          <p className="text-xs text-ink-3 leading-relaxed">
            Assumes a 30-day billing cycle (range covers 29–31 days), your
            pace holds steady, 1 kW load, Nov 2026 FPA (Rs {CURRENT_FPA_RATE}
            /unit) and Sep–Nov 2026 QTA (Rs {CURRENT_QTA_RATE}/unit). Arrears
            excluded. Estimate only — never a guaranteed bill. Source:{" "}
            {TARIFF_SOURCE}.
          </p>
        )}
      </div>
    </div>
  );
}
