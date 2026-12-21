import { useState, useEffect, useCallback, lazy, Suspense } from "react";
import {
  INITIAL_TRACKED_BILLS,
  TrackedBill,
  upsertTrackedBill,
} from "./utils/billStorage";
import { PROVIDERS, getProviderById } from "./utils/providers";
import { HomeView } from "./components/HomeView";
import { BillCheckerView } from "./components/BillCheckerView";
// Tab-only panels, lazy-loaded to keep the main entry chunk small:
// neither renders during the prerender (the home page prerenders with
// the "home" tab active) nor on any route's initial render — they only
// mount when the visitor opens the Saved Bills / Help tab, so the chunk
// loads on demand behind a Suspense fallback. BillCheckerView stays
// static: the 11 DISCO pages render it in their initial tree.
const TrackedBillsView = lazy(() =>
  import("./components/TrackedBillsView").then((m) => ({
    default: m.TrackedBillsView,
  })),
);
const GuidesView = lazy(() =>
  import("./components/GuidesView").then((m) => ({ default: m.GuidesView })),
);
import { SiteHeader } from "./components/Header";
import { SiteFooter } from "./components/Footer";
import { CookieConsent, COOKIE_CONSENT_KEY } from "./components/CookieConsent";
import { PageShell } from "./components/PageShell";
import { GenericRoutePage } from "./components/GenericRoutePage";
import { ContentBlocks } from "./components/ContentBlocks";
import { NotFoundPage } from "./components/NotFoundPage";
import {
  getCurrentLocation,
  navigate,
  splitLocation,
  isRouterLink,
  normalizePath,
  RouteContext,
  ROUTE_CHANGE_EVENT,
} from "./router/router";
import {
  getRoute,
  isHubPath,
  ensureHubRoutes,
  ensureRouteGroup,
} from "./router/routes";
import { useSeo } from "./router/useSeo";

type ActiveTab = "home" | "check" | "status" | "help";

const STORAGE_BILLS_KEY = "billcheck_pk_tracked_bills_v1";
// Same storage key as the old display settings, so a visitor who already
// picked dark or light keeps that choice.
const STORAGE_THEME_KEY = "billcheck_pk_a11y_v1";

type ThemeMode = "light" | "dark";

/**
 * Sticky mobile CTA — phones only, and only once the visitor has
 * scrolled well past the checker/hero (720px), so it never competes
 * with the clear above-the-fold CTA. Not shown on legal/contact/help
 * pages where a bill-check prompt would be out of place, and held
 * back while the cookie-consent card is still undecided so the two
 * bottom bars never overlap.
 */
const STICKY_CTA_HIDDEN_PATHS = new Set([
  "/about",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/disclaimer",
  "/cookie-policy",
  "/methodology",
  "/help-center",
]);

function MobileStickyCta({ path }: { path: string }) {
  const [visible, setVisible] = useState(false);
  const eligible = !STICKY_CTA_HIDDEN_PATHS.has(normalizePath(path));

  useEffect(() => {
    if (!eligible) {
      setVisible(false);
      return;
    }
    const update = () => {
      let consentDecided = true;
      try {
        const saved = localStorage.getItem(COOKIE_CONSENT_KEY);
        consentDecided = saved === "accepted" || saved === "declined";
      } catch {
        consentDecided = false;
      }
      setVisible(consentDecided && window.scrollY > 720);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [eligible, path]);

  if (!eligible || !visible) return null;

  return (
    <div className="no-print fixed inset-x-0 bottom-0 z-40 px-4 pb-[calc(12px+env(safe-area-inset-bottom))] pt-2 md:hidden">
      <a
        href="/"
        aria-label="Check your bill — go to the bill checker"
        className="flex min-h-[52px] items-center justify-center rounded-full bg-[#166534] px-6 text-[15px] font-semibold text-white shadow-[0_12px_28px_-10px_rgba(11,61,30,0.55)] transition-colors hover:bg-[#14532d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166534]"
      >
        Check your bill — free
      </a>
    </div>
  );
}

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

  // Lazy routes load on demand: hub portals/institutions (per-portal
  // chunks) and the guides/info/pillars/pages/tools/groups (per-group
  // chunks, route-splitting 2026-12-11) keep their data out of the main
  // bundle. When the visitor lands on (or navigates to) a path with no
  // record yet, fetch its chunk, register the records, and re-render.
  // Direct loads are preloaded before hydration in main.tsx, so the
  // loading branch normally only flashes on client-side navigation.
  // An unknown path is only declared a 404 after its load attempt has
  // resolved (ensureRouteGroup loads every group for unmapped paths),
  // so a real page can never false-404 while its chunk is in flight.
  const [, setLazyTick] = useState(0);
  const [resolvedPaths, setResolvedPaths] = useState<ReadonlySet<string>>(
    () => new Set(),
  );
  useEffect(() => {
    if (route) return;
    const path = normalizePath(location.path);
    if (resolvedPaths.has(path)) return;
    let alive = true;
    const load = isHubPath(path)
      ? ensureHubRoutes(path)
      : ensureRouteGroup(path);
    load
      .then(() => {
        if (!alive) return;
        setResolvedPaths((prev) => new Set(prev).add(path));
        setLazyTick((t) => t + 1);
      })
      .catch(() => {
        // Keep the loading state; the chunk-reload handler covers
        // stale chunks after a deploy.
      });
    return () => {
      alive = false;
    };
  }, [location.path, route, resolvedPaths]);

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

  const handleDeleteBill = useCallback((id: string) => {
    setTrackedBills((prev) => prev.filter((b) => b.id !== id));
  }, []);

  // Opening a provider navigates to its company page (the registry
  // `route` — never `/${id}-bill/`: four ids do not match their slugs,
  // e.g. ke → /k-electric-bill/). A reference number travels as ?ref=
  // so the lookup starts there, exactly like the old home → checker-tab
  // flow.
  const handleOpenProvider = useCallback(
    (providerId: string, referenceNumber?: string) => {
      const query = referenceNumber
        ? `?ref=${encodeURIComponent(referenceNumber)}`
        : "";
      const route = getProviderById(providerId)?.route ?? `/${providerId}-bill/`;
      navigate(`${route}${query}`);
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


  const isHome = route?.kind === "home" || normalizePath(location.path) === "/";
  const RouteComponent = route?.component;

  return (
    <RouteContext.Provider value={location}>
      <div className="min-h-screen flex flex-col bg-bg text-ink transition-colors">
        {/* Skip to Main Content Accessibility Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#166534] focus:text-white focus:font-semibold"
        >
          Skip to main content
        </a>

        <SiteHeader
          trackedBills={trackedBills}
          onNavigateTab={handleNavigateTab}
          onOpenProvider={handleOpenProvider}
          theme={theme}
          onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")}
        />

        {/* Main Content Area */}
        <main
          id="main-content"
          className="flex-1 max-w-[1060px] w-full mx-auto px-[18px] py-6 sm:py-8 md:pb-12 scroll-mt-20"
        >
          {isHome ? (
            <>
              {activeTab === "home" && (
                <>
                  <HomeView
                    onOpenProvider={handleOpenProvider}
                    onNavigateTab={handleNavigateTab}
                    trackedBills={trackedBills}
                    recentRefs={recentRefs}
                  />
                  {/* Home record content (src/data/routes/home.ts) —
                      staged in the route record but previously never
                      rendered. HomeView does not render it. */}
                  {route?.content && route.content.length > 0 && (
                    <div className="mt-8">
                      <ContentBlocks blocks={route.content} />
                    </div>
                  )}
                </>
              )}

              {activeTab === "check" && (
                <BillCheckerView
                  trackedBills={trackedBills}
                  onNavigateHome={handleNavigateHome}
                  onRecordRecentRef={handleRecordRecentRef}
                />
              )}

              {activeTab === "status" && (
                <Suspense
                  fallback={
                    <p className="text-sm text-ink-2 py-8 text-center">
                      Loading saved bills…
                    </p>
                  }
                >
                  <TrackedBillsView
                    bills={trackedBills}
                    onDeleteBill={handleDeleteBill}
                    onAddBill={handleSaveBill}
                    onOpenInChecker={(provId, refNo) =>
                      handleOpenProvider(provId, refNo)
                    }
                  />
                </Suspense>
              )}

              {activeTab === "help" && (
                <Suspense
                  fallback={
                    <p className="text-sm text-ink-2 py-8 text-center">
                      Loading help center…
                    </p>
                  }
                >
                  <GuidesView />
                </Suspense>
              )}
            </>
          ) : route && RouteComponent ? (
            <PageShell route={route}>
              <RouteComponent
                trackedBills={trackedBills}
                onNavigateHome={handleNavigateHome}
                onRecordRecentRef={handleRecordRecentRef}
              />
              {/* Record content for the pages whose components do not
                  render it themselves: the 4 tool pages (kind "tool")
                  and /help-center/ (HelpCenter renders its table +
                  FAQs only). Every other kind — disco, info, hub,
                  guide, pillar, PageView pages — already renders
                  route.content in its component, so it is NOT
                  rendered again here. The content arrives with the
                  route's own lazy chunk, so route-splitting is
                  unchanged. */}
              {(route.kind === "tool" ||
                normalizePath(route.path) === "/help-center") &&
                route.content &&
                route.content.length > 0 && (
                  <div className="mt-8">
                    <ContentBlocks blocks={route.content} />
                  </div>
                )}
            </PageShell>
          ) : route ? (
            // Content-only record (no `component`): render from its own
            // `content` + `faq` data via the generic renderer.
            <PageShell route={route}>
              <GenericRoutePage route={route} />
            </PageShell>
          ) : !resolvedPaths.has(normalizePath(location.path)) ? (
            // Path whose lazy chunk (hub portal or route group) is
            // still loading, or not yet checked — not a 404 until the
            // load attempt above resolves without a record.
            <p className="text-sm text-ink-2 py-8 text-center" role="status">
              {isHubPath(location.path)
                ? "Loading government portal…"
                : "Loading page…"}
            </p>
          ) : (
            <NotFoundPage />
          )}
        </main>

        <SiteFooter onNavigateTab={handleNavigateTab} />
        {/* Spacer so the sticky mobile CTA never covers footer links. */}
        <div aria-hidden="true" className="h-20 md:hidden" />
        <MobileStickyCta path={location.path} />
        <CookieConsent />
      </div>
    </RouteContext.Provider>
  );
}
