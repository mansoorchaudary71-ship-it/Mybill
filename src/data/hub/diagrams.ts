/**
 * Hub in-content schematic diagrams — inline SVG strings.
 *
 * VERIFY-FIRST / SCHEMATIC-ONLY: every diagram is a clearly labelled
 * SAMPLE with fictitious numbers (sample names, sample reference
 * numbers, sample amounts). No real person's data, no real bill, no
 * real document. Each diagram shows the user WHERE on the real
 * document the official portal's input lives (reference number, roll
 * number, PSID, CNIC, card number, khasra/khata, licence number, NTN,
 * loan fields, scholarship fields).
 *
 * STYLE: the existing site language — white cards, sky (#E0F2FE /
 * #0284C7) and teal (#0D9488) accents, slate text, clean lines. The
 * highlighted field is a dashed teal box with a teal label. SVGs are
 * sized by viewBox and scale to the figure width; text stays readable
 * at 360px wide.
 *
 * BUNDLE NOTE: this module is LAZY-loaded (dynamic import) from
 * InstitutionPage only — it never enters the client main chunk. Do
 * NOT statically import it from any main-chunk module.
 */

import type { DiagramId } from "./hubTypes";

export interface HubDiagram {
  /** Inline SVG markup (rendered with dangerouslySetInnerHTML). */
  svg: string;
  /** Figure caption shown under the diagram. */
  caption: string;
}

const SAMPLE_TAG =
  '<text x="340" y="30" text-anchor="end" font-size="10" font-weight="700" fill="#0284C7" letter-spacing="1">SAMPLE</text>';

const CARD_OPEN =
  '<svg viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">';

export const DIAGRAMS: Record<DiagramId, HubDiagram> = {
  "bill-reference": {
    svg: `${CARD_OPEN}
<rect x="8" y="8" width="344" height="214" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="8" y="8" width="344" height="38" rx="12" fill="#E0F2FE"/>
<rect x="8" y="28" width="344" height="18" fill="#E0F2FE"/>
<text x="20" y="32" font-size="14" font-weight="700" fill="#0F172A">LESCO — Electricity Bill</text>${SAMPLE_TAG}
<text x="20" y="68" font-size="12" fill="#64748B">Consumer:</text><text x="110" y="68" font-size="12" font-weight="600" fill="#0F172A">Sample Consumer</text>
<text x="20" y="90" font-size="12" fill="#64748B">Bill month:</text><text x="110" y="90" font-size="12" font-weight="600" fill="#0F172A">NOV 26</text>
<text x="200" y="90" font-size="12" fill="#64748B">Due date:</text><text x="272" y="90" font-size="12" font-weight="600" fill="#0F172A">11 DEC 26</text>
<text x="20" y="112" font-size="12" fill="#64748B">Amount payable:</text><text x="140" y="112" font-size="13" font-weight="700" fill="#0F172A">Rs 1,871</text>
<rect x="20" y="126" width="320" height="48" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="32" y="145" font-size="11" font-weight="700" fill="#0F766E">Reference No. — 14 digits</text>
<text x="32" y="166" font-size="15" font-weight="700" fill="#0F172A" font-family="monospace" letter-spacing="1">01 2345 6789012 3</text>
<text x="180" y="200" text-anchor="middle" font-size="12" font-weight="700" fill="#0D9488">Your 14-digit Reference No. is here</text>
</svg>`,
    caption: "Sample bill — schematic only, not a real bill",
  },

  "roll-number-slip": {
    svg: `${CARD_OPEN}
<rect x="8" y="8" width="344" height="214" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="8" y="8" width="344" height="38" rx="12" fill="#E0F2FE"/>
<rect x="8" y="28" width="344" height="18" fill="#E0F2FE"/>
<text x="20" y="32" font-size="14" font-weight="700" fill="#0F172A">BISE Lahore — Result Slip</text>${SAMPLE_TAG}
<text x="20" y="68" font-size="12" fill="#64748B">Student:</text><text x="110" y="68" font-size="12" font-weight="600" fill="#0F172A">Sample Student</text>
<text x="20" y="90" font-size="12" fill="#64748B">Class:</text><text x="110" y="90" font-size="12" font-weight="600" fill="#0F172A">Matric (10th) — Annual 2026</text>
<text x="20" y="112" font-size="12" fill="#64748B">Marks:</text><text x="110" y="112" font-size="12" font-weight="600" fill="#0F172A">850 / 1100 (sample)</text>
<rect x="20" y="126" width="320" height="48" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="32" y="145" font-size="11" font-weight="700" fill="#0F766E">Roll No. — enter this on the result portal</text>
<text x="32" y="166" font-size="16" font-weight="700" fill="#0F172A" font-family="monospace" letter-spacing="2">123456</text>
<text x="180" y="200" text-anchor="middle" font-size="12" font-weight="700" fill="#0D9488">Your roll number is here</text>
</svg>`,
    caption: "Sample result slip — schematic only, not a real result",
  },

  "challan-psid": {
    svg: `${CARD_OPEN}
<rect x="8" y="8" width="344" height="214" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="8" y="8" width="344" height="38" rx="12" fill="#E0F2FE"/>
<rect x="8" y="28" width="344" height="18" fill="#E0F2FE"/>
<text x="20" y="32" font-size="14" font-weight="700" fill="#0F172A">Traffic Challan — PSID Slip</text>${SAMPLE_TAG}
<text x="20" y="68" font-size="12" fill="#64748B">Vehicle:</text><text x="110" y="68" font-size="12" font-weight="600" fill="#0F172A">LEA-12-3456 (sample)</text>
<text x="20" y="90" font-size="12" fill="#64748B">Offence:</text><text x="110" y="90" font-size="12" font-weight="600" fill="#0F172A">Overspeeding (sample)</text>
<text x="20" y="112" font-size="12" fill="#64748B">Fine:</text><text x="110" y="112" font-size="12" font-weight="600" fill="#0F172A">Rs 500 (sample)</text>
<rect x="20" y="126" width="320" height="48" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="32" y="145" font-size="11" font-weight="700" fill="#0F766E">PSID — pay the challan with this number</text>
<text x="32" y="166" font-size="15" font-weight="700" fill="#0F172A" font-family="monospace" letter-spacing="1">1000 1234 5678 9012</text>
<text x="180" y="200" text-anchor="middle" font-size="12" font-weight="700" fill="#0D9488">Your PSID is here</text>
</svg>`,
    caption: "Sample challan slip — schematic only, not a real challan",
  },

  "cnic-card": {
    svg: `<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="8" y="8" width="344" height="194" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="8" y="8" width="344" height="38" rx="12" fill="#E0F2FE"/>
<rect x="8" y="28" width="344" height="18" fill="#E0F2FE"/>
<text x="20" y="32" font-size="14" font-weight="700" fill="#0F172A">National Identity Card (CNIC)</text>${SAMPLE_TAG}
<rect x="20" y="60" width="52" height="62" rx="6" fill="#E0F2FE" stroke="#0284C7" stroke-dasharray="4 3"/>
<text x="46" y="96" text-anchor="middle" font-size="10" fill="#0284C7">PHOTO</text>
<text x="88" y="76" font-size="12" fill="#64748B">Name:</text><text x="140" y="76" font-size="12" font-weight="600" fill="#0F172A">Sample Citizen</text>
<text x="88" y="98" font-size="12" fill="#64748B">Father:</text><text x="140" y="98" font-size="12" font-weight="600" fill="#0F172A">Sample Father</text>
<text x="88" y="120" font-size="12" fill="#64748B">DOB:</text><text x="140" y="120" font-size="12" font-weight="600" fill="#0F172A">01-01-1990 (sample)</text>
<rect x="20" y="134" width="320" height="42" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="32" y="152" font-size="11" font-weight="700" fill="#0F766E">CNIC No. — 13 digits</text>
<text x="32" y="170" font-size="15" font-weight="700" fill="#0F172A" font-family="monospace" letter-spacing="1">35202-1234567-1</text>
<text x="180" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="#0D9488">Your 13-digit CNIC number is here</text>
</svg>`,
    caption: "Sample CNIC — schematic only, not a real card",
  },

  "health-card": {
    svg: `<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="8" y="8" width="344" height="194" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="8" y="8" width="344" height="38" rx="12" fill="#E0F2FE"/>
<rect x="8" y="28" width="344" height="18" fill="#E0F2FE"/>
<text x="20" y="32" font-size="14" font-weight="700" fill="#0F172A">Sehat Sahulat Card</text>${SAMPLE_TAG}
<text x="20" y="68" font-size="12" fill="#64748B">Head of family:</text><text x="150" y="68" font-size="12" font-weight="600" fill="#0F172A">Sample Citizen</text>
<text x="20" y="90" font-size="12" fill="#64748B">Family members:</text><text x="150" y="90" font-size="12" font-weight="600" fill="#0F172A">6 (sample)</text>
<text x="20" y="112" font-size="12" fill="#64748B">District:</text><text x="150" y="112" font-size="12" font-weight="600" fill="#0F172A">Sample District</text>
<rect x="20" y="126" width="320" height="42" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="32" y="144" font-size="11" font-weight="700" fill="#0F766E">Card No.</text>
<text x="32" y="162" font-size="15" font-weight="700" fill="#0F172A" font-family="monospace" letter-spacing="1">SSC-1234-5678</text>
<text x="180" y="192" text-anchor="middle" font-size="12" font-weight="700" fill="#0D9488">Your health card number is here</text>
</svg>`,
    caption: "Sample health card — schematic only, not a real card",
  },

  "land-fard": {
    svg: `${CARD_OPEN}
<rect x="8" y="8" width="344" height="214" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="8" y="8" width="344" height="38" rx="12" fill="#E0F2FE"/>
<rect x="8" y="28" width="344" height="18" fill="#E0F2FE"/>
<text x="20" y="32" font-size="14" font-weight="700" fill="#0F172A">Fard-e-Malkiat — Land Record</text>${SAMPLE_TAG}
<text x="20" y="68" font-size="12" fill="#64748B">Mauza:</text><text x="110" y="68" font-size="12" font-weight="600" fill="#0F172A">Samplepur</text>
<text x="20" y="90" font-size="12" fill="#64748B">Owner:</text><text x="110" y="90" font-size="12" font-weight="600" fill="#0F172A">Sample Owner</text>
<text x="20" y="112" font-size="12" fill="#64748B">Tehsil / District:</text><text x="150" y="112" font-size="12" font-weight="600" fill="#0F172A">Sample Tehsil</text>
<rect x="20" y="126" width="158" height="48" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="32" y="145" font-size="11" font-weight="700" fill="#0F766E">Khasra No.</text>
<text x="32" y="166" font-size="16" font-weight="700" fill="#0F172A" font-family="monospace">123</text>
<rect x="182" y="126" width="158" height="48" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="194" y="145" font-size="11" font-weight="700" fill="#0F766E">Khata No.</text>
<text x="194" y="166" font-size="16" font-weight="700" fill="#0F172A" font-family="monospace">45</text>
<text x="180" y="200" text-anchor="middle" font-size="12" font-weight="700" fill="#0D9488">Khasra and Khata numbers are here</text>
</svg>`,
    caption: "Sample Fard — schematic only, not a real land record",
  },

  "licence-card": {
    svg: `<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="8" y="8" width="344" height="194" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="8" y="8" width="344" height="38" rx="12" fill="#E0F2FE"/>
<rect x="8" y="28" width="344" height="18" fill="#E0F2FE"/>
<text x="20" y="32" font-size="14" font-weight="700" fill="#0F172A">Driving Licence — Punjab</text>${SAMPLE_TAG}
<rect x="20" y="60" width="52" height="62" rx="6" fill="#E0F2FE" stroke="#0284C7" stroke-dasharray="4 3"/>
<text x="46" y="96" text-anchor="middle" font-size="10" fill="#0284C7">PHOTO</text>
<text x="88" y="76" font-size="12" fill="#64748B">Name:</text><text x="140" y="76" font-size="12" font-weight="600" fill="#0F172A">Sample Driver</text>
<text x="88" y="98" font-size="12" fill="#64748B">Category:</text><text x="140" y="98" font-size="12" font-weight="600" fill="#0F172A">Car / LTV (sample)</text>
<text x="88" y="120" font-size="12" fill="#64748B">Valid:</text><text x="140" y="120" font-size="12" font-weight="600" fill="#0F172A">2026 – 2031 (sample)</text>
<rect x="20" y="134" width="320" height="42" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="32" y="152" font-size="11" font-weight="700" fill="#0F766E">Licence No.</text>
<text x="32" y="170" font-size="15" font-weight="700" fill="#0F172A" font-family="monospace" letter-spacing="1">LHR-12-345678</text>
<text x="180" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="#0D9488">Your licence number is here</text>
</svg>`,
    caption: "Sample driving licence — schematic only, not a real licence",
  },

  "tax-form": {
    svg: `${CARD_OPEN}
<rect x="8" y="8" width="344" height="214" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="8" y="8" width="344" height="38" rx="12" fill="#E0F2FE"/>
<rect x="8" y="28" width="344" height="18" fill="#E0F2FE"/>
<text x="20" y="32" font-size="14" font-weight="700" fill="#0F172A">Income Tax Return — FBR</text>${SAMPLE_TAG}
<text x="20" y="68" font-size="12" fill="#64748B">Taxpayer:</text><text x="110" y="68" font-size="12" font-weight="600" fill="#0F172A">Sample Taxpayer</text>
<text x="20" y="90" font-size="12" fill="#64748B">Tax year:</text><text x="110" y="90" font-size="12" font-weight="600" fill="#0F172A">2026 (sample)</text>
<text x="20" y="112" font-size="12" fill="#64748B">Status:</text><text x="110" y="112" font-size="12" font-weight="600" fill="#0F172A">Filer (sample)</text>
<rect x="20" y="126" width="320" height="48" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="32" y="145" font-size="11" font-weight="700" fill="#0F766E">NTN — National Tax Number</text>
<text x="32" y="166" font-size="16" font-weight="700" fill="#0F172A" font-family="monospace" letter-spacing="1">1234567-8</text>
<text x="180" y="200" text-anchor="middle" font-size="12" font-weight="700" fill="#0D9488">Your NTN is here</text>
</svg>`,
    caption: "Sample tax return form — schematic only, not a real return",
  },

  "loan-form": {
    svg: `${CARD_OPEN}
<rect x="8" y="8" width="344" height="214" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="8" y="8" width="344" height="38" rx="12" fill="#E0F2FE"/>
<rect x="8" y="28" width="344" height="18" fill="#E0F2FE"/>
<text x="20" y="32" font-size="14" font-weight="700" fill="#0F172A">Loan Application Form</text>${SAMPLE_TAG}
<text x="20" y="68" font-size="12" fill="#64748B">Applicant:</text><text x="110" y="68" font-size="12" font-weight="600" fill="#0F172A">Sample Applicant</text>
<text x="20" y="90" font-size="12" fill="#64748B">Purpose:</text><text x="110" y="90" font-size="12" font-weight="600" fill="#0F172A">House construction (sample)</text>
<text x="20" y="112" font-size="12" fill="#64748B">Branch:</text><text x="110" y="112" font-size="12" font-weight="600" fill="#0F172A">Sample Branch</text>
<rect x="20" y="126" width="158" height="48" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="32" y="145" font-size="11" font-weight="700" fill="#0F766E">CNIC No.</text>
<text x="32" y="166" font-size="13" font-weight="700" fill="#0F172A" font-family="monospace">35202-1234567-1</text>
<rect x="182" y="126" width="158" height="48" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="194" y="145" font-size="11" font-weight="700" fill="#0F766E">Loan amount</text>
<text x="194" y="166" font-size="15" font-weight="700" fill="#0F172A" font-family="monospace">Rs 500,000</text>
<text x="180" y="200" text-anchor="middle" font-size="12" font-weight="700" fill="#0D9488">CNIC and loan amount are here</text>
</svg>`,
    caption: "Sample loan application — schematic only, not a real application",
  },

  "scholarship-form": {
    svg: `${CARD_OPEN}
<rect x="8" y="8" width="344" height="214" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="8" y="8" width="344" height="38" rx="12" fill="#E0F2FE"/>
<rect x="8" y="28" width="344" height="18" fill="#E0F2FE"/>
<text x="20" y="32" font-size="14" font-weight="700" fill="#0F172A">Scholarship Application</text>${SAMPLE_TAG}
<text x="20" y="68" font-size="12" fill="#64748B">Student:</text><text x="110" y="68" font-size="12" font-weight="600" fill="#0F172A">Sample Student</text>
<text x="20" y="90" font-size="12" fill="#64748B">Class:</text><text x="110" y="90" font-size="12" font-weight="600" fill="#0F172A">Matric (sample)</text>
<text x="20" y="112" font-size="12" fill="#64748B">Institute:</text><text x="110" y="112" font-size="12" font-weight="600" fill="#0F172A">Sample School</text>
<rect x="20" y="126" width="158" height="48" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="32" y="145" font-size="11" font-weight="700" fill="#0F766E">CNIC / B-Form</text>
<text x="32" y="166" font-size="13" font-weight="700" fill="#0F172A" font-family="monospace">35202-1234567-1</text>
<rect x="182" y="126" width="158" height="48" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="194" y="145" font-size="11" font-weight="700" fill="#0F766E">Board Roll No.</text>
<text x="194" y="166" font-size="16" font-weight="700" fill="#0F172A" font-family="monospace">123456</text>
<text x="180" y="200" text-anchor="middle" font-size="12" font-weight="700" fill="#0D9488">CNIC and roll number are here</text>
</svg>`,
    caption:
      "Sample scholarship application — schematic only, not a real application",
  },
};
