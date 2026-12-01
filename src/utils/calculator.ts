export interface ElectricityEstimateInput {
  units: number;
  isProtected: boolean;
  isThreePhase: boolean;
  fpaRatePerUnit: number;
}

export interface ElectricityEstimateResult {
  units: number;
  slabLabel: string;
  energyCost: number;
  fixedCharges: number;
  fpaAmount: number;
  fcSurcharge: number;
  electricityDuty: number;
  tvFee: number;
  gstAmount: number;
  incomeTax: number;
  totalEstimatedBill: number;
  effectiveRatePerUnit: number;
}

/**
 * Computes an estimated Pakistani WAPDA/DISCO domestic electricity bill
 * across progressive NEPRA tariff slabs, surcharges, and statutory taxes.
 */
export function calculateElectricityEstimate(
  input: ElectricityEstimateInput
): ElectricityEstimateResult {
  const units = Math.max(0, Math.min(5000, Math.round(input.units || 0)));
  const fpaRate = Math.max(0, input.fpaRatePerUnit || 0);

  let energyCost = 0;
  let slabLabel = '0 - 100 Units';

  if (units === 0) {
    energyCost = 0;
    slabLabel = 'Zero Consumption';
  } else if (input.isProtected && units <= 200) {
    if (units <= 100) {
      energyCost = units * 11.69;
      slabLabel = 'Protected (1 - 100 Units)';
    } else {
      energyCost = 100 * 11.69 + (units - 100) * 14.16;
      slabLabel = 'Protected (101 - 200 Units)';
    }
  } else {
    if (units <= 100) {
      energyCost = units * 23.59;
      slabLabel = 'Unprotected (1 - 100 Units)';
    } else if (units <= 200) {
      energyCost = 100 * 23.59 + (units - 100) * 30.07;
      slabLabel = 'Unprotected (101 - 200 Units)';
    } else if (units <= 300) {
      energyCost = 100 * 23.59 + 100 * 30.07 + (units - 200) * 34.26;
      slabLabel = 'Slab 201 - 300 Units';
    } else if (units <= 400) {
      energyCost = units * 39.15;
      slabLabel = 'Slab 301 - 400 Units';
    } else if (units <= 500) {
      energyCost = units * 41.36;
      slabLabel = 'Slab 401 - 500 Units';
    } else if (units <= 600) {
      energyCost = units * 42.78;
      slabLabel = 'Slab 501 - 600 Units';
    } else if (units <= 700) {
      energyCost = units * 43.92;
      slabLabel = 'Slab 601 - 700 Units';
    } else {
      energyCost = units * 48.84;
      slabLabel = 'Above 700 Units';
    }
  }

  const roundedEnergy = Math.round(energyCost);
  const fixedCharges = input.isThreePhase ? 1000 : units > 300 ? 400 : 200;
  const fpaAmount = Math.round(units * fpaRate);
  const fcSurcharge = Math.round(units * 3.23);
  const electricityDuty = Math.round(roundedEnergy * 0.015);
  const tvFee = 35;

  const taxableBase = roundedEnergy + fixedCharges + fpaAmount + fcSurcharge;
  const gstAmount = Math.round(taxableBase * 0.18);
  const preTaxSubtotal = taxableBase + electricityDuty + tvFee + gstAmount;
  const incomeTax = preTaxSubtotal >= 25000 ? Math.round(preTaxSubtotal * 0.075) : 0;

  const totalEstimatedBill = preTaxSubtotal + incomeTax;
  const effectiveRatePerUnit = units > 0 ? Number((totalEstimatedBill / units).toFixed(2)) : 0;

  return {
    units,
    slabLabel,
    energyCost: roundedEnergy,
    fixedCharges,
    fpaAmount,
    fcSurcharge,
    electricityDuty,
    tvFee,
    gstAmount,
    incomeTax,
    totalEstimatedBill,
    effectiveRatePerUnit,
  };
}
