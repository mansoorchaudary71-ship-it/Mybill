import {
  Zap,
  Flame,
  Droplets,
  Wifi,
  Smartphone,
  BookmarkCheck,
  BellRing,
  CheckCircle2,
  Headphones,
  Calculator,
  HelpCircle,
  ArrowRight,
  Clock,
} from 'lucide-react';
import {
  PROVIDERS,
  CATEGORY_LABELS,
  ProviderCategory,
  ProviderInfo,
  formatPKR,
} from '../utils/providers';
import { TrackedBill } from '../utils/billStorage';
import { ProviderBadge } from './ProviderBadge';

interface HomeViewProps {
  selectedCategory: ProviderCategory;
  onSelectCategory: (cat: ProviderCategory) => void;
  onOpenProvider: (providerId: string, referenceNumber?: string) => void;
  onNavigateTab: (tab: 'home' | 'check' | 'status' | 'alerts' | 'help') => void;
  trackedBills: TrackedBill[];
  recentRefs: Array<{ providerId: string; providerName: string; referenceNumber: string }>;
}

const CATEGORY_CARDS: Array<{
  id: ProviderCategory;
  label: string;
  icon: typeof Zap;
  iconBg: string;
  activeBorder: string;
}> = [
  {
    id: 'electricity',
    label: 'Electricity',
    icon: Zap,
    iconBg: 'bg-rose-600 text-white',
    activeBorder: 'border-rose-500 ring-2 ring-rose-500/20',
  },
  {
    id: 'gas',
    label: 'Gas',
    icon: Flame,
    iconBg: 'bg-sky-500 text-white',
    activeBorder: 'border-sky-500 ring-2 ring-sky-500/20',
  },
  {
    id: 'water',
    label: 'Water',
    icon: Droplets,
    iconBg: 'bg-cyan-500 text-white',
    activeBorder: 'border-cyan-500 ring-2 ring-cyan-500/20',
  },
  {
    id: 'internet',
    label: 'Phone & Internet',
    icon: Wifi,
    iconBg: 'bg-indigo-600 text-white',
    activeBorder: 'border-indigo-500 ring-2 ring-indigo-500/20',
  },
  {
    id: 'cellular',
    label: 'Cellular',
    icon: Smartphone,
    iconBg: 'bg-emerald-600 text-white',
    activeBorder: 'border-emerald-500 ring-2 ring-emerald-500/20',
  },
];

const QUICK_LINKS: Array<{ providerId: string; label: string; category: ProviderCategory }> = [
  { providerId: 'iesco', label: 'IESCO Bill', category: 'electricity' },
  { providerId: 'lesco', label: 'LESCO Bill', category: 'electricity' },
  { providerId: 'mepco', label: 'MEPCO Bill', category: 'electricity' },
  { providerId: 'pesco', label: 'PESCO Bill', category: 'electricity' },
  { providerId: 'fesco', label: 'FESCO Bill', category: 'electricity' },
  { providerId: 'gepco', label: 'GEPCO Bill', category: 'electricity' },
  { providerId: 'ssgc', label: 'SSGC Bill', category: 'gas' },
  { providerId: 'sngpl', label: 'SNGPL Bill', category: 'gas' },
  { providerId: 'ptcl', label: 'PTCL Bill', category: 'internet' },
  { providerId: 'jazz', label: 'Jazz Bill', category: 'cellular' },
];

export function HomeView({
  selectedCategory,
  onSelectCategory,
  onOpenProvider,
  onNavigateTab,
  trackedBills,
  recentRefs,
}: HomeViewProps) {
  const categoryProviders: ProviderInfo[] = PROVIDERS.filter(
    (p) => p.category === selectedCategory
  );

  const activeCategoryMeta = CATEGORY_CARDS.find((c) => c.id === selectedCategory)!;

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* 1. Centered Hero & Quick Links Strip (BillHelp.pk Signature Architecture) */}
      <section className="pt-2 sm:pt-4 text-center space-y-6">
        <div className="max-w-3xl mx-auto space-y-3">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111318] dark:text-white text-balance">
            Check Utility &amp; Cellular Bills Online
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Check your duplicate electricity (WAPDA &amp; K-Electric), gas, water, broadband, and postpaid cellular bills across Pakistan in seconds. Select a category below or jump straight to your provider.
          </p>
        </div>

        {/* Quick Links Row */}
        <div className="bg-white dark:bg-[#17191E] rounded-3xl border border-slate-200/90 dark:border-slate-800 p-4 sm:p-5 space-y-3">
          <div className="text-xs font-bold tracking-wider uppercase text-slate-500 dark:text-slate-400">
            Quick Links
          </div>
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            {QUICK_LINKS.map((item) => (
              <button
                key={item.providerId}
                type="button"
                onClick={() => onOpenProvider(item.providerId)}
                className="min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-2xl bg-[#F6F7F9] dark:bg-[#0B0D11] border border-slate-200/80 dark:border-slate-800 hover:border-[#0381FE] text-xs font-semibold text-[#111318] dark:text-white inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                {item.category === 'electricity' && (
                  <Zap className="w-3.5 h-3.5 text-rose-500 shrink-0" aria-hidden="true" />
                )}
                {item.category === 'gas' && (
                  <Flame className="w-3.5 h-3.5 text-sky-500 shrink-0" aria-hidden="true" />
                )}
                {item.category === 'internet' && (
                  <Wifi className="w-3.5 h-3.5 text-indigo-500 shrink-0" aria-hidden="true" />
                )}
                {item.category === 'cellular' && (
                  <Smartphone className="w-3.5 h-3.5 text-emerald-500 shrink-0" aria-hidden="true" />
                )}
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 2. Five Iconic Colorful Category Selector Tiles */}
        <div
          role="tablist"
          aria-label="Utility and cellular categories"
          className="flex flex-wrap items-stretch justify-center gap-3 sm:gap-4"
        >
          {CATEGORY_CARDS.map((card) => {
            const Icon = card.icon;
            const isActive = selectedCategory === card.id;
            return (
              <button
                key={card.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(card.id)}
                className={`w-[calc(50%-6px)] sm:w-36 min-h-[120px] p-4 rounded-3xl bg-white dark:bg-[#17191E] border transition-all flex flex-col items-center justify-center gap-3 ${
                  isActive
                    ? card.activeBorder
                    : 'border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`w-12 h-12 rounded-2xl inline-flex items-center justify-center shadow-xs ${card.iconBg}`}
                >
                  <Icon className="w-6 h-6" />
                </span>
                <span className="text-sm font-bold text-[#111318] dark:text-white leading-tight text-center">
                  {card.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Selected Category Companies Grid (Replicating BillHelp.pk Company Tiles) */}
      <section aria-label={`${activeCategoryMeta.label} companies`} className="space-y-5">
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <activeCategoryMeta.icon
              className="w-5 h-5 text-[#0381FE]"
              aria-hidden="true"
            />
            <h2 className="text-base sm:text-lg font-bold tracking-tight uppercase text-[#111318] dark:text-white">
              {CATEGORY_LABELS[selectedCategory]} Companies
            </h2>
          </div>
          <span className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 tabular-nums">
            {categoryProviders.length} available
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
          {categoryProviders.map((provider) => (
            <button
              key={provider.id}
              type="button"
              onClick={() => onOpenProvider(provider.id)}
              className="group min-h-[136px] p-4 rounded-3xl bg-white dark:bg-[#17191E] border border-slate-200/90 dark:border-slate-800 hover:border-[#0381FE] dark:hover:border-[#0381FE] transition-colors flex flex-col items-center justify-center gap-3 text-center"
            >
              <ProviderBadge
                providerId={provider.id}
                name={provider.name}
                category={provider.category}
              />
              <div className="space-y-0.5">
                <div className="text-sm font-bold text-[#111318] dark:text-white group-hover:text-[#0381FE] transition-colors">
                  {provider.name}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                  {provider.region.split(',')[0]}
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. Auto-Saved References & Quick Resume (BillHelp.pk Signature + Enhanced) */}
      {(recentRefs.length > 0 || trackedBills.length > 0) && (
        <section
          aria-label="Auto-saved bill references"
          className="bg-white dark:bg-[#17191E] rounded-3xl border border-slate-200/90 dark:border-slate-800 p-5 sm:p-6 space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold tracking-tight">
                Auto-Saved References
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                One-tap duplicate bill check for your saved household and mobile accounts
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('status')}
              className="min-h-[40px] px-4 rounded-2xl bg-[#0381FE]/10 text-[#0381FE] text-xs font-semibold inline-flex items-center gap-1.5 self-start sm:self-auto whitespace-nowrap shrink-0"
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
                onClick={() => onOpenProvider(bill.providerId, bill.referenceNumber)}
                className="p-4 rounded-2xl bg-[#F6F7F9] dark:bg-[#0B0D11] border border-slate-200/80 dark:border-slate-800 hover:border-[#0381FE] text-left transition-colors space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#0381FE]">
                    {bill.providerName}
                  </span>
                  <span className="text-xs font-mono-tabular font-bold text-[#111318] dark:text-white">
                    {formatPKR(bill.amount)}
                  </span>
                </div>
                <div className="text-sm font-bold truncate text-[#111318] dark:text-white">
                  {bill.nickname}
                </div>
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono-tabular truncate">{bill.referenceNumber}</span>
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

      {/* 5. Why Choose billcheck.pk? 6-Card Grid (Matching BillHelp.pk) */}
      <section aria-label="Platform features" className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0381FE]">
            Built for Speed &amp; Accessibility
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] dark:text-white">
            Why Choose billcheck.pk?
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Everything you need to check, track, and manage utility and cellular bills in one clean, ad-free portal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-[#17191E] rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 space-y-3">
            <span className="w-10 h-10 rounded-2xl bg-[#0381FE]/12 text-[#0381FE] inline-flex items-center justify-center">
              <BookmarkCheck className="w-5 h-5" aria-hidden="true" />
            </span>
            <h3 className="text-base font-bold">Auto Saved References</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Never re-type 14-digit reference numbers or consumer IDs. Your checked accounts stay saved locally for single-tap lookup.
            </p>
          </div>

          <div className="bg-white dark:bg-[#17191E] rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 space-y-3">
            <span className="w-10 h-10 rounded-2xl bg-amber-500/12 text-amber-600 dark:text-amber-400 inline-flex items-center justify-center">
              <BellRing className="w-5 h-5" aria-hidden="true" />
            </span>
            <h3 className="text-base font-bold">Free Bill Alerts &amp; Reminders</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Set due-date reminders and view official SMS alert codes so you never pay a late payment surcharge.
            </p>
          </div>

          <div className="bg-white dark:bg-[#17191E] rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 space-y-3">
            <span className="w-10 h-10 rounded-2xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 inline-flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            </span>
            <h3 className="text-base font-bold">Instant Payment Status</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              See immediately whether each household or cellular bill is paid, unpaid, or overdue along with total monthly dues.
            </p>
          </div>

          <div className="bg-white dark:bg-[#17191E] rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 space-y-3">
            <span className="w-10 h-10 rounded-2xl bg-sky-500/12 text-sky-600 dark:text-sky-400 inline-flex items-center justify-center">
              <Headphones className="w-5 h-5" aria-hidden="true" />
            </span>
            <h3 className="text-base font-bold">Support &amp; Helplines</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Access verified 118 / 1199 / 1218 complaint helplines, SMS codes, and official provider links in one place.
            </p>
          </div>

          <div className="bg-white dark:bg-[#17191E] rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 space-y-3">
            <span className="w-10 h-10 rounded-2xl bg-indigo-500/12 text-indigo-600 dark:text-indigo-400 inline-flex items-center justify-center">
              <Calculator className="w-5 h-5" aria-hidden="true" />
            </span>
            <h3 className="text-base font-bold">NEPRA Slab Estimator</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Calculate your estimated electricity bill across protected and unprotected slabs including FPA, FC surcharge, and GST.
            </p>
          </div>

          <div className="bg-white dark:bg-[#17191E] rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 space-y-3">
            <span className="w-10 h-10 rounded-2xl bg-rose-500/12 text-rose-600 dark:text-rose-400 inline-flex items-center justify-center">
              <HelpCircle className="w-5 h-5" aria-hidden="true" />
            </span>
            <h3 className="text-base font-bold">One UI Accessibility</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Designed for thumb reachability, dark mode readability, scalable text sizes, and high-contrast keyboard navigation.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Dual Action Spotlight Cards (Matching BillHelp.pk Blue + Green Dual CTAs) */}
      <section
        aria-label="Payment verification and helpline shortcuts"
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div className="bg-white dark:bg-[#17191E] rounded-3xl border-2 border-[#0381FE]/40 p-6 sm:p-8 flex flex-col justify-between gap-6 text-center">
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[#0381FE]">
              Payment Verification
            </div>
            <h2 className="text-2xl font-bold tracking-tight">
              Check Your Bill Payment Status
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Keep track of your utility and cellular payments and avoid late fees. Verify and mark bills paid in seconds.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('status')}
            className="w-full min-h-[48px] px-5 py-3 rounded-2xl bg-[#0381FE] hover:bg-[#0066CC] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>Check If Bill Paid or Not</span>
          </button>
        </div>

        <div className="bg-white dark:bg-[#17191E] rounded-3xl border-2 border-emerald-500/40 p-6 sm:p-8 flex flex-col justify-between gap-6 text-center">
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Utility &amp; Cellular Help
            </div>
            <h2 className="text-2xl font-bold tracking-tight">
              Helplines &amp; Reference Guides
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Need help finding your 14-digit reference number, SMS alert code, or official complaint helpline?
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('help')}
            className="w-full min-h-[48px] px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Headphones className="w-4 h-4" aria-hidden="true" />
            <span>View Help Center &amp; Helplines</span>
          </button>
        </div>
      </section>
    </div>
  );
}
