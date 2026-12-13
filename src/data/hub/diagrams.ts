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
 * v2.1 REDESIGN (2026-12-11): the v2 diagrams all shared ONE template
 * (360-wide white card, sky header, three grey rows, dashed teal box,
 * teal footer) and were reused where they did not fit — e.g. a LESCO
 * bill on the Pakistan Post tracking page. Every document TYPE now has
 * its own layout, details and visual structure: bills carry usage
 * tables and meter dials, receipts are narrow with barcodes and
 * zigzag edges, roll slips are double-bordered certificates with a
 * board seal, challans are perforated stubs or two-copy bank forms,
 * cards are landscape ID cards, forms are sectioned applications,
 * certificates carry ribbons and seals. Within a type, per-board /
 * per-authority / per-scheme variants carry the verified details for
 * that board, authority or scheme (board name, form number, fee, key
 * inputs) — never another board's name. Where a field label or format
 * could not be verified (Q-WASA bill labels; SEF form fields), the
 * diagram uses an honest generic treatment and says so — it never
 * asserts an unverified label as fact. Verified 2026-12-11: SSGC
 * customer number is 10 digits (viewbill.ssgc.com.pk); every TRACS
 * e-ticket carries a PSID paid via 1LINK.
 *
 * STYLE: the existing site language — white cards, sky (#E0F2FE /
 * #0284C7) and teal (#0D9488) accents, slate text, clean lines. SVGs
 * are sized by viewBox and scale to the figure width; text stays
 * readable at 360px wide.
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
  /** Descriptive alt text (role="img" + aria-label) where set. */
  alt?: string;
}

const SAMPLE_TAG =
  '<text x="340" y="30" text-anchor="end" font-size="10" font-weight="700" fill="#0284C7" letter-spacing="1">SAMPLE</text>';

const SAMPLE_TAG_WHITE =
  '<text x="340" y="30" text-anchor="end" font-size="10" font-weight="700" fill="#FFFFFF" letter-spacing="1">SAMPLE</text>';

function foot(text: string, y: number): string {
  return `<text x="180" y="${y}" text-anchor="middle" font-size="11" font-weight="700" fill="#0D9488">${text}</text>`;
}

function foot2(line1: string, line2: string, y1: number, y2: number): string {
  return `<text x="180" y="${y1}" text-anchor="middle" font-size="11" font-weight="700" fill="#0D9488">${line1}</text><text x="180" y="${y2}" text-anchor="middle" font-size="11" fill="#64748B">${line2}</text>`;
}

/* ------------------------------------------------------------------ */
/* 1. Electricity bill — de-branded, any DISCO. Usage table + bars,   */
/*    solid sky reference strip (not a dashed box).                    */
/* ------------------------------------------------------------------ */

function electricBill(): HubDiagram {
  return {
    svg: `<svg viewBox="0 0 360 252" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="8" y="8" width="344" height="236" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="8" y="8" width="344" height="38" rx="12" fill="#0D9488"/>
<rect x="8" y="28" width="344" height="18" fill="#0D9488"/>
<text x="20" y="32" font-size="14" font-weight="700" fill="#FFFFFF">Electricity Bill — any DISCO</text>${SAMPLE_TAG_WHITE}
<text x="20" y="66" font-size="12" fill="#64748B">Consumer:</text><text x="110" y="66" font-size="12" font-weight="600" fill="#0F172A">Sample Consumer</text>
<text x="20" y="88" font-size="12" fill="#64748B">Bill month:</text><text x="110" y="88" font-size="12" font-weight="600" fill="#0F172A">NOV 26</text>
<text x="200" y="88" font-size="12" fill="#64748B">Due date:</text><text x="272" y="88" font-size="12" font-weight="600" fill="#0F172A">11 DEC 26</text>
<text x="20" y="110" font-size="12" fill="#64748B">Amount payable:</text><text x="140" y="110" font-size="13" font-weight="700" fill="#0F172A">Rs 1,871</text>
<text x="20" y="134" font-size="11" fill="#64748B">Units used — last 3 months (sample)</text>
<rect x="20" y="142" width="90" height="8" rx="4" fill="#BAE6FD"/><rect x="20" y="154" width="150" height="8" rx="4" fill="#7DD3FC"/><rect x="20" y="166" width="120" height="8" rx="4" fill="#38BDF8"/>
<rect x="20" y="186" width="320" height="40" rx="8" fill="#E0F2FE"/>
<text x="32" y="203" font-size="11" font-weight="700" fill="#075985">Reference No. — 14 digits</text>
<text x="32" y="221" font-size="15" font-weight="700" fill="#0F172A" font-family="monospace" letter-spacing="1">01 2345 6789012 3</text>
${foot("Same 14-digit number on every DISCO bill", 240)}
</svg>`,
    caption: "Sample electricity bill — schematic only, not a real bill",
  };
}

/* ------------------------------------------------------------------ */
/* 2. Gas bill — meter dial, two company boxes: SNGPL 11-digit        */
/*    consumer number, SSGC 10-digit customer number (both verified).  */
/* ------------------------------------------------------------------ */

function gasBill(): HubDiagram {
  return {
    svg: `<svg viewBox="0 0 360 258" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="8" y="8" width="344" height="242" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="8" y="8" width="344" height="38" rx="12" fill="#E0F2FE"/>
<rect x="8" y="28" width="344" height="18" fill="#E0F2FE"/>
<text x="20" y="32" font-size="14" font-weight="700" fill="#0F172A">Gas Bill — SNGPL / SSGC</text>${SAMPLE_TAG}
<circle cx="302" cy="82" r="30" fill="#FFFFFF" stroke="#0D9488" stroke-width="2"/>
<line x1="302" y1="82" x2="318" y2="66" stroke="#0D9488" stroke-width="2"/>
<circle cx="302" cy="82" r="3" fill="#0D9488"/>
<text x="302" y="126" text-anchor="middle" font-size="10" fill="#64748B">Meter reading (sample)</text>
<text x="20" y="68" font-size="12" fill="#64748B">Consumer:</text><text x="110" y="68" font-size="12" font-weight="600" fill="#0F172A">Sample Consumer</text>
<text x="20" y="90" font-size="12" fill="#64748B">Bill month:</text><text x="110" y="90" font-size="12" font-weight="600" fill="#0F172A">NOV 26</text>
<text x="20" y="112" font-size="12" fill="#64748B">Amount payable:</text><text x="140" y="112" font-size="13" font-weight="700" fill="#0F172A">Rs 1,240</text>
<rect x="20" y="140" width="155" height="56" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>
<text x="32" y="159" font-size="11" font-weight="700" fill="#0F766E">SNGPL — Consumer No.</text>
<text x="32" y="178" font-size="14" font-weight="700" fill="#0F172A" font-family="monospace">12345678901</text>
<text x="32" y="192" font-size="10" fill="#64748B">11 digits</text>
<rect x="185" y="140" width="155" height="56" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>
<text x="197" y="159" font-size="11" font-weight="700" fill="#0F766E">SSGC — Customer No.</text>
<text x="197" y="178" font-size="14" font-weight="700" fill="#0F172A" font-family="monospace">1234567890</text>
<text x="197" y="192" font-size="10" fill="#64748B">10 digits</text>
${foot2("Copy the number exactly as printed on your bill —", "do not use the meter number.", 220, 238)}
</svg>`,
    caption: "Sample gas bill — schematic only, not a real bill",
  };
}

/* ------------------------------------------------------------------ */
/* 3. Water bill — droplet, charges table, honest generic callout:    */
/*    the exact field label varies by city (Q-WASA labels unverified). */
/* ------------------------------------------------------------------ */

function waterBill(): HubDiagram {
  return {
    svg: `<svg viewBox="0 0 360 244" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="8" y="8" width="344" height="228" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="8" y="8" width="344" height="38" rx="12" fill="#0D9488"/>
<rect x="8" y="28" width="344" height="18" fill="#0D9488"/>
<text x="20" y="32" font-size="14" font-weight="700" fill="#FFFFFF">Water Bill</text>${SAMPLE_TAG_WHITE}
<circle cx="302" cy="76" r="26" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.5"/>
<text x="302" y="81" text-anchor="middle" font-size="13" font-weight="700" fill="#0284C7">H2O</text>
<text x="20" y="66" font-size="12" fill="#64748B">Consumer:</text><text x="110" y="66" font-size="12" font-weight="600" fill="#0F172A">Sample Consumer</text>
<text x="20" y="88" font-size="12" fill="#64748B">Billing period:</text><text x="130" y="88" font-size="12" font-weight="600" fill="#0F172A">NOV 26</text>
<text x="20" y="110" font-size="12" fill="#64748B">Water charges:</text><text x="130" y="110" font-size="12" font-weight="600" fill="#0F172A">Rs 850</text>
<text x="20" y="132" font-size="12" fill="#64748B">Amount due:</text><text x="130" y="132" font-size="13" font-weight="700" fill="#0F172A">Rs 850</text>
<rect x="20" y="148" width="320" height="46" rx="8" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="32" y="167" font-size="11" font-weight="700" fill="#075985">Consumer code / account number — on your bill</text>
<text x="32" y="186" font-size="15" font-weight="700" fill="#0F172A" font-family="monospace" letter-spacing="2">12345678</text>
${foot("The exact label varies by city — use the", 214)}
<text x="180" y="230" text-anchor="middle" font-size="11" fill="#64748B">number printed on your own bill.</text>
</svg>`,
    caption: "Sample water bill — schematic only, not a real bill",
  };
}

/* ------------------------------------------------------------------ */
/* 4. Parcel tracking receipt — narrow receipt, zigzag edge, barcode,  */
/*    tracking ID 3–16 characters + CAPTCHA note. NOT a bill.          */
/* ------------------------------------------------------------------ */

function parcelReceipt(): HubDiagram {
  return {
    svg: `<svg viewBox="0 0 360 272" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="28" y="8" width="304" height="246" fill="#FFFFFF" stroke="#E2E8F0"/>
<polyline points="28,254 40,246 52,254 64,246 76,254 88,246 100,254 112,246 124,254 136,246 148,254 160,246 172,254 184,246 196,254 208,246 220,254 232,246 244,254 256,246 268,254 280,246 292,254 304,246 316,254 328,246 332,254" fill="none" stroke="#E2E8F0" stroke-width="1.5"/>
<text x="180" y="36" text-anchor="middle" font-size="15" font-weight="700" fill="#0F172A">PAKISTAN POST</text>
<text x="180" y="54" text-anchor="middle" font-size="11" fill="#64748B">EMTTS — Parcel Receipt</text>
<text x="332" y="26" text-anchor="end" font-size="10" font-weight="700" fill="#0284C7" letter-spacing="1">SAMPLE</text>
<line x1="48" y1="64" x2="312" y2="64" stroke="#E2E8F0" stroke-dasharray="4 3"/>
<text x="48" y="84" font-size="12" fill="#64748B">From:</text><text x="110" y="84" font-size="12" font-weight="600" fill="#0F172A">Sample Sender, Lahore</text>
<text x="48" y="106" font-size="12" fill="#64748B">To:</text><text x="110" y="106" font-size="12" font-weight="600" fill="#0F172A">Sample City</text>
<text x="48" y="128" font-size="12" fill="#64748B">Service:</text><text x="110" y="128" font-size="12" font-weight="600" fill="#0F172A">Registered parcel</text>
<rect x="60" y="142" width="4" height="32" fill="#0F172A"/><rect x="70" y="142" width="2" height="32" fill="#0F172A"/><rect x="78" y="142" width="6" height="32" fill="#0F172A"/><rect x="90" y="142" width="2" height="32" fill="#0F172A"/><rect x="98" y="142" width="4" height="32" fill="#0F172A"/><rect x="108" y="142" width="2" height="32" fill="#0F172A"/><rect x="116" y="142" width="8" height="32" fill="#0F172A"/><rect x="130" y="142" width="2" height="32" fill="#0F172A"/><rect x="138" y="142" width="4" height="32" fill="#0F172A"/><rect x="148" y="142" width="2" height="32" fill="#0F172A"/><rect x="156" y="142" width="6" height="32" fill="#0F172A"/><rect x="168" y="142" width="2" height="32" fill="#0F172A"/><rect x="176" y="142" width="4" height="32" fill="#0F172A"/><rect x="186" y="142" width="2" height="32" fill="#0F172A"/><rect x="194" y="142" width="8" height="32" fill="#0F172A"/><rect x="208" y="142" width="2" height="32" fill="#0F172A"/><rect x="216" y="142" width="4" height="32" fill="#0F172A"/><rect x="226" y="142" width="2" height="32" fill="#0F172A"/><rect x="234" y="142" width="6" height="32" fill="#0F172A"/><rect x="246" y="142" width="2" height="32" fill="#0F172A"/><rect x="254" y="142" width="4" height="32" fill="#0F172A"/><rect x="264" y="142" width="2" height="32" fill="#0F172A"/><rect x="272" y="142" width="6" height="32" fill="#0F172A"/><rect x="284" y="142" width="2" height="32" fill="#0F172A"/><rect x="292" y="142" width="4" height="32" fill="#0F172A"/>
<text x="180" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="#0F766E">Tracking ID / Article No. — 3–16 characters</text>
<text x="180" y="218" text-anchor="middle" font-size="17" font-weight="700" fill="#0F172A" font-family="monospace" letter-spacing="2">AB1234567890</text>
<text x="180" y="240" text-anchor="middle" font-size="11" fill="#64748B">Enter this ID on the tracking page,</text>
<text x="180" y="256" text-anchor="middle" font-size="11" fill="#64748B">with the security code (CAPTCHA) shown there.</text>
</svg>`,
    caption: "Sample post receipt — schematic only, not a real receipt",
  };
}

/* ------------------------------------------------------------------ */
/* 5. Roll-number slip — double-bordered certificate, board seal,     */
/*    centred roll-number box. One variant per board: the CORRECT      */
/*    board name, level and (where verified) SMS code on each.         */
/* ------------------------------------------------------------------ */

interface RollSlipCfg {
  board: string;
  level: string;
  rollLabel: string;
  sms?: string;
  note?: string;
}

function rollSlip(cfg: RollSlipCfg): HubDiagram {
  const smsLine = cfg.sms
    ? `<text x="180" y="196" text-anchor="middle" font-size="11" fill="#64748B">${cfg.sms}</text>`
    : "";
  const noteLine = cfg.note
    ? `<text x="180" y="232" text-anchor="middle" font-size="11" fill="#64748B">${cfg.note}</text>`
    : "";
  const footY = cfg.note ? 214 : 232;
  return {
    svg: `<svg viewBox="0 0 360 252" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="8" y="8" width="344" height="236" rx="6" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.5"/>
<rect x="14" y="14" width="332" height="224" rx="4" fill="none" stroke="#0284C7"/>
<text x="180" y="42" text-anchor="middle" font-size="14" font-weight="700" fill="#0F172A">${cfg.board}</text>
<text x="180" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#0D9488">Result Slip</text>
<text x="180" y="78" text-anchor="middle" font-size="11" fill="#64748B">${cfg.level}</text>
<text x="340" y="30" text-anchor="end" font-size="10" font-weight="700" fill="#0284C7" letter-spacing="1">SAMPLE</text>
<text x="28" y="102" font-size="12" fill="#64748B">Student:</text><text x="100" y="102" font-size="12" font-weight="600" fill="#0F172A">Sample Student</text>
<rect x="60" y="116" width="240" height="52" rx="8" fill="#E0F2FE"/>
<text x="180" y="135" text-anchor="middle" font-size="11" font-weight="700" fill="#075985">${cfg.rollLabel} — enter this on the result portal</text>
<text x="180" y="158" text-anchor="middle" font-size="20" font-weight="700" fill="#0F172A" font-family="monospace" letter-spacing="2">123456</text>
${smsLine}
<circle cx="306" cy="200" r="24" fill="none" stroke="#0D9488" stroke-width="1.5" stroke-dasharray="4 3"/>
<text x="306" y="204" text-anchor="middle" font-size="8" font-weight="700" fill="#0D9488">SEAL</text>
${foot("Your roll number is on your slip", footY)}
${noteLine}
</svg>`,
    caption: "Sample result slip — schematic only, not a real result",
  };
}

/* ------------------------------------------------------------------ */
/* 6. Traffic challan (KP) — perforated ticket stub. The challan /    */
/*    ticket number from the paper slip is the ONLY input.             */
/* ------------------------------------------------------------------ */

function trafficChallanKp(): HubDiagram {
  return {
    svg: `<svg viewBox="0 0 360 208" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="8" y="8" width="344" height="150" rx="10" fill="#FFFFFF" stroke="#E2E8F0"/>
<line x1="248" y1="16" x2="248" y2="150" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="20" y="38" font-size="14" font-weight="700" fill="#0F172A">Traffic Challan</text>
<text x="20" y="58" font-size="11" fill="#64748B">Peshawar Traffic Police</text>
<text x="20" y="84" font-size="12" fill="#64748B">Vehicle:</text><text x="90" y="84" font-size="12" font-weight="600" fill="#0F172A">LEA-12-3456 (sample)</text>
<text x="20" y="106" font-size="12" fill="#64748B">Offence:</text><text x="90" y="106" font-size="12" font-weight="600" fill="#0F172A">Overspeeding (sample)</text>
<text x="20" y="128" font-size="12" fill="#64748B">Fine:</text><text x="90" y="128" font-size="12" font-weight="600" fill="#0F172A">Rs 500 (sample)</text>
<rect x="256" y="16" width="88" height="134" rx="8" fill="#0D9488"/>
<text x="300" y="52" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">CHALLAN</text>
<text x="300" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">NO.</text>
<text x="300" y="100" text-anchor="middle" font-size="15" font-weight="700" fill="#FFFFFF" font-family="monospace">123456</text>
<text x="300" y="128" text-anchor="middle" font-size="9" fill="#CCFBF1">Keep this slip</text>
<text x="340" y="30" text-anchor="end" font-size="10" font-weight="700" fill="#0284C7" letter-spacing="1">SAMPLE</text>
${foot2("Challan (ticket) number from the paper slip ONLY —", "no CNIC, no plate search.", 182, 200)}
</svg>`,
    caption: "Sample traffic challan — schematic only, not a real challan",
  };
}

/* ------------------------------------------------------------------ */
/* 7. Traffic challan (Sindh TRACS) — search-form mock: owner CNIC +  */
/*    registered mobile + vehicle number. The e-ticket shows its PSID  */
/*    (verified: every TRACS e-ticket carries a PSID, paid via 1LINK). */
/* ------------------------------------------------------------------ */

function trafficChallanSindh(): HubDiagram {
  return {
    svg: `<svg viewBox="0 0 360 272" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="8" y="8" width="344" height="256" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="8" y="8" width="344" height="46" rx="12" fill="#E0F2FE"/>
<rect x="8" y="34" width="344" height="20" fill="#E0F2FE"/>
<text x="20" y="30" font-size="13" font-weight="700" fill="#0F172A">TRACS — Check Challan</text>
<text x="20" y="48" font-size="11" fill="#64748B">Sindh Police — Search E-Ticket</text>
<text x="340" y="30" text-anchor="end" font-size="10" font-weight="700" fill="#0284C7" letter-spacing="1">SAMPLE</text>
<text x="20" y="78" font-size="11" font-weight="700" fill="#64748B">Owner CNIC</text>
<rect x="20" y="84" width="320" height="30" rx="6" fill="#FFFFFF" stroke="#94A3B8"/>
<text x="32" y="104" font-size="13" font-weight="600" fill="#0F172A" font-family="monospace">35202-1234567-1</text>
<text x="20" y="136" font-size="11" font-weight="700" fill="#64748B">Mobile number registered to the vehicle</text>
<rect x="20" y="142" width="320" height="30" rx="6" fill="#FFFFFF" stroke="#94A3B8"/>
<text x="32" y="162" font-size="13" font-weight="600" fill="#0F172A" font-family="monospace">0300-1234567</text>
<text x="20" y="194" font-size="11" font-weight="700" fill="#64748B">Vehicle number</text>
<rect x="20" y="200" width="320" height="30" rx="6" fill="#FFFFFF" stroke="#94A3B8"/>
<text x="32" y="220" font-size="13" font-weight="600" fill="#0F172A" font-family="monospace">LEA-12-3456</text>
${foot2("Your e-ticket shows its PSID — pay it via 1LINK.", "TRACS replaced CTPL in Oct 2025.", 246, 260)}
</svg>`,
    caption: "Sample TRACS search — schematic only, not a real e-ticket",
  };
}

/* ------------------------------------------------------------------ */
/* 8. Challan 32-A (e-stamp) — two-copy bank form: bank copy / payer  */
/*    copy split by a dashed line, number strip across the bottom.     */
/* ------------------------------------------------------------------ */

interface Challan32aCfg {
  authority: string;
  topLeft: string;
  topRight: string;
  stripLabel: string;
  stripValue: string;
  footLine: string;
}

function challan32a(cfg: Challan32aCfg): HubDiagram {
  return {
    svg: `<svg viewBox="0 0 360 252" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="8" y="8" width="344" height="236" rx="10" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="8" y="8" width="344" height="38" rx="10" fill="#FEF3C7"/>
<rect x="8" y="28" width="344" height="18" fill="#FEF3C7"/>
<text x="20" y="32" font-size="14" font-weight="700" fill="#0F172A">Challan Form 32-A</text>${SAMPLE_TAG}
<text x="20" y="66" font-size="12" font-weight="700" fill="#0F172A">${cfg.authority}</text>
<line x1="180" y1="78" x2="180" y2="164" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="5 4"/>
<text x="28" y="92" font-size="10" font-weight="700" fill="#64748B">BANK COPY</text>
<text x="188" y="92" font-size="10" font-weight="700" fill="#64748B">PAYER COPY</text>
<text x="28" y="114" font-size="12" fill="#0F172A">${cfg.topLeft}</text>
<text x="188" y="114" font-size="12" fill="#0F172A">${cfg.topRight}</text>
<text x="28" y="138" font-size="11" fill="#64748B">Deed / property details</text>
<text x="188" y="138" font-size="11" fill="#64748B">(as on the challan)</text>
<text x="28" y="156" font-size="11" fill="#64748B">Stamp duty — as assessed</text>
<text x="188" y="156" font-size="11" fill="#64748B">Keep your copy safe</text>
<rect x="20" y="172" width="320" height="44" rx="8" fill="#FFFBEB" stroke="#B45309" stroke-width="1.5"/>
<text x="32" y="190" font-size="11" font-weight="700" fill="#92400E">${cfg.stripLabel}</text>
<text x="32" y="209" font-size="14" font-weight="700" fill="#0F172A" font-family="monospace" letter-spacing="1">${cfg.stripValue}</text>
${foot(cfg.footLine, 238)}
</svg>`,
    caption: "Sample Challan 32-A — schematic only, not a real challan",
  };
}

/* ------------------------------------------------------------------ */
/* 9. PSID fee challan — barcode strip + PSID, fee badge, 1Bill note. */
/* ------------------------------------------------------------------ */

interface PsidCfg {
  authority: string;
  feeFor: string;
  psidLabel: string;
  psidSample: string;
  feeBadge?: string;
  note: string;
  secondStrip?: { label: string; sample: string };
}

function psidChallan(cfg: PsidCfg): HubDiagram {
  const feeBadge = cfg.feeBadge
    ? `<rect x="238" y="58" width="102" height="30" rx="15" fill="#0D9488"/><text x="289" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">${cfg.feeBadge}</text>`
    : "";
  const second = cfg.secondStrip
    ? `<text x="20" y="172" font-size="11" font-weight="700" fill="#0F766E">${cfg.secondStrip.label}</text><text x="20" y="192" font-size="13" font-weight="700" fill="#0F172A" font-family="monospace" letter-spacing="1">${cfg.secondStrip.sample}</text>`
    : "";
  const stripY = cfg.secondStrip ? 108 : 116;
  const noteY = cfg.secondStrip ? 224 : 216;
  return {
    svg: `<svg viewBox="0 0 360 246" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="8" y="8" width="344" height="230" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="8" y="8" width="344" height="38" rx="12" fill="#E0F2FE"/>
<rect x="8" y="28" width="344" height="18" fill="#E0F2FE"/>
<text x="20" y="32" font-size="13" font-weight="700" fill="#0F172A">Fee Challan — ${cfg.authority}</text>${SAMPLE_TAG}
<text x="20" y="68" font-size="12" fill="#64748B">Fee for:</text><text x="90" y="68" font-size="12" font-weight="600" fill="#0F172A">${cfg.feeFor}</text>
<text x="20" y="90" font-size="12" fill="#64748B">Pay via:</text><text x="90" y="90" font-size="12" font-weight="600" fill="#0F172A">1Bill / 1Link</text>
${feeBadge}
<rect x="20" y="${stripY}" width="320" height="52" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>
<rect x="32" y="${stripY + 8}" width="3" height="12" fill="#0F172A"/><rect x="40" y="${stripY + 8}" width="2" height="12" fill="#0F172A"/><rect x="46" y="${stripY + 8}" width="5" height="12" fill="#0F172A"/><rect x="56" y="${stripY + 8}" width="2" height="12" fill="#0F172A"/><rect x="62" y="${stripY + 8}" width="3" height="12" fill="#0F172A"/>
<text x="180" y="${stripY + 22}" text-anchor="middle" font-size="11" font-weight="700" fill="#0F766E">${cfg.psidLabel}</text>
<text x="180" y="${stripY + 42}" text-anchor="middle" font-size="15" font-weight="700" fill="#0F172A" font-family="monospace" letter-spacing="1">${cfg.psidSample}</text>
${second}
${foot(cfg.note, noteY)}
</svg>`,
    caption: "Sample fee challan — schematic only, not a real challan",
  };
}

/* ------------------------------------------------------------------ */
/* 10. CNIC card — REDESIGNED: teal header band, photo on the RIGHT,  */
/*     CNIC in a solid dark band at the bottom (was: dashed box).      */
/* ------------------------------------------------------------------ */

function cnicCard(): HubDiagram {
  return {
    svg: `<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="8" y="8" width="344" height="194" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="8" y="8" width="344" height="38" rx="12" fill="#0D9488"/>
<rect x="8" y="28" width="344" height="18" fill="#0D9488"/>
<text x="20" y="32" font-size="14" font-weight="700" fill="#FFFFFF">National Identity Card (CNIC)</text>${SAMPLE_TAG_WHITE}
<rect x="276" y="58" width="56" height="68" rx="6" fill="#E0F2FE" stroke="#0284C7" stroke-dasharray="4 3"/>
<text x="304" y="96" text-anchor="middle" font-size="10" fill="#0284C7">PHOTO</text>
<text x="20" y="76" font-size="12" fill="#64748B">Name:</text><text x="76" y="76" font-size="12" font-weight="600" fill="#0F172A">Sample Citizen</text>
<text x="20" y="98" font-size="12" fill="#64748B">Father:</text><text x="76" y="98" font-size="12" font-weight="600" fill="#0F172A">Sample Father</text>
<text x="20" y="120" font-size="12" fill="#64748B">DOB:</text><text x="76" y="120" font-size="12" font-weight="600" fill="#0F172A">01-01-1990 (sample)</text>
<text x="20" y="142" font-size="12" fill="#64748B">Issued by NADRA</text>
<rect x="8" y="158" width="344" height="44" rx="12" fill="#0F172A"/>
<text x="20" y="176" font-size="11" font-weight="700" fill="#5EEAD4">CNIC No. — 13 digits</text>
<text x="20" y="194" font-size="15" font-weight="700" fill="#FFFFFF" font-family="monospace" letter-spacing="1">35202-1234567-1</text>
</svg>`,
    caption: "Sample CNIC — schematic only, not a real card",
  };
}

/* ------------------------------------------------------------------ */
/* 11. EOBI / social-security record — two lookup panels. The EOBI    */
/*    number format is NOT asserted (unverified): the panels show the  */
/*    lookup routes and the verified CNIC alternative.                 */
/* ------------------------------------------------------------------ */

function eobiCard(): HubDiagram {
  return {
    svg: `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="8" y="8" width="344" height="224" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="8" y="8" width="344" height="38" rx="12" fill="#E0F2FE"/>
<rect x="8" y="28" width="344" height="18" fill="#E0F2FE"/>
<text x="20" y="32" font-size="14" font-weight="700" fill="#0F172A">EOBI — Insured Person Record</text>${SAMPLE_TAG}
<rect x="20" y="58" width="320" height="52" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>
<text x="32" y="77" font-size="11" font-weight="700" fill="#0F766E">1 — Insured-person record</text>
<text x="32" y="97" font-size="12" fill="#0F172A">Your EOBI number — or your CNIC</text>
<rect x="20" y="118" width="320" height="52" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>
<text x="32" y="137" font-size="11" font-weight="700" fill="#0F766E">2 — Pension claim status</text>
<text x="32" y="157" font-size="12" fill="#0F172A">Your claim form number — or your CNIC</text>
<text x="20" y="194" font-size="12" fill="#64748B">Social security number: ask your employer —</text>
<text x="20" y="212" font-size="12" fill="#64748B">it is issued by your employer, not online.</text>
${foot("CNIC works as the alternative in both checks", 230)}
</svg>`,
    caption: "Sample EOBI record — schematic only; use your EOBI number or CNIC",
  };
}

/* ------------------------------------------------------------------ */
/* 12. Fard / land record — ruled table (khasra / khata / khewat),    */
/*     with per-province search routes. Balochistan is a guide: no    */
/*     online search exists, so it shows the in-person steps instead.  */
/* ------------------------------------------------------------------ */

interface FardCfg {
  title: string;
  cols: [string, string, string];
  rows: Array<[string, string, string]>;
  searchLabel: string;
  searchValue: string;
  note: string;
}

function fardTable(cfg: FardCfg): HubDiagram {
  return {
    svg: `<svg viewBox="0 0 360 258" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="8" y="8" width="344" height="242" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="8" y="8" width="344" height="38" rx="12" fill="#E0F2FE"/>
<rect x="8" y="28" width="344" height="18" fill="#E0F2FE"/>
<text x="20" y="32" font-size="13" font-weight="700" fill="#0F172A">${cfg.title}</text>${SAMPLE_TAG}
<rect x="20" y="58" width="320" height="30" rx="6" fill="#0F172A"/>
<text x="32" y="78" font-size="11" font-weight="700" fill="#FFFFFF">${cfg.cols[0]}</text>
<text x="150" y="78" font-size="11" font-weight="700" fill="#FFFFFF">${cfg.cols[1]}</text>
<text x="268" y="78" font-size="11" font-weight="700" fill="#FFFFFF">${cfg.cols[2]}</text>
<rect x="20" y="88" width="320" height="28" fill="#F8FAFC"/>
<text x="32" y="107" font-size="12" fill="#0F172A">${cfg.rows[0][0]}</text>
<text x="150" y="107" font-size="12" fill="#0F172A">${cfg.rows[0][1]}</text>
<text x="268" y="107" font-size="12" fill="#0F172A">${cfg.rows[0][2]}</text>
<rect x="20" y="116" width="320" height="28" fill="#FFFFFF"/>
<text x="32" y="135" font-size="12" fill="#0F172A">${cfg.rows[1][0]}</text>
<text x="150" y="135" font-size="12" fill="#0F172A">${cfg.rows[1][1]}</text>
<text x="268" y="135" font-size="12" fill="#0F172A">${cfg.rows[1][2]}</text>
<line x1="20" y1="144" x2="340" y2="144" stroke="#E2E8F0"/>
<text x="20" y="166" font-size="11" font-weight="700" fill="#0F766E">${cfg.searchLabel}</text>
<text x="20" y="186" font-size="11" fill="#0F172A">${cfg.searchValue}</text>
<line x1="20" y1="198" x2="340" y2="198" stroke="#E2E8F0"/>
${foot(cfg.note, 220)}
</svg>`,
    caption: "Sample Fard — schematic only, not a real land record",
  };
}

function fardBalochistan(): HubDiagram {
  return {
    svg: `<svg viewBox="0 0 360 258" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="8" y="8" width="344" height="242" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="8" y="8" width="344" height="38" rx="12" fill="#E0F2FE"/>
<rect x="8" y="28" width="344" height="18" fill="#E0F2FE"/>
<text x="20" y="32" font-size="13" font-weight="700" fill="#0F172A">Fard — Balochistan (Guide)</text>${SAMPLE_TAG}
<circle cx="40" cy="82" r="14" fill="#0D9488"/><text x="40" y="87" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">1</text>
<text x="64" y="78" font-size="12" font-weight="600" fill="#0F172A">Go to an Arazi Record Centre</text>
<text x="64" y="96" font-size="11" fill="#64748B">with your CNIC and plot / owner identification</text>
<circle cx="40" cy="128" r="14" fill="#0D9488"/><text x="40" y="133" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">2</text>
<text x="64" y="124" font-size="12" font-weight="600" fill="#0F172A">Pay the Rs 500 fee</text>
<text x="64" y="142" font-size="11" fill="#64748B">CNIC is NADRA-verified at the counter</text>
<circle cx="40" cy="174" r="14" fill="#0D9488"/><text x="40" y="179" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">3</text>
<text x="64" y="170" font-size="12" font-weight="600" fill="#0F172A">Fard issued within 1 day</text>
<text x="64" y="188" font-size="11" fill="#64748B">collect it in person from the centre</text>
<line x1="20" y1="204" x2="340" y2="204" stroke="#E2E8F0"/>
${foot2("No public online land search exists", "in Balochistan — do not trust one.", 224, 242)}
</svg>`,
    caption: "Guide — schematic only; no online Fard exists in Balochistan",
  };
}

/* ------------------------------------------------------------------ */
/* 13. Driving licence — landscape card, licence number in a corner   */
/*     pill (was: dashed box at the bottom), per-province check route. */
/* ------------------------------------------------------------------ */

interface LicenceCfg {
  province: string;
  checkLine: string;
  extraLine: string;
}

function licenceCard(cfg: LicenceCfg): HubDiagram {
  return {
    svg: `<svg viewBox="0 0 360 214" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="8" y="8" width="344" height="198" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="8" y="8" width="344" height="44" rx="12" fill="#E0F2FE"/>
<rect x="8" y="30" width="344" height="22" fill="#E0F2FE"/>
<text x="20" y="32" font-size="13" font-weight="700" fill="#0F172A">Driving Licence — ${cfg.province}</text>
<text x="340" y="30" text-anchor="end" font-size="10" font-weight="700" fill="#0284C7" letter-spacing="1">SAMPLE</text>
<rect x="240" y="58" width="100" height="34" rx="8" fill="#0F172A"/>
<text x="290" y="73" text-anchor="middle" font-size="10" font-weight="700" fill="#5EEAD4">Licence No.</text>
<text x="290" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF" font-family="monospace">12345678</text>
<rect x="20" y="62" width="52" height="62" rx="6" fill="#E0F2FE" stroke="#0284C7" stroke-dasharray="4 3"/>
<text x="46" y="98" text-anchor="middle" font-size="10" fill="#0284C7">PHOTO</text>
<text x="88" y="78" font-size="12" fill="#64748B">Name:</text><text x="150" y="78" font-size="12" font-weight="600" fill="#0F172A">Sample Driver</text>
<text x="88" y="100" font-size="12" fill="#64748B">Category:</text><text x="150" y="100" font-size="12" font-weight="600" fill="#0F172A">Car / LTV (sample)</text>
<text x="88" y="122" font-size="12" fill="#64748B">Valid:</text><text x="150" y="122" font-size="12" font-weight="600" fill="#0F172A">2026 – 2031 (sample)</text>
<line x1="20" y1="140" x2="340" y2="140" stroke="#E2E8F0"/>
<text x="20" y="162" font-size="11" font-weight="700" fill="#0F766E">${cfg.checkLine}</text>
<text x="20" y="182" font-size="11" fill="#64748B">${cfg.extraLine}</text>
</svg>`,
    caption: "Sample driving licence — schematic only, not a real licence",
  };
}

/* ------------------------------------------------------------------ */
/* 14. Food business licence — portrait certificate with seal, PFA    */
/*     helpline, CNIC + licence-number tracking.                       */
/* ------------------------------------------------------------------ */

function foodLicence(): HubDiagram {
  return {
    svg: `<svg viewBox="0 0 360 250" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="8" y="8" width="344" height="234" rx="6" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.5"/>
<rect x="14" y="14" width="332" height="222" rx="4" fill="none" stroke="#0D9488"/>
<text x="180" y="44" text-anchor="middle" font-size="14" font-weight="700" fill="#0F172A">Food Business Licence</text>
<text x="180" y="62" text-anchor="middle" font-size="11" fill="#64748B">Punjab Food Authority</text>
<text x="340" y="30" text-anchor="end" font-size="10" font-weight="700" fill="#0284C7" letter-spacing="1">SAMPLE</text>
<circle cx="180" cy="106" r="28" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.5"/>
<text x="180" y="111" text-anchor="middle" font-size="13" font-weight="700" fill="#0284C7">PFA</text>
<text x="180" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#0F766E">Licence No.</text>
<text x="180" y="180" text-anchor="middle" font-size="16" font-weight="700" fill="#0F172A" font-family="monospace" letter-spacing="2">123456</text>
<text x="180" y="206" text-anchor="middle" font-size="11" fill="#64748B">Track it with your CNIC + licence number</text>
<text x="180" y="224" text-anchor="middle" font-size="11" fill="#64748B">Complaint helpline 1223 (24/7)</text>
</svg>`,
    caption: "Sample food business licence — schematic only, not a real licence",
  };
}

/* ------------------------------------------------------------------ */
/* 15. FBR ATL — browser-result mock: input row + green ACTIVE badge   */
/*     + SMS alternative.                                              */
/* ------------------------------------------------------------------ */

function fbrAtl(): HubDiagram {
  return {
    svg: `<svg viewBox="0 0 360 248" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="8" y="8" width="344" height="232" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="8" y="8" width="344" height="30" rx="12" fill="#F1F5F9"/>
<rect x="8" y="26" width="344" height="12" fill="#F1F5F9"/>
<circle cx="24" cy="23" r="5" fill="#FCA5A5"/><circle cx="40" cy="23" r="5" fill="#FDE68A"/><circle cx="56" cy="23" r="5" fill="#86EFAC"/>
<rect x="76" y="15" width="150" height="16" rx="8" fill="#FFFFFF" stroke="#E2E8F0"/>
<text x="86" y="27" font-size="10" fill="#64748B">iris.fbr.gov.pk</text>
<text x="340" y="27" text-anchor="end" font-size="10" font-weight="700" fill="#0284C7" letter-spacing="1">SAMPLE</text>
<text x="20" y="64" font-size="14" font-weight="700" fill="#0F172A">FBR ATL — Active Taxpayer List</text>
<text x="20" y="88" font-size="11" font-weight="700" fill="#64748B">13-digit CNIC or NTN</text>
<rect x="20" y="94" width="210" height="30" rx="6" fill="#FFFFFF" stroke="#94A3B8"/>
<text x="32" y="114" font-size="13" font-weight="600" fill="#0F172A" font-family="monospace">35202-1234567-1</text>
<text x="242" y="88" font-size="11" font-weight="700" fill="#64748B">Captcha</text>
<rect x="242" y="94" width="98" height="30" rx="6" fill="#FFFFFF" stroke="#94A3B8"/>
<text x="252" y="114" font-size="13" font-weight="600" fill="#0F172A" font-family="monospace">A1B2</text>
<rect x="20" y="140" width="320" height="44" rx="22" fill="#DCFCE7" stroke="#15803D" stroke-width="1.5"/>
<text x="180" y="168" text-anchor="middle" font-size="13" font-weight="700" fill="#15803D">✓ ACTIVE TAXPAYER (sample)</text>
<text x="180" y="206" text-anchor="middle" font-size="11" fill="#64748B">SMS alternative: send ATL followed by your</text>
<text x="180" y="222" text-anchor="middle" font-size="11" fill="#64748B">CNIC to 9966</text>
</svg>`,
    caption: "Sample ATL check — schematic only, not a real filer record",
  };
}

/* ------------------------------------------------------------------ */
/* 16. Provincial sales-tax return — form with a form-number tab       */
/*     (BST-03 / KST-03 / SST-03 / monthly PSTRN return).              */
/* ------------------------------------------------------------------ */

interface SalesTaxCfg {
  authority: string;
  formTab: string;
  idLabel: string;
  idSample: string;
  payLine: string;
}

function salesTax(cfg: SalesTaxCfg): HubDiagram {
  return {
    svg: `<svg viewBox="0 0 360 246" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="8" y="8" width="344" height="230" rx="10" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="246" y="8" width="94" height="30" rx="8" fill="#0D9488"/>
<text x="293" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">${cfg.formTab}</text>
<text x="20" y="32" font-size="13" font-weight="700" fill="#0F172A">Sales Tax Return</text>
<text x="20" y="56" font-size="12" fill="#64748B">${cfg.authority}</text>
<text x="340" y="56" text-anchor="end" font-size="10" font-weight="700" fill="#0284C7" letter-spacing="1">SAMPLE</text>
<text x="20" y="84" font-size="12" fill="#64748B">Tax period:</text><text x="120" y="84" font-size="12" font-weight="600" fill="#0F172A">July 2026 (sample)</text>
<text x="20" y="106" font-size="12" fill="#64748B">Filer:</text><text x="120" y="106" font-size="12" font-weight="600" fill="#0F172A">Sample Taxpayer</text>
<rect x="20" y="122" width="320" height="50" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>
<text x="32" y="141" font-size="11" font-weight="700" fill="#0F766E">${cfg.idLabel}</text>
<text x="32" y="161" font-size="15" font-weight="700" fill="#0F172A" font-family="monospace" letter-spacing="1">${cfg.idSample}</text>
<line x1="20" y1="188" x2="340" y2="188" stroke="#E2E8F0"/>
<text x="20" y="210" font-size="11" font-weight="700" fill="#0F766E">Payment</text>
<text x="20" y="228" font-size="11" fill="#0F172A">${cfg.payLine}</text>
</svg>`,
    caption: "Sample sales tax return — schematic only, not a real return",
  };
}

/* ------------------------------------------------------------------ */
/* 17. Loan application — numbered sections: applicant, loan, and a   */
/*     scheme-specific box (guarantors / business plan / plot / ID).   */
/* ------------------------------------------------------------------ */

interface LoanCfg {
  scheme: string;
  purpose: string;
  amount: string;
  cnicLine: string;
  extraLabel: string;
  extraValue: string;
  extraValue2?: string;
}

function loanForm(cfg: LoanCfg): HubDiagram {
  const hasSecond = Boolean(cfg.extraValue2);
  const viewH = hasSecond ? 292 : 272;
  const cardH = viewH - 8;
  const boxY = hasSecond ? 214 : 196;
  const footY = hasSecond ? 282 : 262;
  const extra2 = hasSecond
    ? `<text x="56" y="192" font-size="12" fill="#0F172A">${cfg.extraValue2}</text>`
    : "";
  return {
    svg: `<svg viewBox="0 0 360 ${viewH}" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="8" y="8" width="344" height="${cardH}" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="8" y="8" width="344" height="38" rx="12" fill="#E0F2FE"/>
<rect x="8" y="28" width="344" height="18" fill="#E0F2FE"/>
<text x="20" y="32" font-size="13" font-weight="700" fill="#0F172A">Loan Application — ${cfg.scheme}</text>${SAMPLE_TAG}
<circle cx="36" cy="70" r="12" fill="#0D9488"/><text x="36" y="75" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">1</text>
<text x="56" y="66" font-size="11" font-weight="700" fill="#0F766E">Applicant</text>
<text x="56" y="84" font-size="12" fill="#0F172A">${cfg.cnicLine}</text>
<circle cx="36" cy="116" r="12" fill="#0D9488"/><text x="36" y="121" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">2</text>
<text x="56" y="112" font-size="11" font-weight="700" fill="#0F766E">Loan</text>
<text x="56" y="130" font-size="12" fill="#0F172A">${cfg.purpose} — ${cfg.amount}</text>
<circle cx="36" cy="162" r="12" fill="#0D9488"/><text x="36" y="167" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">3</text>
<text x="56" y="158" font-size="11" font-weight="700" fill="#0F766E">${cfg.extraLabel}</text>
<text x="56" y="176" font-size="12" fill="#0F172A">${cfg.extraValue}</text>
${extra2}
<rect x="20" y="${boxY}" width="320" height="52" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>
<text x="32" y="${boxY + 19}" font-size="11" font-weight="700" fill="#0F766E">CNIC No.</text>
<text x="32" y="${boxY + 39}" font-size="14" font-weight="700" fill="#0F172A" font-family="monospace">35202-1234567-1</text>
${foot("Keep the reference the portal gives you", footY)}
</svg>`,
    caption: "Sample loan application — schematic only, not a real application",
  };
}

/* ------------------------------------------------------------------ */
/* 18. Scholarship application — checklist panel (the scheme's        */
/*     verified eligibility) beside the application panel. SEF is     */
/*     honest-generic: its exact form fields were not publicly listed. */
/* ------------------------------------------------------------------ */

interface ScholarshipCfg {
  scheme: string;
  checks: string[];
  note: string;
}

function scholarshipForm(cfg: ScholarshipCfg): HubDiagram {
  const checkRows = cfg.checks
    .map(
      (c, i) =>
        `<text x="36" y="${104 + i * 26}" font-size="12" font-weight="700" fill="#15803D">✓</text><text x="56" y="${104 + i * 26}" font-size="12" fill="#0F172A">${c}</text>`,
    )
    .join("");
  const panelH = 40 + cfg.checks.length * 26;
  const viewH = 58 + panelH + 12 + 52 + 30;
  const cardH = viewH - 8;
  const footY = viewH - 10;
  return {
    svg: `<svg viewBox="0 0 360 ${viewH}" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="8" y="8" width="344" height="${cardH}" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="8" y="8" width="344" height="38" rx="12" fill="#E0F2FE"/>
<rect x="8" y="28" width="344" height="18" fill="#E0F2FE"/>
<text x="20" y="32" font-size="13" font-weight="700" fill="#0F172A">Scholarship — ${cfg.scheme}</text>${SAMPLE_TAG}
<rect x="20" y="58" width="320" height="${panelH}" rx="8" fill="#F0FDF4" stroke="#15803D" stroke-width="1.5"/>
<text x="32" y="78" font-size="11" font-weight="700" fill="#15803D">What the scheme asks for</text>
${checkRows}
<rect x="20" y="${58 + panelH + 12}" width="320" height="52" rx="8" fill="#FFFFFF" stroke="#94A3B8"/>
<text x="32" y="${58 + panelH + 32}" font-size="11" font-weight="700" fill="#64748B">Your application</text>
<text x="32" y="${58 + panelH + 50}" font-size="12" fill="#0F172A">Student details — as the form asks</text>
${foot(cfg.note, footY)}
</svg>`,
    caption: "Sample scholarship application — schematic only, not a real application",
  };
}

/* ------------------------------------------------------------------ */
/* 19. IMEI / mobile phone — handset showing *#06# and the 15-digit   */
/*     IMEI, with the DIRBS / SMS 8484 steps beside it.                */
/* ------------------------------------------------------------------ */

function imeiPhone(): HubDiagram {
  return {
    svg: `<svg viewBox="0 0 360 252" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="8" y="8" width="344" height="236" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="24" y="24" width="118" height="192" rx="16" fill="#0F172A"/>
<rect x="34" y="38" width="98" height="138" rx="8" fill="#FFFFFF"/>
<text x="83" y="66" text-anchor="middle" font-size="15" font-weight="700" fill="#0F172A">*#06#</text>
<text x="83" y="88" text-anchor="middle" font-size="10" fill="#64748B">IMEI shown on screen</text>
<text x="83" y="118" text-anchor="middle" font-size="12" font-weight="700" fill="#0F172A" font-family="monospace">356789012345</text>
<text x="83" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#0F172A" font-family="monospace">678</text>
<text x="83" y="162" text-anchor="middle" font-size="10" fill="#0F766E">15-digit IMEI</text>
<circle cx="83" cy="196" r="8" fill="none" stroke="#64748B" stroke-width="1.5"/>
<text x="340" y="30" text-anchor="end" font-size="10" font-weight="700" fill="#0284C7" letter-spacing="1">SAMPLE</text>
<text x="164" y="52" font-size="13" font-weight="700" fill="#0F172A">PTA DIRBS — IMEI Check</text>
<circle cx="178" cy="86" r="12" fill="#0D9488"/><text x="178" y="91" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">1</text>
<text x="198" y="82" font-size="12" font-weight="600" fill="#0F172A">Dial *#06# on the phone</text>
<text x="198" y="100" font-size="11" fill="#64748B">the 15-digit IMEI appears</text>
<circle cx="178" cy="132" r="12" fill="#0D9488"/><text x="178" y="137" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">2</text>
<text x="198" y="128" font-size="12" font-weight="600" fill="#0F172A">Enter it on DIRBS</text>
<text x="198" y="146" font-size="11" fill="#64748B">dirbs.pta.gov.pk</text>
<circle cx="178" cy="178" r="12" fill="#0D9488"/><text x="178" y="183" text-anchor="middle" font-size="12" font-weight="700" fill="#FFFFFF">3</text>
<text x="198" y="174" font-size="12" font-weight="600" fill="#0F172A">Or SMS the IMEI to 8484</text>
<text x="198" y="192" font-size="11" fill="#64748B">to check the device status</text>
${foot("Use all IMEIs of the device to register it", 236)}
</svg>`,
    caption: "Sample phone screen — schematic only; dial *#06# on your own phone",
  };
}

/* ------------------------------------------------------------------ */
/* 20. Prize-bond draw list — denomination + draw date, table of      */
/*     6-digit bond numbers to find in the official list.              */
/* ------------------------------------------------------------------ */

function prizeBond(): HubDiagram {
  return {
    svg: `<svg viewBox="0 0 360 252" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="8" y="8" width="344" height="236" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
<rect x="8" y="8" width="344" height="38" rx="12" fill="#FEF3C7"/>
<rect x="8" y="28" width="344" height="18" fill="#FEF3C7"/>
<text x="20" y="32" font-size="14" font-weight="700" fill="#0F172A">Prize Bond — Draw List</text>${SAMPLE_TAG}
<rect x="20" y="58" width="150" height="28" rx="14" fill="#E0F2FE"/><text x="95" y="77" text-anchor="middle" font-size="11" font-weight="700" fill="#075985">Rs 750 (sample)</text>
<rect x="180" y="58" width="160" height="28" rx="14" fill="#E0F2FE"/><text x="260" y="77" text-anchor="middle" font-size="11" font-weight="700" fill="#075985">Draw date (sample)</text>
<rect x="20" y="98" width="320" height="28" fill="#0F172A"/>
<text x="32" y="117" font-size="11" font-weight="700" fill="#FFFFFF">Bond No. (6 digits)</text>
<text x="240" y="117" font-size="11" font-weight="700" fill="#FFFFFF">Prize</text>
<rect x="20" y="126" width="320" height="26" fill="#F8FAFC"/>
<text x="32" y="144" font-size="13" font-weight="700" fill="#0F172A" font-family="monospace">123456</text>
<text x="240" y="144" font-size="12" fill="#0F172A">1st prize (sample)</text>
<rect x="20" y="152" width="320" height="26" fill="#FFFFFF"/>
<text x="32" y="170" font-size="13" font-weight="700" fill="#0F172A" font-family="monospace">234567</text>
<text x="240" y="170" font-size="12" fill="#0F172A">2nd prize (sample)</text>
<rect x="20" y="178" width="320" height="26" fill="#F8FAFC"/>
<text x="32" y="196" font-size="13" font-weight="700" fill="#0F172A" font-family="monospace">345678</text>
<text x="240" y="196" font-size="12" fill="#0F172A">3rd prize (sample)</text>
${foot2("Download the official draw list, then find", "your 6-digit bond number in it.", 218, 236)}
</svg>`,
    caption: "Sample draw list — schematic only, not a real draw result",
  };
}

/* ------------------------------------------------------------------ */
/* 21. Domicile receipt — receipt with the tracking ID from the       */
/*     receipt, and the CNIC route to verify an issued domicile.       */
/* ------------------------------------------------------------------ */

function domicileReceipt(): HubDiagram {
  return {
    svg: `<svg viewBox="0 0 360 246" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="28" y="8" width="304" height="230" fill="#FFFFFF" stroke="#E2E8F0"/>
<text x="180" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="#0F172A">e-Khidmat Markaz — Receipt</text>
<text x="180" y="54" text-anchor="middle" font-size="11" fill="#64748B">Domicile Certificate</text>
<text x="332" y="26" text-anchor="end" font-size="10" font-weight="700" fill="#0284C7" letter-spacing="1">SAMPLE</text>
<line x1="48" y1="64" x2="312" y2="64" stroke="#E2E8F0" stroke-dasharray="4 3"/>
<text x="48" y="84" font-size="12" fill="#64748B">Applicant:</text><text x="130" y="84" font-size="12" font-weight="600" fill="#0F172A">Sample Applicant</text>
<text x="48" y="106" font-size="12" fill="#64748B">Documents:</text><text x="130" y="106" font-size="12" font-weight="600" fill="#0F172A">CNIC + residence proof</text>
<text x="48" y="128" font-size="12" fill="#64748B">+ photographs + Form-P</text>
<rect x="48" y="142" width="264" height="48" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>
<text x="60" y="161" font-size="11" font-weight="700" fill="#0F766E">Tracking ID — from your receipt</text>
<text x="60" y="181" font-size="16" font-weight="700" fill="#0F172A" font-family="monospace" letter-spacing="2">12345678</text>
<text x="180" y="214" text-anchor="middle" font-size="11" fill="#64748B">Track with this ID. Verify an issued domicile</text>
<text x="180" y="230" text-anchor="middle" font-size="11" fill="#64748B">with your CNIC (issued from 15 Jan 2015).</text>
</svg>`,
    caption: "Sample domicile receipt — schematic only, not a real receipt",
  };
}

/* ------------------------------------------------------------------ */
/* 22. Vehicle registration — number plate graphic + district.         */
/* ------------------------------------------------------------------ */

interface VehicleCfg {
  province: string;
  note: string;
}

function vehicleReg(cfg: VehicleCfg): HubDiagram {
  return {
    svg: `<svg viewBox="0 0 360 224" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="8" y="8" width="344" height="208" rx="12" fill="#FFFFFF" stroke="#E2E8F0"/>
<text x="20" y="36" font-size="14" font-weight="700" fill="#0F172A">Vehicle Verification — ${cfg.province}</text>${SAMPLE_TAG}
<rect x="60" y="56" width="240" height="64" rx="10" fill="#FFFFFF" stroke="#0F172A" stroke-width="3"/>
<rect x="68" y="64" width="224" height="48" rx="6" fill="none" stroke="#0F172A" stroke-width="1"/>
<text x="180" y="97" text-anchor="middle" font-size="26" font-weight="700" fill="#0F172A" font-family="monospace" letter-spacing="2">ABC-1234</text>
<text x="20" y="150" font-size="12" fill="#64748B">Registration number:</text><text x="180" y="150" font-size="12" font-weight="600" fill="#0F172A">as on the number plate</text>
<text x="20" y="172" font-size="12" fill="#64748B">District:</text><text x="180" y="172" font-size="12" font-weight="600" fill="#0F172A">select your district</text>
${foot(cfg.note, 204)}
</svg>`,
    caption: "Sample number plate — schematic only, not a real registration",
  };
}

/* ------------------------------------------------------------------ */
/* 23. Degree certificate — certificate with ribbon seal; the         */
/*     registration / roll number printed on the degree is the key.    */
/* ------------------------------------------------------------------ */

function degreeCert(): HubDiagram {
  return {
    svg: `<svg viewBox="0 0 360 252" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="8" y="8" width="344" height="236" rx="6" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.5"/>
<rect x="14" y="14" width="332" height="224" rx="4" fill="none" stroke="#0D9488"/>
<text x="180" y="44" text-anchor="middle" font-size="15" font-weight="700" fill="#0F172A">Degree Certificate</text>
<text x="180" y="62" text-anchor="middle" font-size="11" fill="#64748B">HEC Attestation</text>
<text x="340" y="30" text-anchor="end" font-size="10" font-weight="700" fill="#0284C7" letter-spacing="1">SAMPLE</text>
<text x="180" y="88" text-anchor="middle" font-size="12" fill="#0F172A">Level: Bachelor (sample) · Title: BSc (sample)</text>
<text x="180" y="108" text-anchor="middle" font-size="12" fill="#0F172A">Session: 2022 – 2026 (sample)</text>
<rect x="60" y="124" width="240" height="52" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.5"/>
<text x="180" y="143" text-anchor="middle" font-size="11" font-weight="700" fill="#0F766E">Registration / roll number — on your degree</text>
<text x="180" y="165" text-anchor="middle" font-size="16" font-weight="700" fill="#0F172A" font-family="monospace" letter-spacing="2">123456</text>
<circle cx="312" cy="96" r="20" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.5"/>
<text x="312" y="100" text-anchor="middle" font-size="8" font-weight="700" fill="#0284C7">SEAL</text>
${foot("Fee Rs 3,000 per document, via 1-Link / 1Bill", 224)}
</svg>`,
    caption: "Sample degree certificate — schematic only, not a real degree",
  };
}

/* ------------------------------------------------------------------ */
/* 24. Application tracking receipt — BWWF: tracking ID + barcode.    */
/* ------------------------------------------------------------------ */

function trackingReceipt(): HubDiagram {
  return {
    svg: `<svg viewBox="0 0 360 238" xmlns="http://www.w3.org/2000/svg" role="img" width="100%">
<rect x="28" y="8" width="304" height="222" fill="#FFFFFF" stroke="#E2E8F0"/>
<text x="180" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="#0F172A">BWWF — Application Receipt</text>
<text x="180" y="54" text-anchor="middle" font-size="11" fill="#64748B">Workers Welfare Fund, Balochistan</text>
<text x="332" y="26" text-anchor="end" font-size="10" font-weight="700" fill="#0284C7" letter-spacing="1">SAMPLE</text>
<line x1="48" y1="64" x2="312" y2="64" stroke="#E2E8F0" stroke-dasharray="4 3"/>
<text x="48" y="84" font-size="12" fill="#64748B">Service:</text><text x="120" y="84" font-size="12" font-weight="600" fill="#0F172A">Education Scholarship</text>
<text x="48" y="106" font-size="12" fill="#64748B">Also:</text><text x="120" y="106" font-size="12" font-weight="600" fill="#0F172A">Marriage / Death Grant</text>
<rect x="60" y="118" width="4" height="28" fill="#0F172A"/><rect x="70" y="118" width="2" height="28" fill="#0F172A"/><rect x="78" y="118" width="6" height="28" fill="#0F172A"/><rect x="90" y="118" width="2" height="28" fill="#0F172A"/><rect x="98" y="118" width="4" height="28" fill="#0F172A"/><rect x="108" y="118" width="2" height="28" fill="#0F172A"/><rect x="116" y="118" width="8" height="28" fill="#0F172A"/><rect x="130" y="118" width="2" height="28" fill="#0F172A"/><rect x="138" y="118" width="4" height="28" fill="#0F172A"/><rect x="148" y="118" width="2" height="28" fill="#0F172A"/><rect x="156" y="118" width="6" height="28" fill="#0F172A"/><rect x="168" y="118" width="2" height="28" fill="#0F172A"/><rect x="176" y="118" width="4" height="28" fill="#0F172A"/><rect x="186" y="118" width="2" height="28" fill="#0F172A"/><rect x="194" y="118" width="8" height="28" fill="#0F172A"/><rect x="208" y="118" width="2" height="28" fill="#0F172A"/><rect x="216" y="118" width="4" height="28" fill="#0F172A"/><rect x="226" y="118" width="2" height="28" fill="#0F172A"/><rect x="234" y="118" width="6" height="28" fill="#0F172A"/><rect x="246" y="118" width="2" height="28" fill="#0F172A"/><rect x="254" y="118" width="4" height="28" fill="#0F172A"/><rect x="264" y="118" width="2" height="28" fill="#0F172A"/><rect x="272" y="118" width="6" height="28" fill="#0F172A"/><rect x="284" y="118" width="2" height="28" fill="#0F172A"/><rect x="292" y="118" width="4" height="28" fill="#0F172A"/>
<text x="180" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="#0F766E">Tracking ID — keep it safe</text>
<text x="180" y="190" text-anchor="middle" font-size="16" font-weight="700" fill="#0F172A" font-family="monospace" letter-spacing="2">12345678</text>
<text x="180" y="212" text-anchor="middle" font-size="11" fill="#64748B">Track your application or complaint</text>
<text x="180" y="226" text-anchor="middle" font-size="11" fill="#64748B">with this ID on the BWWF portal.</text>
</svg>`,
    caption: "Sample application receipt — schematic only, not a real receipt",
  };
}

/* ------------------------------------------------------------------ */
/* Himmat Card Punjab — process flowchart (original artwork,           */
/* 2026-12-13). Not a sample document: the five verified steps from    */
/* DPMIS registration to the quarterly payment.                        */
/* ------------------------------------------------------------------ */

function himmatFlow(): HubDiagram {
  const steps: Array<{ title: string; sub: string }> = [
    { title: "Register on DPMIS", sub: "dpmis.punjab.gov.pk — free, no form" },
    { title: "Social Welfare verification", sub: "Disability certificate + assessment" },
    { title: "Shortlisting", sub: "From DPMIS records, phase by phase" },
    { title: "Himmat Card issued", sub: "Bank of Punjab ATM card" },
    { title: "Quarterly Rs 10,500", sub: "Every three months, SMS on payment" },
  ];
  const boxH = 54;
  const gap = 30;
  const top = 14;
  const height = top * 2 + steps.length * boxH + (steps.length - 1) * gap;
  const parts: string[] = [
    `<svg viewBox="0 0 360 ${height}" xmlns="http://www.w3.org/2000/svg" role="img" width="360" height="${height}">`,
    `<title>Himmat Card Punjab process flowchart</title>`,
    `<rect x="4" y="4" width="352" height="${height - 8}" rx="14" fill="#F8FAFC" stroke="#E2E8F0"/>`,
  ];
  steps.forEach((s, i) => {
    const y = top + i * (boxH + gap);
    const last = i === steps.length - 1;
    parts.push(
      `<rect x="40" y="${y}" width="280" height="${boxH}" rx="12" fill="${last ? "#0D9488" : "#FFFFFF"}" stroke="${last ? "#0D9488" : "#BAE6FD"}" stroke-width="1.5"/>`,
      `<circle cx="68" cy="${y + boxH / 2}" r="13" fill="${last ? "#FFFFFF" : "#E0F2FE"}"/>`,
      `<text x="68" y="${y + boxH / 2 + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#0284C7">${i + 1}</text>`,
      `<text x="92" y="${y + 24}" font-size="14.5" font-weight="700" fill="${last ? "#FFFFFF" : "#0F172A"}">${s.title}</text>`,
      `<text x="92" y="${y + 42}" font-size="11.5" fill="${last ? "#CCFBF1" : "#64748B"}">${s.sub}</text>`,
    );
    if (!last) {
      const ay = y + boxH;
      parts.push(
        `<line x1="180" y1="${ay + 3}" x2="180" y2="${ay + gap - 8}" stroke="#0284C7" stroke-width="2.5"/>`,
        `<polygon points="172,${ay + gap - 10} 188,${ay + gap - 10} 180,${ay + gap - 1}" fill="#0284C7"/>`,
      );
    }
  });
  parts.push("</svg>");
  return {
    svg: parts.join("\n"),
    caption:
      "How the Himmat Card Punjab process works, from DPMIS registration to the quarterly payment.",
    alt: "Flowchart of the Himmat Card Punjab process: register on DPMIS, Social Welfare verification, shortlisting, Himmat Card issued through Bank of Punjab ATM, then quarterly payment of Rs 10,500.",
  };
}

/** Exported for the Himmat guide's prerendered svgFigure block. */
export const HIMMAT_FLOW_DIAGRAM: HubDiagram = himmatFlow();

export const DIAGRAMS: Record<DiagramId, HubDiagram> = {
  /* Bills */
  "bill-electric": electricBill(),
  "bill-gas": gasBill(),
  "bill-water": waterBill(),

  /* Parcel receipt — NOT a bill */
  "parcel-receipt": parcelReceipt(),

  /* Roll-number slips — one per board, correct board name on each */
  "roll-bbte-quetta": rollSlip({
    board: "BBTE Quetta",
    level: "Technical Education — Annual 2026",
    rollLabel: "Roll No.",
  }),
  "roll-bbise-quetta": rollSlip({
    board: "BBISE Quetta",
    level: "SSC / HSSC — Annual 2026",
    rollLabel: "Roll No.",
  }),
  "roll-kpbte": rollSlip({
    board: "KPBTE Peshawar",
    level: "Technical Education — Annual 2026",
    rollLabel: "Roll No.",
  }),
  "roll-kpttb": rollSlip({
    board: "KP Trade Testing Board",
    level: "Trade Test — Annual 2026",
    rollLabel: "Roll No.",
  }),
  "roll-pbte": rollSlip({
    board: "PBTE Punjab",
    level: "DAE / D.Com / DIT — Annual 2026",
    rollLabel: "Roll No.",
  }),
  "roll-pec": rollSlip({
    board: "PEC — Grade 5 and 8",
    level: "Grade 5 / 8 — Annual 2026",
    rollLabel: "Roll No.",
    sms: "SMS alternative: roll number to 800222",
  }),
  "roll-sbte-karachi": rollSlip({
    board: "SBTE Karachi",
    level: "DAE / DIT / D.Com — Annual 2026",
    rollLabel: "Roll No.",
  }),
  "roll-sindh-ttb": rollSlip({
    board: "Sindh Trade Testing Board",
    level: "Trade Test — Annual 2026",
    rollLabel: "Roll No.",
    note: "Find your roll number in the gazette",
  }),
  "roll-bise-peshawar": rollSlip({
    board: "BISE Peshawar",
    level: "SSC / HSSC — Annual 2026",
    rollLabel: "Roll No.",
  }),
  "roll-bise-abbottabad": rollSlip({
    board: "BISE Abbottabad",
    level: "SSC / HSSC — Annual 2026",
    rollLabel: "Roll No.",
  }),
  "roll-bise-mardan": rollSlip({
    board: "BISE Mardan",
    level: "SSC / HSSC — Annual 2026",
    rollLabel: "Roll No.",
  }),
  "roll-bise-swat": rollSlip({
    board: "BISE Swat",
    level: "SSC / HSSC — Annual 2026",
    rollLabel: "Roll No.",
  }),
  "roll-bise-bannu": rollSlip({
    board: "BISE Bannu",
    level: "SSC / HSSC — Annual 2026",
    rollLabel: "Roll No.",
  }),
  "roll-bise-kohat": rollSlip({
    board: "BISE Kohat",
    level: "SSC / HSSC — Annual 2026",
    rollLabel: "Roll No.",
  }),
  "roll-bise-malakand": rollSlip({
    board: "BISE Malakand",
    level: "SSC / HSSC — Annual 2026",
    rollLabel: "Roll No.",
  }),
  "roll-bise-dikhan": rollSlip({
    board: "BISE DI Khan",
    level: "SSC / HSSC — Annual 2026",
    rollLabel: "Roll No.",
  }),
  "roll-bise-lahore": rollSlip({
    board: "BISE Lahore",
    level: "SSC / HSSC — Annual 2026",
    rollLabel: "Roll No.",
    sms: "SMS alternative: roll number to 800291",
  }),
  "roll-bise-rawalpindi": rollSlip({
    board: "BISE Rawalpindi",
    level: "SSC / HSSC — Annual 2026",
    rollLabel: "Roll No.",
    sms: "SMS alternative: roll number to 800296",
  }),
  "roll-bise-multan": rollSlip({
    board: "BISE Multan",
    level: "SSC / HSSC — Annual 2026",
    rollLabel: "Roll No.",
    sms: "SMS alternative: roll number to 800293",
  }),
  "roll-bise-faisalabad": rollSlip({
    board: "BISE Faisalabad",
    level: "SSC / HSSC — Annual 2026",
    rollLabel: "Roll No.",
    sms: "SMS alternative: roll number to 800240",
  }),
  "roll-bise-gujranwala": rollSlip({
    board: "BISE Gujranwala",
    level: "SSC / HSSC — Annual 2026",
    rollLabel: "Roll No.",
    sms: "SMS alternative: roll number to 800299",
  }),
  "roll-bise-bahawalpur": rollSlip({
    board: "BISE Bahawalpur",
    level: "SSC / HSSC — Annual 2026",
    rollLabel: "Roll No.",
    sms: "SMS alternative: roll number to 800298",
  }),
  "roll-bise-sargodha": rollSlip({
    board: "BISE Sargodha",
    level: "SSC / HSSC — Annual 2026",
    rollLabel: "Roll No.",
    sms: "SMS alternative: roll number to 800290",
  }),
  "roll-bise-sahiwal": rollSlip({
    board: "BISE Sahiwal",
    level: "SSC / HSSC — Annual 2026",
    rollLabel: "Roll No.",
    sms: "SMS alternative: roll number to 800292",
  }),
  "roll-bise-dgkhan": rollSlip({
    board: "BISE DG Khan",
    level: "SSC / HSSC — Annual 2026",
    rollLabel: "Roll No.",
    sms: "SMS alternative: roll number to 800295",
  }),
  "roll-biek-karachi": rollSlip({
    board: "BIEK Karachi",
    level: "Intermediate (HSSC) — Annual 2026",
    rollLabel: "Seat / Roll No.",
  }),
  "roll-bsek-karachi": rollSlip({
    board: "BSEK Karachi",
    level: "Matric (SSC) — Annual 2026",
    rollLabel: "Roll No.",
  }),
  "roll-bise-hyderabad": rollSlip({
    board: "BISE Hyderabad",
    level: "SSC / HSSC — Gazette PDF",
    rollLabel: "Seat No.",
    note: "Find your seat number in the gazette PDF",
  }),
  "roll-bise-sukkur": rollSlip({
    board: "BISE Sukkur",
    level: "SSC / HSSC — Gazette PDF",
    rollLabel: "Seat No.",
    note: "Find your seat number in the gazette PDF",
  }),
  "roll-bise-larkana": rollSlip({
    board: "BISE Larkana",
    level: "SSC / HSSC — Annual 2026",
    rollLabel: "Seat No.",
  }),
  "roll-bise-mirpurkhas": rollSlip({
    board: "BISE Mirpurkhas",
    level: "SSC / HSSC — Annual 2026",
    rollLabel: "Seat No.",
  }),

  /* Traffic challans */
  "challan-traffic-kp": trafficChallanKp(),
  "challan-traffic-sindh": trafficChallanSindh(),

  /* Challan 32-A (e-stamp) */
  "challan-32a-punjab": challan32a({
    authority: "e-Stamping Punjab",
    topLeft: "Buyer CNIC",
    topRight: "Seller CNIC",
    stripLabel: "E-stamp number — 16 digits",
    stripValue: "1234 5678 9012 3456",
    footLine: "Verify: SMS eStamp <number> to 8100",
  }),
  "challan-32a-sindh": challan32a({
    authority: "e-Stamping Sindh",
    topLeft: "Buyer CNIC",
    topRight: "Seller CNIC",
    stripLabel: "Challan 32-A — applicant CNIC inside",
    stripValue: "Buyer · Seller · Applicant",
    footLine: "Bank prints the certificate on yellow security paper",
  }),
  "challan-32a-balochistan": challan32a({
    authority: "Balochistan e-Stamping",
    topLeft: "Stamp details",
    topRight: "Challan details",
    stripLabel: "Challan Form 32-A — generate online",
    stripValue: "Pay at the Bank of Punjab",
    footLine: "Pay through the Bank of Punjab, the e-stamping bank",
  }),
  "challan-32a-kp": challan32a({
    authority: "KP e-Stamping and e-Registry",
    topLeft: "E-stamp number",
    topRight: "District + parties",
    stripLabel: "E-stamp number — on your challan",
    stripValue: "1234 5678 9012",
    footLine: "Verify a stamp by e-stamp number, or by SMS to 8100",
  }),

  /* PSID fee challans */
  "psid-fpsc": psidChallan({
    authority: "FPSC",
    feeFor: "BS-16/17 application",
    psidLabel: "PSID — 16 digits",
    psidSample: "1000 1234 5678 9012",
    feeBadge: "Rs 600",
    note: "Per Sep 2025 notice — roll slip needs CNIC + tracking ID",
  }),
  "psid-kppsc": psidChallan({
    authority: "KPPSC",
    feeFor: "Application fee",
    psidLabel: "PSID — pay via 1Bill",
    psidSample: "1000 1234 5678 9012",
    feeBadge: "Rs 500",
    note: "Pay via 1Bill — bank apps, JazzCash, Easypaisa, UPaisa",
  }),
  "psid-spsc": psidChallan({
    authority: "SPSC",
    feeFor: "Application fee",
    psidLabel: "PSID — pay via 1Bill",
    psidSample: "1000 1234 5678 9012",
    feeBadge: "Rs 500",
    note: "Rs 500 per post, via PSID / 1Bill (Ad 07/2026)",
  }),
  "psid-ppsc": psidChallan({
    authority: "PPSC",
    feeFor: "Application fee",
    psidLabel: "PSID — fee challan",
    psidSample: "1000 1234 5678 9012",
    feeBadge: "As per ad",
    note: "Pay the fee through the PSID challan as the ad directs",
  }),
  "psid-bpsc": psidChallan({
    authority: "BPSC",
    feeFor: "Application fee",
    psidLabel: "PSID — pay via 1Link / 1Bill",
    psidSample: "1000 1234 5678 9012",
    feeBadge: "As per ad",
    note: "Online via 1Link / 1Bill since 5 May 2026",
  }),
  "psid-epay-punjab": psidChallan({
    authority: "e-Pay Punjab",
    feeFor: "Government payment",
    psidLabel: "PSID — 17 digits",
    psidSample: "1000 1234 5678 90123",
    note: "Or PIN for property tax — ATM, bank app, wallet",
  }),
  "psid-epay-sindh": psidChallan({
    authority: "e-Pay Sindh",
    feeFor: "Vehicle / property tax",
    psidLabel: "Vehicle tax — 12-digit PSID",
    psidSample: "123456789012",
    secondStrip: {
      label: "Property tax — 19-digit PSID",
      sample: "1234567890123456789",
    },
    note: "Pay via 1LINK / 1Bill, bank app, ATM or wallet",
  }),

  /* Cards */
  "cnic-card": cnicCard(),
  "eobi-card": eobiCard(),

  /* Fard / land record — one variant per province */
  "fard-punjab": fardTable({
    title: "Fard-e-Malkiat — PLRA Punjab",
    cols: ["Khasra No.", "Khata No.", "Area"],
    rows: [
      ["123", "45", "5 marla"],
      ["124", "45", "10 marla"],
    ],
    searchLabel: "Find it by:",
    searchValue: "District, tehsil, mauza + Khasra / Khata — or owner name",
    note: "Also on the Punjab Zameen App",
  }),
  "fard-kp": fardTable({
    title: "Fard — KP eFard",
    cols: ["Khewat No.", "Khasra No.", "Area"],
    rows: [
      ["12", "123", "1 kanal"],
      ["12", "124", "10 marla"],
    ],
    searchLabel: "Find it by:",
    searchValue: "District + tehsil + mauza + your CNIC or khewat number",
    note: "eFard finds records linked to your own CNIC only",
  }),
  "fard-sindh": fardTable({
    title: "Land Record — Sindh Zameen",
    cols: ["Village Form", "Record", "Owner"],
    rows: [
      ["VII-A", "Record of Rights", "Sample Owner"],
      ["VII-B", "Mutation", "Sample Owner"],
    ],
    searchLabel: "Find it by:",
    searchValue: "District + taluka + deh + owner name — or 13-digit CNIC",
    note: "Enter the security code shown on the portal",
  }),
  "fard-balochistan": fardBalochistan(),
  "fard-pulse": fardTable({
    title: "PULSE — Land Verification",
    cols: ["Registry No.", "Tehsil", "City"],
    rows: [
      ["REG-12345", "Sample Tehsil", "Sample City"],
      ["REG-12346", "Sample Tehsil", "Sample City"],
    ],
    searchLabel: "Find it by:",
    searchValue: "City + tehsil + CNIC / buyer-seller name / registry no.",
    note: "Account / OTP where the portal asks",
  }),

  /* Driving licences — one variant per province */
  "licence-punjab": licenceCard({
    province: "Punjab (DLIMS)",
    checkLine: "Verify: licence type + CNIC + licence no. + captcha",
    extraLine: "e-Licence: CNIC + date of birth · Track with your CNIC",
  }),
  "licence-kp": licenceCard({
    province: "Khyber Pakhtunkhwa",
    checkLine: "Verify with your 13-digit CNIC only (no dashes)",
    extraLine: "e-Licence: CNIC + licence number + date of birth",
  }),
  "licence-sindh": licenceCard({
    province: "Sindh (DLS)",
    checkLine: "Verify with your 13-digit CNIC",
    extraLine: "Track card: tracking number from your receipt",
  }),
  "licence-quetta": licenceCard({
    province: "Quetta",
    checkLine: "13-digit CNIC + captcha tick",
    extraLine: "Quetta Traffic Police — qtp.gob.pk",
  }),
  "licence-food": foodLicence(),

  /* Tax */
  "tax-fbr-atl": fbrAtl(),
  "tax-bst03": salesTax({
    authority: "Balochistan Revenue Authority (e-BRA)",
    formTab: "BST-03",
    idLabel: "NTN or CNIC",
    idSample: "1234567-8",
    payLine: "Pay through PSID",
  }),
  "tax-kst03": salesTax({
    authority: "KP Revenue Authority (KPRA)",
    formTab: "KST-03",
    idLabel: "NTN or KNTN",
    idSample: "1234567-8",
    payLine: "Pay through PSID e-payment",
  }),
  "tax-pra": salesTax({
    authority: "Punjab Revenue Authority (e-PRA)",
    formTab: "Monthly",
    idLabel: "PSTRN registration",
    idSample: "1234567890",
    payLine: "Generate a PSID — pay by the 15th, bank / 1Bill / ATM",
  }),
  "tax-sst03": salesTax({
    authority: "Sindh Revenue Board (SRB)",
    formTab: "SST-03",
    idLabel: "NTN / FTN / SNTN",
    idSample: "1234567-8",
    payLine: "Pay by the 15th, file by the 18th — Rs 100/day late fee",
  }),

  /* Loans — one form per scheme */
  "loan-housing": loanForm({
    scheme: "Apna Ghar",
    purpose: "House purchase / construction",
    amount: "Rs 500,000",
    cnicLine: "CNIC — first-time homeowner only",
    extraLabel: "House / flat limits",
    extraValue: "House up to 10 marla / flat up to 1,500 sq ft",
  }),
  "loan-business-pmyb": loanForm({
    scheme: "PM Youth Loan",
    purpose: "Business / agriculture",
    amount: "As per business plan",
    cnicLine: "CNIC + NADRA-verified issue date",
    extraLabel: "Business plan + partner bank",
    extraValue: "Age 21–45 (18+ for IT / e-commerce)",
    extraValue2: "Choose your bank from the partner banks",
  }),
  "loan-business-ehsaas": loanForm({
    scheme: "KP Ehsaas Naujawan",
    purpose: "Business (interest-free)",
    amount: "Rs 100,000–500,000",
    cnicLine: "CNIC + mobile number",
    extraLabel: "Business plan + quotations",
    extraValue: "Bank of Khyber route — or visit Akhuwat",
    extraValue2: "Akhuwat route: CNIC at the branch",
  }),
  "loan-akhuwat": loanForm({
    scheme: "Akhuwat",
    purpose: "Interest-free loan",
    amount: "As approved at branch",
    cnicLine: "CNIC — age 18–62",
    extraLabel: "Two guarantors — not family members",
    extraValue: "Branch visit in person — no online form",
    extraValue2: "Find your branch at akhuwat.org.pk",
  }),
  "loan-asaan-karobar": loanForm({
    scheme: "Asaan Karobar",
    purpose: "Business (card / finance)",
    amount: "As per application",
    cnicLine: "CNIC (Punjab resident) + mobile",
    extraLabel: "Application ID — for the status check",
    extraValue: "Age 21–57 (card) · Keep your application ID",
  }),
  "loan-apni-chhat": loanForm({
    scheme: "Apni Chhat Apna Ghar",
    purpose: "House construction",
    amount: "As per application",
    cnicLine: "CNIC + mobile (OTP verification)",
    extraLabel: "Head of family (NADRA) · NSER/PMT 60 or below",
    extraValue: "Own plot up to 5 marla urban / 10 marla rural",
  }),

  /* Scholarships — one form per scheme */
  "scholarship-beef": scholarshipForm({
    scheme: "BEEF Balochistan",
    checks: [
      "Balochistan domicile",
      "60% marks or CGPA 3.0",
      "Apply via institution focal person",
    ],
    note: "Special quota: 45% or CGPA 2.5",
  }),
  "scholarship-hec": scholarshipForm({
    scheme: "HEC Scholarships",
    checks: ["CNIC", "Email address", "Mobile number + OTP"],
    note: "Register at eportal.hec.gov.pk",
  }),
  "scholarship-wwf": scholarshipForm({
    scheme: "Workers Welfare Fund",
    checks: [
      "Worker registered with EOBI / social security",
      "3+ years of service",
      "In service at application",
    ],
    note: "No paper claims — apply at mis.wwf.gov.pk",
  }),
  "scholarship-honhaar": scholarshipForm({
    scheme: "Honhaar Punjab",
    checks: [
      "Punjab domicile",
      "Merit: 30% Matric + 70% Inter",
      "Undergraduate admission",
    ],
    note: "Apply when a new phase is announced",
  }),
  "scholarship-peef": scholarshipForm({
    scheme: "PEEF Punjab",
    checks: [
      "Punjab domicile",
      "Full-time admission (partner university)",
      "60% or CGPA 2.5",
      "Parental income Rs 60,000 / month or less",
    ],
    note: "Apply via your university's financial aid office",
  }),
  "scholarship-sef": scholarshipForm({
    scheme: "SEF Sindh",
    checks: [
      "Open the SEF apply form",
      "Fill in the form as it asks",
      "Questions: scholarship@sef.org.pk",
    ],
    note: "Fields were not publicly listed — follow the live form",
  }),

  /* New types */
  "imei-phone": imeiPhone(),
  "prize-bond": prizeBond(),
  "domicile-receipt": domicileReceipt(),
  "vehicle-reg-balochistan": vehicleReg({
    province: "Balochistan",
    note: "excise.balochistan.gov.pk — reg. number + district",
  }),
  "vehicle-reg-kp": vehicleReg({
    province: "KP",
    note: "Verify in the Zama KP app — district + reg. number",
  }),
  "degree-certificate": degreeCert(),
  "tracking-receipt": trackingReceipt(),
  "himmat-flow": HIMMAT_FLOW_DIAGRAM,
};
