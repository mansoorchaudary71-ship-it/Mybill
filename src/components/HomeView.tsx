import { useState, FormEvent, ReactNode } from "react";
import {
  BookmarkCheck,
  BellRing,
  CheckCircle2,
  Headphones,
  Calculator,
  HelpCircle,
  ArrowRight,
  Clock,
  AlertTriangle,
  Search,
} from "lucide-react";
import {
  PROVIDERS,
  CATEGORY_LABELS,
  ProviderCategory,
  ProviderInfo,
  formatPKR,
  buildLiveCheckUrl,
  validateReferenceNumber,
} from "../utils/providers";
import { TrackedBill } from "../utils/billStorage";
import { CompanyIdentityCard, ProviderLogo } from "./ProviderIdentity";

interface HomeViewProps {
  selectedCategory: ProviderCategory;
  onSelectCategory: (cat: ProviderCategory) => void;
  onOpenProvider: (providerId: string, referenceNumber?: string) => void;
  onNavigateTab: (tab: "home" | "check" | "status" | "alerts" | "help") => void;
  trackedBills: TrackedBill[];
  recentRefs: Array<{
    providerId: string;
    providerName: string;
    referenceNumber: string;
  }>;
}

const CATEGORY_PILLS: Array<{ id: ProviderCategory; label: string }> = [
  { id: "electricity", label: "Electricity" },
  { id: "gas", label: "Gas" },
  { id: "water", label: "Water" },
  { id: "internet", label: "Phone & Internet" },
  { id: "cellular", label: "Cellular" },
  { id: "other", label: "Other Services" },
];

// Checker copy follows the reference design's per-company spec:
// the input label, the "(N digits)" suffix and the hint change with the
// selected company (DISCOs: "Reference number (14 digits)", KE: "Account
// number", gas: "Consumer number", PTCL: "Account / phone number").
function lookupSpec(provider: ProviderInfo): {
  label: string;
  len: number;
  hint: ReactNode;
} {
  const single =
    provider.expectedDigits.length === 1 ? provider.expectedDigits[0] : 0;
  if (provider.id === 'ke') {
    return {
      label: 'Account number',
      len: single,
      hint: (
        <>
          <b>{single}-digit Account No.</b> printed on your K-Electric bill.
        </>
      ),
    };
  }
  if (provider.category === 'electricity') {
    return {
      label: 'Reference number',
      len: single,
      hint: (
        <>
          <b>{single} digits</b>, printed top-left on your bill — type without
          spaces.
        </>
      ),
    };
  }
  if (provider.category === 'gas') {
    return {
      label: 'Consumer number',
      len: single,
      hint: (
        <>
          <b>{single}-digit Consumer Number</b> printed on your gas bill.
        </>
      ),
    };
  }
  if (provider.id === 'ptcl') {
    return {
      label: 'Account / phone number',
      len: 0,
      hint: (
        <>
          Your PTCL <b>phone number with area code</b> or account ID from your
          bill.
        </>
      ),
    };
  }
  return {
    label: 'Consumer / account number',
    len: 0,
    hint: <>The consumer or account number printed on your bill.</>,
  };
}

export function HomeView({
  selectedCategory,
  onSelectCategory,
  onOpenProvider,
  onNavigateTab,
  trackedBills,
  recentRefs,
}: HomeViewProps) {
  const categoryProviders: ProviderInfo[] = PROVIDERS.filter(
    (p) => p.category === selectedCategory,
  );

  const providerById = (id: string) => PROVIDERS.find((p) => p.id === id);

  // Home bill lookup: type a reference number, land on the company page with it.
  const [lookupProviderId, setLookupProviderId] = useState<string>("iesco");
  const [lookupRef, setLookupRef] = useState<string>("");
  const [lookupError, setLookupError] = useState<string | null>(null);
  const lookupProvider =
    PROVIDERS.find((p) => p.id === lookupProviderId) || PROVIDERS[0];
  const spec = lookupSpec(lookupProvider);

  const handleLookupSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateReferenceNumber(lookupProvider, lookupRef);
    if (!validation.valid) {
      setLookupError(
        validation.error || "Please check the reference number format.",
      );
      return;
    }
    setLookupError(null);
    // Land straight on the real bill, like billhelp.pk: open the official
    // portal's bill page with this reference number (new tab). PITC blocks
    // embedding and we have no server, so the official page is the only
    // place the real bill can open — the in-app page keeps the demo preview.
    const liveUrl = buildLiveCheckUrl(lookupProvider, validation.cleaned);
    if (liveUrl) {
      window.open(liveUrl, "_blank", "noopener");
    }
    onOpenProvider(lookupProvider.id, validation.cleaned);
  };

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* 1. One UI hero — big title, checker first */}
      <section className="pt-[22px] space-y-5">
        <div className="space-y-2.5">
          <h1 className="text-[clamp(30px,6vw,46px)] leading-[1.12] tracking-[-0.03em] font-extrabold text-ink">
            Check any bill.
            <br />
            <span className="text-oneui">One tap, no queue.</span>
          </h1>
          <p className="text-[16.5px] text-ink-2 max-w-[560px]">
            Duplicate electricity, gas, water and internet bills for all 28
            companies in Pakistan — plus a bill calculator, meter tracker and
            payment checker. Free, no sign-up.
          </p>
          <p className="urdu text-[15px] text-ink-3" dir="rtl" lang="ur">
            اپنا بجلی، گیس اور پانی کا بل گھر بیٹھے چیک کریں
          </p>
        </div>

        {/* Bill lookup — type a reference number, land on the company page with it */}
        <form
          onSubmit={handleLookupSubmit}
          className="checker-bar bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-4 text-left"
        >
          <div>
            <h2 className="text-xl font-extrabold tracking-[-0.02em] text-ink">
              Check your bill
            </h2>
            <p className="text-sm text-ink-2 mt-1">
              Pick your company, type the reference number from an old bill, and
              your latest duplicate bill opens from the official portal.
            </p>
          </div>
          <div>
            <span
              id="home-company-tabs-label"
              className="block text-[13px] font-extrabold text-ink-2 mb-2 ml-0.5"
            >
              Company
            </span>
            <div
              role="tablist"
              aria-labelledby="home-company-tabs-label"
              className="flex gap-2 overflow-x-auto py-1 px-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {PROVIDERS.map((p) => {
                const active = p.id === lookupProviderId;
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setLookupProviderId(p.id);
                      setLookupError(null);
                    }}
                    className={`flex-none inline-flex items-center gap-2 min-h-[44px] pl-2 pr-4 rounded-full border text-sm font-bold whitespace-nowrap transition-colors ${
                      active
                        ? "bg-oneui text-white border-oneui shadow-[0_10px_22px_-10px_var(--blue)]"
                        : "bg-surface border-line text-ink shadow-oneui"
                    }`}
                  >
                    <ProviderLogo provider={p} size={24} />
                    {p.name}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              inputMode="text"
              value={lookupRef}
              onChange={(e) => {
                setLookupRef(e.target.value);
                setLookupError(null);
              }}
              placeholder={spec.label + (spec.len ? ` (${spec.len} digits)` : '')}
              aria-label={spec.label}
              className="flex-1 min-h-[56px] px-[18px] rounded-2xl bg-surface-2 border-2 border-transparent text-lg font-bold tracking-[0.14em] font-mono-tabular text-ink placeholder:tracking-normal placeholder:text-[15px] placeholder:font-semibold placeholder:text-ink-3 focus:outline-none focus:border-oneui focus:bg-surface"
            />
            <button
              type="submit"
              className="min-h-[56px] px-[26px] rounded-full bg-oneui hover:bg-oneui-dark text-white text-base font-extrabold inline-flex items-center justify-center gap-2 shadow-[0_10px_22px_-10px_var(--blue)] transition-all active:scale-[0.97] whitespace-nowrap"
            >
              <span>Check bill</span>
              <Search className="w-4 h-4" />
            </button>
          </div>
          {lookupError ? (
            <p
              role="alert"
              className="flex items-center gap-2 bg-oneui-red-soft text-oneui-red font-bold text-sm px-[15px] py-[11px] rounded-[14px]"
            >
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{lookupError}</span>
            </p>
          ) : (
            <p className="text-[13px] font-semibold text-ink-3">{spec.hint}</p>
          )}
        </form>

        {/* 2. Category pills — One UI scrollable pill row with counts */}
        <div
          role="tablist"
          aria-label="Utility and cellular categories"
          className="flex gap-[9px] overflow-x-auto py-1 px-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {CATEGORY_PILLS.map((pill) => {
            const isActive = selectedCategory === pill.id;
            const count = PROVIDERS.filter(
              (p) => p.category === pill.id,
            ).length;
            return (
              <button
                key={pill.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(pill.id)}
                className={`flex-none inline-flex items-center gap-2 min-h-[44px] px-[18px] rounded-full border text-sm font-bold whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-ink text-bg border-ink"
                    : "bg-surface border-line text-ink-2 shadow-oneui"
                }`}
              >
                {pill.label}
                <span
                  className={`text-xs rounded-full px-2 py-0.5 ${
                    isActive
                      ? "bg-[rgba(127,127,127,0.3)]"
                      : "bg-surface-2 text-ink-3"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Selected category companies */}
      <section aria-label={`${CATEGORY_LABELS[selectedCategory]} companies`}>
        <div className="flex items-baseline justify-between gap-3 mx-1 mb-[14px]">
          <div>
            <h2 className="text-[22px] font-extrabold tracking-[-0.02em] text-ink">
              {CATEGORY_LABELS[selectedCategory]} companies
            </h2>
            <p className="text-[13.5px] font-semibold text-ink-3 mt-0.5">
              Tap a company to check its bill
            </p>
          </div>
          <span className="text-[13px] font-bold text-ink-3 whitespace-nowrap">
            {categoryProviders.length} companies
          </span>
        </div>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(158px,1fr))] gap-3">
          {categoryProviders.map((provider) => (
            <CompanyIdentityCard
              key={provider.id}
              provider={provider}
              onOpen={onOpenProvider}
            />
          ))}
        </div>
      </section>

      {/* 4. Auto-saved references */}
      {(recentRefs.length > 0 || trackedBills.length > 0) && (
        <section
          aria-label="Auto-saved bill references"
          className="bg-surface rounded-3xl border border-line shadow-oneui p-5 sm:p-6 space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold tracking-tight">
                Auto-Saved References
              </h2>
              <p className="text-xs sm:text-sm text-ink-2">
                One-tap duplicate bill check for your saved household and mobile
                accounts
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab("status")}
              className="min-h-[40px] px-4 rounded-full bg-oneui-soft text-oneui text-xs font-semibold inline-flex items-center gap-1.5 self-start sm:self-auto whitespace-nowrap shrink-0"
            >
              <span>Manage All ({trackedBills.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {trackedBills.slice(0, 4).map((bill) => (
              <button
                key={bill.id}
                type="button"
                onClick={() =>
                  onOpenProvider(bill.providerId, bill.referenceNumber)
                }
                className="p-4 rounded-2xl bg-surface-2 border border-line hover:border-oneui text-left transition-colors space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 min-w-0">
                    {providerById(bill.providerId) && (
                      <ProviderLogo
                        provider={providerById(bill.providerId)!}
                        size={24}
                      />
                    )}
                    <span className="text-xs font-bold text-oneui truncate">
                      {bill.providerName}
                    </span>
                  </span>
                  <span className="text-xs font-mono-tabular font-bold text-ink shrink-0">
                    {formatPKR(bill.amount)}
                  </span>
                </div>
                <div className="text-sm font-bold truncate text-ink">
                  {bill.nickname}
                </div>
                <div className="flex items-center justify-between text-xs text-ink-3">
                  <span className="font-mono-tabular truncate">
                    {bill.referenceNumber}
                  </span>
                  <span className="inline-flex items-center gap-1 shrink-0 ml-2">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    <span>{bill.dueDate.slice(5)}</span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* 5. Why choose billcheck.pk? */}
      <section aria-label="Platform features" className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-oneui">
            Built for Speed &amp; Accessibility
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-ink">
            Why Choose billcheck.pk?
          </h2>
          <p className="text-sm text-ink-2">
            Everything you need to check, track, and manage utility and cellular
            bills in one clean, ad-free portal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-3">
            <span className="w-[38px] h-[38px] rounded-[12px] bg-oneui-soft text-oneui inline-flex items-center justify-center">
              <BookmarkCheck className="w-5 h-5" aria-hidden="true" />
            </span>
            <h3 className="text-base font-bold">Auto Saved References</h3>
            <p className="text-sm text-ink-2 leading-relaxed">
              Never re-type 14-digit reference numbers or consumer IDs. Your
              checked accounts stay saved locally for single-tap lookup.
            </p>
          </div>

          <div className="bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-3">
            <span className="w-[38px] h-[38px] rounded-[12px] bg-oneui-amber-soft text-oneui-amber inline-flex items-center justify-center">
              <BellRing className="w-5 h-5" aria-hidden="true" />
            </span>
            <h3 className="text-base font-bold">
              Free Bill Alerts &amp; Reminders
            </h3>
            <p className="text-sm text-ink-2 leading-relaxed">
              Set due-date reminders and view official SMS alert codes so you
              never pay a late payment surcharge.
            </p>
          </div>

          <div className="bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-3">
            <span className="w-[38px] h-[38px] rounded-[12px] bg-oneui-green-soft text-oneui-green inline-flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            </span>
            <h3 className="text-base font-bold">Instant Payment Status</h3>
            <p className="text-sm text-ink-2 leading-relaxed">
              See immediately whether each household or cellular bill is paid,
              unpaid, or overdue along with total monthly dues.
            </p>
          </div>

          <div className="bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-3">
            <span className="w-[38px] h-[38px] rounded-[12px] bg-oneui-soft text-oneui inline-flex items-center justify-center">
              <Headphones className="w-5 h-5" aria-hidden="true" />
            </span>
            <h3 className="text-base font-bold">Support &amp; Helplines</h3>
            <p className="text-sm text-ink-2 leading-relaxed">
              Access verified 118 / 1199 / 1218 complaint helplines, SMS codes,
              and official provider links in one place.
            </p>
          </div>

          <div className="bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-3">
            <span className="w-[38px] h-[38px] rounded-[12px] bg-oneui-violet/15 text-oneui-violet inline-flex items-center justify-center">
              <Calculator className="w-5 h-5" aria-hidden="true" />
            </span>
            <h3 className="text-base font-bold">NEPRA Slab Estimator</h3>
            <p className="text-sm text-ink-2 leading-relaxed">
              Calculate your estimated electricity bill across protected and
              unprotected slabs including FPA, FC surcharge, and GST.
            </p>
          </div>

          <div className="bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-3">
            <span className="w-[38px] h-[38px] rounded-[12px] bg-oneui-pink/15 text-oneui-pink inline-flex items-center justify-center">
              <HelpCircle className="w-5 h-5" aria-hidden="true" />
            </span>
            <h3 className="text-base font-bold">One UI Accessibility</h3>
            <p className="text-sm text-ink-2 leading-relaxed">
              Designed for thumb reachability, dark mode readability, scalable
              text sizes, and high-contrast keyboard navigation.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Payment verification and helpline shortcuts */}
      <section
        aria-label="Payment verification and helpline shortcuts"
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div className="bg-surface rounded-3xl border-2 border-oneui/40 shadow-oneui p-6 sm:p-8 flex flex-col justify-between gap-6 text-center">
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-oneui">
              Payment Verification
            </div>
            <h2 className="text-2xl font-extrabold tracking-[-0.02em]">
              Check Your Bill Payment Status
            </h2>
            <p className="text-sm text-ink-2">
              Keep track of your utility and cellular payments and avoid late
              fees. Verify and mark bills paid in seconds.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab("status")}
            className="w-full min-h-[56px] px-5 py-3 rounded-full bg-oneui hover:bg-oneui-dark text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-[0_10px_22px_-10px_var(--blue)] transition-colors"
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>Check If Bill Paid or Not</span>
          </button>
        </div>

        <div className="bg-surface rounded-3xl border-2 border-oneui-green/40 shadow-oneui p-6 sm:p-8 flex flex-col justify-between gap-6 text-center">
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-oneui-green">
              Utility &amp; Cellular Help
            </div>
            <h2 className="text-2xl font-extrabold tracking-[-0.02em]">
              Helplines &amp; Reference Guides
            </h2>
            <p className="text-sm text-ink-2">
              Need help finding your 14-digit reference number, SMS alert code,
              or official complaint helpline?
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab("help")}
            className="w-full min-h-[56px] px-5 py-3 rounded-full bg-oneui-green hover:opacity-90 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Headphones className="w-4 h-4" aria-hidden="true" />
            <span>View Help Center &amp; Helplines</span>
          </button>
        </div>
      </section>
    </div>
  );
}
