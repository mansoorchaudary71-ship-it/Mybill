/**
 * Late payment surcharge (LPS) on a Pakistani electricity bill.
 *
 * Verified rule — NEPRA tariff determinations of 7 January 2026
 * (general conditions, same wording for LESCO, MEPCO, PESCO, HESCO and
 * the other DISCOs; K-Electric's customer FAQ cites SRO 1035, in force
 * from 1 October 2024, and says the rates are uniform across Pakistan):
 * - Paid in full by the due date: no surcharge.
 * - Paid in full within 3 days after the due date: 5%.
 * - Paid 4 or more days after the due date: 10%.
 * The percentage is worked out on the amount billed, excluding
 * government taxes and duties — so the caller should pass the
 * ex-tax billed amount when it is known; when only the payable total
 * is known the result is an upper estimate, and the tool says so.
 */

export type LateSurchargeBand = "on-time" | "within-3-days" | "late";

/** Surcharge rate (as a fraction) for a given number of days overdue. */
export function lateSurchargeRate(daysOverdue: number): number {
  if (!Number.isFinite(daysOverdue) || daysOverdue <= 0) return 0;
  if (daysOverdue <= 3) return 0.05;
  return 0.1;
}

export function lateSurchargeBand(daysOverdue: number): LateSurchargeBand {
  if (!Number.isFinite(daysOverdue) || daysOverdue <= 0) return "on-time";
  if (daysOverdue <= 3) return "within-3-days";
  return "late";
}

export interface LateSurchargeResult {
  daysOverdue: number;
  band: LateSurchargeBand;
  /** Surcharge rate as a fraction (0, 0.05 or 0.10). */
  rate: number;
  /** Surcharge in rupees, rounded to whole rupees. */
  surcharge: number;
  /** Amount + surcharge, in rupees. */
  totalAfterDueDate: number;
}

/**
 * Work out the surcharge on `baseAmount` (the amount billed excluding
 * taxes and duties when known, otherwise the payable total — see above).
 */
export function calculateLateSurcharge(
  baseAmount: number,
  daysOverdue: number,
): LateSurchargeResult {
  const amount = Math.max(0, Math.round(baseAmount || 0));
  const overdue = Math.max(0, Math.floor(daysOverdue || 0));
  const rate = lateSurchargeRate(overdue);
  const surcharge = Math.round(amount * rate);
  return {
    daysOverdue: overdue,
    band: lateSurchargeBand(overdue),
    rate,
    surcharge,
    totalAfterDueDate: amount + surcharge,
  };
}
