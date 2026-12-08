/**
 * Peak & Off-Peak Hours tool — /tools/peak-hours/
 *
 * The seasonal schedules come from src/utils/peakHours.ts (the single
 * source of truth — this file imports them, it does not duplicate the
 * schedule data). K-Electric's two-season split is from the Peak Hours
 * guide (guides.ts), which is the repo's verified source for it.
 *
 * Peak hours change your bill only on a time-of-use (ToU) meter
 * (sanctioned load 5 kW or more, tariff A-1(b)). Homes below 5 kW pay
 * the single-rate tariff A-1(a), where the time of day makes no
 * difference. The tool says so plainly.
 */

import { useEffect, useState } from "react";
import { CheckCircle2, Clock } from "lucide-react";
import {
  PEAK_PERIODS,
  peakHoursLabel,
  peakPeriodForMonth,
} from "../../utils/peakHours";
import {
  GuideLink,
  ToolFaq,
  ToolHead,
  WarningCallout,
} from "./ToolShell";

export const PEAK_HOURS_TOOL_FAQS = [
  {
    q: "What are peak hours for electricity in Pakistan?",
    a: "For the government distribution companies, peak is 5–9 PM from December to February, 6–10 PM from March to May, 7–11 PM from June to August, and 6–10 PM from September to November. K-Electric in Karachi uses 6–10 PM from November to March and 6:30–10:30 PM from April to October. The other 20 hours are off-peak.",
  },
  {
    q: "Do peak hours apply to my home electricity bill?",
    a: "Only if you have a time-of-use (ToU) meter, which applies to homes with a sanctioned load of 5 kW or more (tariff A-1(b)). Homes below 5 kW pay the single-rate tariff A-1(a), where the time of day makes no difference to the price.",
  },
  {
    q: "How much more does a peak unit cost than an off-peak unit?",
    a: "As of August 2026 under S.R.O. 279(I)/2026, a residential ToU unit costs Rs 46.85 in peak hours and Rs 34.53 off-peak — a difference of Rs 12.32 per unit. Rates are revised by notification, so check your own bill for the current figures.",
  },
  {
    q: "Do peak hours change on weekends or public holidays?",
    a: "No. The peak window applies seven days a week, including Sundays and public holidays — no weekend exemption is written into the tariff.",
  },
  {
    q: "How do I know if I have a time-of-use meter?",
    a: "Your bill shows tariff A-1(b) instead of A-1(a), lists peak and off-peak units as two separate lines, and shows a sanctioned load of 5 kW or more. If your bill has a single units total and tariff A-1(a), you are on a single-rate meter.",
  },
  {
    q: "How can I pay less during peak hours?",
    a: "Shift the big movable loads — washing machine, water pump, iron, geyser — outside the four peak hours. Pre-cool rooms before the window starts, and charge phones and power banks overnight or in the afternoon instead of the evening peak.",
  },
];

const TIPS: Array<{ title: string; text: string }> = [
  {
    title: "Shift the heavy loads.",
    text: "Run the washing machine, iron, water motor and dishwasher outside the peak window — the same work costs less a few hours later.",
  },
  {
    title: "Heat the geyser early.",
    text: "Heat the geyser before peak hours and switch it off during them; a full geyser stays hot for hours.",
  },
  {
    title: "Pre-cool before peak.",
    text: "Run the AC a little cooler in the late afternoon, then raise the thermostat during peak — the room holds its cool while the meter slows down.",
  },
  {
    title: "Charge overnight, not in the evening.",
    text: "Charge phones, laptops and power banks overnight or in the afternoon, not in the evening peak.",
  },
  {
    title: "Mind the silent draws.",
    text: "Geysers, old freezers and rooms lit for nobody add up fastest at peak prices; a quick walk-through at the start of the peak window pays for itself.",
  },
  {
    title: "Do not rush everything at once when peak ends.",
    text: "The saving is the same whenever you use the unit in off-peak hours — spreading loads out also keeps the meter and the wiring cooler.",
  },
];

export function PeakHoursTool() {
  // Live Pakistan time, mounted client-side so the server HTML and the
  // first client render match (no hydration mismatch from the live time).
  const [mounted, setMounted] = useState(false);
  const [pkNow, setPkNow] = useState<Date | null>(null);
  useEffect(() => {
    setMounted(true);
    setPkNow(new Date());
    const timer = window.setInterval(() => setPkNow(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);
  const pkParts = pkNow
    ? new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Karachi",
        hour: "numeric",
        minute: "2-digit",
        hour12: false,
        month: "numeric",
      }).formatToParts(pkNow)
    : [];
  const pkHour = Number(pkParts.find((p) => p.type === "hour")?.value ?? 0);
  const pkMonth = Number(pkParts.find((p) => p.type === "month")?.value ?? 1);
  const peakPeriod = peakPeriodForMonth(pkMonth);
  const inPeak =
    mounted && pkHour >= peakPeriod.startHour && pkHour < peakPeriod.endHour;
  const pkClock = pkNow
    ? new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Karachi",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(pkNow)
    : "--:--";

  return (
    <div className="space-y-8">
      <ToolHead
        eyebrow="Time-of-Use Tool"
        title={
          <>
            Peak &amp; Off-Peak <span className="text-oneui-text">Hours</span>
          </>
        }
        intro="On a time-of-use meter, a unit used in the evening peak costs more than the same unit at noon — but only during the four peak hours, and the window moves with the seasons. This tool shows the current window live, the full seasonal timetable, and how to shift load out of the expensive hours."
      />

      <div className="bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-6 sm:p-8 space-y-6">
        <div
          role="status"
          className="flex items-center gap-3 bg-surface-2 rounded-2xl border border-line px-4 py-3"
        >
          <span
            aria-hidden="true"
            className={`w-3 h-3 rounded-full shrink-0 ${
              inPeak ? "bg-oneui-red live-dot" : "bg-oneui-green"
            }`}
          />
          <div className="min-w-0">
            <div className="text-sm font-medium text-ink">
              {!mounted
                ? "Checking Pakistan time…"
                : inPeak
                  ? "Peak hours are on right now — electricity costs more per unit."
                  : "Off-peak right now — the cheaper window is open."}
            </div>
            <div className="text-xs text-ink-3">
              {mounted
                ? `${peakPeriod.label} schedule · Pakistan time (Asia/Karachi).`
                : "Pakistan time (Asia/Karachi)."}
            </div>
          </div>
          <span className="text-xs font-mono-tabular font-semibold text-ink-3 ml-auto shrink-0">
            {pkClock} PKT
          </span>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-ink mb-3">
            Seasonal peak hours — all DISCOs
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-line">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-surface-2">
                  <th className="px-4 py-3 font-semibold text-ink whitespace-nowrap">
                    Months
                  </th>
                  <th className="px-4 py-3 font-semibold text-ink whitespace-nowrap">
                    Peak hours
                  </th>
                  <th className="px-4 py-3 font-semibold text-ink whitespace-nowrap">
                    Off-peak
                  </th>
                  <th className="px-4 py-3 font-semibold text-ink">
                    Why the window sits here
                  </th>
                </tr>
              </thead>
              <tbody>
                {PEAK_PERIODS.map((period) => {
                  const current =
                    mounted && period.label === peakPeriod.label;
                  return (
                    <tr
                      key={period.label}
                      className="border-t border-line bg-white dark:bg-surface"
                    >
                      <td className="px-4 py-3 font-medium text-ink whitespace-nowrap">
                        {period.monthsLabel}
                        {current && (
                          <span className="ml-2 text-xs font-medium text-oneui-text bg-oneui-soft rounded-full px-2.5 py-0.5">
                            Current season
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 font-mono-tabular font-semibold text-ink whitespace-nowrap">
                        {peakHoursLabel(period)}
                      </td>
                      <td className="px-4 py-3 text-ink-2 whitespace-nowrap">
                        Remaining 20 hours
                      </td>
                      <td className="px-4 py-3 text-ink-2">{period.blurb}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-ink mb-3">
            K-Electric (Karachi) has different peak hours
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-line">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-surface-2">
                  <th className="px-4 py-3 font-semibold text-ink whitespace-nowrap">
                    Months
                  </th>
                  <th className="px-4 py-3 font-semibold text-ink whitespace-nowrap">
                    Peak hours (K-Electric)
                  </th>
                  <th className="px-4 py-3 font-semibold text-ink whitespace-nowrap">
                    Off-peak
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-line bg-white dark:bg-surface">
                  <td className="px-4 py-3 font-medium text-ink whitespace-nowrap">
                    November – March
                  </td>
                  <td className="px-4 py-3 font-mono-tabular font-semibold text-ink whitespace-nowrap">
                    6:00 PM – 10:00 PM
                  </td>
                  <td className="px-4 py-3 text-ink-2 whitespace-nowrap">
                    Remaining 20 hours
                  </td>
                </tr>
                <tr className="border-t border-line bg-white dark:bg-surface">
                  <td className="px-4 py-3 font-medium text-ink whitespace-nowrap">
                    April – October
                  </td>
                  <td className="px-4 py-3 font-mono-tabular font-semibold text-ink whitespace-nowrap">
                    6:30 PM – 10:30 PM
                  </td>
                  <td className="px-4 py-3 text-ink-2 whitespace-nowrap">
                    Remaining 20 hours
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-ink-3 mt-3">
            In December, Karachi&apos;s peak starts an hour later than the
            rest of the country (6 PM instead of 5 PM).
          </p>
        </div>

        <WarningCallout text="Peak hours change your bill only if you have a time-of-use (ToU) meter — sanctioned load 5 kW or more, tariff A-1(b). Homes below 5 kW pay the single-rate tariff A-1(a): for them a unit at 8 PM costs exactly the same as a unit at noon, and what matters is only the month's total units." />

        <div>
          <h2 className="text-lg font-semibold text-ink mb-3">
            Peak vs off-peak rates
          </h2>
          <p className="text-sm text-ink-2 leading-relaxed">
            As of August 2026 under S.R.O. 279(I)/2026, a residential ToU
            unit costs Rs 46.85 in peak hours and Rs 34.53 off-peak — a
            difference of Rs 12.32 per unit. Commercial ToU is Rs 43.82 peak
            and Rs 35.15 off-peak. Rates are revised by notification, so
            treat these as the reference figures and check your own bill for
            the current ones. The peak window applies seven days a week —
            no Sunday or public-holiday exemption is written into the
            tariff.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-ink mb-3">
            Ways to pay less during peak hours
          </h2>
          <ul className="space-y-3 text-sm text-ink-2">
            {TIPS.map((tip) => (
              <li key={tip.title} className="flex gap-3">
                <CheckCircle2
                  className="w-5 h-5 shrink-0 text-oneui-text"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-ink">{tip.title}</strong>{" "}
                  {tip.text}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-xs text-ink-3">
          <Clock className="w-3.5 h-3.5 inline-block mr-1 align-text-bottom" aria-hidden="true" />
          Schedules from the NEPRA schedule of tariff for the former WAPDA
          distribution companies. If NEPRA changes a window by notification,
          this page follows the single schedule in the site&apos;s peak-hours
          data.
        </p>
        <p className="text-xs text-ink-3">
          Source:{" "}
          <a
            href="https://www.nepra.org.pk"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-oneui-text hover:underline"
          >
            NEPRA — the regulator that sets the tariff
          </a>
          .
        </p>
      </div>

      <GuideLink
        href="/guides/wapda-peak-hours-schedule/"
        title="WAPDA Peak Hours Schedule — the full guide"
        text="The seasonal timetable, who it applies to, and how to tell if you are on a ToU meter — in one plain-language guide."
      />
      <ToolFaq
        items={PEAK_HOURS_TOOL_FAQS}
        heading="Frequently asked questions about peak hours"
      />
    </div>
  );
}
