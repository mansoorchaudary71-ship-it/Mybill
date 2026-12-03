import { useState, useEffect, useCallback } from "react";
import {
  Home,
  FileSearch,
  CheckCircle2,
  HelpCircle,
  Sun,
  Moon,
} from "lucide-react";
import {
  INITIAL_TRACKED_BILLS,
  TrackedBill,
  toggleBillPaidStatus,
  upsertTrackedBill,
} from "./utils/billStorage";
import { PROVIDERS } from "./utils/providers";
import { HomeView } from "./components/HomeView";
import { BillCheckerView } from "./components/BillCheckerView";
import { TrackedBillsView } from "./components/TrackedBillsView";
import { GuidesView } from "./components/GuidesView";
import { LogoLockup } from "./components/Logo";
import { PageShell } from "./components/PageShell";
import { GenericRoutePage } from "./components/GenericRoutePage";
import { NotFoundPage } from "./components/NotFoundPage";
import {
  getCurrentLocation,
  navigate,
  splitLocation,
  isRouterLink,
  normalizePath,
  toHref,
  RouteContext,
  ROUTE_CHANGE_EVENT,
} from "./router/router";
import { getRoute } from "./router/routes";
import { useSeo } from "./router/useSeo";

type ActiveTab = "home" | "check" | "status" | "help";

const STORAGE_BILLS_KEY = "billcheck_pk_tracked_bills_v1";
// Same storage key as the old display settings, so a visitor who already
// picked dark or light keeps that choice.
const STORAGE_THEME_KEY = "billcheck_pk_a11y_v1";

type ThemeMode = "light" | "dark";

const POPULAR_BILLS: Array<{ id: string; label: string }> = [
  { id: "lesco", label: "LESCO Bill" },
  { id: "iesco", label: "IESCO Bill" },
  { id: "mepco", label: "MEPCO Bill" },
  { id: "fesco", label: "FESCO Bill" },
  { id: "gepco", label: "GEPCO Bill" },
];

export default function App({ initialPath }: { initialPath?: string } = {}) {
  const [activeTab, setActiveTab] = useState<ActiveTab>("home");
  const [recentRefs, setRecentRefs] = useState<
    Array<{ providerId: string; providerName: string; referenceNumber: string }>
  >([]);

  // --- Routing ---------------------------------------------------------
  // Route state is derived from window.location.pathname (SSR: from the
  // initialPath prop). The home route '/' renders the tab UI exactly as
  // before; every other registered route renders its component inside
  // PageShell; unknown paths render the 404 page.
  const [location, setLocation] = useState(() =>
    initialPath ? splitLocation(initialPath) : getCurrentLocation(),
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const sync = () => setLocation(getCurrentLocation());
    window.addEventListener("popstate", sync);
    window.addEventListener(ROUTE_CHANGE_EVENT, sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener(ROUTE_CHANGE_EVENT, sync);
    };
  }, []);

  // Back/forward navigation lands at the top of the new page.
  const routePath = location.path;
  useEffect(() => {
    if (typeof window === "undefined") return;
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [routePath]);

  // Intercept same-origin page links so they navigate client-side
  // (pushState) instead of reloading. External links, asset links,
  // anchors and modified clicks are left to the browser.
  useEffect(() => {
    if (typeof document === "undefined") return;
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const anchor = (event.target as HTMLElement | null)?.closest?.("a");
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      const href = anchor.getAttribute("href");
      if (!isRouterLink(href)) return;
      event.preventDefault();
      navigate(href as string);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const route = getRoute(location.path);
  useSeo(route);

  const [trackedBills, setTrackedBills] = useState<TrackedBill[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_BILLS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          // Saved bills from before the site became electricity-only may
          // name a company that no longer exists — drop those rows so no
          // view ever renders a dead provider.
          return parsed.filter((bill: TrackedBill) =>
            PROVIDERS.some((p) => p.id === bill.providerId),
          );
        }
      }
    } catch {
      // Fallback to initial seed bills
    }
    return INITIAL_TRACKED_BILLS;
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.theme === "dark" || parsed?.theme === "light") {
          return parsed.theme as ThemeMode;
        }
      }
      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
      ) {
        return "dark";
      }
    } catch {
      // Ignore storage error
    }
    return "light";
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
      localStorage.setItem(STORAGE_THEME_KEY, JSON.stringify({ theme }));
    } catch {
      // Ignore storage quota errors
    }
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const scrollTopSmooth = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleSaveBill = useCallback((bill: TrackedBill) => {
    setTrackedBills((prev) => upsertTrackedBill(prev, bill));
  }, []);

  const handleTogglePaid = useCallback((id: string) => {
    setTrackedBills((prev) => toggleBillPaidStatus(prev, id));
  }, []);

  const handleDeleteBill = useCallback((id: string) => {
    setTrackedBills((prev) => prev.filter((b) => b.id !== id));
  }, []);

  // Opening a provider now navigates to its DISCO page (/<id>-bill/),
  // which hosts the checker preselected to that company. A reference
  // number travels as ?ref= so the lookup starts there, exactly like
  // the old home → checker-tab flow.
  const handleOpenProvider = useCallback(
    (providerId: string, referenceNumber?: string) => {
      const query = referenceNumber
        ? `?ref=${encodeURIComponent(referenceNumber)}`
        : "";
      navigate(`/${providerId}-bill/${query}`);
    },
    [],
  );

  const handleNavigateHome = useCallback(() => {
    setActiveTab("home");
    scrollTopSmooth();
    if (normalizePath(location.path) !== "/") navigate("/");
  }, [scrollTopSmooth, location.path]);

  const handleNavigateTab = useCallback(
    (tab: ActiveTab) => {
      setActiveTab(tab);
      scrollTopSmooth();
      if (normalizePath(location.path) !== "/") navigate("/");
    },
    [scrollTopSmooth, location.path],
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
    { id: "help", label: "Help Center", mobileLabel: "Help", icon: HelpCircle },
  ];

  const isHome = route?.kind === "home" || normalizePath(location.path) === "/";
  const RouteComponent = route?.component;

  return (
    <RouteContext.Provider value={location}>
      <div className="min-h-screen flex flex-col bg-bg text-ink transition-colors">
        {/* Skip to Main Content Accessibility Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-oneui focus:text-white focus:font-semibold"
        >
          Skip to main content
        </a>

        {/* Top bar: brand mark + live chip, nav links, theme toggle */}
        <header className="no-print sticky top-0 z-40 bg-white dark:bg-surface shadow-[0_2px_12px_rgba(15,32,64,0.06)]">
          <div className="max-w-[1060px] mx-auto px-[18px] py-4 flex items-center justify-between gap-4">
            {/* Brand: MYBIILS Concept A lockup */}
            <button
              type="button"
              onClick={() => handleNavigateTab("home")}
              className="flex items-center gap-[11px] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oneui rounded-[13px]"
              aria-label="MYBIILS — home"
            >
              <LogoLockup
                subtitle
                subtitleClassName="hidden sm:block"
                iconClassName="h-8 w-8 sm:h-10 sm:w-10"
              />
            </button>

            {/* Desktop nav links */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-1"
            >
              {navItems.map((item) => {
                const active = isHome && activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigateTab(item.id)}
                    aria-current={active ? "page" : undefined}
                    className={`min-h-[36px] px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? "bg-oneui-soft text-oneui font-medium"
                        : "text-ink-2 hover:bg-surface hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label={
                  theme === "dark"
                    ? "Switch to light mode"
                    : "Switch to dark mode"
                }
                title={theme === "dark" ? "Light mode" : "Dark mode"}
                className="min-h-[36px] min-w-[36px] px-2 py-1.5 rounded-full bg-surface border border-line text-ink-2 hover:text-ink hover:border-surface-3 inline-flex items-center justify-center transition-colors shrink-0"
              >
                {theme === "dark" ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main
          id="main-content"
          className="flex-1 max-w-[1060px] w-full mx-auto px-[18px] py-6 sm:py-8 pb-28 md:pb-12"
        >
          {isHome ? (
            <>
              {activeTab === "home" && (
                <HomeView
                  onOpenProvider={handleOpenProvider}
                  onNavigateTab={handleNavigateTab}
                  trackedBills={trackedBills}
                  recentRefs={recentRefs}
                />
              )}

              {activeTab === "check" && (
                <BillCheckerView
                  trackedBills={trackedBills}
                  onNavigateHome={handleNavigateHome}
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

              {activeTab === "help" && <GuidesView />}
            </>
          ) : route && RouteComponent ? (
            <PageShell route={route}>
              <RouteComponent
                trackedBills={trackedBills}
                onNavigateHome={handleNavigateHome}
                onRecordRecentRef={handleRecordRecentRef}
              />
            </PageShell>
          ) : route ? (
            // Content-only record (no `component`): render from its own
            // `content` + `faq` data via the generic renderer.
            <PageShell route={route}>
              <GenericRoutePage route={route} />
            </PageShell>
          ) : (
            <NotFoundPage />
          )}
        </main>

        {/* Footer: independence note, 3 columns, copyright */}
        <footer className="mt-16 pt-10 pb-28 md:pb-10 border-t border-line text-sm text-ink-2 no-print bg-white dark:bg-surface">
          <div className="max-w-[1060px] mx-auto px-[18px]">
            <div className="bg-surface border border-line rounded-[20px] px-[18px] py-4 mb-10">
              <b className="text-ink">
                MyBill is an independent helper site.
              </b>{" "}
              It is not affiliated with, authorised or endorsed by any
              electricity company, PITC, NEPRA or
              any government body. All bills are issued by your electricity company
              and checked here from its official portal.
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
              {/* Brand + short paragraph */}
              <div className="space-y-3">
                <LogoLockup subtitle iconClassName="h-10 w-10" />
                <p className="leading-relaxed">
                  Check duplicate electricity bills for
                  all 11 DISCOs in Pakistan. Free, no sign-up — your real
                  bill, from the official portal, right here.
                </p>
              </div>

              {/* Contact + quick links */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-ink">
                  Contact &amp; Links
                </h3>
                <p>
                  Official bill portal:{" "}
                  <a
                    href="https://bill.pitc.com.pk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-oneui"
                  >
                    bill.pitc.com.pk
                  </a>
                </p>
                <p>
                  Electricity complaints:{" "}
                  <a href="tel:118" className="font-medium text-oneui">
                    118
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
                      className="font-medium text-ink-2 hover:text-oneui transition-colors"
                    >
                      {item.label}
                    </button>
                  ))}
                </nav>
                <nav
                  aria-label="Site pages"
                  className="flex flex-col items-start gap-1.5 pt-1"
                >
                  {[
                    { label: "About MyBill", href: "/about/" },
                    { label: "Contact", href: "/contact/" },
                    { label: "Privacy Policy", href: "/privacy-policy/" },
                    { label: "Terms of Use", href: "/terms/" },
                  ].map((link) => (
                    <a
                      key={link.href}
                      href={toHref(link.href)}
                      className="font-medium text-ink-2 hover:text-oneui transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Popular bills */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-ink">Popular Bills</h3>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_BILLS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleOpenProvider(item.id)}
                      className="min-h-[36px] px-3.5 rounded-full bg-surface border border-line text-xs font-semibold text-ink-2 hover:border-oneui hover:text-oneui transition-colors"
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
                Independent helper — not affiliated with any electricity company or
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
            const active = isHome && activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigateTab(item.id)}
                aria-current={active ? "page" : undefined}
                className={`flex flex-col items-center justify-center gap-px min-h-[44px] px-3 rounded-full text-[10.5px] font-semibold transition-colors ${
                  active ? "bg-oneui-soft text-oneui" : "text-ink-3"
                }`}
              >
                <Icon className="w-[21px] h-[21px]" />
                <span className="whitespace-nowrap">{item.mobileLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </RouteContext.Provider>
  );
}
