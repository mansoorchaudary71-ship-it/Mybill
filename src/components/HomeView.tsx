import { useState, useEffect, FormEvent, ReactNode } from "react";
import {
  BookmarkCheck,
  CheckCircle2,
  Headphones,
  Calculator,
  HelpCircle,
  ArrowRight,
  Clock,
  AlertTriangle,
  Search,
  Plus,
  Sun,
  Moon,
  Gauge,
} from "lucide-react";
import {
  PROVIDERS,
  CATEGORY_LABELS,
  ProviderCategory,
  ProviderInfo,
  formatPKR,
  validateReferenceNumber,
} from "../utils/providers";
import { calculateElectricityEstimate } from "../utils/calculator";
import { TrackedBill } from "../utils/billStorage";
import { CompanyIdentityCard, ProviderLogo } from "./ProviderIdentity";
import { FAQS } from "./GuidesView";

interface HomeViewProps {
  selectedCategory: ProviderCategory;
  onSelectCategory: (cat: ProviderCategory) => void;
  onOpenProvider: (providerId: string, referenceNumber?: string) => void;
  onNavigateTab: (tab: "home" | "check" | "status" | "help") => void;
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

/** Hero carousel slides: gradient backgrounds + MyBill's own copy. */
const HERO_SLIDES: Array<{
  title: string;
  accent: string;
  text: string;
  gradient: string;
}> = [
  {
    title: "Check any bill.",
    accent: "One tap, no queue.",
    text: "Duplicate electricity, gas, water and internet bills for all 28 companies in Pakistan — free, no sign-up.",
    gradient: "linear-gradient(90deg,#7AC142,#00A99D,#0096D6)",
  },
  {
    title: "28 companies.",
    accent: "One place.",
    text: "IESCO, LESCO, MEPCO, SNGPL, K-Electric and more — every bill behind one familiar screen.",
    gradient: "linear-gradient(90deg,#00A99D,#0096D6,#1B2A6B)",
  },
  {
    title: "Your real bill.",
    accent: "Right here, free.",
    text: "Amount, due date and payment status from the official portal — plus a printable duplicate copy.",
    gradient: "linear-gradient(90deg,#2FB457,#7AC142,#00A99D)",
  },
];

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
          K-Electric uses an 11-digit <b>Account Number</b> instead, and gas
          bills use an 11-digit <b>Consumer Number</b>.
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
          <b>GST, electricity duty, TV fee</b> — government charges added on
          top: 18% GST, 1.5% duty and Rs 35 TV licence fee.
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

/** Centred section heading: small green eyebrow, H2 with a green accent word, short intro. */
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
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-oneui">
        {eyebrow}
      </p>
      <h2 className="text-2xl sm:text-[32px] leading-tight font-bold tracking-[-0.02em] text-ink">
        {title}
      </h2>
      {intro && <p className="text-[15px] text-ink-2 leading-relaxed">{intro}</p>}
    </div>
  );
}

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

const TRACKER_STORAGE_KEY = "mybill_meter_tracker_v1";

interface TrackerResult {
  used: number;
  dailyAvg: number;
  forecastUnits: number;
  estimatedBill: number;
  protectedPace: boolean;
  overTarget: boolean;
  dailyBudget: number | null;
  remainingDays: number;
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
    // Land on the company page with the reference number; the checker there
    // fetches the real bill in-site (the official portal's security code is
    // typed once on our page). No other website opens.
    onOpenProvider(lookupProvider.id, validation.cleaned);
  };

  // Hero carousel: auto-rotates every 5.5 s (paused for reduced motion).
  const [heroIndex, setHeroIndex] = useState(0);
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(
      () => setHeroIndex((i) => (i + 1) % HERO_SLIDES.length),
      5500,
    );
    return () => window.clearInterval(timer);
  }, []);

  // Home FAQ accordion (content shared with the Help Center).
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [openGuide, setOpenGuide] = useState<number | null>(0);

  // Meter Reading Tracker: readings stay in this browser only.
  const [startReading, setStartReading] = useState<string>(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(TRACKER_STORAGE_KEY) || "null",
      );
      return saved?.startReading ?? "";
    } catch {
      return "";
    }
  });
  const [todayReading, setTodayReading] = useState<string>(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(TRACKER_STORAGE_KEY) || "null",
      );
      return saved?.todayReading ?? "";
    } catch {
      return "";
    }
  });
  const [daysElapsed, setDaysElapsed] = useState<string>(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(TRACKER_STORAGE_KEY) || "null",
      );
      return saved?.daysElapsed ?? "";
    } catch {
      return "";
    }
  });
  const [targetUnits, setTargetUnits] = useState<number>(300);
  const [trackerError, setTrackerError] = useState<string | null>(null);
  const [trackerResult, setTrackerResult] = useState<TrackerResult | null>(
    null,
  );

  const handleTrackerSubmit = (e: FormEvent) => {
    e.preventDefault();
    const start = Number(startReading);
    const today = Number(todayReading);
    const days = Number(daysElapsed);
    if (!Number.isFinite(start) || !Number.isFinite(today) || start < 0 || today < 0) {
      setTrackerError("Please enter both meter readings.");
      setTrackerResult(null);
      return;
    }
    if (today <= start) {
      setTrackerError("Today's reading must be higher than the start reading.");
      setTrackerResult(null);
      return;
    }
    if (!Number.isFinite(days) || days < 1 || days > 31) {
      setTrackerError("Please enter the days since the start reading (1–31).");
      setTrackerResult(null);
      return;
    }
    const used = today - start;
    const dailyAvg = used / days;
    const remainingDays = Math.max(0, 30 - days);
    const forecastUnits = dailyAvg * 30;
    const protectedPace = forecastUnits <= 200;
    const estimate = calculateElectricityEstimate({
      units: Math.round(forecastUnits),
      isProtected: protectedPace,
      isThreePhase: false,
      fpaRatePerUnit: 2.15,
    });
    const overTarget = forecastUnits > targetUnits;
    const dailyBudget = overTarget
      ? Math.max(0, (targetUnits - used) / Math.max(1, remainingDays))
      : null;
    setTrackerError(null);
    setTrackerResult({
      used,
      dailyAvg,
      forecastUnits,
      estimatedBill: estimate.totalEstimatedBill,
      protectedPace,
      overTarget,
      dailyBudget,
      remainingDays,
    });
    try {
      localStorage.setItem(
        TRACKER_STORAGE_KEY,
        JSON.stringify({ startReading, todayReading, daysElapsed }),
      );
    } catch {
      // Ignore storage errors
    }
  };

  const handleTrackerReset = () => {
    setStartReading("");
    setTodayReading("");
    setDaysElapsed("");
    setTrackerError(null);
    setTrackerResult(null);
    try {
      localStorage.removeItem(TRACKER_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  // Peak hours: live Pakistan time (Asia/Karachi), checked every 30 s.
  const [pkNow, setPkNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setPkNow(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);
  const pkParts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Karachi",
    hour: "numeric",
    minute: "2-digit",
    hour12: false,
    month: "numeric",
  }).formatToParts(pkNow);
  const pkHour = Number(pkParts.find((p) => p.type === "hour")?.value ?? 0);
  const pkMonth = Number(pkParts.find((p) => p.type === "month")?.value ?? 1);
  const isSummer = pkMonth >= 4 && pkMonth <= 10;
  const peakStart = isSummer ? 19 : 17;
  const peakEnd = isSummer ? 23 : 21;
  const inPeak = pkHour >= peakStart && pkHour < peakEnd;
  const pkClock = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Karachi",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(pkNow);

  return (
    <div className="space-y-20 sm:space-y-24">
      {/* Checker first — visible on open like the official portal — then hero + Urdu line */}
      <div className="space-y-5">
      {/* 1. Bill lookup — type a reference number, land on the company page with it */}
      <section>
        <form
          onSubmit={handleLookupSubmit}
          className="checker-bar bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-4 text-left"
        >
          <div>
            <h2 className="text-xl font-extrabold tracking-[-0.02em] text-ink">
              Check your bill
            </h2>
            <p className="text-sm text-ink-2 mt-1">
              Pick your company, type the reference number from an old bill,
              and your real bill opens here — you type the official
              portal&apos;s security code once.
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
                        ? "bg-oneui text-white border-oneui"
                        : "bg-surface-2 border-line text-ink shadow-oneui"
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
              className="flex-1 min-h-[56px] px-[18px] rounded-2xl bg-surface-2 border border-line text-lg font-semibold font-mono-tabular text-ink placeholder:tracking-normal placeholder:text-[15px] placeholder:font-semibold placeholder:text-ink-3 focus:outline-none focus:border-oneui"
            />
            <button
              type="submit"
              className="btn-gradient min-h-[56px] px-[26px] rounded-full text-base font-extrabold inline-flex items-center justify-center gap-2 transition-all active:scale-[0.97] whitespace-nowrap"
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

        {/* Category pills */}
        <div
          role="tablist"
          aria-label="Utility and cellular categories"
          className="flex gap-[9px] overflow-x-auto py-1 px-0.5 mt-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                    ? "bg-oneui text-white border-oneui"
                    : "bg-surface-2 border-line text-ink-2"
                }`}
              >
                {pill.label}
                <span
                  className={`text-xs rounded-full px-2 py-0.5 ${
                    isActive
                      ? "bg-white/25 text-white"
                      : "bg-surface text-ink-3"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Hero carousel — full-bleed gradient slides, dots, no arrows */}
      <section
        aria-roledescription="carousel"
        aria-label="MyBill highlights"
        className="mx-[-18px] rounded-none sm:rounded-[24px] overflow-hidden"
      >
        <div className="relative min-h-[340px] sm:min-h-[380px]">
          {HERO_SLIDES.map((slide, i) => {
            const active = i === heroIndex;
            return (
              <div
                key={slide.title}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${HERO_SLIDES.length}`}
                aria-hidden={!active}
                style={{ background: slide.gradient }}
                className={`hero-slide absolute inset-0 flex flex-col items-center justify-center text-center px-6 py-14 ${
                  active ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              >
                <h1
                  className={`text-[clamp(30px,6vw,48px)] leading-[1.12] tracking-[-0.03em] font-extrabold text-white ${
                    i === 0 ? "" : "sr-only"
                  }`}
                >
                  {slide.title}
                  <br />
                  {slide.accent}
                </h1>
                {i !== 0 && (
                  <p
                    aria-hidden="true"
                    className="text-[clamp(30px,6vw,48px)] leading-[1.12] tracking-[-0.03em] font-extrabold text-white"
                  >
                    {slide.title}
                    <br />
                    {slide.accent}
                  </p>
                )}
                <p className="text-white/90 text-base sm:text-lg max-w-[560px] mt-4 leading-relaxed">
                  {slide.text}
                </p>
              </div>
            );
          })}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2">
            {HERO_SLIDES.map((slide, i) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => setHeroIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === heroIndex}
                className={`h-2.5 rounded-full transition-all ${
                  i === heroIndex ? "w-7 bg-white" : "w-2.5 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <p className="urdu text-[15px] text-ink-3 text-center" dir="rtl" lang="ur">
        اپنا بجلی، گیس اور پانی کا بل گھر بیٹھے چیک کریں
      </p>
      </div>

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

      {/* 5. Why choose MyBill? */}
      <section aria-label="Platform features" className="space-y-8">
        <SectionHead
          eyebrow="Built for Speed & Accessibility"
          title={
            <>
              Why choose <span className="text-oneui">MyBill</span>?
            </>
          }
          intro="Everything you need to check, track, and manage utility and cellular bills in one clean, free portal."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-3">
            <span className="w-[52px] h-[52px] rounded-full bg-oneui-orange-soft text-oneui-orange inline-flex items-center justify-center ring-4 ring-white dark:ring-surface-2">
              <BookmarkCheck className="w-6 h-6" aria-hidden="true" />
            </span>
            <h3 className="text-base font-bold">Auto Saved References</h3>
            <p className="text-sm text-ink-2 leading-relaxed">
              Never re-type 14-digit reference numbers or consumer IDs. Your
              checked accounts stay saved locally for single-tap lookup.
            </p>
          </div>

          <div className="bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-3">
            <span className="w-[52px] h-[52px] rounded-full bg-oneui-teal-soft text-oneui-teal inline-flex items-center justify-center ring-4 ring-white dark:ring-surface-2">
              <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
            </span>
            <h3 className="text-base font-bold">Instant Payment Status</h3>
            <p className="text-sm text-ink-2 leading-relaxed">
              See immediately whether each household or cellular bill is paid,
              unpaid, or overdue along with total monthly dues.
            </p>
          </div>

          <div className="bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-3">
            <span className="w-[52px] h-[52px] rounded-full bg-oneui-navy-soft text-oneui-navy inline-flex items-center justify-center ring-4 ring-white dark:ring-surface-2">
              <Headphones className="w-6 h-6" aria-hidden="true" />
            </span>
            <h3 className="text-base font-bold">Support &amp; Helplines</h3>
            <p className="text-sm text-ink-2 leading-relaxed">
              Access verified 118 / 1199 / 1218 complaint helplines, SMS codes,
              and official provider links in one place.
            </p>
          </div>

          <div className="bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-3">
            <span className="w-[52px] h-[52px] rounded-full bg-oneui-violet-soft text-oneui-violet inline-flex items-center justify-center ring-4 ring-white dark:ring-surface-2">
              <Calculator className="w-6 h-6" aria-hidden="true" />
            </span>
            <h3 className="text-base font-bold">NEPRA Slab Estimator</h3>
            <p className="text-sm text-ink-2 leading-relaxed">
              Calculate your estimated electricity bill across protected and
              unprotected slabs including FPA, FC surcharge, and GST.
            </p>
          </div>

          <div className="bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-3">
            <span className="w-[52px] h-[52px] rounded-full bg-oneui-pink-soft text-oneui-pink inline-flex items-center justify-center ring-4 ring-white dark:ring-surface-2">
              <HelpCircle className="w-6 h-6" aria-hidden="true" />
            </span>
            <h3 className="text-base font-bold">Easy for Everyone</h3>
            <p className="text-sm text-ink-2 leading-relaxed">
              Designed for thumb reachability, dark mode readability, scalable
              text sizes, and high-contrast keyboard navigation.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Trust — a small tool with a simple promise */}
      <section aria-label="Our promise" className="space-y-8">
        <SectionHead
          eyebrow="Welcome"
          title={
            <>
              A small tool with a <span className="text-oneui">simple promise</span>
            </>
          }
          intro="We started MyBill because checking a bill in Pakistan meant a slow company website, a forgotten reference number, or a queue at the bank. Here the whole job takes under a minute: find your company, enter one number, and get a clear answer — what you owe, when it is due, and whether your last payment arrived. That is all we do, and we try to do it properly."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              title: "Save reference numbers",
              text: "Kept on your device, ready in one tap.",
            },
            {
              title: "Bill payment checker",
              text: "Paid or still due? Verify it in seconds.",
            },
            {
              title: "Up-to-date bill estimators",
              text: "Rates reviewed whenever tariffs change.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3 bg-surface rounded-3xl border border-line shadow-oneui p-5"
            >
              <span
                aria-hidden="true"
                className="w-9 h-9 shrink-0 rounded-full bg-oneui text-white inline-flex items-center justify-center"
              >
                <CheckCircle2 className="w-5 h-5" />
              </span>
              <div>
                <div className="text-[15px] font-bold text-ink">
                  {item.title}
                </div>
                <div className="text-sm text-ink-2">{item.text}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Meter Reading Tracker & Bill Predictor */}
      <section aria-label="Meter reading tracker" className="space-y-8">
        <SectionHead
          eyebrow="Smart Tool"
          title={
            <>
              Meter Reading Tracker &amp; <span className="text-oneui">Bill Predictor</span>
            </>
          }
          intro="Read your meter today and know where the month is heading: your pace so far, the units you are on track to finish with, and roughly what the bill will say — while there is still time to change it."
        />
        <div className="bg-surface rounded-3xl border border-line shadow-oneui p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <form onSubmit={handleTrackerSubmit} noValidate className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="tracker-start-reading"
                  className="block text-sm font-semibold"
                >
                  Start reading{" "}
                  <span className="font-medium text-ink-3">
                    (from your last bill)
                  </span>
                </label>
                <input
                  id="tracker-start-reading"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  value={startReading}
                  onChange={(e) => setStartReading(e.target.value)}
                  placeholder="e.g. 18420"
                  className="w-full min-h-[52px] px-4 rounded-2xl bg-surface-2 border border-line font-mono-tabular text-base font-semibold focus:outline-none focus:border-oneui"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="tracker-today-reading"
                  className="block text-sm font-semibold"
                >
                  Today&apos;s meter reading
                </label>
                <input
                  id="tracker-today-reading"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  value={todayReading}
                  onChange={(e) => setTodayReading(e.target.value)}
                  placeholder="e.g. 18605"
                  className="w-full min-h-[52px] px-4 rounded-2xl bg-surface-2 border border-line font-mono-tabular text-base font-semibold focus:outline-none focus:border-oneui"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="tracker-days"
                  className="block text-sm font-semibold"
                >
                  Days since the start reading
                </label>
                <input
                  id="tracker-days"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={31}
                  value={daysElapsed}
                  onChange={(e) => setDaysElapsed(e.target.value)}
                  placeholder="e.g. 18"
                  className="w-full min-h-[52px] px-4 rounded-2xl bg-surface-2 border border-line font-mono-tabular text-base font-semibold focus:outline-none focus:border-oneui"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="tracker-target"
                  className="block text-sm font-semibold"
                >
                  Stay-under target (units)
                </label>
                <select
                  id="tracker-target"
                  value={targetUnits}
                  onChange={(e) => setTargetUnits(Number(e.target.value))}
                  className="w-full min-h-[52px] px-4 rounded-2xl bg-surface-2 border border-line text-sm font-semibold focus:outline-none focus:border-oneui"
                >
                  <option value={200}>200 units — protected limit</option>
                  <option value={300}>300 units</option>
                  <option value={400}>400 units</option>
                  <option value={500}>500 units</option>
                </select>
                <p className="text-xs text-ink-3">
                  We warn you the moment your pace points past this line, and
                  tell you the daily budget that keeps you under it.
                </p>
              </div>
              {trackerError && (
                <p
                  role="alert"
                  className="flex items-center gap-2 bg-oneui-red-soft text-oneui-red font-bold text-sm px-[15px] py-[11px] rounded-[14px]"
                >
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{trackerError}</span>
                </p>
              )}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="btn-gradient min-h-[52px] px-6 rounded-full text-sm font-bold inline-flex items-center gap-2"
                >
                  <Gauge className="w-4 h-4" aria-hidden="true" />
                  <span>Forecast my bill</span>
                </button>
                <button
                  type="button"
                  onClick={handleTrackerReset}
                  className="min-h-[52px] px-5 rounded-full bg-surface-2 border border-line text-sm font-semibold text-ink-2 hover:text-ink transition-colors"
                >
                  Reset
                </button>
              </div>
              <p className="text-xs text-ink-3">
                Your readings are stored only in this browser, so the forecast
                is ready when you come back. Reset clears them.
              </p>
            </form>

            <div aria-live="polite" className="bg-surface-2 rounded-2xl border border-line p-6 space-y-4">
              {!trackerResult ? (
                <>
                  <div className="text-base font-bold text-ink">
                    Your forecast will appear here
                  </div>
                  <p className="text-sm text-ink-2 leading-relaxed">
                    Enter the two readings and the days between them. You will
                    get units used so far, your daily average, a month-end
                    forecast, an estimated bill, and your protected /
                    unprotected standing.
                  </p>
                  <p className="text-xs text-ink-3">
                    Tip: your start reading is printed on last month&apos;s
                    bill as the current reading — or just read the meter on the
                    day the new bill arrives.
                  </p>
                </>
              ) : (
                <>
                  <div className="text-base font-bold text-ink">
                    Your month-end forecast
                  </div>
                  <dl className="divide-y divide-line text-sm">
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="text-ink-2">Units used so far</dt>
                      <dd className="font-mono-tabular font-bold text-ink">
                        {trackerResult.used} units
                      </dd>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="text-ink-2">Daily average</dt>
                      <dd className="font-mono-tabular font-bold text-ink">
                        {trackerResult.dailyAvg.toFixed(1)} units / day
                      </dd>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="text-ink-2">Month-end forecast</dt>
                      <dd className="font-mono-tabular font-bold text-ink">
                        {Math.round(trackerResult.forecastUnits)} units
                      </dd>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="text-ink-2">Estimated bill</dt>
                      <dd className="font-mono-tabular font-bold text-oneui text-base">
                        about {formatPKR(trackerResult.estimatedBill)}
                      </dd>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="text-ink-2">Standing</dt>
                      <dd
                        className={`font-bold ${
                          trackerResult.protectedPace
                            ? "text-oneui-green"
                            : "text-oneui-amber"
                        }`}
                      >
                        {trackerResult.protectedPace
                          ? "Protected pace (≤ 200 units)"
                          : "Unprotected pace (> 200 units)"}
                      </dd>
                    </div>
                  </dl>
                  {trackerResult.overTarget && trackerResult.dailyBudget !== null && (
                    <p
                      role="alert"
                      className="flex items-start gap-2 bg-oneui-amber-soft text-oneui-amber font-semibold text-sm px-4 py-3 rounded-2xl"
                    >
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        Your pace points past your {targetUnits}-unit target.
                        Keep usage under{" "}
                        {trackerResult.dailyBudget.toFixed(1)} units a day for
                        the remaining {trackerResult.remainingDays} days to stay
                        under it.
                      </span>
                    </p>
                  )}
                  {!trackerResult.overTarget && (
                    <p className="flex items-start gap-2 bg-oneui-green-soft text-oneui-green font-semibold text-sm px-4 py-3 rounded-2xl">
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        Your pace stays under your {targetUnits}-unit target.
                        Keep it up and the month ends where you planned.
                      </span>
                    </p>
                  )}
                </>
              )}
            </div>
          </div>
          <p className="text-xs text-ink-3 mt-6">
            <strong>Estimate only; actual bill may differ.</strong> The
            forecast assumes a 30-day billing cycle and uses the standard
            slab estimator — fuel-price adjustments, quarterly revisions and
            arrears on a real bill are not included.
          </p>
        </div>
      </section>

      {/* 8. Peak hours */}
      <section aria-label="Electricity peak hours" className="space-y-8">
        <SectionHead
          eyebrow="Daily Info"
          title={
            <>
              Electricity Peak Hours <span className="text-oneui">Schedule</span>
            </>
          }
          intro="On time-of-use meters, units consumed during peak hours are billed at a higher rate. This block checks the clock for you — Pakistan time, updated live."
        />
        <div className="bg-surface rounded-3xl border border-line shadow-oneui p-6 sm:p-8 space-y-6">
          <div
            role="status"
            className="flex items-center gap-3 bg-surface-2 rounded-2xl border border-line px-4 py-3"
          >
            <span
              aria-hidden="true"
              className={`w-3 h-3 rounded-full shrink-0 ${
                inPeak ? "bg-oneui-red live-dot" : "bg-oneui-green"
              }`}
            />
            <div className="min-w-0">
              <div className="text-sm font-bold text-ink">
                {inPeak
                  ? "Peak hours are on right now — electricity costs more per unit."
                  : "Off-peak right now — the cheaper window is open."}
              </div>
              <div className="text-xs text-ink-3">
                {isSummer ? "Summer schedule" : "Winter schedule"} · Pakistan
                time (Asia/Karachi).
              </div>
            </div>
            <span className="text-xs font-mono-tabular font-semibold text-ink-3 ml-auto shrink-0">
              {pkClock} PKT
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-surface-2 rounded-2xl border border-line p-5 space-y-2">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="w-11 h-11 rounded-[12px] bg-oneui-amber-soft text-oneui-amber inline-flex items-center justify-center">
                  <Sun className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-base font-bold text-ink">Summer</span>
                {isSummer && (
                  <span className="ml-auto text-xs font-bold text-oneui bg-oneui-soft rounded-full px-3 py-1">
                    Current season
                  </span>
                )}
              </div>
              <div className="text-xl font-bold font-mono-tabular text-ink">
                7:00 PM – 11:00 PM
              </div>
              <p className="text-xs text-ink-3">April – October</p>
              <p className="text-sm text-ink-2">
                Long, hot evenings: fans and air conditioners push demand up
                after sunset, so the expensive window runs later.
              </p>
            </div>
            <div className="bg-surface-2 rounded-2xl border border-line p-5 space-y-2">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="w-11 h-11 rounded-[12px] bg-oneui-sky-soft text-oneui-sky inline-flex items-center justify-center">
                  <Moon className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-base font-bold text-ink">Winter</span>
                {!isSummer && (
                  <span className="ml-auto text-xs font-bold text-oneui bg-oneui-soft rounded-full px-3 py-1">
                    Current season
                  </span>
                )}
              </div>
              <div className="text-xl font-bold font-mono-tabular text-ink">
                5:00 PM – 9:00 PM
              </div>
              <p className="text-xs text-ink-3">November – March</p>
              <p className="text-sm text-ink-2">
                Shorter days move the rush earlier: lights, heaters and geysers
                all switch on as people reach home.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-base font-bold text-ink mb-3">
              Ways to pay less during peak hours
            </h3>
            <ul className="space-y-3 text-sm text-ink-2">
              <li className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 shrink-0 text-oneui" aria-hidden="true" />
                <span>
                  <strong className="text-ink">Shift the heavy loads.</strong>{" "}
                  Run the washing machine, iron, water motor and dishwasher
                  outside the peak window — the same work costs less a few hours
                  later.
                </span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 shrink-0 text-oneui" aria-hidden="true" />
                <span>
                  <strong className="text-ink">Choose inverter appliances.</strong>{" "}
                  Inverter ACs, fridges and fans sip power instead of gulping
                  it, which matters most when every unit is priced at the peak
                  rate.
                </span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 shrink-0 text-oneui" aria-hidden="true" />
                <span>
                  <strong className="text-ink">Pre-cool before peak.</strong>{" "}
                  Run the AC a little cooler in the late afternoon, then raise
                  the thermostat during peak — the room holds its cool while the
                  meter slows down.
                </span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 shrink-0 text-oneui" aria-hidden="true" />
                <span>
                  <strong className="text-ink">Mind the silent draws.</strong>{" "}
                  Geysers, old freezers and rooms lit for nobody add up fastest
                  at peak prices; a quick walk-through at 7 PM pays for itself.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 9. Why us + how to use */}
      <section aria-label="Why MyBill and how to use it" className="space-y-8">
        <SectionHead
          eyebrow="Why Us"
          title={
            <>
              Built around <span className="text-oneui">one monthly chore</span>
            </>
          }
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-2">
            <h3 className="text-base font-bold">All bills in one place</h3>
            <p className="text-sm text-ink-2 leading-relaxed">
              Electricity, gas, water, phone and internet — 28 companies behind
              one familiar screen, instead of five different websites with five
              different moods.
            </p>
          </div>
          <div className="bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-2">
            <h3 className="text-base font-bold">100% free</h3>
            <p className="text-sm text-ink-2 leading-relaxed">
              No charges, no premium tier, no account wall. Checking what you
              owe should never cost anything itself.
            </p>
          </div>
          <div className="bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-2">
            <h3 className="text-base font-bold">Saved bills</h3>
            <p className="text-sm text-ink-2 leading-relaxed">
              Save your numbers once and track each bill&apos;s due date and
              payment status in one place.
            </p>
          </div>
        </div>

        <h3 className="text-xl font-bold text-ink text-center pt-2">
          How to use <span className="text-oneui">MyBill</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              n: 1,
              title: "Select your company",
              text: "Pick your provider from the category tabs above — electricity, gas, water, phone & internet, or other services.",
            },
            {
              n: 2,
              title: "Enter your reference number",
              text: "Type the reference or consumer number printed on your last paper bill. Each company card shows the format it expects.",
            },
            {
              n: 3,
              title: "See your bill",
              text: "Amount, due date and payment status appear at once — with a printable duplicate copy and the option to save the number for next month.",
            },
          ].map((step) => (
            <div
              key={step.n}
              className="bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-3"
            >
              <span
                aria-hidden="true"
                className="w-11 h-11 rounded-full bg-oneui text-white text-lg font-extrabold inline-flex items-center justify-center"
              >
                {step.n}
              </span>
              <h3 className="text-base font-bold">{step.title}</h3>
              <p className="text-sm text-ink-2 leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 10. Payment verification and helpline shortcuts */}
      <section
        aria-label="Payment verification and helpline shortcuts"
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div className="bg-oneui-green-soft rounded-3xl border border-line shadow-oneui p-6 sm:p-8 flex flex-col justify-between gap-6 text-center">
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
            className="btn-gradient w-full min-h-[56px] px-5 py-3 rounded-full font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>Check If Bill Paid or Not</span>
          </button>
        </div>

        <div className="bg-oneui-teal-soft rounded-3xl border border-line shadow-oneui p-6 sm:p-8 flex flex-col justify-between gap-6 text-center">
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-oneui-teal">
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
            className="w-full min-h-[56px] px-5 py-3 rounded-full bg-oneui hover:bg-oneui-dark text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Headphones className="w-4 h-4" aria-hidden="true" />
            <span>View Help Center &amp; Helplines</span>
          </button>
        </div>
      </section>

      {/* 11. Home FAQ */}
      <section aria-label="Frequently asked questions" className="space-y-8">
        <SectionHead
          eyebrow="Questions"
          title={
            <>
              Frequently asked <span className="text-oneui">questions</span>
            </>
          }
        />
        <div className="bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-2">
          <div className="divide-y divide-line">
            {FAQS.map((item, idx) => {
              const expanded = openFaq === idx;
              return (
                <div key={item.q} className="py-2">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpenFaq(expanded ? null : idx)}
                    className="w-full min-h-[48px] flex items-center justify-between gap-4 text-left py-2 font-semibold text-sm sm:text-base text-ink"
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
                  {expanded && (
                    <p className="pb-3 pr-12 text-sm text-ink-2 leading-relaxed">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. Latest Bill Guides & Tips — full guides restored */}
      <section aria-label="Latest bill guides and tips" className="space-y-8">
        <SectionHead
          eyebrow="Bill Guides & Tips"
          title={
            <>
              Latest Bill Guides &amp; <span className="text-oneui">Tips</span>
            </>
          }
          intro="Understand your bill, lower your bill."
        />
        <div className="bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-2">
          <div className="divide-y divide-line">
            {GUIDES.map((guide, idx) => {
              const expanded = openGuide === idx;
              return (
                <div key={guide.q} className="py-2">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpenGuide(expanded ? null : idx)}
                    className="w-full min-h-[48px] flex items-center justify-between gap-4 text-left py-2 font-semibold text-sm sm:text-base text-ink"
                  >
                    <span>{guide.q}</span>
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
                  {expanded && (
                    <div className="pb-3 pr-12 text-sm text-ink-2 leading-relaxed space-y-2">
                      {guide.body}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
