import { useState, useEffect, useCallback } from "react";
import {
  Home,
  FileSearch,
  CheckCircle2,
  BellRing,
  HelpCircle,
  SlidersHorizontal,
} from "lucide-react";
import {
  INITIAL_TRACKED_BILLS,
  TrackedBill,
  toggleBillPaidStatus,
  upsertTrackedBill,
} from "./utils/billStorage";
import { ProviderCategory } from "./utils/providers";
import { HomeView } from "./components/HomeView";
import { BillCheckerView } from "./components/BillCheckerView";
import { TrackedBillsView } from "./components/TrackedBillsView";
import { BillAlertsView } from "./components/BillAlertsView";
import { GuidesView } from "./components/GuidesView";
import {
  QuickSettingsPanel,
  AccessibilitySettings,
} from "./components/QuickSettingsPanel";

type ActiveTab = "home" | "check" | "status" | "alerts" | "help";

const STORAGE_BILLS_KEY = "billcheck_pk_tracked_bills_v1";
const STORAGE_A11Y_KEY = "billcheck_pk_a11y_v1";

const DEFAULT_A11Y: AccessibilitySettings = {
  theme: "light",
  textScale: "std",
  highContrast: false,
  reduceMotion: false,
};

const POPULAR_BILLS: Array<{ id: string; label: string }> = [
  { id: "lesco", label: "LESCO Bill" },
  { id: "iesco", label: "IESCO Bill" },
  { id: "mepco", label: "MEPCO Bill" },
  { id: "sngpl", label: "SNGPL Bill" },
  { id: "ke", label: "K-Electric Bill" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("home");
  const [homeCategory, setHomeCategory] =
    useState<ProviderCategory>("electricity");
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
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
      ) {
        return { ...DEFAULT_A11Y, theme: "dark" };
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
    root.classList.toggle("dark", a11y.theme === "dark");
    root.classList.toggle("text-scale-lg", a11y.textScale === "lg");
    root.classList.toggle("text-scale-xl", a11y.textScale === "xl");
    root.classList.toggle("high-contrast", a11y.highContrast);
    root.classList.toggle("reduce-motion", a11y.reduceMotion);
  }, [a11y]);

  const scrollTopSmooth = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: a11y.reduceMotion ? "auto" : "smooth",
    });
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
      setActiveTab("check");
      scrollTopSmooth();
    },
    [scrollTopSmooth],
  );

  const handleNavigateHome = useCallback(
    (category?: ProviderCategory) => {
      if (category) setHomeCategory(category);
      setActiveTab("home");
      scrollTopSmooth();
    },
    [scrollTopSmooth],
  );

  const handleNavigateTab = useCallback(
    (tab: ActiveTab) => {
      setActiveTab(tab);
      scrollTopSmooth();
    },
    [scrollTopSmooth],
  );

  const handleRecordRecentRef = useCallback(
    (entry: {
      providerId: string;
      providerName: string;
      referenceNumber: string;
    }) => {
      setRecentRefs((prev) => {
        const filtered = prev.filter(
          (item) =>
            !(
              item.providerId === entry.providerId &&
              item.referenceNumber === entry.referenceNumber
            ),
        );
        return [entry, ...filtered].slice(0, 6);
      });
    },
    [],
  );

  const navItems: Array<{
    id: ActiveTab;
    label: string;
    mobileLabel: string;
    icon: typeof Home;
  }> = [
    { id: "home", label: "Home", mobileLabel: "Home", icon: Home },
    {
      id: "check",
      label: "Check Bill",
      mobileLabel: "Check",
      icon: FileSearch,
    },
    {
      id: "status",
      label: "Payment Status",
      mobileLabel: "Status",
      icon: CheckCircle2,
    },
    {
      id: "alerts",
      label: "Bill Alerts",
      mobileLabel: "Alerts",
      icon: BellRing,
    },
    { id: "help", label: "Help Center", mobileLabel: "Help", icon: HelpCircle },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-bg text-ink transition-colors">
      {/* Skip to Main Content Accessibility Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-oneui focus:text-white focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* Top bar: brand mark + live chip, nav links, Display action */}
      <header className="no-print sticky top-0 z-40 bg-white dark:bg-surface shadow-[0_2px_12px_rgba(15,32,64,0.06)]">
        <div className="max-w-[1060px] mx-auto px-[18px] py-4 flex items-center justify-between gap-4">
          {/* Brand: gradient bolt mark + wordmark + tagline */}
          <button
            type="button"
            onClick={() => handleNavigateTab("home")}
            className="flex items-center gap-[11px] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oneui rounded-[13px]"
            aria-label="MyBill — home"
          >
            <span
              aria-hidden="true"
              className="w-10 h-10 rounded-[13px] bg-[linear-gradient(90deg,#7AC142,#00A99D,#0096D6)] grid place-items-center text-white"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M13 2 4.5 13.5H11L9.8 22 19 9.5h-6.5L13 2Z"
                  fill="#fff"
                />
              </svg>
            </span>
            <span className="text-left leading-none">
              <span className="block text-[19px] font-extrabold tracking-[-0.02em] text-ink">
                MyBill
              </span>
              <span className="block text-[11.5px] font-semibold text-ink-3 mt-0.5">
                Pakistan&apos;s utility bill helper
              </span>
            </span>
          </button>

          {/* Desktop nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1"
          >
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigateTab(item.id)}
                  aria-current={active ? "page" : undefined}
                  className={`min-h-[40px] px-3.5 py-2 rounded-full text-[17px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? "bg-oneui-soft text-oneui font-semibold"
                      : "text-ink-2 hover:bg-surface hover:text-ink"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="hidden md:inline-flex items-center gap-[7px] bg-surface border border-line rounded-full px-[14px] py-2 text-[12.5px] font-bold text-ink-2 shadow-oneui">
              <span
                className="live-dot w-2 h-2 rounded-full bg-oneui-green"
                aria-hidden="true"
              />
              100% free · No sign-up
            </span>
            <button
              type="button"
              onClick={() => setQuickPanelOpen(true)}
              aria-label="Open display and accessibility settings"
              className="min-h-[40px] px-4 py-2 rounded-full bg-oneui hover:bg-oneui-dark text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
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
        className="flex-1 max-w-[1060px] w-full mx-auto px-[18px] py-6 sm:py-8 pb-28 md:pb-12"
      >
        {activeTab === "home" && (
          <HomeView
            selectedCategory={homeCategory}
            onSelectCategory={setHomeCategory}
            onOpenProvider={handleOpenProvider}
            onNavigateTab={handleNavigateTab}
            trackedBills={trackedBills}
            recentRefs={recentRefs}
          />
        )}

        {activeTab === "check" && (
          <BillCheckerView
            trackedBills={trackedBills}
            onSaveBill={handleSaveBill}
            prefillLookup={prefillLookup}
            onClearPrefill={() => setPrefillLookup(null)}
            onNavigateHome={handleNavigateHome}
            onNavigateAlerts={() => handleNavigateTab("alerts")}
            onRecordRecentRef={handleRecordRecentRef}
          />
        )}

        {activeTab === "status" && (
          <TrackedBillsView
            bills={trackedBills}
            onTogglePaid={handleTogglePaid}
            onDeleteBill={handleDeleteBill}
            onAddBill={handleSaveBill}
            onOpenInChecker={(provId, refNo) =>
              handleOpenProvider(provId, refNo)
            }
          />
        )}

        {activeTab === "alerts" && <BillAlertsView />}

        {activeTab === "help" && <GuidesView />}
      </main>

      {/* Footer: independence note, 3 columns, copyright */}
      <footer className="mt-16 pt-10 pb-28 md:pb-10 border-t border-line text-sm text-ink-2 no-print bg-white dark:bg-surface">
        <div className="max-w-[1060px] mx-auto px-[18px]">
          <div className="bg-surface border border-line rounded-[20px] px-[18px] py-4 mb-10">
            <b className="text-ink">
              MyBill is an independent helper site.
            </b>{" "}
            It is not affiliated with, authorised or endorsed by any
            electricity, gas, water, phone or cellular company, PITC, NEPRA or
            any government body. All bills are issued by your utility company
            and checked here from its official portal.
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
            {/* Brand + short paragraph */}
            <div className="space-y-3">
              <div className="flex items-center gap-[11px]">
                <span
                  aria-hidden="true"
                  className="w-10 h-10 rounded-[13px] bg-[linear-gradient(90deg,#7AC142,#00A99D,#0096D6)] grid place-items-center text-white"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M13 2 4.5 13.5H11L9.8 22 19 9.5h-6.5L13 2Z"
                      fill="#fff"
                    />
                  </svg>
                </span>
                <span className="text-[19px] font-extrabold tracking-[-0.02em] text-ink">
                  MyBill
                </span>
              </div>
              <p className="leading-relaxed">
                Check duplicate electricity, gas, water and internet bills for
                all 28 companies in Pakistan. Free, no sign-up — your real
                bill, from the official portal, right here.
              </p>
            </div>

            {/* Contact + quick links */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-ink">
                Contact &amp; Links
              </h3>
              <p>
                Official bill portal:{" "}
                <a
                  href="https://bill.pitc.com.pk"
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold text-oneui"
                >
                  bill.pitc.com.pk
                </a>
              </p>
              <p>
                Electricity complaints:{" "}
                <a href="tel:118" className="font-bold text-oneui">
                  118
                </a>{" "}
                · Gas complaints:{" "}
                <a href="tel:1199" className="font-bold text-oneui">
                  1199
                </a>
              </p>
              <nav
                aria-label="Footer navigation"
                className="flex flex-col items-start gap-1.5 pt-1"
              >
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigateTab(item.id)}
                    className="font-semibold text-ink-2 hover:text-oneui transition-colors"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Popular bills */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-ink">Popular Bills</h3>
              <div className="flex flex-wrap gap-2">
                {POPULAR_BILLS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleOpenProvider(item.id)}
                    className="min-h-[40px] px-4 rounded-full bg-surface border border-line text-xs font-semibold text-ink-2 hover:border-oneui hover:text-oneui transition-colors"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 pt-5 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-2 text-[13px] text-ink-3">
            <p>
              &copy; 2026 MyBill — Made for everyone who has ever waited for
              a paper bill that never came.
            </p>
            <p>
              Independent helper — not affiliated with any utility company or
              government body.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating bottom dock (thumb reach zone) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="md:hidden fixed left-1/2 -translate-x-1/2 bottom-[calc(12px+env(safe-area-inset-bottom))] z-40 flex gap-0.5 bg-white dark:bg-surface border border-line rounded-full p-1.5 shadow-oneui-lg max-w-[calc(100vw-20px)] no-print"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigateTab(item.id)}
              aria-current={active ? "page" : undefined}
              className={`flex flex-col items-center justify-center gap-px min-h-[52px] px-[13px] rounded-full text-[10.5px] font-extrabold transition-colors ${
                active ? "bg-oneui-soft text-oneui" : "text-ink-3"
              }`}
            >
              <Icon className="w-[21px] h-[21px]" />
              <span className="whitespace-nowrap">{item.mobileLabel}</span>
            </button>
          );
        })}
      </nav>

      {/* Display & Accessibility Quick Panel */}
      <QuickSettingsPanel
        isOpen={quickPanelOpen}
        onClose={() => setQuickPanelOpen(false)}
        settings={a11y}
        onUpdate={setA11y}
      />
    </div>
  );
}
