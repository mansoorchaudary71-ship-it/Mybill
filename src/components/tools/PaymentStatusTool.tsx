/**
 * Bill Payment Status — a MANUAL calculator, not a live lookup.
 *
 * The visitor types their 14-digit reference number, due date and
 * payable amount from their own bill. The tool shows:
 * - a Paid / Unpaid selector (a note kept on this device only — it does
 *   not change any DISCO record),
 * - days remaining before the due date (src/utils/dueDate.ts),
 * - the exact late-payment surcharge once the date passes
 *   (src/utils/lateSurcharge.ts): 5% if paid within 3 days after the due
 *   date, 10% from day 4, on the amount billed excluding taxes and
 *   duties (NEPRA tariff determinations, 7 January 2026).
 *
 * It NEVER calls the Worker and never pretends to fetch a live status.
 * For a real check, the page links to the DISCO lookup pages.
 */

import { useState, type FormEvent } from "react";
import { AlertTriangle, CheckCircle2, Clock, Search } from "lucide-react";
import { formatPKR, PROVIDERS } from "../../utils/providers";
import { daysUntilDue, dueDateLabel } from "../../utils/dueDate";
import { calculateLateSurcharge } from "../../utils/lateSurcharge";
import {
  GuideLink,
  ManualNotice,
  ToolFaq,
  ToolHead,
  WarningCallout,
  inputClass,
  labelClass,
} from "./ToolShell";
import { toHref } from "../../router/router";

export const PAYMENT_STATUS_FAQS = [
  {
    q: "Does this page check whether my bill is really paid?",
    a: "No. This is a manual calculator: it works from the reference number, due date and amount you type in. It does not contact your electricity company. To see a real bill, check it on your DISCO's lookup page.",
  },
  {
    q: "How much is the late payment surcharge?",
    a: "5% if you pay in full within 3 days after the due date, and 10% from the 4th day onwards. The percentage is worked out on the amount billed, excluding government taxes and duties — that is the NEPRA tariff rule of January 2026.",
  },
  {
    q: "I paid on time but the next bill still shows a surcharge — why?",
    a: "Most often the payment was recorded after the due date, or the bill was paid in part: the surcharge applies unless the bill is paid in full by the due date. If you paid in full and on time, complain to your DISCO — the Consumer Service Manual requires it to be fixed within 3 days.",
  },
  {
    q: "How do I verify my bill is really paid?",
    a: "Re-check the bill on your DISCO's lookup page after payment. A paid bill carries a red PAID stamp on the payable card of the duplicate bill from the official portal — that stamp, not this page's Paid note, is the proof. This tool's Paid / Unpaid choice is only a note in your browser.",
  },
  {
    q: "How long does a payment take to show as paid?",
    a: "Bank and wallet payments (JazzCash, Easypaisa) usually take 24 to 48 hours to reach your DISCO's record and show on the bill. A payment made on a weekend or a public holiday can take longer — it clears on the next working day. Wait the full 48 hours before treating the bill as unpaid.",
  },
  {
    q: "My bill still shows UNPAID more than 48 hours after I paid — what do I do?",
    a: "Keep your payment receipt and its Transaction ID (TID) — the number the bank or wallet gave you when the payment went through. Then complain to your DISCO on 118 with the TID, the 14-digit reference number, the amount and the date of payment, and ask for the payment to be matched to your bill. If it is not fixed, escalate to NEPRA on 051-2013200 with the same details.",
  },
  {
    q: "Does marking a bill Paid here pay it or update my DISCO record?",
    a: "No. The Paid / Unpaid choice is only a note kept in this browser, so you can remember what you have paid. It changes nothing at your electricity company.",
  },
  {
    q: "My bill never arrived — do I still owe the surcharge?",
    a: "The due date still stands, and the surcharge is added automatically — but the Consumer Service Manual says the bill must reach you at least 7 clear days before the due date. If it arrived late, ask your sub-divisional officer for a date extension before the due date passes.",
  },
  {
    q: "Where is my 14-digit reference number?",
    a: "In the top-left summary box of any previous bill, labelled Reference No. Enter all 14 digits without spaces or dashes, and leave off any trailing R or U letter.",
  },
];

const STORAGE_KEY = "mybill_payment_status_v1";

function loadPaidRefs(): Record<string, boolean> {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") ?? {};
  } catch {
    return {};
  }
}

export function PaymentStatusTool() {
  const [reference, setReference] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [amount, setAmount] = useState("");
  const [exTaxAmount, setExTaxAmount] = useState("");
  const [isPaid, setIsPaid] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const refDigits = reference.replace(/[\s-]/g, "");
  const refValid = /^\d{14}$/.test(refDigits);
  const amountNum = Math.max(0, Number(amount) || 0);
  const exTaxNum = exTaxAmount.trim() === "" ? null : Math.max(0, Number(exTaxAmount) || 0);
  // The surcharge is legally worked out on the amount excluding taxes
  // and duties; fall back to the payable total when that is not given.
  const surchargeBase = exTaxNum !== null ? exTaxNum : amountNum;
  const days = dueDate ? daysUntilDue(dueDate) : null;
  const daysOverdue = days !== null ? Math.max(0, -days) : 0;
  const surcharge = calculateLateSurcharge(surchargeBase, daysOverdue);
  const canShow = submitted && refValid && days !== null && amountNum > 0;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!refValid) {
      setError("Enter your 14-digit reference number (digits only, no spaces).");
      setSubmitted(false);
      return;
    }
    if (!dueDate || days === null) {
      setError("Enter a valid due date.");
      setSubmitted(false);
      return;
    }
    if (amountNum <= 0) {
      setError("Enter the payable amount from your bill.");
      setSubmitted(false);
      return;
    }
    setError(null);
    setSubmitted(true);
    const paid = loadPaidRefs();
    setIsPaid(paid[refDigits] === true);
  };

  const togglePaid = (paid: boolean) => {
    setIsPaid(paid);
    try {
      const all = loadPaidRefs();
      if (paid) all[refDigits] = true;
      else delete all[refDigits];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    } catch {
      // Ignore storage errors.
    }
  };

  return (
    <div className="space-y-8">
      <ToolHead
        eyebrow="Manual Check"
        title={
          <>
            Bill Payment <span className="text-oneui">Status</span>
          </>
        }
        intro="Work out where a bill stands from the details printed on it: how many days are left before the due date, and exactly what late surcharge applies if the date passes. This is a manual calculator — it does not fetch your bill."
      />

      <div className="bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="status-ref" className={labelClass}>
                Reference number (14 digits)
              </label>
              {/* Reference input — same search-bar pill as the home
                  checker (gradient border + teal focus glow + magnifier).
                  The due-date / amount fields below keep the shared
                  inputClass. */}
              <div className="search-bar flex items-center gap-2.5 rounded-full px-4 py-1.5 transition-shadow">
                <Search
                  className="h-5 w-5 shrink-0 text-teal-600 dark:text-teal-400"
                  aria-hidden="true"
                />
                <input
                  id="status-ref"
                  type="text"
                  inputMode="numeric"
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  placeholder="e.g. 01123456789012"
                  className="min-w-0 flex-1 bg-transparent py-2.5 font-mono-tabular text-base font-semibold text-ink placeholder:text-ink-3 focus:outline-none"
                />
              </div>
              <p className="text-xs text-ink-3">
                From the top-left box of your bill, labelled Reference No.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="status-due" className={labelClass}>
                  Due date
                </label>
                <input
                  id="status-due"
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="status-amount" className={labelClass}>
                  Payable amount (Rs)
                </label>
                <input
                  id="status-amount"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="e.g. 12500"
                  className={inputClass}
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="status-extax" className={labelClass}>
                Amount excluding taxes &amp; duties (Rs){" "}
                <span className="font-medium text-ink-3">(optional)</span>
              </label>
              <input
                id="status-extax"
                type="number"
                inputMode="decimal"
                min={0}
                value={exTaxAmount}
                onChange={(e) => setExTaxAmount(e.target.value)}
                placeholder="Leave blank to use the payable amount"
                className={inputClass}
              />
              <p className="text-xs text-ink-3">
                The late surcharge is legally worked out on the billed amount
                excluding taxes and duties. If you leave this blank, the
                payable amount is used instead — the surcharge shown is then
                an upper estimate.
              </p>
            </div>
            {error && (
              <p
                role="alert"
                className="flex items-center gap-2 bg-oneui-red-soft text-oneui-red font-semibold text-sm px-4 py-2 rounded-[14px]"
              >
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </p>
            )}
            <button
              type="submit"
              className="btn-gradient min-h-[42px] px-5 rounded-full text-sm font-medium inline-flex items-center gap-2"
            >
              <Clock className="w-4 h-4" aria-hidden="true" />
              <span>Check payment status</span>
            </button>
          </form>

          <div
            aria-live="polite"
            className="bg-surface-2 rounded-2xl border border-line p-6 space-y-4"
          >
            {!canShow ? (
              <>
                <div className="text-base font-medium text-ink">
                  Your payment status will appear here
                </div>
                <p className="text-sm text-ink-2 leading-relaxed">
                  Enter the reference number, due date and payable amount from
                  your bill. You will see the days left, the surcharge that
                  applies if the date passes, and the total payable after the
                  due date.
                </p>
                <p className="text-xs text-ink-3">
                  This tool cannot tell you whether a payment already went
                  through — only your DISCO or your bank can. Use a DISCO
                  lookup page below for the real bill.
                </p>
              </>
            ) : (
              <>
                <div className="text-base font-medium text-ink">
                  Payment status — manual entry
                </div>
                <dl className="divide-y divide-line text-sm">
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-ink-2">Reference number</dt>
                    <dd className="font-mono-tabular font-semibold text-ink">
                      {refDigits}
                    </dd>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-ink-2">Due date</dt>
                    <dd className="font-mono-tabular font-semibold text-ink">
                      {dueDate}
                    </dd>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-ink-2">Countdown</dt>
                    <dd
                      className={`font-semibold ${
                        days !== null && days < 0
                          ? "text-oneui-red"
                          : "text-oneui-green"
                      }`}
                    >
                      {dueDateLabel(dueDate)}
                    </dd>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-ink-2">Payable within due date</dt>
                    <dd className="font-mono-tabular font-semibold text-ink">
                      {formatPKR(amountNum)}
                    </dd>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-ink-2">
                      Late surcharge ({Math.round(surcharge.rate * 100)}%)
                    </dt>
                    <dd className="font-mono-tabular font-semibold text-ink">
                      {surcharge.surcharge > 0
                        ? formatPKR(surcharge.surcharge)
                        : "Rs 0 — no surcharge yet"}
                    </dd>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-ink-2">Payable after due date</dt>
                    <dd className="font-mono-tabular font-semibold text-oneui text-base">
                      {formatPKR(surcharge.totalAfterDueDate)}
                    </dd>
                  </div>
                </dl>
                {days !== null && days < 0 && (
                  <WarningCallout
                    text={`This bill is ${daysOverdue} day${daysOverdue === 1 ? "" : "s"} overdue. ${surcharge.rate === 0.05 ? "Within the first 3 days after the due date the surcharge is 5%." : "From the 4th day after the due date the surcharge is 10%."} Pay the after-due-date total to clear it in full.`}
                  />
                )}
                {days !== null && days >= 0 && (
                  <p className="flex items-start gap-2 bg-oneui-green-soft text-oneui-green font-semibold text-sm px-4 py-3 rounded-2xl">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>
                      {days === 0
                        ? "Due today — pay the within-due-date amount today and no surcharge applies."
                        : `Pay ${formatPKR(amountNum)} within ${days} day${days === 1 ? "" : "s"} and no surcharge applies.`}
                    </span>
                  </p>
                )}
                <div className="space-y-1.5 pt-1">
                  <span className="block text-sm font-medium" id="status-paid-label">
                    Have you paid this bill?
                  </span>
                  <div
                    role="group"
                    aria-labelledby="status-paid-label"
                    className="inline-flex flex-wrap gap-1 rounded-xl bg-[#F1F5F9] dark:bg-white/5 border border-line p-1"
                  >
                    {(
                      [
                        { id: false, label: "Unpaid" },
                        { id: true, label: "Paid" },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={String(opt.id)}
                        type="button"
                        aria-pressed={isPaid === opt.id}
                        onClick={() => togglePaid(opt.id)}
                        className={`h-9 px-3.5 rounded-lg text-xs font-medium transition-colors ${
                          isPaid === opt.id
                            ? "bg-white dark:bg-surface-2 text-ink shadow-sm ring-1 ring-line"
                            : "text-ink-2 hover:text-ink"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-ink-3">
                    A note kept in this browser only — it does not pay the
                    bill and does not change any DISCO record.
                  </p>
                </div>
                {exTaxNum === null && surcharge.surcharge > 0 && (
                  <p className="text-xs text-ink-3">
                    Surcharge worked out on the full payable amount because no
                    ex-tax figure was given. The official surcharge is worked
                    out on the amount excluding taxes and duties, so the real
                    figure may be a little lower.
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <ManualNotice text="This tool does not fetch a bill and cannot confirm a payment. It calculates from the numbers you type in. For the real bill — amount, due date and paid status — check it on your company's lookup page." />
      <section aria-label="After you pay" className="space-y-4">
        <h2 className="text-lg font-semibold text-ink">
          After you pay — verify it, then wait
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-surface rounded-2xl border border-line p-5 space-y-2">
            <h3 className="text-sm font-semibold text-ink">
              1. Verify with the red PAID stamp
            </h3>
            <p className="text-sm text-ink-2 leading-relaxed">
              Re-check the bill on your DISCO&apos;s lookup page. A paid bill
              carries a red <strong className="text-ink">PAID</strong> stamp
              on the payable card of the duplicate bill from the official
              portal. That stamp is the proof — not the Paid note on this
              page, which is only a reminder in your browser.
            </p>
          </div>
          <div className="bg-surface rounded-2xl border border-line p-5 space-y-2">
            <h3 className="text-sm font-semibold text-ink">
              2. Allow 24–48 hours to settle
            </h3>
            <p className="text-sm text-ink-2 leading-relaxed">
              Bank and wallet payments (JazzCash, Easypaisa) usually take{" "}
              <strong className="text-ink">24 to 48 hours</strong> to reach
              your DISCO&apos;s record. A payment made on a weekend or a
              public holiday can take longer — it clears on the next working
              day. Wait the full 48 hours before treating the bill as unpaid.
            </p>
          </div>
          <div className="bg-surface rounded-2xl border border-line p-5 space-y-2">
            <h3 className="text-sm font-semibold text-ink">
              3. Still UNPAID after 48 hours?
            </h3>
            <p className="text-sm text-ink-2 leading-relaxed">
              Keep your payment receipt and its{" "}
              <strong className="text-ink">Transaction ID (TID)</strong> —
              the number the bank or wallet gave you when the payment went
              through. Complain to your DISCO on{" "}
              <strong className="text-ink">118</strong> with the TID, the
              14-digit reference number, the amount and the date of payment,
              and ask for the payment to be matched to your bill. If it is
              not fixed, escalate to NEPRA on 051-2013200.
            </p>
          </div>
        </div>
      </section>
      <section aria-label="Check a real bill" className="space-y-3">
        <h2 className="text-lg font-semibold text-ink">
          Check a real bill instead
        </h2>
        <div className="flex flex-wrap gap-2">
          {PROVIDERS.map((p) => (
            <a
              key={p.id}
              href={toHref(p.route)}
              className="min-h-[36px] inline-flex items-center px-3.5 rounded-lg border border-line bg-surface text-xs font-medium text-ink-2 hover:border-oneui hover:text-oneui transition-colors"
            >
              {p.name} Bill
            </a>
          ))}
        </div>
      </section>
      <GuideLink
        href="/guides/electricity-bill-taxes-fca-qta-explained/"
        title="Electricity bill taxes, FCA and QTA — explained"
        text="Which parts of your bill count towards the late surcharge, and which parts — GST, duty and other taxes — do not."
      />
      <ToolFaq
        items={PAYMENT_STATUS_FAQS}
        heading="Frequently asked questions about bill payment status"
      />
    </div>
  );
}
