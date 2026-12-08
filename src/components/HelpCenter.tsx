/**
 * Help Center — /help-center/
 *
 * A master searchable / filterable table of every Pakistani utility
 * helpline, SMS code and complaint portal. Every number here is
 * already verified in the repo (src/data/routes/guides.ts helplines
 * guide, src/data/routes/pillars.ts hubs, src/data/routes/info.ts
 * vehicle/challan pages, src/utils/providers.ts) — no number was
 * invented for this page. The search filters by utility / company
 * name, contact or purpose; the category chips filter by service.
 * FAQs are rendered from the route record so the visible answers
 * match the FAQPage JSON-LD in pages.ts.
 */

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PROVIDERS } from "../utils/providers";
import { getRoute } from "../router/routes";
import { useRouteLocation } from "../router/router";
import { FaqAccordion } from "./ContentBlocks";

type Category =
  | "Electricity"
  | "Gas"
  | "Water & Sanitation"
  | "Internet & Telecom"
  | "Vehicle & Challan"
  | "Regulators"
  | "Emergency";

interface HelplineRow {
  utility: string;
  category: Category;
  contact: string;
  purpose: string;
}

/** Direct DISCO line: the part after "118 / " in providers.ts. */
function discoDirect(helpline: string): string {
  const parts = helpline.split("/");
  return parts.length > 1 ? parts[1].trim() : helpline;
}

const STATIC_ROWS: HelplineRow[] = [
  {
    utility: "Electricity — all DISCOs",
    category: "Electricity",
    contact: "118 (toll-free, 24 hours)",
    purpose: "Any electricity complaint: billing errors, power cuts, meter faults, transformer failures, new connection delays.",
  },
  {
    utility: "Electricity — SMS complaints",
    category: "Electricity",
    contact: "SMS to 8118",
    purpose: "Complain by text message; keep the complaint reference number you are given.",
  },
  {
    utility: "Electricity — online complaints (CCMS)",
    category: "Electricity",
    contact: "ccms.pitc.com.pk",
    purpose: "PITC online complaint system for the 11 DISCOs. K-Electric is not on CCMS — use ke.com.pk.",
  },
  {
    utility: "K-Electric (Karachi)",
    category: "Electricity",
    contact: "118 · SMS to 8119 · WhatsApp 0348-0000118",
    purpose: "KE bills and complaints. Register once by sending REG followed by your 13-digit account number to 8119, then text BILL for the current bill.",
  },
  {
    utility: "SNGPL (gas — Punjab, KP, Islamabad)",
    category: "Gas",
    contact: "1199",
    purpose: "Gas emergency and complaints. If you smell gas, call from outside the house — do not touch switches or use a phone inside.",
  },
  {
    utility: "SSGC (gas — Sindh, Balochistan)",
    category: "Gas",
    contact: "1199 · 021-99021000",
    purpose: "Gas emergency and complaints; the second number is SSGC's Karachi head office.",
  },
  {
    utility: "PTCL (landline, broadband, Smart TV)",
    category: "Internet & Telecom",
    contact: "1218 · SMS to 1219 · WhatsApp 0331-2181218",
    purpose: "One-window helpline for any PTCL fault, billing or service problem. SMS: send CMP, your full number, and LL, BB or TV.",
  },
  {
    utility: "Nayatel (fibre internet)",
    category: "Internet & Telecom",
    contact: "1441 (press 1 for technical support)",
    purpose: "Nayatel faults and billing. Technical support runs 24 hours.",
  },
  {
    utility: "WASA (water — Lahore, Rawalpindi, Faisalabad, Multan, Gujranwala)",
    category: "Water & Sanitation",
    contact: "1334 (24 hours)",
    purpose: "Water supply, sewerage and drainage complaints: no water, low pressure, dirty water, blocked sewer or missing manhole cover.",
  },
  {
    utility: "KWSC (water — Karachi)",
    category: "Water & Sanitation",
    contact: "1334",
    purpose: "Karachi water supply and sewerage complaints (KWSC was formerly KWSB).",
  },
  {
    utility: "Suthra Punjab (sanitation)",
    category: "Water & Sanitation",
    contact: "1139 (toll-free)",
    purpose: "Sanitation complaints across Punjab — missed rubbish collection — and billing help for the sanitation fee (PSID).",
  },
  {
    utility: "Punjab e-Challan (PSCA)",
    category: "Vehicle & Challan",
    contact: "15 (option 6) · SMS only from 9915",
    purpose: "Punjab e-challan help and wrong-challan review. Genuine challan SMS come only from 9915 and never include a payment link.",
  },
  {
    utility: "Islamabad e-Challan (ITP)",
    category: "Vehicle & Challan",
    contact: "1915 · 051-9001541",
    purpose: "Islamabad e-challan status and complaints. Wrong challans are disputed at the Traffic Facilitation Center in F-8 or H-8.",
  },
  {
    utility: "Punjab Vehicle Verification (MTMIS)",
    category: "Vehicle & Challan",
    contact: "SMS to 8785 · 1035",
    purpose: "Text the registration number to 8785 for the owner, chassis, engine and token tax. Excise helpline 1035 for record problems.",
  },
  {
    utility: "Sindh Vehicle Verification (Excise Sindh)",
    category: "Vehicle & Challan",
    contact: "(021) 111-374-634 · CPLC 1102",
    purpose: "Sindh Excise call centre for vehicle records and tax. Stolen-vehicle check: CPLC Karachi on 1102.",
  },
  {
    utility: "NEPRA (electricity regulator)",
    category: "Regulators",
    contact: "051-2013200 · nepra.org.pk",
    purpose: "Escalate an unresolved electricity complaint. NEPRA can order refunds and penalties.",
  },
  {
    utility: "Wafaqi Mohtasib (Federal Ombudsman)",
    category: "Regulators",
    contact: "1055 · mohtasib.gov.pk",
    purpose: "Maladministration by federal bodies — delay, neglect or unfair treatment. Free, no lawyer, within 3 months of the problem.",
  },
  {
    utility: "OGRA (gas regulator)",
    category: "Regulators",
    contact: "complaint.ogra.org.pk",
    purpose: "Escalate an unresolved gas complaint within 90 days.",
  },
  {
    utility: "PTA (telecom regulator)",
    category: "Regulators",
    contact: "0800-55055 (toll-free) · complaint.pta.gov.pk",
    purpose: "Escalate an unresolved PTCL or Nayatel complaint with your complaint number.",
  },
  {
    utility: "Rescue 1122",
    category: "Emergency",
    contact: "1122",
    purpose: "Electric shock, fire, fallen wires or a sparking pole — call Rescue, not 118.",
  },
  {
    utility: "Police",
    category: "Emergency",
    contact: "15",
    purpose: "Crime or an immediate danger to people.",
  },
];

const CATEGORIES: Array<"All" | Category> = [
  "All",
  "Electricity",
  "Gas",
  "Water & Sanitation",
  "Internet & Telecom",
  "Vehicle & Challan",
  "Regulators",
  "Emergency",
];

export function HelpCenter() {
  const { path } = useRouteLocation();
  const route = getRoute(path);
  const faq = route?.faq ?? [];
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | Category>("All");

  const rows = useMemo<HelplineRow[]>(() => {
    const discoRows: HelplineRow[] = PROVIDERS.filter(
      (p) => p.mode === 'fetch' && p.category === "electricity",
    ).map((p) => ({
      utility: `${p.name} — ${p.fullName}`,
      category: "Electricity" as Category,
      contact: `118 · ${discoDirect(p.helpline)}`,
      purpose: `Direct line for ${p.name} customers in ${p.region}. The 118 short code works for all DISCOs as well.`,
    }));
    return [...STATIC_ROWS.slice(0, 4), ...discoRows, ...STATIC_ROWS.slice(4)];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      if (category !== "All" && r.category !== category) return false;
      if (!q) return true;
      return `${r.utility} ${r.contact} ${r.purpose} ${r.category}`
        .toLowerCase()
        .includes(q);
    });
  }, [rows, query, category]);

  return (
    <div className="space-y-8">
      <section className="pt-2 space-y-3">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.01em] text-ink">
          Help Center — Utility Helplines &amp; Complaints
        </h1>
        <p className="text-[15px] leading-relaxed text-ink-2 max-w-[68ch]">
          Every official helpline, SMS code and complaint portal for
          Pakistan&apos;s utilities in one searchable table: electricity 118,
          gas 1199, PTCL 1218, WASA 1334, Suthra Punjab 1139, and the
          regulators to escalate to. Search by company or service, or filter
          by category. Always write down the complaint reference number you
          are given — every later step, including escalation, needs it.
        </p>
      </section>

      <section
        aria-label="Search helplines"
        className="bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-6 sm:p-8 space-y-4"
      >
        {/* Helpline search — same search-bar pill as the home checker. */}
        <div className="search-bar flex items-center gap-2.5 rounded-full px-4">
          <Search
            className="h-5 w-5 shrink-0 text-teal-600 dark:text-teal-400"
            aria-hidden="true"
          />
          <input
            id="help-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by utility or company — e.g. LESCO, gas, WASA…"
            aria-label="Search helplines by utility or company name"
            className="min-w-0 flex-1 bg-transparent min-h-[48px] text-[15px] font-medium text-ink placeholder:text-ink-3 focus:outline-none"
          />
        </div>
        <div
          role="group"
          aria-label="Filter by category"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((c) => {
            const active = category === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(c)}
                className={`min-h-[36px] px-3.5 rounded-lg border text-xs font-medium transition-colors ${
                  active
                    ? "bg-[#166534] text-white border-[#166534]"
                    : "border-line bg-surface text-ink-2 hover:border-oneui hover:text-oneui-text"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>
        <p
          aria-live="polite"
          className="text-xs text-ink-3"
          data-testid="help-result-count"
        >
          {filtered.length} of {rows.length} helplines shown
        </p>
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-surface-2">
                <th className="px-4 py-3 font-semibold text-ink whitespace-nowrap">
                  Utility / Company
                </th>
                <th className="px-4 py-3 font-semibold text-ink whitespace-nowrap">
                  Helpline / SMS / Portal
                </th>
                <th className="px-4 py-3 font-semibold text-ink whitespace-nowrap">
                  What it is for
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr
                  key={r.utility}
                  className="border-t border-line bg-white dark:bg-surface"
                >
                  <td className="px-4 py-3 font-medium text-ink">
                    {r.utility}
                    <span className="block text-xs font-normal text-ink-3 mt-0.5">
                      {r.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono-tabular font-semibold text-ink">
                    {r.contact}
                  </td>
                  <td className="px-4 py-3 text-ink-2">{r.purpose}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr className="border-t border-line bg-white dark:bg-surface">
                  <td colSpan={3} className="px-4 py-6 text-center text-ink-2">
                    No helpline matches that search. Try a company name
                    (LESCO, SNGPL, PTCL) or a service (electricity, gas,
                    water).
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-ink-3">
          Numbers change. If a number here does not connect, check the
          company&apos;s own website before trusting any other list — and
          never pay anyone who calls claiming to be from a helpline and
          asking for a fee to fix your complaint. Complaints are free.
        </p>
        <p className="text-xs text-ink-3">
          Complaint still open? Track it on the{" "}
          <a
            href="https://ccms.pitc.com.pk/complaint"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-oneui-text hover:underline"
          >
            PITC complaint system
          </a>{" "}
          with your complaint number — electricity complaints are normally
          fixed within about 3 days under NEPRA&apos;s Consumer Service
          Manual.
        </p>
      </section>

      <section
        aria-label="Emergency numbers"
        className="rounded-2xl border border-amber-300 bg-amber-50 dark:bg-amber-950/40 dark:border-amber-800 p-4 text-sm leading-relaxed text-amber-900 dark:text-amber-100"
      >
        <strong>Emergencies are different numbers.</strong> For an electric
        shock, a fire, fallen wires or a sparking pole, call Rescue 1122 —
        not 118. For a crime or an immediate danger to people, call Police
        15. The helplines in the table above are for billing, faults and
        service problems; they are not emergency lines.
      </section>

      {faq.length > 0 && (
        <section aria-label="Frequently asked questions" className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-[-0.01em] text-ink">
            Help Center — frequently asked questions
          </h2>
          <FaqAccordion items={faq} />
        </section>
      )}
    </div>
  );
}
