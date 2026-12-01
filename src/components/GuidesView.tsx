import { useState } from 'react';
import { PhoneCall, MessageSquare, Copy, Check, FileText, ChevronDown } from 'lucide-react';
import { PROVIDERS, CATEGORY_LABELS, ProviderCategory } from '../utils/providers';
import { CategoryIcon } from './CategoryIcon';

const FAQS = [
  {
    q: 'How do I find my 14-digit WAPDA / DISCO reference number?',
    a: 'Look at the top-left summary box on any previous IESCO, LESCO, MEPCO, FESCO, GEPCO, PESCO, HESCO, HAZECO, SEPCO, QESCO, or TESCO bill. Enter all 14 digits without spaces or the trailing R/U letter.',
  },
  {
    q: 'How can I verify whether my bill has been paid or not?',
    a: 'Open the Payment Status tab from the navigation bar to view all saved household and cellular accounts, check due dates, and mark bills as Paid or Unpaid with automatic local saving.',
  },
  {
    q: 'Are duplicate bills printed from billcheck.pk accepted at banks and JazzCash/Easypaisa?',
    a: 'Yes. Every duplicate bill sheet displays your Reference Number, Consumer ID, Payable Within Due Date, and After Due Date totals, and can be printed or saved as a PDF via the Print / Save PDF button.',
  },
  {
    q: 'How do I get free SMS alerts before my due date?',
    a: 'Use the Bill Alerts tab to schedule due-date reminders locally, or text your Reference Number to 8118 (WAPDA DISCOs), 8119 (K-Electric), or 8558 (SNGPL / SSGC).',
  },
];

export function GuidesView() {
  const [filterCat, setFilterCat] = useState<ProviderCategory | 'all'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const visibleProviders =
    filterCat === 'all' ? PROVIDERS : PROVIDERS.filter((p) => p.category === filterCat);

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
        <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
          Help Center · Reference Locator · Official Helplines &amp; FAQs
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111318] dark:text-white">
          Utility &amp; Cellular Help Center
        </h1>
      </section>

      {/* Reference Number Visual Locator Guide */}
      <section
        aria-label="How to find your reference number"
        className="bg-white dark:bg-[#17191E] rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
      >
        <div className="lg:col-span-6 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0381FE]">
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>Reference Number Guide</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight">
            Where to find your Reference or Consumer Number
          </h2>
          <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
            <li>
              <strong className="text-[#111318] dark:text-white">WAPDA / DISCO Electricity:</strong>{' '}
              Look at the top-left header box labeled <em>Reference No</em>. Enter all 14 digits without spaces or the trailing &ldquo;R/U&rdquo; letter.
            </li>
            <li>
              <strong className="text-[#111318] dark:text-white">K-Electric:</strong> Use the 13-digit{' '}
              <em>Account Number</em> or 11-digit <em>Consumer Number</em> printed under your billing address.
            </li>
            <li>
              <strong className="text-[#111318] dark:text-white">SNGPL &amp; SSGC Gas:</strong> Use the 11-digit (SNGPL) or 10-digit (SSGC) <em>Consumer / Customer ID</em> in the top-right summary box.
            </li>
            <li>
              <strong className="text-[#111318] dark:text-white">PTCL, Nayatel &amp; Cellular:</strong> Enter your 10-digit Account ID, Customer ID, or 11-digit <code>03XX</code> postpaid mobile number.
            </li>
          </ul>
        </div>

        <div className="lg:col-span-6">
          <div
            aria-label="Sample bill layout showing reference number location"
            className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-[#F6F7F9] dark:bg-[#0B0D11] p-5 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <div className="text-xs font-bold tracking-wide text-slate-500">UTILITY BILL HEADER</div>
                <div className="text-sm font-bold">IESCO / LESCO / MEPCO / KE</div>
              </div>
              <div className="text-right">
                <div className="text-[11px] text-slate-500">DUE DATE</div>
                <div className="text-xs font-mono-tabular font-bold">18 DEC 2026</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl border-2 border-[#0381FE] bg-[#0381FE]/8">
                <div className="text-[11px] font-bold text-[#0381FE]">1. REFERENCE NO (14 DIGITS)</div>
                <div className="text-sm font-mono-tabular font-bold mt-1">04 14111 2345678</div>
              </div>
              <div className="p-3 rounded-xl border border-slate-300 dark:border-slate-700">
                <div className="text-[11px] font-semibold text-slate-500">2. CONSUMER / GAS ID</div>
                <div className="text-sm font-mono-tabular font-semibold mt-1">41122334455</div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 text-xs text-slate-600 dark:text-slate-400">
              <span>Payable Within Due Date</span>
              <span className="font-mono-tabular font-bold text-sm text-[#111318] dark:text-white">
                Rs. 11,420
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive FAQs */}
      <section
        aria-label="Frequently asked questions"
        className="bg-white dark:bg-[#17191E] rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 space-y-4"
      >
        <h2 className="text-xl font-bold tracking-tight">Frequently Asked Questions</h2>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {FAQS.map((item, idx) => {
            const expanded = openFaq === idx;
            return (
              <div key={item.q} className="py-2">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpenFaq(expanded ? null : idx)}
                  className="w-full min-h-[48px] flex items-center justify-between gap-4 text-left py-2 font-semibold text-sm sm:text-base text-[#111318] dark:text-white"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-slate-500 transition-transform ${
                      expanded ? 'rotate-180 text-[#0381FE]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {expanded && (
                  <p className="pb-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Official Helplines & SMS Codes Directory */}
      <section className="bg-white dark:bg-[#17191E] rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-xl font-bold tracking-tight">Official Helplines &amp; SMS Codes</h2>
          <div className="flex flex-wrap items-center gap-1.5">
            {(['all', 'electricity', 'gas', 'water', 'internet', 'cellular'] as const).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilterCat(cat)}
                  className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    filterCat === cat
                      ? 'bg-[#0381FE] text-white'
                      : 'bg-[#F6F7F9] dark:bg-[#0B0D11] text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {CATEGORY_LABELS[cat]}
                </button>
              )
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleProviders.map((provider) => (
            <div
              key={provider.id}
              className="p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-[#F6F7F9]/50 dark:bg-[#0B0D11]/50 flex items-start justify-between gap-4"
            >
              <div className="flex items-start gap-3 min-w-0">
                <CategoryIcon category={provider.category} size="sm" />
                <div className="min-w-0 space-y-1">
                  <div className="text-sm font-bold text-[#111318] dark:text-white">
                    {provider.name} · {provider.fullName}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    {provider.region}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs font-medium">
                    <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                      <PhoneCall className="w-3.5 h-3.5 text-[#0381FE]" aria-hidden="true" />
                      <span className="font-mono-tabular">{provider.helpline}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                      <MessageSquare className="w-3.5 h-3.5 text-[#0381FE]" aria-hidden="true" />
                      <span>{provider.smsCode}</span>
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(provider.id, provider.helpline)}
                aria-label={`Copy ${provider.name} helpline`}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-white dark:bg-[#17191E] border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:text-[#0381FE] shrink-0"
              >
                {copiedId === provider.id ? (
                  <Check className="w-4 h-4 text-emerald-600" />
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
