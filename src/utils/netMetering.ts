/**
 * Solar netting — two regimes, because NEPRA changed the rules in 2026.
 *
 * NEW CONNECTIONS — net billing (NEPRA (Prosumer) Regulations, 2026,
 * notified 9 February 2026 as SRO 251(I)/2026, replacing the 2015 net
 * metering regulations): imports and exports are priced separately.
 * Imports are billed at the normal tariff (via
 * calculateElectricityEstimate); exports are credited at the national
 * average energy purchase price (NAEPP). NEPRA used Rs 8.13/unit for
 * April–June 2026 (SRO 1501(I)/2026, 7 September 2026); early reports
 * quoted Rs 10–11. The rate is revised by NEPRA notification, so the
 * tool defaults to 8.13 and leaves the field editable.
 *
 * EXISTING AGREEMENTS — old net metering: agreements signed before
 * 9 February 2026 keep the old terms until they expire (amendment of
 * 2 April 2026). Units are netted one-for-one; a surplus is credited at
 * the old rate — NEPRA used Rs 25.32/unit for April–June 2026
 * (SRO 1501(I)/2026). The tool defaults to 25.32 and leaves it editable.
 *
 * Nothing here is a fixed rate: both export rates are editable inputs
 * with the dated source shown next to them.
 */

import {
  calculateElectricityEstimate,
  CURRENT_FPA_RATE,
  CURRENT_QTA_RATE,
  type ConsumerType,
} from "./calculator";

/** NEPRA's NAEPP figure for Apr–Jun 2026 (SRO 1501(I)/2026). Editable. */
export const NET_BILLING_EXPORT_RATE_DEFAULT = 8.13;
/** NEPRA's old net-metering export figure for Apr–Jun 2026 (SRO 1501(I)/2026). Editable. */
export const LEGACY_EXPORT_RATE_DEFAULT = 25.32;

export interface NettingCommonInput {
  importUnits: number;
  exportUnits: number;
  consumerType: ConsumerType;
  sanctionedLoadKw: number;
  isFiler: boolean;
}

export interface NetBillingResult {
  importBill: number;
  importSlabLabel: string;
  exportCredit: number;
  /** Amount payable this month after the export credit (never below 0). */
  netPayable: number;
  /** Export credit left over after covering the import bill, carried forward. */
  surplusCredit: number;
}

/** Net billing (new connections): import bill minus export credit. */
export function calculateNetBilling(
  input: NettingCommonInput & { exportRatePerUnit: number },
): NetBillingResult {
  const importUnits = Math.max(0, Math.round(input.importUnits || 0));
  const exportUnits = Math.max(0, Math.round(input.exportUnits || 0));
  const exportRate = Math.max(0, input.exportRatePerUnit || 0);
  const estimate = calculateElectricityEstimate({
    units: importUnits,
    consumerType: input.consumerType,
    sanctionedLoadKw: input.sanctionedLoadKw,
    fpaRatePerUnit: CURRENT_FPA_RATE,
    qtaRatePerUnit: CURRENT_QTA_RATE,
    electricityDutyRate: 0,
    isFiler: input.isFiler,
  });
  const exportCredit = Math.round(exportUnits * exportRate);
  const netPayable = Math.max(0, estimate.totalEstimatedBill - exportCredit);
  const surplusCredit = Math.max(
    0,
    exportCredit - estimate.totalEstimatedBill,
  );
  return {
    importBill: estimate.totalEstimatedBill,
    importSlabLabel: estimate.slabLabel,
    exportCredit,
    netPayable,
    surplusCredit,
  };
}

export interface LegacyNetMeteringResult {
  /** Import minus export; negative means a surplus month. */
  netUnits: number;
  surplusUnits: number;
  /** Estimated bill for the netted units (Rs 0 when the month is a surplus). */
  bill: number;
  billSlabLabel: string;
  /** Credit for surplus units at the old export rate. */
  surplusCredit: number;
}

/** Old net metering (pre-9-Feb-2026 agreements): units netted one-for-one. */
export function calculateLegacyNetMetering(
  input: NettingCommonInput & { exportRatePerUnit: number },
): LegacyNetMeteringResult {
  const importUnits = Math.max(0, Math.round(input.importUnits || 0));
  const exportUnits = Math.max(0, Math.round(input.exportUnits || 0));
  const exportRate = Math.max(0, input.exportRatePerUnit || 0);
  const netUnits = importUnits - exportUnits;
  const surplusUnits = Math.max(0, -netUnits);
  const estimate = calculateElectricityEstimate({
    units: Math.max(0, netUnits),
    consumerType: input.consumerType,
    sanctionedLoadKw: input.sanctionedLoadKw,
    fpaRatePerUnit: CURRENT_FPA_RATE,
    qtaRatePerUnit: CURRENT_QTA_RATE,
    electricityDutyRate: 0,
    isFiler: input.isFiler,
  });
  return {
    netUnits,
    surplusUnits,
    bill: estimate.totalEstimatedBill,
    billSlabLabel: estimate.slabLabel,
    surplusCredit: Math.round(surplusUnits * exportRate),
  };
}
