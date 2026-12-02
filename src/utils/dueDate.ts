const MONTHS: Record<string, number> = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11,
};

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

/**
 * Parse a due date from either format the site handles:
 * - PITC bills: "11 DEC 26" / "11 Dec 2026" / "11-DEC-26" (DD MMM YY[YY])
 * - Tracked bills (date input): ISO "2026-12-18"
 * Returns null when the value cannot be parsed. Two-digit years 00–69 mean
 * 2000–2069, 70–99 mean 1970–1999.
 */
export function parseDueDate(
  value: string | undefined | null,
): Date | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;

  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (iso) {
    const d = new Date(
      Number(iso[1]),
      Number(iso[2]) - 1,
      Number(iso[3]),
    );
    return Number.isNaN(d.getTime()) ? null : d;
  }

  const pitc =
    /^(\d{1,2})[\s-]+([A-Za-z]{3,9})[\s-]+(\d{2}|\d{4})$/.exec(trimmed);
  if (pitc) {
    const month = MONTHS[pitc[2].slice(0, 3).toLowerCase()];
    if (month === undefined) return null;
    const day = Number(pitc[1]);
    let year = Number(pitc[3]);
    if (pitc[3].length === 2) year += year <= 69 ? 2000 : 1900;
    const d = new Date(year, month, day);
    // Reject impossible dates such as 32 DEC (the Date constructor rolls over).
    if (
      d.getDate() !== day ||
      d.getMonth() !== month ||
      d.getFullYear() !== year
    ) {
      return null;
    }
    return d;
  }

  return null;
}

/**
 * Whole calendar days from `now` until the due date: positive means days
 * left, 0 means due today, negative means overdue. Null when unparseable.
 */
export function daysUntilDue(
  value: string | undefined | null,
  now: Date = new Date(),
): number | null {
  const due = parseDueDate(value);
  if (!due) return null;
  const diffMs = startOfDay(due).getTime() - startOfDay(now).getTime();
  return Math.round(diffMs / 86_400_000);
}

/**
 * Plain-language countdown: "Due today", "Due tomorrow", "Due in 5 days",
 * "Overdue by 3 days". Null when the date cannot be parsed.
 */
export function dueDateLabel(
  value: string | undefined | null,
  now: Date = new Date(),
): string | null {
  const days = daysUntilDue(value, now);
  if (days === null) return null;
  if (days === 0) return 'Due today';
  if (days === 1) return 'Due tomorrow';
  if (days === -1) return 'Overdue by 1 day';
  if (days > 1) return `Due in ${days} days`;
  return `Overdue by ${-days} days`;
}
