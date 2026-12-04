import { useState } from "react";
import {
  PhoneCall,
  MessageSquare,
  Copy,
  Check,
  FileText,
  Plus,
} from "lucide-react";
import { PROVIDERS } from "../utils/providers";
import { CategoryIcon } from "./CategoryIcon";

export const FAQS = [
  {
    q: "How do I find my 14-digit WAPDA / DISCO reference number?",
    a: "Look at the top-left summary box on any previous IESCO, LESCO, MEPCO, FESCO, GEPCO, PESCO, HESCO, HAZECO, SEPCO, QESCO, or TESCO bill. Enter all 14 digits without spaces or the trailing R/U letter.",
  },
  {
    q: "How can I verify whether my bill has been paid or not?",
    a: "MyBillPak cannot confirm whether a bill has been paid. The Payment Status tool only keeps your own Paid/Unpaid note on this device — it checks nothing. To confirm payment, check your bank, JazzCash or Easypaisa receipt, or call the electricity helpline 118.",
  },
  {
    q: "Are duplicate bills printed from MyBillPak accepted at banks and JazzCash/Easypaisa?",
    a: "Usually, yes — a duplicate bill is accepted if it shows your reference number. Every duplicate bill sheet displays your Reference Number, Consumer ID, Payable Within Due Date, and After Due Date totals, and can be downloaded as a PDF via the Download PDF button. Confirm with your bank first if you are unsure.",
  },
  {
    q: "How do I get free SMS alerts before my due date?",
    a: "MyBillPak does not send SMS alerts. 8118 is PITC's SMS short code: text your reference number to 8118 for bill information by SMS, or use it to lodge a complaint. To track due dates, save the bill in the Payment Status tool on this site.",
  },
];

export function GuidesView() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Every company on the site is an electricity DISCO — no filter needed.
  const visibleProviders = PROVIDERS;

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="space-y-8">
      <section className="pt-2 space-y-1.5">
        <p className="text-sm font-medium text-ink-2">
          Help Center · Reference Locator · Official Helplines &amp; FAQs
        </p>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.01em] text-ink">
          Electricity Help Center
        </h1>
      </section>

      {/* Reference Number Visual Locator Guide */}
      <section
        aria-label="How to find your reference number"
        className="bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
      >
        <div className="lg:col-span-6 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-oneui">
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>Reference Number Guide</span>
          </div>
          <h2 className="text-2xl font-semibold tracking-[-0.01em]">
            Where to find your Reference or Consumer Number
          </h2>
          <ul className="space-y-3 text-sm text-ink-2">
            <li>
              <strong className="text-ink">WAPDA / DISCO Electricity:</strong>{" "}
              Look at the top-left header box labeled <em>Reference No</em>.
              Enter all 14 digits without spaces or the trailing
              &ldquo;R/U&rdquo; letter. Every DISCO on this site uses the same
              14-digit reference number.
            </li>
          </ul>
        </div>

        <div className="lg:col-span-6">
          <div
            aria-label="Sample bill layout showing reference number location"
            className="rounded-2xl border border-line bg-surface-2 p-5 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-line pb-3">
              <div>
                <div className="text-xs font-medium tracking-wide text-ink-3">
                  UTILITY BILL HEADER
                </div>
                <div className="text-sm font-medium">
                  IESCO / LESCO / MEPCO
                </div>
              </div>
              <div className="text-right">
                <div className="text-[11px] text-ink-3">DUE DATE</div>
                <div className="text-xs font-mono-tabular font-semibold">
                  18 DEC 2026
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3">
              <div className="p-3 rounded-xl border-2 border-oneui bg-oneui-soft">
                <div className="text-[11px] font-medium text-oneui">
                  1. REFERENCE NO (14 DIGITS)
                </div>
                <div className="text-sm font-mono-tabular font-semibold mt-1">
                  04 14111 2345678
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 text-xs text-ink-2">
              <span>Payable Within Due Date</span>
              <span className="font-mono-tabular font-semibold text-sm text-ink">
                Rs. 11,420
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive FAQs */}
      <section
        aria-label="Frequently asked questions"
        className="bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-6 space-y-4"
      >
        <h2 className="text-xl font-semibold tracking-[-0.01em]">
          Frequently Asked Questions
        </h2>
        <div className="divide-y divide-line">
          {FAQS.map((item, idx) => {
            const expanded = openFaq === idx;
            return (
              <div key={item.q} className="py-2">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpenFaq(expanded ? null : idx)}
                  className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left py-2 font-medium text-sm sm:text-base text-ink"
                >
                  <span>{item.q}</span>
                  <span
                    aria-hidden="true"
                    className="w-8 h-8 shrink-0 rounded-full bg-oneui text-white inline-flex items-center justify-center"
                  >
                    <Plus
                      className={`w-4 h-4 transition-transform ${
                        expanded ? "rotate-45" : ""
                      }`}
                    />
                  </span>
                </button>
                {/* Smooth expansion: the grid-rows transition animates
                    the height; the answer stays in the DOM. */}
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    expanded
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="pb-3 text-sm text-ink-2 leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Official Helplines & SMS Codes Directory */}
      <section className="bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-6 space-y-5">
        <h2 className="text-xl font-semibold tracking-[-0.01em]">
          Official Helplines &amp; SMS Codes
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleProviders.map((provider) => (
            <div
              key={provider.id}
              className="p-4 rounded-2xl border border-line bg-surface-2/50 flex items-start justify-between gap-4"
            >
              <div className="flex items-start gap-3 min-w-0">
                <CategoryIcon category={provider.category} size="sm" />
                <div className="min-w-0 space-y-1">
                  <div className="text-sm font-medium text-ink">
                    {provider.name} · {provider.fullName}
                  </div>
                  <div className="text-xs text-ink-2">{provider.region}</div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs font-medium">
                    <span className="inline-flex items-center gap-1.5 text-ink-2">
                      <PhoneCall
                        className="w-3.5 h-3.5 text-oneui"
                        aria-hidden="true"
                      />
                      <span className="font-mono-tabular">
                        {provider.helpline}
                      </span>
                    </span>
                    {provider.smsCode ? (
                      <span className="inline-flex items-center gap-1.5 text-ink-2">
                        <MessageSquare
                          className="w-3.5 h-3.5 text-oneui"
                          aria-hidden="true"
                        />
                        <span>{provider.smsCode}</span>
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(provider.id, provider.helpline)}
                aria-label={`Copy ${provider.name} helpline`}
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-full bg-surface border border-line text-ink-2 hover:text-oneui shrink-0"
              >
                {copiedId === provider.id ? (
                  <Check className="w-4 h-4 text-oneui-green" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
