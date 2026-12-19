export type ConsumerType = 'lifeline' | 'protected' | 'unprotected';

export interface ElectricityEstimateInput {
  units: number;
  consumerType: ConsumerType;
  /** Sanctioned load in kW, printed on the bill. Sets the fixed charge. */
  sanctionedLoadKw: number;
  /** Fuel price adjustment, Rs/unit. Changes monthly — pass the current one. */
  fpaRatePerUnit: number;
  /** Quarterly tariff adjustment, Rs/unit. Changes quarterly. */
  qtaRatePerUnit: number;
  /**
   * Electricity duty as a fraction (0.015 = 1.5%). Default 0: the duty was
   * removed from most Punjab bills in July 2025 and varies by province, so
   * it is only added when the visitor's own bill still shows a duty line.
   */
  electricityDutyRate: number;
  /** Income tax (7.5% above Rs 25,000) applies only to non-filers. */
  isFiler: boolean;
}

export interface ElectricityEstimateResult {
  units: number;
  consumerType: ConsumerType;
  slabLabel: string;
  energyCost: number;
  fixedCharges: number;
  fpaAmount: number;
  qtaAmount: number;
  fcSurcharge: number;
  electricityDuty: number;
  gstAmount: number;
  incomeTax: number;
  minimumChargeApplied: boolean;
  totalEstimatedBill: number;
  effectiveRatePerUnit: number;
}

/**
 * Current adjustment defaults, dated so a stale value is visible, not silent.
 * Fuel adjustment (FFCA) Rs 2.86/unit and QTA Rs 1.1948/unit for
 * December 2026–February 2027 bills, verified 2026-12-19 from NEPRA's
 * own documents: FFCA decision 8 Dec 2026 (S.R.O. 2353(I)/2026) and QTA
 * notification S.R.O. 2356(I)/2026, 9 Dec 2026 (Q3 CY2026). QTA does not
 * apply to lifeline,
 * incremental-package or prepaid consumers; lifeline is exempt below,
 * the other two are not modelled. Both rates change — the estimator UI
 * lets the visitor overwrite them from their own bill.
 */
export const CURRENT_FPA_RATE = 2.86;
export const CURRENT_QTA_RATE = 1.1948;
export const TARIFF_SOURCE =
  'NEPRA uniform tariff, S.R.O. 279(I)/2026 (12 Feb 2026)';

/**
 * Unprotected slabs: every unit is charged at the rate of the slab the
 * month's total falls into (the "slab cliff"). Fixed charge is per kW of
 * sanctioned load. Rates: NEPRA uniform tariff, S.R.O. 279(I)/2026.
 */
const UNPROTECTED_SLABS: Array<{
  maxUnits: number;
  rate: number;
  fixedPerKw: number;
  label: string;
}> = [
  { maxUnits: 100, rate: 22.44, fixedPerKw: 275, label: 'Unprotected (1 - 100 Units)' },
  { maxUnits: 200, rate: 28.91, fixedPerKw: 300, label: 'Unprotected (101 - 200 Units)' },
  { maxUnits: 300, rate: 33.1, fixedPerKw: 350, label: 'Slab 201 - 300 Units' },
  { maxUnits: 400, rate: 36.46, fixedPerKw: 400, label: 'Slab 301 - 400 Units' },
  { maxUnits: 500, rate: 38.95, fixedPerKw: 500, label: 'Slab 401 - 500 Units' },
  { maxUnits: 600, rate: 40.22, fixedPerKw: 675, label: 'Slab 501 - 600 Units' },
  { maxUnits: 700, rate: 41.85, fixedPerKw: 675, label: 'Slab 601 - 700 Units' },
  { maxUnits: Infinity, rate: 47.2, fixedPerKw: 675, label: 'Above 700 Units' },
];

/**
 * Computes an estimated Pakistani domestic (A-1, under 5 kW) electricity bill
 * from the NEPRA uniform tariff notified as S.R.O. 279(I)/2026 (12 Feb 2026).
 *
 * Method (each line rounded to whole rupees, then summed):
 * - Lifeline (≤100 units): 3.95/unit to 50, 7.74/unit for 51–100. No fixed
 *   charge, no FPA/QTA, no FC surcharge, no GST, no duty. Minimum bill
 *   Rs 75.
 * - Protected (≤200 units in each of the last 6 months): the benefit of one
 *   previous slab — first 100 units at 10.54, the rest at 13.01; fixed
 *   charge 200/kW (1–100) or 300/kW (101–200); FC/DSS surcharge 0.43/unit.
 *   Above 200 units the month is billed as unprotected.
 * - Unprotected: all units at the slab rate; fixed charge per kW by slab;
 *   FC/DSS surcharge 3.23/unit.
 * - GST 18% on energy + fixed + FPA + QTA + FC surcharge. (Cross-checked
 *   against published worked examples: 100 units protected, 1 kW → Rs 1,871;
 *   300 units unprotected, 2 kW → Rs 15,122 at Dec 2026–Feb 2027
 *   adjustment defaults.)
 * - Electricity duty 1.5% of energy + fixed, only when the caller passes a
 *   rate — it was removed from most Punjab bills in July 2025.
 * - Income tax 7.5% of the pre-tax subtotal when it reaches Rs 25,000 and
 *   the consumer is not a filer. No TV/PTV fee (removed July 2025).
 * - Time-of-use connections (sanctioned load 5 kW+) are not covered.
 */
export function calculateElectricityEstimate(
  input: ElectricityEstimateInput,
): ElectricityEstimateResult {
  const units = Math.max(0, Math.min(5000, Math.round(input.units || 0)));
  const loadKw = Math.max(0, Math.min(100, input.sanctionedLoadKw || 0));
  const fpaRate = Math.max(0, input.fpaRatePerUnit || 0);
  const qtaRate = Math.max(0, input.qtaRatePerUnit || 0);
  const dutyRate = Math.max(0, Math.min(1, input.electricityDutyRate || 0));

  const zero: ElectricityEstimateResult = {
    units,
    consumerType: input.consumerType,
    slabLabel: 'Zero Consumption',
    energyCost: 0,
    fixedCharges: 0,
    fpaAmount: 0,
    qtaAmount: 0,
    fcSurcharge: 0,
    electricityDuty: 0,
    gstAmount: 0,
    incomeTax: 0,
    minimumChargeApplied: false,
    totalEstimatedBill: 0,
    effectiveRatePerUnit: 0,
  };
  if (units === 0) return zero;

  // Lifeline ends above 100 units in a month: fall back to protected
  // (≤200) or unprotected (>200) rates below. Protected above 200 units is
  // billed as unprotected for that month.
  let effectiveType: ConsumerType = input.consumerType;
  if (effectiveType === 'lifeline' && units > 100) {
    effectiveType = units <= 200 ? 'protected' : 'unprotected';
  }
  if (effectiveType === 'protected' && units > 200) {
    effectiveType = 'unprotected';
  }
  // Remember the fallback before the lifeline branch returns early.
  const lifelineFallback =
    input.consumerType === 'lifeline' && effectiveType !== 'lifeline';

  // Lifeline: energy only, minimum bill Rs 75, exempt from GST/FPA/QTA.
  if (effectiveType === 'lifeline') {
    const rawEnergy =
      units <= 50 ? units * 3.95 : 50 * 3.95 + (units - 50) * 7.74;
    const energyCost = Math.round(rawEnergy);
    const minimumChargeApplied = energyCost < 75;
    const totalEstimatedBill = minimumChargeApplied ? 75 : energyCost;
    return {
      ...zero,
      consumerType: 'lifeline',
      slabLabel:
        units <= 50 ? 'Lifeline (Up to 50 Units)' : 'Lifeline (51 - 100 Units)',
      energyCost,
      minimumChargeApplied,
      totalEstimatedBill,
      effectiveRatePerUnit: Number((totalEstimatedBill / units).toFixed(2)),
    };
  }

  // Protected above 200 units is billed as unprotected for that month.
  // (effectiveType already accounts for the lifeline and protected fallbacks.)
  let energyCost = 0;
  let slabLabel = '';
  let fixedPerKw = 0;

  if (effectiveType === 'protected') {
    if (units <= 100) {
      energyCost = units * 10.54;
      slabLabel = 'Protected (1 - 100 Units)';
      fixedPerKw = 200;
    } else {
      energyCost = 100 * 10.54 + (units - 100) * 13.01;
      slabLabel = 'Protected (101 - 200 Units)';
      fixedPerKw = 300;
    }
  } else {
    const slab = UNPROTECTED_SLABS.find((s) => units <= s.maxUnits)!;
    energyCost = units * slab.rate;
    slabLabel = slab.label;
    fixedPerKw = slab.fixedPerKw;
  }

  const roundedEnergy = Math.round(energyCost);
  const fixedCharges = Math.round(loadKw * fixedPerKw);
  const fpaAmount = Math.round(units * fpaRate);
  const qtaAmount = Math.round(units * qtaRate);
  const fcRate = effectiveType === 'protected' ? 0.43 : 3.23;
  const fcSurcharge = Math.round(units * fcRate);
  const electricityDuty = Math.round(
    dutyRate * (roundedEnergy + fixedCharges),
  );

  const gstBase =
    roundedEnergy + fixedCharges + fpaAmount + qtaAmount + fcSurcharge;
  const gstAmount = Math.round(gstBase * 0.18);
  const preTaxSubtotal = gstBase + electricityDuty + gstAmount;
  const incomeTax =
    preTaxSubtotal >= 25000 && !input.isFiler
      ? Math.round(preTaxSubtotal * 0.075)
      : 0;

  const totalEstimatedBill = preTaxSubtotal + incomeTax;
  const effectiveRatePerUnit = Number((totalEstimatedBill / units).toFixed(2));

  return {
    units,
    consumerType: effectiveType,
    slabLabel: lifelineFallback
      ? `${slabLabel} — lifeline ends above 100 units`
      : effectiveType === 'unprotected' &&
          input.consumerType === 'protected'
        ? `${slabLabel} — protected lost above 200 units`
        : slabLabel,
    energyCost: roundedEnergy,
    fixedCharges,
    fpaAmount,
    qtaAmount,
    fcSurcharge,
    electricityDuty,
    gstAmount,
    incomeTax,
    minimumChargeApplied: false,
    totalEstimatedBill,
    effectiveRatePerUnit,
  };
}
