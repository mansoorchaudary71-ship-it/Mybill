/**
 * Peak-hours schedule — the ONE source of truth for the DISCO peak
 * windows, used by the home peak widget and by the Peak Hours guide
 * (src/data/routes/guides.ts builds its table from this file).
 *
 * The four periods are the NEPRA schedule of tariff for the former
 * WAPDA distribution companies (LESCO, IESCO, MEPCO, FESCO, GEPCO,
 * PESCO, HESCO, HAZECO, SEPCO, QESCO, TESCO). The peak block is always
 * four hours; only its position moves with the seasons. K-Electric is
 * different — a two-season split on its own tariff page (Nov–Mar 6–10
 * PM, Apr–Oct 6:30–10:30 PM) — and is NOT covered here.
 *
 * Verify against current NEPRA/DISCO notice: the windows move only by
 * notification, so if NEPRA changes a date, change it here once and
 * every surface follows.
 */

export interface PeakPeriod {
  /** Months (1-based, e.g. 12 = December) this period covers. */
  months: number[];
  /** Short label, e.g. "Dec – Feb". */
  label: string;
  /** Full months label, e.g. "December – February". */
  monthsLabel: string;
  /** Peak window start, 24-hour clock. */
  startHour: number;
  /** Peak window end, 24-hour clock. */
  endHour: number;
  /** One plain-language line about this season. */
  blurb: string;
}

export const PEAK_PERIODS: PeakPeriod[] = [
  {
    months: [12, 1, 2],
    label: "Dec – Feb",
    monthsLabel: "December – February",
    startHour: 17,
    endHour: 21,
    blurb:
      "Shorter days move the rush earlier: lights, heaters and geysers all switch on as people reach home.",
  },
  {
    months: [3, 4, 5],
    label: "Mar – May",
    monthsLabel: "March – May",
    startHour: 18,
    endHour: 22,
    blurb:
      "Spring evenings: the window moves an hour later as the days lengthen.",
  },
  {
    months: [6, 7, 8],
    label: "Jun – Aug",
    monthsLabel: "June – August",
    startHour: 19,
    endHour: 23,
    blurb:
      "Long, hot evenings: fans and air conditioners push demand up after sunset, so the expensive window runs later.",
  },
  {
    months: [9, 10, 11],
    label: "Sep – Nov",
    monthsLabel: "September – November",
    startHour: 18,
    endHour: 22,
    blurb:
      "Autumn evenings: the window steps back an hour as sunset comes earlier.",
  },
];

/** The period a 1-based month falls in (defaults to Dec–Feb). */
export function peakPeriodForMonth(month: number): PeakPeriod {
  return (
    PEAK_PERIODS.find((p) => p.months.includes(month)) ?? PEAK_PERIODS[0]
  );
}

function hourLabel(hour24: number): string {
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  const suffix = hour24 < 12 ? "AM" : "PM";
  return `${hour12}:00 ${suffix}`;
}

/** "5:00 PM – 9:00 PM" for a period. */
export function peakHoursLabel(period: PeakPeriod): string {
  return `${hourLabel(period.startHour)} – ${hourLabel(period.endHour)}`;
}
