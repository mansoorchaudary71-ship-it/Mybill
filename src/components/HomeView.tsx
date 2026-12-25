import {
  useState,
  useEffect,
  useRef,
  lazy,
  Suspense,
  FormEvent,
  ReactNode,
} from "react";
import {
  CheckCircle2,
  Check,
  Headphones,
  ArrowRight,
  Clock,
  AlertTriangle,
  Search,
  Gauge,
  CalendarDays,
  X,
} from "lucide-react";
import {
  FETCH_PROVIDERS,
  PROVIDERS,
  ProviderInfo,
  formatPKR,
  getProviderIdentity,
  validateReferenceNumber,
} from "../utils/providers";
import {
  TrackedBill,
  loadSavedRefs,
  saveSavedRefs,
  type SavedRef,
} from "../utils/billStorage";
import { CompanyIdentityCard, ProviderLogo } from "./ProviderIdentity";
import { FAQS } from "../data/homeFaqs";
import { FaqAccordion } from "./ContentBlocks";
import { toHref, publicAsset } from "../router/router";
import { ensureWorkerPreconnect } from "../config/billApi";

interface HomeViewProps {
  onOpenProvider: (providerId: string, referenceNumber?: string) => void;
  onNavigateTab: (tab: "home" | "check" | "status") => void;
  trackedBills: TrackedBill[];
  recentRefs: Array<{
    providerId: string;
    providerName: string;
    referenceNumber: string;
  }>;
}


/** Full bill guides, restored from the original One UI design:
 * plain-language help on reading bills, understanding slabs and
 * paying less next month. */
const GUIDES: Array<{ q: string; body: ReactNode }> = [
  {
    q: "Where is my reference number?",
    body: (
      <>
        <p>
          On every electricity bill, the <b>Reference No.</b> is printed in a
          box near the top-left, usually 14 digits (for example{" "}
          <span className="font-mono-tabular">24 15123 456789 U</span> — type
          it as digits only, without spaces).
        </p>
        <p>
          <b>Lost all your bills?</b> Check a past JazzCash / Easypaisa /
          bank payment receipt — the reference number is on it. Or visit your
          local subdivision office with your CNIC and address, or call 118
          and search by the mobile number or CNIC linked to the connection.
        </p>
        <p>
          Every DISCO bill uses the same 14-digit reference number — there
          are no other formats on this site.
        </p>
      </>
    ),
  },
  {
    q: "How to read your electricity bill",
    body: (
      <ul className="list-disc pl-5 space-y-1.5">
        <li>
          <b>Units consumed</b> — current meter reading minus the previous
          reading.
        </li>
        <li>
          <b>Cost of electricity</b> — your units charged at the slab rates
          for your category.
        </li>
        <li>
          <b>FPA (Fuel Price Adjustment)</b> — a monthly per-unit charge or
          credit based on fuel costs. It is the main reason two months with
          the same units cost differently.
        </li>
        <li>
          <b>GST and other government charges</b> — 18% GST on the energy,
          fixed, adjustment and surcharge lines. The Rs 35 TV fee and the
          electricity duty were removed from most Punjab bills in July 2025.
        </li>
        <li>
          <b>Amount within / after due date</b> — paying late adds a 10%
          surcharge. The two amounts are printed side by side.
        </li>
        <li>
          <b>Arrears</b> — anything unpaid from previous months, carried into
          this bill.
        </li>
      </ul>
    ),
  },
  {
    q: "What are FCA, QTA and FPA on my bill?",
    body: (
      <>
        <p>
          <b>FPA / FCA (Fuel Price Adjustment)</b> — the difference between
          the fuel cost assumed in the tariff and the actual fuel cost in an
          earlier month. November 2026 bills carry Rs 2.3673 per unit for
          September 2026 consumption (NEPRA notification, 6 November 2026).
          It changes every month and is worked out on an earlier
          month&apos;s units, so two months with the same units can cost
          differently. Lifeline homes do not pay it.
        </p>
        <p>
          <b>QTA (Quarterly Tariff Adjustment)</b> — NEPRA revises the
          tariff every quarter for capacity payments and other fixed costs.
          September–November 2026 bills carry Rs 0.5194 per unit. It is the
          same for every DISCO.
        </p>
        <p>
          <b>FC surcharge</b> — the debt servicing surcharge that pays off
          power-sector loans: Rs 3.23 per unit for unprotected homes, Rs 0.43
          for protected homes. On top of all of these comes 18% GST, and
          income tax of 7.5% only when the bill reaches Rs 25,000 and the
          consumer is not a filer.
        </p>
      </>
    ),
  },
  {
    q: "Protected vs unprotected — the 200-unit rule",
    body: (
      <>
        <p>
          If your home used <b>200 units or less in each of the last 6
          months</b>, you are a <b>protected</b> consumer and pay much lower
          rates: Rs 10.54/unit for the first 100 units and Rs 13.01/unit up
          to 200 (NEPRA tariff, February 2026).
        </p>
        <p>
          Cross 200 units even once and you become <b>unprotected</b> for the
          next 6 months — and unprotected bills charge <i>every</i> unit at
          the higher slab rate your total falls into. That is why a 201-unit
          bill can cost nearly double a 199-unit bill. Use the meter tracker
          above to stay on the right side of the line.
        </p>
      </>
    ),
  },
  {
    q: "7 ways to lower next month's bill",
    body: (
      <ul className="list-disc pl-5 space-y-1.5">
        <li>
          Set the AC to 26–27°C — each degree lower adds roughly 4–6% to its
          consumption.
        </li>
        <li>
          Shift ironing, washing and water pumping outside peak hours.
        </li>
        <li>
          Replace remaining old bulbs with LEDs and use fans with the AC to
          feel cooler at a higher setting.
        </li>
        <li>
          Check for a faulty meter or a neighbour&apos;s illegal connection if
          your units jump suddenly — complain on 118.
        </li>
        <li>
          Defrost the fridge and clean AC filters monthly; dirty filters make
          compressors run longer.
        </li>
        <li>
          Track your meter weekly with the tracker above — most savings come
          from catching one bad week.
        </li>
        <li>
          Stay under 200 units if you are close: protected status is worth
          thousands of rupees a month.
        </li>
      </ul>
    ),
  },
  {
    q: "Bill too high or reading wrong? What to do",
    body: (
      <>
        <p>
          First, photograph your meter and compare the reading with the bill
          — a wrong reading is the most common cause. Then register a
          complaint: call <b>118</b> or SMS <b>8118</b> and save the
          complaint number. Billing complaints are normally resolved within
          about 3 days; if yours is not, escalate through the PITC online
          complaint system (CCMS) and then to NEPRA with your complaint
          number.
        </p>
        <p>
          Never pay anyone personally by Easypaisa or JazzCash for a bill
          correction, meter or connection — that is always a scam. Official
          payments only go through banks, apps and counters.
        </p>
      </>
    ),
  },
];

/** Merged FAQ + guides list for the single FAQs section: the 4 FAQs first (in
 * their existing order), then the 6 guides (in their existing order). FAQ
 * answers stay verbatim; guide bodies are unchanged. */
const FAQ_ITEMS: Array<{ q: string; body: ReactNode }> = [
  ...FAQS.map((item) => ({
    q: item.q,
    body: <p>{item.a}</p>,
  })),
  ...GUIDES,
];

/** Centred section heading: pill eyebrow, H2 with a teal accent word,
 * short intro. */
function SectionHead({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
}) {
  return (
    <div className="space-y-3 text-center max-w-2xl mx-auto">
      <p className="banner-eyebrow inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.14em]">
        {eyebrow}
      </p>
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
        {title}
      </h2>
      {intro && <p className="text-[15px] text-ink-2 leading-relaxed">{intro}</p>}
    </div>
  );
}

// Checker copy follows the reference design's per-company spec: the input
// label, the "(N digits)" suffix and the hint change with the selected
// company. The home lookup bar is the in-site fetch entry, so it lists
// only the 11 DISCOs — every one of them takes a 14-digit reference
// number. Handoff providers are reached from the provider grid below,
// where their own page validates the ID and opens the official portal.
function lookupSpec(provider: ProviderInfo): {
  label: string;
  len: number;
  hint: ReactNode;
} {
  const single =
    provider.expectedDigits.length === 1 ? provider.expectedDigits[0] : 0;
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
  return {
    label: 'Consumer / account number',
    len: 0,
    hint: <>The consumer or account number printed on your bill.</>,
  };
}

/** "Saved Reference Numbers" — quick-save bar on the home page.
 * Two sources, one row of 1-click chips:
 *  - tracked bills (App-owned, localStorage key
 *    billcheck_pk_tracked_bills_v1) — shown with their nickname as the
 *    label, read-only here;
 *  - manually saved numbers (shared key mybill_saved_refs_v1, see
 *    billStorage.ts) — a provider, a validated ID and a custom label
 *    (Home / Shop / Office).
 * Saving here never touches the tracker: it only adds a chip that
 * opens the company page with the number, like a bookmark. */

const REF_LABELS = ["Home", "Shop", "Office"] as const;

function SavedRefsBar({
  trackedBills,
  onOpenProvider,
}: {
  trackedBills: TrackedBill[];
  onOpenProvider: (providerId: string, referenceNumber?: string) => void;
}) {
  const [savedRefs, setSavedRefs] = useState<SavedRef[]>(() => loadSavedRefs());
  const [providerId, setProviderId] = useState<string>("lesco");
  const [ref, setRef] = useState("");
  const [label, setLabel] = useState<string>("Home");
  const [error, setError] = useState<string | null>(null);

  const provider = PROVIDERS.find((p) => p.id === providerId) || PROVIDERS[0];

  const persist = (next: SavedRef[]) => {
    setSavedRefs(next);
    saveSavedRefs(next);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateReferenceNumber(provider, ref);
    if (!validation.valid) {
      setError(validation.error || "Please check the reference number format.");
      return;
    }
    const cleaned = validation.cleaned;
    if (
      savedRefs.some(
        (r) => r.providerId === provider.id && r.referenceNumber === cleaned,
      ) ||
      trackedBills.some(
        (b) => b.providerId === provider.id && b.referenceNumber === cleaned,
      )
    ) {
      setError("That number is already saved.");
      return;
    }
    setError(null);
    persist([
      { providerId: provider.id, referenceNumber: cleaned, label },
      ...savedRefs,
    ]);
    setRef("");
  };

  const removeSaved = (target: SavedRef) => {
    persist(
      savedRefs.filter(
        (r) =>
          !(
            r.providerId === target.providerId &&
            r.referenceNumber === target.referenceNumber
          ),
      ),
    );
  };

  // Tracked bills first (nickname as label), then manually saved refs.
  const chips: Array<SavedRef & { tracked: boolean }> = [
    ...trackedBills.map((b) => ({
      providerId: b.providerId,
      referenceNumber: b.referenceNumber,
      label: b.nickname || b.providerName,
      tracked: true,
    })),
    ...savedRefs.map((r) => ({ ...r, tracked: false })),
  ];

  return (
    <section
      aria-label="Saved reference numbers"
      className="bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-5 sm:p-6 space-y-4"
    >
      <div>
        <h2 className="text-lg font-semibold tracking-[-0.01em] text-ink">
          Saved Reference Numbers
        </h2>
        <p className="text-xs sm:text-sm text-ink-2 mt-0.5">
          Save a number once with a label — Home, Shop or Office — and check
          it with one tap next month. Saved only in this browser.
        </p>
      </div>
      <form onSubmit={handleSave} noValidate className="flex flex-col sm:flex-row gap-2.5">
        <label className="sr-only" htmlFor="saved-ref-provider">
          Company
        </label>
        <select
          id="saved-ref-provider"
          value={providerId}
          onChange={(e) => setProviderId(e.target.value)}
          className="min-h-[48px] px-3 rounded-2xl bg-surface-2 border border-line text-sm font-medium text-ink focus:outline-none focus:border-oneui"
        >
          {PROVIDERS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
        <label className="sr-only" htmlFor="saved-ref-number">
          Reference number (14 digits)
        </label>
        {/* Saved-ref number — same search-bar pill as the home checker. */}
        <div className="search-bar flex min-w-0 flex-1 items-center rounded-full px-4">
          <input
            id="saved-ref-number"
            type="text"
            inputMode="numeric"
            value={ref}
            onChange={(e) => {
              setRef(e.target.value);
              setError(null);
            }}
            placeholder="1234567890"
            className="min-w-0 flex-1 bg-transparent min-h-[44px] text-[15px] font-semibold font-mono-tabular text-ink placeholder:text-ink-3 placeholder:font-medium focus:outline-none"
          />
        </div>
        <label className="sr-only" htmlFor="saved-ref-label">
          Label
        </label>
        <select
          id="saved-ref-label"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          className="min-h-[48px] px-3 rounded-2xl bg-surface-2 border border-line text-sm font-medium text-ink focus:outline-none focus:border-oneui"
        >
          {REF_LABELS.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="btn-gradient min-h-[42px] px-5 rounded-full text-sm font-medium self-center inline-flex items-center justify-center gap-2 whitespace-nowrap"
        >
          Save number
        </button>
      </form>
      {error && (
        <p
          role="alert"
          className="flex items-center gap-2 bg-oneui-red-soft text-oneui-red-text font-semibold text-sm px-4 py-2 rounded-[14px]"
        >
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </p>
      )}
      {chips.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {chips.map((chip) => {
            const p = PROVIDERS.find((x) => x.id === chip.providerId);
            return (
              <span
                key={`${chip.providerId}-${chip.referenceNumber}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 pl-3 pr-1.5 py-1.5 text-xs"
              >
                <button
                  type="button"
                  onClick={() =>
                    onOpenProvider(chip.providerId, chip.referenceNumber)
                  }
                  className="inline-flex items-center gap-1.5 font-medium text-ink hover:text-oneui-text"
                  aria-label={`Check ${chip.label} bill, ${p?.name ?? chip.providerId} ${chip.referenceNumber}`}
                >
                  <span className="text-oneui-text font-semibold">{chip.label}</span>
                  <span className="text-ink-2">{p?.name ?? chip.providerId}</span>
                  <span className="font-mono-tabular font-semibold">
                    {chip.referenceNumber}
                  </span>
                </button>
                {!chip.tracked && (
                  <button
                    type="button"
                    onClick={() => removeSaved(chip)}
                    aria-label={`Remove saved number ${chip.label}`}
                    className="w-6 h-6 inline-flex items-center justify-center rounded-full text-ink-3 hover:text-oneui-red-text hover:bg-oneui-red-soft text-sm leading-none"
                  >
                    ×
                  </button>
                )}
              </span>
            );
          })}
        </div>
      ) : (
        <p className="text-xs text-ink-3">
          No numbers saved yet — save your home, shop or office number above
          and it will appear here for one-tap checks.
        </p>
      )}
    </section>
  );
}

export function HomeView({
  onOpenProvider,
  onNavigateTab,
  trackedBills,
  recentRefs,
}: HomeViewProps) {
  // Provider grid (user 2026-12-16): electricity only — the 11 DISCOs
  // + K-Electric. WASA/province/other utility cards removed from this
  // grid; their pages and the portal section below are untouched.
  const categoryProviders: ProviderInfo[] = PROVIDERS.filter(
    (p) => p.category === "electricity",
  );

  const providerById = (id: string) => PROVIDERS.find((p) => p.id === id);

  // Saved bills from before the site became electricity-only may name a
  // company that no longer exists — never render those cards.
  const visibleTrackedBills = trackedBills.filter((b) =>
    providerById(b.providerId),
  );

  // Home bill lookup: type a reference number, land on the company page with it.
  const [lookupProviderId, setLookupProviderId] = useState<string>("iesco");
  const [lookupRef, setLookupRef] = useState<string>("");
  const [lookupError, setLookupError] = useState<string | null>(null);
  const lookupProvider =
    FETCH_PROVIDERS.find((p) => p.id === lookupProviderId) || FETCH_PROVIDERS[0];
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
    // Land on the company page with the reference number; the checker there
    // fetches the real bill in-site (the official portal's security code is
    // typed once on our page). No other website opens.
    onOpenProvider(lookupProvider.id, validation.cleaned);
  };

  const lookupInputRef = useRef<HTMLInputElement>(null);
  const handleClearLookupRef = () => {
    setLookupRef("");
    setLookupError(null);
    lookupInputRef.current?.focus();
  };

  return (
    <div className="space-y-20 sm:space-y-24">
      {/* 1. Hero — premium rebuild (user 2026-12-15): 3-second clarity,
          benefit H1, concise sub, ONE high-contrast primary CTA
          (Check bill), subordinate secondary link, honest trust strip
          (11 DISCOs / 5 portals / free / no sign-up — no ratings or
          user counts), interactive checker + CSS-only 3D bill-stack
          diagram (concept 1, mybill-hero-premium-v2). No images and
          fixed-height visual = zero CLS. Search logic unchanged:
          company select + reference input + handleLookupSubmit. */}
      <section id="bill-checker" className="hero-premium relative scroll-mt-20 overflow-hidden rounded-[32px] border border-line">
        <div className="relative grid items-center gap-8 p-5 sm:p-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-4 lg:p-12">
          <div className="min-w-0">
            <h1 className="text-[32px] font-extrabold leading-[1.06] tracking-[-0.025em] text-ink sm:text-5xl">
              Check your duplicate electricity bill{" "}
              <span className="text-[#0e6b34] dark:text-[#4ade80]">in seconds.</span>
            </h1>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-ink-2 sm:text-[17px]">
              Pick your company, type the 14-digit reference number, and
              your real bill opens here — amount, due date, print &amp; PDF.
            </p>
            <p
              className="urdu urdu-headline mt-1 text-lg sm:mt-2 sm:text-xl font-semibold leading-[1.9] text-ink-2 sm:text-2xl"
              dir="rtl"
              lang="ur"
            >
              اپنا بجلی کا بل گھر بیٹھے چیک کریں
            </p>

            <form onSubmit={handleLookupSubmit} className="mt-5 sm:mt-6">
              <div className="hero-search flex flex-col gap-2 rounded-[26px] bg-white p-2 shadow-[0_18px_40px_rgba(13,12,34,0.14)] ring-1 ring-black/5 dark:bg-surface-2 dark:ring-white/10 sm:flex-row sm:items-center sm:rounded-full">
                <label className="sr-only" htmlFor="home-company-select">
                  Electricity company
                </label>
                <select
                  id="home-company-select"
                  value={lookupProviderId}
                  onChange={(e) => {
                    setLookupProviderId(e.target.value);
                    setLookupError(null);
                  }}
                  className="hero-company-select min-h-[48px] shrink-0 cursor-pointer rounded-full bg-[#f3f4f2] py-3 pl-4 pr-9 text-[15px] font-bold text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-[#15803d]/50 dark:bg-white/10"
                >
                  {FETCH_PROVIDERS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
                <div className="flex min-w-0 flex-1 items-center gap-1 pl-2 sm:pl-1">
                  <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    ref={lookupInputRef}
                    value={lookupRef}
                    onFocus={ensureWorkerPreconnect}
                    onChange={(e) => {
                      setLookupRef(e.target.value);
                      setLookupError(null);
                    }}
                    placeholder="Reference number"
                    aria-label={spec.label}
                    className="min-w-0 flex-1 bg-transparent py-3 text-lg font-semibold font-mono-tabular text-ink placeholder:text-[15px] placeholder:font-normal placeholder:tracking-normal placeholder:text-ink-3 focus:outline-none"
                  />
                  {lookupRef.length > 0 && (
                    <button
                      type="button"
                      onClick={handleClearLookupRef}
                      aria-label="Clear reference number"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e7f6ec] text-[#166534] transition-colors hover:bg-[#d3efdd] dark:bg-white/10 dark:text-[#4ade80]"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  className="hero-cta min-h-[52px] w-full shrink-0 rounded-full px-8 text-base font-extrabold text-white inline-flex items-center justify-center gap-2 transition-transform active:scale-[0.97] sm:w-auto"
                >
                  <span>Check bill</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              {lookupError ? (
                <p
                  role="alert"
                  className="mt-3 flex items-center gap-2 rounded-[14px] bg-oneui-red-soft px-4 py-2 text-sm font-semibold text-oneui-red-text"
                >
                  <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{lookupError}</span>
                </p>
              ) : (
                <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-ink-3">
                  <span>{spec.hint}</span>
                  <a
                    href="#providers"
                    className="font-semibold text-[#0e6b34] underline decoration-[#0e6b34]/30 underline-offset-4 hover:decoration-[#0e6b34] dark:text-[#4ade80]"
                  >
                    Browse all providers
                  </a>
                </p>
              )}
            </form>

            {/* Trust strip — honest, verifiable facts only. */}
            <ul className="mt-7 flex flex-wrap gap-x-7 gap-y-3 border-t border-line pt-5" aria-label="Why MyBillPak">
              {[
                ["11", "DISCOs checked direct"],
                ["K-Electric", "Official portal handoff"],
                ["100%", "Free, no sign-up"],
              ].map(([big, small]) => (
                <li key={small} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#15803d] dark:text-[#4ade80]" aria-hidden="true" />
                  <span className="leading-tight">
                    <b className="block text-[17px] font-extrabold tracking-tight text-ink">{big}</b>
                    <span className="block text-[11.5px] font-semibold text-ink-3">{small}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Purposeful visual: CSS-only 3D bill stack + usage diagram.
              Decorative (aria-hidden); amounts are a labelled sample.
              Fixed height reserves space — zero layout shift. */}
          <div aria-hidden="true" className="hero3d-scene">
            <div className="hero3d-ring" />
            <div className="hero3d-floor" />
            <div className="hero3d-stack">
              <div className="hero3d-bill hero3d-back">
                <p className="hero3d-prov">LESCO · Electricity</p>
                <p className="hero3d-amt">Rs 3,240</p>
                <p className="hero3d-due">Due 28 Dec</p>
              </div>
              <div className="hero3d-bill hero3d-mid">
                <p className="hero3d-prov">IESCO · Electricity</p>
                <p className="hero3d-amt">Rs 1,180</p>
                <p className="hero3d-due">Due 02 Jan</p>
              </div>
              <div className="hero3d-bill hero3d-front">
                <p className="hero3d-prov">
                  {lookupProvider.name} · Electricity
                  <span className="hero3d-sample">Sample</span>
                </p>
                <p className="hero3d-amt">Rs 8,450</p>
                <p className="hero3d-due">Units used · last 8 months</p>
                <div className="hero3d-bars">
                  {[38, 52, 46, 64, 58, 76, 92, 70].map((h, i) => (
                    <i
                      key={i}
                      className={i === 6 ? "hero3d-bar-gold" : undefined}
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
                <span className="hero3d-stamp">PAID</span>
              </div>
            </div>
            <div className="hero3d-chip hero3d-chip-a">
              <small>See</small>
              <b>Amount + due date</b>
            </div>
            <div className="hero3d-chip hero3d-chip-b">
              <small>Then</small>
              <b>Print &amp; PDF</b>
            </div>
          </div>
        </div>
      </section>

      {/* Saved reference numbers — label a number once, one-tap lookup after */}
      <SavedRefsBar trackedBills={visibleTrackedBills} onOpenProvider={onOpenProvider} />

      {/* 2. Electricity providers — DISCOs + K-Electric only */}
      <section id="providers" aria-label="Electricity providers" className="scroll-mt-20">
        <div className="flex items-baseline justify-between gap-3 mx-1 mb-[14px]">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.01em] text-ink">
              Electricity providers
            </h2>
            <p className="text-[13.5px] font-normal text-ink-3 mt-0.5">
              Tap a provider to check its bill
            </p>
          </div>
          <span className="text-[13px] font-medium text-ink-3 whitespace-nowrap">
            {categoryProviders.length} providers
          </span>
        </div>


        {/* H1 landmark strips (user 2026-12-16): 1 per row mobile,
            2 tablet, 3 desktop */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {categoryProviders.map((provider) => (
            <CompanyIdentityCard
              key={provider.id}
              provider={provider}
              onOpen={onOpenProvider}
            />
          ))}
        </div>

      </section>


      {visibleTrackedBills.length > 0 && (
        <section
          aria-label="Auto-saved bill references"
          className="bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-5 sm:p-6 space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold tracking-[-0.01em]">
                Auto-Saved References
              </h2>
              <p className="text-xs sm:text-sm text-ink-2">
                One-tap duplicate bill check for your saved electricity
                accounts
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab("status")}
              className="min-h-[36px] px-3.5 rounded-full bg-oneui-soft text-oneui-text text-xs font-medium inline-flex items-center gap-1.5 self-start sm:self-auto whitespace-nowrap shrink-0"
            >
              <span>Manage All ({visibleTrackedBills.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {visibleTrackedBills.slice(0, 4).map((bill) => (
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
                    <span className="text-xs font-medium text-oneui-text truncate">
                      {bill.providerName}
                    </span>
                  </span>
                  <span className="text-xs font-mono-tabular font-semibold text-ink shrink-0">
                    {formatPKR(bill.amount)}
                  </span>
                </div>
                <div className="text-sm font-medium truncate text-ink">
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


      {/* 11. FAQs — same component and look as the DISCO pages' FAQ
          section (shared FaqAccordion). Content is the home's own 10
          items, unchanged and in their existing order. */}
      <section aria-label="Frequently asked questions" className="space-y-4">
        <h2 className="text-2xl font-semibold tracking-[-0.01em] text-ink">
          Frequently asked questions
        </h2>
        <FaqAccordion
          items={FAQ_ITEMS.map((item) => ({ q: item.q, a: item.body }))}
        />
      </section>
    </div>
  );
}
