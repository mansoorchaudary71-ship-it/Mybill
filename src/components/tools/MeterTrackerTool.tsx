/**
 * Meter Reading Tracker — standalone tool version of the home page's
 * tracker. Same projection logic (src/utils/meterForecast.ts), but
 * date-driven: previous reading date, previous reading, current
 * reading and current date. The days between the two dates are worked
 * out from the dates themselves, and the month-end forecast assumes a
 * 30-day billing cycle.
 *
 * Below the pair form, the shared readings log + live Bill Predictor
 * (MeterLogPredictor) shows the same log the home page tracker uses:
 * add a reading here and it appears on the home page, and vice versa.
 * The predictor is driven by the log, live, with no submit.
 *
 * Readings are stored only in this browser (localStorage) so the
 * forecast is ready when you come back. Reset clears the pair form;
 * the log has its own clear control.
 */

import { useState, type FormEvent } from "react";
import { AlertTriangle, CheckCircle2, Gauge } from "lucide-react";
import { formatPKR } from "../../utils/providers";
import {
  daysBetweenDates,
  forecastMeterUsage,
  type MeterForecastResult,
} from "../../utils/meterForecast";
import { CURRENT_FPA_RATE, CURRENT_QTA_RATE, TARIFF_SOURCE } from "../../utils/calculator";
import {
  GuideLink,
  ManualNotice,
  ToolFaq,
  ToolHead,
  inputClass,
  labelClass,
} from "./ToolShell";
import { MeterLogPredictor } from "./MeterLogPredictor";
import { useMeterReadings } from "./useMeterReadings";

export const METER_TRACKER_FAQS = [
  {
    q: "Where do I find my previous meter reading?",
    a: "It is printed on last month's bill as the current reading — or just read the meter on the day the new bill arrives and use that as your start reading for the new cycle.",
  },
  {
    q: "Why does the forecast assume a 30-day billing cycle?",
    a: "Most DISCO billing cycles run about 30 days. If your cycle is shorter or longer, the forecast is still a useful pace check, but the month-end figure will be a few units out either way.",
  },
  {
    q: "What happens if I cross 200 units as a protected home?",
    a: "You lose protected status for that month and every unit is re-priced at the unprotected slab rate — so a month just over 200 units can cost far more than a month at exactly 200. The tool prices both sides of that cliff so you can see the gap before it happens.",
  },
  {
    q: "How accurate is the estimated bill?",
    a: "It uses the current NEPRA tariff with the November 2026 fuel adjustment (Rs 2.3673/unit) and the September–November 2026 quarterly adjustment (Rs 0.5194/unit), at 1 kW sanctioned load. Arrears on a real bill are not included, and your official bill is the amount to pay.",
  },
  {
    q: "Do my readings leave my device?",
    a: "No. The readings are stored only in this browser, on this device. Nothing is sent to MyBillPak or to any electricity company.",
  },
  {
    q: "My meter reading has a decimal — should I include it?",
    a: "No, enter whole units only. The decimal is the fraction of a unit and is ignored for billing; entering it would throw the forecast out.",
  },
  {
    q: "How does the live predictor below the form work?",
    a: "Every reading you add goes into one log, shared with the tracker on the home page. The predictor reads the two most recent readings at least a day apart, works out your daily pace, and forecasts the month live — centre figure for a 30-day cycle, with a range covering 29–31 days. No submit needed, and no reading is ever invented.",
  },
  {
    q: "Do readings I add on the home page show up here?",
    a: "Yes — the home tracker and this page share the same readings log on this device. Add a reading in either place and the other shows it, with the same live forecast.",
  },
];

const STORAGE_KEY = "mybill_meter_tracker_tool_v1";

function todayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function loadSaved(): {
  prevDate: string;
  prevReading: string;
  currDate: string;
  currReading: string;
} {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    return {
      prevDate: saved?.prevDate ?? "",
      prevReading: saved?.prevReading ?? "",
      currDate: saved?.currDate ?? todayIso(),
      currReading: saved?.currReading ?? "",
    };
  } catch {
    return { prevDate: "", prevReading: "", currDate: todayIso(), currReading: "" };
  }
}

export function MeterTrackerTool() {
  const [saved] = useState(loadSaved);
  const [prevDate, setPrevDate] = useState(saved.prevDate);
  const [prevReading, setPrevReading] = useState(saved.prevReading);
  const [currDate, setCurrDate] = useState(saved.currDate);
  const [currReading, setCurrReading] = useState(saved.currReading);
  const [targetUnits, setTargetUnits] = useState<number>(200);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<MeterForecastResult | null>(null);
  const log = useMeterReadings();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const from = new Date(`${prevDate}T00:00:00`);
    const to = new Date(`${currDate}T00:00:00`);
    if (!prevDate || !currDate || Number.isNaN(from.getTime()) || Number.isNaN(to.getTime())) {
      setError("Please enter both dates.");
      setResult(null);
      return;
    }
    const days = daysBetweenDates(from, to);
    const outcome = forecastMeterUsage({
      startReading: Number(prevReading),
      todayReading: Number(currReading),
      daysElapsed: days,
      targetUnits,
    });
    if (!outcome.ok) {
      setError(outcome.error);
      setResult(null);
      return;
    }
    setError(null);
    setResult(outcome.result);
    // The pair also joins the shared readings log, so the live
    // predictor below (and the home tracker) forecast from it.
    const prev = Number(prevReading);
    const curr = Number(currReading);
    if (Number.isInteger(prev) && Number.isInteger(curr)) {
      log.addReading(prevDate, prev);
      log.addReading(currDate, curr);
    }
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ prevDate, prevReading, currDate, currReading }),
      );
    } catch {
      // Ignore storage errors.
    }
  };

  const handleReset = () => {
    setPrevDate("");
    setPrevReading("");
    setCurrDate(todayIso());
    setCurrReading("");
    setError(null);
    setResult(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
  };

  return (
    <div className="space-y-8">
      <ToolHead
        eyebrow="Smart Tool"
        title={
          <>
            Meter Reading Tracker &amp;{" "}
            <span className="text-oneui-text">Bill Predictor</span>
          </>
        }
        intro="Read your meter today with this meter reading tracker and know where the month is heading: your pace so far, the units you are on track to finish with, and roughly what the bill will say — the bill predictor updates as you add readings, while there is still time to change it."
      />

      <div className="bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="tracker-prev-date" className={labelClass}>
                  Previous reading date
                </label>
                <input
                  id="tracker-prev-date"
                  type="date"
                  value={prevDate}
                  onChange={(e) => setPrevDate(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="tracker-prev-reading" className={labelClass}>
                  Previous reading (units)
                </label>
                <input
                  id="tracker-prev-reading"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  value={prevReading}
                  onChange={(e) => setPrevReading(e.target.value)}
                  placeholder="e.g. 18420"
                  className={inputClass}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="tracker-curr-date" className={labelClass}>
                  Current date
                </label>
                <input
                  id="tracker-curr-date"
                  type="date"
                  value={currDate}
                  onChange={(e) => setCurrDate(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="tracker-curr-reading" className={labelClass}>
                  Current meter reading
                </label>
                <input
                  id="tracker-curr-reading"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  value={currReading}
                  onChange={(e) => setCurrReading(e.target.value)}
                  placeholder="e.g. 18605"
                  className={inputClass}
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="tracker-target" className={labelClass}>
                Stay-under target (units)
              </label>
              <select
                id="tracker-target"
                value={targetUnits}
                onChange={(e) => setTargetUnits(Number(e.target.value))}
                className="w-full min-h-[52px] px-4 rounded-2xl bg-surface-2 border border-line text-sm font-semibold focus:outline-none focus:border-oneui"
              >
                <option value={200}>200 units — protected limit</option>
                <option value={300}>300 units</option>
                <option value={400}>400 units</option>
                <option value={500}>500 units</option>
              </select>
              <p className="text-xs text-ink-3">
                We warn you the moment your pace points past this line, and
                tell you the daily budget that keeps you under it.
              </p>
            </div>
            {error && (
              <p
                role="alert"
                className="flex items-center gap-2 bg-oneui-red-soft text-oneui-red-text font-semibold text-sm px-4 py-2 rounded-[14px]"
              >
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </p>
            )}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="btn-gradient min-h-[42px] px-5 rounded-full text-sm font-medium inline-flex items-center gap-2"
              >
                <Gauge className="w-4 h-4" aria-hidden="true" />
                <span>Forecast my bill</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[42px] px-5 rounded-full bg-surface-2 border border-line text-sm font-medium text-ink-2 hover:text-ink transition-colors"
              >
                Reset
              </button>
            </div>
            <p className="text-xs text-ink-3">
              Your readings are stored only in this browser, so the forecast
              is ready when you come back. Reset clears the form above — the
              readings log below has its own clear control.
            </p>
          </form>

          <div
            aria-live="polite"
            className="bg-surface-2 rounded-2xl border border-line p-6 space-y-4"
          >
            {!result ? (
              <>
                <div className="text-base font-medium text-ink">
                  Your forecast will appear here
                </div>
                <p className="text-sm text-ink-2 leading-relaxed">
                  Enter the two readings and the two dates. You will get units
                  used so far, your daily average, a month-end forecast, an
                  estimated bill, and your protected / unprotected standing.
                </p>
                <p className="text-xs text-ink-3">
                  Tip: your previous reading is printed on last month&apos;s
                  bill as the current reading — or just read the meter on the
                  day the new bill arrives.
                </p>
              </>
            ) : (
              <>
                <div className="text-base font-medium text-ink">
                  Your month-end forecast
                </div>
                <dl className="divide-y divide-line text-sm">
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-ink-2">Units used so far</dt>
                    <dd className="font-mono-tabular font-semibold text-ink">
                      {result.used} units
                    </dd>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-ink-2">Daily average</dt>
                    <dd className="font-mono-tabular font-semibold text-ink">
                      {result.dailyAvg.toFixed(1)} units / day
                    </dd>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-ink-2">Month-end forecast</dt>
                    <dd className="font-mono-tabular font-semibold text-ink">
                      {Math.round(result.forecastUnits)} units
                    </dd>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-ink-2">Estimated bill</dt>
                    <dd className="font-mono-tabular font-semibold text-oneui-text text-base">
                      about {formatPKR(result.estimatedBill)}
                    </dd>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-ink-2">Standing</dt>
                    <dd
                      className={`font-semibold ${
                        result.protectedPace
                          ? "text-oneui-green-text"
                          : "text-oneui-amber-text"
                      }`}
                    >
                      {result.protectedPace
                        ? "Protected pace (≤ 200 units)"
                        : "Unprotected pace (> 200 units)"}
                    </dd>
                  </div>
                </dl>
                {result.overTarget && result.dailyBudget !== null && (
                  <p
                    role="alert"
                    className="flex items-start gap-2 bg-oneui-amber-soft text-oneui-amber-text font-semibold text-sm px-4 py-3 rounded-2xl"
                  >
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>
                      Your pace points past your {targetUnits}-unit target.
                      Keep usage under {result.dailyBudget.toFixed(1)} units a
                      day for the remaining {result.remainingDays} days to stay
                      under it.
                    </span>
                  </p>
                )}
                {!result.overTarget && (
                  <p className="flex items-start gap-2 bg-oneui-green-soft text-oneui-green-text font-semibold text-sm px-4 py-3 rounded-2xl">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>
                      Your pace stays under your {targetUnits}-unit target.
                      Keep it up and the month ends where you planned.
                    </span>
                  </p>
                )}
                {result.cliffProtected200 !== null && (
                  <p
                    role="alert"
                    className="flex items-start gap-2 bg-oneui-amber-soft text-oneui-amber-text font-semibold text-sm px-4 py-3 rounded-2xl"
                  >
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>
                      The 200-unit cliff: as a protected home, 200 units costs
                      about {formatPKR(result.cliffProtected200)}. At your
                      forecast of {Math.round(result.forecastUnits)} units you
                      lose protected status and the same month costs about{" "}
                      {formatPKR(result.estimatedBill)} — every unit is
                      re-priced at the unprotected slab.
                      {result.crossDay !== null &&
                        ` At this pace you will cross 200 units around day ${result.crossDay} of the billing cycle.`}
                    </span>
                  </p>
                )}
              </>
            )}
          </div>
        </div>

        {/* Shared readings log + live predictor (same log as home). */}
        <div className="mt-8 pt-8 border-t border-line">
          <MeterLogPredictor idPrefix="tracker-log" log={log} />
        </div>
        <p className="text-xs text-ink-3 mt-6">
          <strong>Estimate only; actual bill may differ.</strong> The forecast
          assumes a 30-day billing cycle and uses {TARIFF_SOURCE} with the
          November 2026 fuel adjustment (Rs {CURRENT_FPA_RATE}/unit) and the
          September–November 2026 quarterly adjustment (Rs {CURRENT_QTA_RATE}
          /unit). Arrears on a real bill are not included.
        </p>
        <p className="text-xs text-ink-3 mt-2">
          Source:{" "}
          <a
            href="https://nepra.org.pk/Legislation/7-Manuals/Amendment%20in%20Consumer%20Service%20Mannual%20CSM-2021%2014-05-2025.PDF"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-oneui-text hover:underline"
          >
            NEPRA Consumer Service Manual — the meter-reading rules
          </a>
          .
        </p>
      </div>

      <ManualNotice text="This tracker works from the readings you type in — it does not fetch your bill or your meter data from any company. For your real bill, check it with your 14-digit reference number." />
      <GuideLink
        href="/guides/protected-vs-unprotected-electricity-slabs/"
        title="Protected vs unprotected slabs — the full guide"
        text="Why 200 units is the line that matters, what the slab cliff costs, and how to stay on the cheap side of it."
      />
      <ToolFaq
        items={METER_TRACKER_FAQS}
        heading="Frequently asked questions about the meter reading tracker"
      />
    </div>
  );
}
