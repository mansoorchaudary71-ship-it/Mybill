import { useState, useEffect, useCallback } from 'react';
import {
  Home,
  FileSearch,
  CheckCircle2,
  BellRing,
  HelpCircle,
  SlidersHorizontal,
} from 'lucide-react';
import {
  INITIAL_TRACKED_BILLS,
  TrackedBill,
  toggleBillPaidStatus,
  upsertTrackedBill,
} from './utils/billStorage';
import { ProviderCategory } from './utils/providers';
import { HomeView } from './components/HomeView';
import { BillCheckerView } from './components/BillCheckerView';
import { TrackedBillsView } from './components/TrackedBillsView';
import { BillAlertsView } from './components/BillAlertsView';
import { GuidesView } from './components/GuidesView';
import {
  QuickSettingsPanel,
  AccessibilitySettings,
} from './components/QuickSettingsPanel';

type ActiveTab = 'home' | 'check' | 'status' | 'alerts' | 'help';

const STORAGE_BILLS_KEY = 'billcheck_pk_tracked_bills_v1';
const STORAGE_A11Y_KEY = 'billcheck_pk_a11y_v1';

const DEFAULT_A11Y: AccessibilitySettings = {
  theme: 'light',
  textScale: 'std',
  highContrast: false,
  reduceMotion: false,
};

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [homeCategory, setHomeCategory] = useState<ProviderCategory>('electricity');
  const [quickPanelOpen, setQuickPanelOpen] = useState(false);
  const [prefillLookup, setPrefillLookup] = useState<{
    providerId: string;
    referenceNumber?: string;
  } | null>(null);
  const [recentRefs, setRecentRefs] = useState<
    Array<{ providerId: string; providerName: string; referenceNumber: string }>
  >([]);

  const [trackedBills, setTrackedBills] = useState<TrackedBill[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_BILLS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fallback to initial seed bills
    }
    return INITIAL_TRACKED_BILLS;
  });

  const [a11y, setA11y] = useState<AccessibilitySettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_A11Y_KEY);
      if (saved) {
        return { ...DEFAULT_A11Y, ...JSON.parse(saved) };
      }
      if (
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches
      ) {
        return { ...DEFAULT_A11Y, theme: 'dark' };
      }
    } catch {
      // Ignore storage error
    }
    return DEFAULT_A11Y;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BILLS_KEY, JSON.stringify(trackedBills));
    } catch {
      // Ignore storage quota errors
    }
  }, [trackedBills]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_A11Y_KEY, JSON.stringify(a11y));
    } catch {
      // Ignore storage quota errors
    }

    const root = document.documentElement;
    root.classList.toggle('dark', a11y.theme === 'dark');
    root.classList.toggle('text-scale-lg', a11y.textScale === 'lg');
    root.classList.toggle('text-scale-xl', a11y.textScale === 'xl');
    root.classList.toggle('high-contrast', a11y.highContrast);
    root.classList.toggle('reduce-motion', a11y.reduceMotion);
  }, [a11y]);

  const scrollTopSmooth = useCallback(() => {
    window.scrollTo({ top: 0, behavior: a11y.reduceMotion ? 'auto' : 'smooth' });
  }, [a11y.reduceMotion]);

  const handleSaveBill = useCallback((bill: TrackedBill) => {
    setTrackedBills((prev) => upsertTrackedBill(prev, bill));
  }, []);

  const handleTogglePaid = useCallback((id: string) => {
    setTrackedBills((prev) => toggleBillPaidStatus(prev, id));
  }, []);

  const handleDeleteBill = useCallback((id: string) => {
    setTrackedBills((prev) => prev.filter((b) => b.id !== id));
  }, []);

  const handleOpenProvider = useCallback(
    (providerId: string, referenceNumber?: string) => {
      setPrefillLookup({ providerId, referenceNumber });
      setActiveTab('check');
      scrollTopSmooth();
    },
    [scrollTopSmooth]
  );

  const handleNavigateHome = useCallback(
    (category?: ProviderCategory) => {
      if (category) setHomeCategory(category);
      setActiveTab('home');
      scrollTopSmooth();
    },
    [scrollTopSmooth]
  );

  const handleNavigateTab = useCallback(
    (tab: ActiveTab) => {
      setActiveTab(tab);
      scrollTopSmooth();
    },
    [scrollTopSmooth]
  );

  const handleRecordRecentRef = useCallback(
    (entry: { providerId: string; providerName: string; referenceNumber: string }) => {
      setRecentRefs((prev) => {
        const filtered = prev.filter(
          (item) =>
            !(
              item.providerId === entry.providerId &&
              item.referenceNumber === entry.referenceNumber
            )
        );
        return [entry, ...filtered].slice(0, 6);
      });
    },
    []
  );

  const navItems: Array<{
    id: ActiveTab;
    label: string;
    mobileLabel: string;
    icon: typeof Home;
  }> = [
    { id: 'home', label: 'Home', mobileLabel: 'Home', icon: Home },
    { id: 'check', label: 'Check Bill', mobileLabel: 'Check', icon: FileSearch },
    { id: 'status', label: 'Payment Status', mobileLabel: 'Status', icon: CheckCircle2 },
    { id: 'alerts', label: 'Bill Alerts', mobileLabel: 'Alerts', icon: BellRing },
    { id: 'help', label: 'Help Center', mobileLabel: 'Help', icon: HelpCircle },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F9] text-[#111318] dark:bg-[#0B0D11] dark:text-[#F3F4F6] transition-colors">
      {/* Skip to Main Content Accessibility Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#0381FE] focus:text-white focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* Top Bar Contract: 3 Zones (Brand — 5 single-line nav links — 1 primary Display action) */}
      <header className="sticky top-0 z-30 h-14 md:h-16 bg-white/95 dark:bg-[#17191E]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 no-print">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavigateTab('home')}
            className="text-xl font-bold tracking-tight text-[#111318] dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0381FE] rounded-lg px-1"
          >
            billcheck.pk
          </button>

          {/* Zone 2: 5 Single-line Navigation Links (Matching BillHelp.pk structure) */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigateTab(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`min-h-[40px] px-1 text-sm font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                    active
                      ? 'border-[#0381FE] text-[#0381FE]'
                      : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-[#111318] dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action (One UI Display & Accessibility Quick Panel) */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setQuickPanelOpen(true)}
              aria-label="Open display and accessibility settings"
              className="min-h-[40px] px-4 py-2 rounded-2xl bg-[#111318] dark:bg-[#0381FE] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Display</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main
        id="main-content"
        className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-24 md:pb-12"
      >
        {activeTab === 'home' && (
          <HomeView
            selectedCategory={homeCategory}
            onSelectCategory={setHomeCategory}
            onOpenProvider={handleOpenProvider}
            onNavigateTab={handleNavigateTab}
            trackedBills={trackedBills}
            recentRefs={recentRefs}
          />
        )}

        {activeTab === 'check' && (
          <BillCheckerView
            trackedBills={trackedBills}
            onSaveBill={handleSaveBill}
            prefillLookup={prefillLookup}
            onClearPrefill={() => setPrefillLookup(null)}
            onNavigateHome={handleNavigateHome}
            onNavigateAlerts={() => handleNavigateTab('alerts')}
            onRecordRecentRef={handleRecordRecentRef}
          />
        )}

        {activeTab === 'status' && (
          <TrackedBillsView
            bills={trackedBills}
            onTogglePaid={handleTogglePaid}
            onDeleteBill={handleDeleteBill}
            onAddBill={handleSaveBill}
            onOpenInChecker={(provId, refNo) => handleOpenProvider(provId, refNo)}
          />
        )}

        {activeTab === 'alerts' && <BillAlertsView />}

        {activeTab === 'help' && <GuidesView />}
      </main>

      {/* 4-Column BillHelp.pk Footer (Clean, Zero Ads) */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#17191E] pt-10 pb-24 md:pb-10 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-3">
              <div className="text-lg font-bold tracking-tight text-[#111318] dark:text-white">
                billcheck.pk
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Your free, independent helper portal for checking duplicate utility and cellular bills online across Pakistan.
              </p>
            </div>

            <div className="space-y-3">
              <div className="text-sm font-bold text-[#111318] dark:text-white">Bill Categories</div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <button type="button" onClick={() => handleNavigateHome('electricity')} className="hover:text-[#0381FE]">
                    Electricity Bills
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleNavigateHome('gas')} className="hover:text-[#0381FE]">
                    Gas Bills
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleNavigateHome('water')} className="hover:text-[#0381FE]">
                    Water &amp; WASA
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleNavigateHome('internet')} className="hover:text-[#0381FE]">
                    Phone &amp; Internet
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleNavigateHome('cellular')} className="hover:text-[#0381FE]">
                    Cellular Postpaid
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <div className="text-sm font-bold text-[#111318] dark:text-white">Quick Links</div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <button type="button" onClick={() => handleNavigateTab('check')} className="hover:text-[#0381FE]">
                    Check Duplicate Bill
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleNavigateTab('status')} className="hover:text-[#0381FE]">
                    Payment Status Tracker
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleNavigateTab('alerts')} className="hover:text-[#0381FE]">
                    Bill Alerts &amp; Estimator
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleNavigateTab('help')} className="hover:text-[#0381FE]">
                    Help Center &amp; FAQs
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <div className="text-sm font-bold text-[#111318] dark:text-white">Popular Bills</div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <button type="button" onClick={() => handleOpenProvider('iesco')} className="hover:text-[#0381FE]">
                    IESCO Bill
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleOpenProvider('lesco')} className="hover:text-[#0381FE]">
                    LESCO Bill
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleOpenProvider('mepco')} className="hover:text-[#0381FE]">
                    MEPCO Bill
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleOpenProvider('ke')} className="hover:text-[#0381FE]">
                    K-Electric Bill
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleOpenProvider('sngpl')} className="hover:text-[#0381FE]">
                    SNGPL Gas Bill
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleOpenProvider('jazz')} className="hover:text-[#0381FE]">
                    Jazz Postpaid Bill
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>&copy; 2026 billcheck.pk &ndash; All Rights Reserved.</span>
            <span>Simplifying Utility &amp; Cellular Bill Services in Pakistan</span>
          </div>
        </div>
      </footer>

      {/* Mobile One UI Bottom Navigation Bar (Natural Thumb Reach Zone, 56+64 = 120px < 15% of 844px) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-white/95 dark:bg-[#17191E]/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 grid grid-cols-5 items-center no-print"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigateTab(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`h-full flex flex-col items-center justify-center gap-1 transition-colors ${
                active ? 'text-[#0381FE]' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[11px] font-semibold tracking-tight whitespace-nowrap">
                {item.mobileLabel}
              </span>
            </button>
          );
        })}
      </nav>

      {/* One UI Display & Accessibility Quick Panel */}
      <QuickSettingsPanel
        isOpen={quickPanelOpen}
        onClose={() => setQuickPanelOpen(false)}
        settings={a11y}
        onUpdate={setA11y}
      />
    </div>
  );
}
