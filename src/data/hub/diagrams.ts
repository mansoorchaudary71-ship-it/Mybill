/**
 * Clean backup skeleton — shell records only.
 *
 * This branch (backup-clean-skeleton) preserves the core app, UI and
 * tools with the bulk page copy stripped out. Each record below keeps
 * its route, title, description and breadcrumbs so the page can be
 * rebuilt from verified sources; the full copy lives on the main
 * branch. See BACKUP_MANIFEST.md at the repo root.
 */

import type { DiagramId } from "./hubTypes";

export interface HubDiagram {
  /** Inline SVG markup (rendered with dangerouslySetInnerHTML). */
  svg: string;
  /** Figure caption shown under the diagram. */
  caption: string;
  /** Descriptive alt text (role="img" + aria-label) where set. */
  alt?: string;
}

const SHELL_DIAGRAM: HubDiagram = {
  svg: '<svg viewBox="0 0 360 120" xmlns="http://www.w3.org/2000/svg" role="img" width="100%"><rect x="8" y="8" width="344" height="104" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/></svg>',
  caption: "Shell diagram in the clean backup skeleton.",
};

export const HIMMAT_FLOW_DIAGRAM: HubDiagram = SHELL_DIAGRAM;

export const DIAGRAMS: Record<DiagramId, HubDiagram> = {
  "bill-electric": SHELL_DIAGRAM,
  "bill-gas": SHELL_DIAGRAM,
  "bill-water": SHELL_DIAGRAM,
  "parcel-receipt": SHELL_DIAGRAM,
  "roll-bbte-quetta": SHELL_DIAGRAM,
  "roll-bbise-quetta": SHELL_DIAGRAM,
  "roll-kpbte": SHELL_DIAGRAM,
  "roll-kpttb": SHELL_DIAGRAM,
  "roll-pbte": SHELL_DIAGRAM,
  "roll-pec": SHELL_DIAGRAM,
  "roll-sbte-karachi": SHELL_DIAGRAM,
  "roll-sindh-ttb": SHELL_DIAGRAM,
  "roll-bise-peshawar": SHELL_DIAGRAM,
  "roll-bise-abbottabad": SHELL_DIAGRAM,
  "roll-bise-mardan": SHELL_DIAGRAM,
  "roll-bise-swat": SHELL_DIAGRAM,
  "roll-bise-bannu": SHELL_DIAGRAM,
  "roll-bise-kohat": SHELL_DIAGRAM,
  "roll-bise-malakand": SHELL_DIAGRAM,
  "roll-bise-dikhan": SHELL_DIAGRAM,
  "roll-bise-lahore": SHELL_DIAGRAM,
  "roll-bise-rawalpindi": SHELL_DIAGRAM,
  "roll-bise-multan": SHELL_DIAGRAM,
  "roll-bise-faisalabad": SHELL_DIAGRAM,
  "roll-bise-gujranwala": SHELL_DIAGRAM,
  "roll-bise-bahawalpur": SHELL_DIAGRAM,
  "roll-bise-sargodha": SHELL_DIAGRAM,
  "roll-bise-sahiwal": SHELL_DIAGRAM,
  "roll-bise-dgkhan": SHELL_DIAGRAM,
  "roll-biek-karachi": SHELL_DIAGRAM,
  "roll-bsek-karachi": SHELL_DIAGRAM,
  "roll-bise-hyderabad": SHELL_DIAGRAM,
  "roll-bise-sukkur": SHELL_DIAGRAM,
  "roll-bise-larkana": SHELL_DIAGRAM,
  "roll-bise-mirpurkhas": SHELL_DIAGRAM,
  "challan-traffic-kp": SHELL_DIAGRAM,
  "challan-traffic-sindh": SHELL_DIAGRAM,
  "challan-32a-punjab": SHELL_DIAGRAM,
  "challan-32a-sindh": SHELL_DIAGRAM,
  "challan-32a-balochistan": SHELL_DIAGRAM,
  "challan-32a-kp": SHELL_DIAGRAM,
  "psid-fpsc": SHELL_DIAGRAM,
  "psid-kppsc": SHELL_DIAGRAM,
  "psid-spsc": SHELL_DIAGRAM,
  "psid-ppsc": SHELL_DIAGRAM,
  "psid-bpsc": SHELL_DIAGRAM,
  "psid-epay-punjab": SHELL_DIAGRAM,
  "psid-epay-sindh": SHELL_DIAGRAM,
  "cnic-card": SHELL_DIAGRAM,
  "eobi-card": SHELL_DIAGRAM,
  "fard-punjab": SHELL_DIAGRAM,
  "fard-kp": SHELL_DIAGRAM,
  "fard-sindh": SHELL_DIAGRAM,
  "fard-balochistan": SHELL_DIAGRAM,
  "fard-pulse": SHELL_DIAGRAM,
  "licence-punjab": SHELL_DIAGRAM,
  "licence-kp": SHELL_DIAGRAM,
  "licence-sindh": SHELL_DIAGRAM,
  "licence-quetta": SHELL_DIAGRAM,
  "licence-food": SHELL_DIAGRAM,
  "tax-fbr-atl": SHELL_DIAGRAM,
  "tax-bst03": SHELL_DIAGRAM,
  "tax-kst03": SHELL_DIAGRAM,
  "tax-pra": SHELL_DIAGRAM,
  "tax-sst03": SHELL_DIAGRAM,
  "loan-housing": SHELL_DIAGRAM,
  "loan-business-pmyb": SHELL_DIAGRAM,
  "loan-business-ehsaas": SHELL_DIAGRAM,
  "loan-akhuwat": SHELL_DIAGRAM,
  "loan-asaan-karobar": SHELL_DIAGRAM,
  "loan-apni-chhat": SHELL_DIAGRAM,
  "scholarship-beef": SHELL_DIAGRAM,
  "scholarship-hec": SHELL_DIAGRAM,
  "scholarship-wwf": SHELL_DIAGRAM,
  "scholarship-honhaar": SHELL_DIAGRAM,
  "scholarship-peef": SHELL_DIAGRAM,
  "scholarship-sef": SHELL_DIAGRAM,
  "imei-phone": SHELL_DIAGRAM,
  "prize-bond": SHELL_DIAGRAM,
  "domicile-receipt": SHELL_DIAGRAM,
  "vehicle-reg-balochistan": SHELL_DIAGRAM,
  "vehicle-reg-kp": SHELL_DIAGRAM,
  "degree-certificate": SHELL_DIAGRAM,
  "tracking-receipt": SHELL_DIAGRAM,
  "himmat-flow": SHELL_DIAGRAM,
};
