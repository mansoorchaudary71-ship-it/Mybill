import {
  useState,
  useEffect,
  useMemo,
  useRef,
  FormEvent,
  ReactNode,
  PointerEvent as ReactPointerEvent,
  TransitionEvent as ReactTransitionEvent,
} from "react";
import {
  CheckCircle2,
  Headphones,
  ArrowRight,
  Clock,
  AlertTriangle,
  Search,
  ChevronDown,
  Sun,
  Moon,
  Gauge,
  Zap,
  ReceiptText,
  ScanSearch,
  PlugZap,
  PhoneCall,
  CalendarDays,
} from "lucide-react";
import {
  PROVIDERS,
  ProviderInfo,
  formatPKR,
  validateReferenceNumber,
} from "../utils/providers";
import {
  calculateElectricityEstimate,
  CURRENT_FPA_RATE,
  CURRENT_QTA_RATE,
  TARIFF_SOURCE,
  ConsumerType,
} from "../utils/calculator";
import { TrackedBill } from "../utils/billStorage";
import { CompanyIdentityCard, ProviderLogo } from "./ProviderIdentity";
import { FAQS } from "./GuidesView";
import { toHref } from "../router/router";

interface HomeViewProps {
  onOpenProvider: (providerId: string, referenceNumber?: string) => void;
  onNavigateTab: (tab: "home" | "check" | "status" | "help") => void;
  trackedBills: TrackedBill[];
  recentRefs: Array<{
    providerId: string;
    providerName: string;
    referenceNumber: string;
  }>;
}

/** Hero carousel slides: MyBill's own copy. The gradient is uniform —
 * emerald to ocean blue — on the carousel surface, not per slide. */
const HERO_SLIDES: Array<{
  title: string;
  accent: string;
  text: string;
}> = [
  {
    title: "Check any bill.",
    accent: "One tap, no queue.",
    text: "Duplicate electricity bills for all 11 DISCOs in Pakistan — free, no sign-up.",
  },
  {
    title: "11 DISCOs.",
    accent: "One place.",
    text: "IESCO, LESCO, MEPCO, FESCO, GEPCO and more — every bill behind one familiar screen.",
  },
  {
    title: "Your real bill.",
    accent: "Right here, free.",
    text: "Amount, due date and payment status from the official portal — plus a printable duplicate copy.",
  },
];

/**
 * Latest Bill Guides — article cards.
 * Restores the "Guides worth your units" teaser removed in Push 12
 * (commit ae86bb10), reborn as real cards linking to the six standalone
 * guide pages built in the A-to-Z push. Titles and excerpts are our own
 * guide copy (from src/data/routes/guides.ts) — nothing copied from
 * billhelp.pk. Cover art is a CSS gradient + icon in each guide's color
 * family (no external images). Date is the day the guide pages were
 * published (3 Dec 2026, commit 481bcf6c); attribution is MYBIILS only.
 */
const GUIDE_CARDS: Array<{
  path: string;
  pill: string;
  pillClass: string;
  icon: typeof Zap;
  coverClass: string;
  iconClass: string;
  title: string;
  excerpt: string;
}> = [
  {
    path: "/guides/protected-vs-unprotected-electricity-slabs/",
    pill: "Slabs",
    pillClass: "bg-oneui-green-soft text-oneui-green",
    icon: Zap,
    coverClass: "from-oneui-green-soft to-oneui-teal-soft",
    iconClass: "text-oneui-green",
    title: "Protected vs Unprotected Electricity Slabs",
    excerpt:
      "Protected or unprotected? The 200-unit rule, the 6-month test and the 200-vs-201 unit bill jump — worked out from the Feb 2026 NEPRA tariff.",
  },
  {
    path: "/guides/electricity-bill-taxes-fca-qta-explained/",
    pill: "Taxes & FCA",
    pillClass: "bg-oneui-amber-soft text-oneui-amber",
    icon: ReceiptText,
    coverClass: "from-oneui-amber-soft to-oneui-orange-soft",
    iconClass: "text-oneui-amber",
    title: "Electricity Bill Taxes, FCA & QTA Explained",
    excerpt:
      "Every line on your electricity bill explained: FPA/FCA, QTA, FC surcharge, fixed charge, 18% GST, electricity duty, PTV fee and income tax.",
  },
  {
    path: "/guides/find-reference-number-consumer-id/",
    pill: "Reference No.",
    pillClass: "bg-oneui-sky-soft text-oneui-sky",
    icon: ScanSearch,
    coverClass: "from-oneui-sky-soft to-oneui-navy-soft",
    iconClass: "text-oneui-sky",
    title: "Find Your Reference Number & Consumer ID",
    excerpt:
      "Where the 14-digit reference number, the 10-digit consumer ID and K-Electric's 13-digit account number sit on your bill — and what to do if the bill is lost.",
  },
  {
    path: "/guides/wapda-peak-hours-schedule/",
    pill: "Peak Hours",
    pillClass: "bg-oneui-violet-soft text-oneui-violet",
    icon: Clock,
    coverClass: "from-oneui-violet-soft to-oneui-pink-soft",
    iconClass: "text-oneui-violet",
    title: "WAPDA Peak Hours Schedule 2026",
    excerpt:
      "Seasonal time-of-use peak hours for all DISCOs and K-Electric: Dec–Feb 5–9 PM, Mar–May and Sep–Nov 6–10 PM, Jun–Aug 7–11 PM, plus who actually pays them.",
  },
  {
    path: "/guides/new-electricity-connection-enc-guide/",
    pill: "New Connection",
    pillClass: "bg-oneui-teal-soft text-oneui-teal",
    icon: PlugZap,
    coverClass: "from-oneui-teal-soft to-oneui-green-soft",
    iconClass: "text-oneui-teal",
    title: "New Electricity Connection (ENC) Guide",
    excerpt:
      "Apply for a new electricity connection online on PITC's ENC portal: which portal for your DISCO, the documents, the demand notice and the timelines.",
  },
  {
    path: "/guides/utility-helplines-complaint-numbers/",
    pill: "Helplines",
    pillClass: "bg-oneui-red-soft text-oneui-red",
    icon: PhoneCall,
    coverClass: "from-oneui-red-soft to-oneui-pink-soft",
    iconClass: "text-oneui-red",
    title: "Utility Helplines & Complaint Numbers",
    excerpt:
      "Every utility complaint number in one place: electricity 118, all 11 DISCO lines, gas 1199, PTCL 1218, WASA 1334, NEPRA and the Wafaqi Mohtasib.",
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
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-oneui">
        {eyebrow}
      </p>
      <h2 className="text-2xl sm:text-[28px] leading-[1.45] font-semibold tracking-[-0.01em] text-ink">
        {title}
      </h2>
      {intro && <p className="text-[15px] text-ink-2 leading-relaxed">{intro}</p>}
    </div>
  );
}

// Checker copy follows the reference design's per-company spec: the input
// label, the "(N digits)" suffix and the hint change with the selected
// company. Every company on the site is a DISCO with a 14-digit
// reference number, so the spec is the same for all of them.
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
  /** What the same month costs as a protected home at exactly 200 units —
   * the cheap side of the cliff. Null when the forecast stays protected. */
  cliffProtected200: number | null;
  /** Day of the 30-day cycle (1–30) when cumulative use crosses 200 units
   * at the current pace. Null when the pace never crosses it. */
  crossDay: number | null;
}

export function HomeView({
  onOpenProvider,
  onNavigateTab,
  trackedBills,
  recentRefs,
}: HomeViewProps) {
  // Every company on the site is an electricity DISCO.
  const categoryProviders: ProviderInfo[] = PROVIDERS;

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

  // Hero carousel: stepped auto-scroll every 3 s on a horizontal track.
  // Seamless infinite loop via cloned end slides: the track holds
  // [last, 1, 2, 3, first]; when a transition lands on a clone, the
  // track jumps back to the matching real slide with the transition
  // disabled, so there is no snap or reverse rewind.
  const HERO_TRACK = useMemo(
    () => [
      HERO_SLIDES[HERO_SLIDES.length - 1],
      ...HERO_SLIDES,
      HERO_SLIDES[0],
    ],
    [],
  );
  // Track position: 0 = clone of last, 1..3 = real slides, 4 = clone of first.
  const [trackIndex, setTrackIndex] = useState(1);
  const trackIndexRef = useRef(1);
  const [heroAnimating, setHeroAnimating] = useState(true);
  const [heroPaused, setHeroPaused] = useState(false);
  const [heroDragX, setHeroDragX] = useState(0);
  const heroTrackRef = useRef<HTMLDivElement | null>(null);
  const heroDraggingRef = useRef(false);
  const heroHoveringRef = useRef(false);
  const heroDragStartX = useRef(0);

  const goToHeroSlide = (next: number) => {
    trackIndexRef.current = next;
    setTrackIndex(next);
  };
  const advanceHero = (dir: 1 | -1) => {
    const i = trackIndexRef.current;
    // Never step past a clone while a wrap reset is still pending.
    if (i + dir > HERO_SLIDES.length + 1 || i + dir < 0) return;
    goToHeroSlide(i + dir);
  };

  // Auto-advance: one 3 s timeout chained after every slide change.
  // Cleared while paused, so the next slide lands 3 s after the
  // interaction ends. Reduced motion stops auto-scroll entirely.
  useEffect(() => {
    if (heroPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setTimeout(() => advanceHero(1), 3000);
    return () => window.clearTimeout(timer);
  }, [heroPaused, trackIndex]);

  // Re-enable the track transition on the frame after a seamless wrap
  // jump (double rAF: the jumped position is painted first, so the
  // re-enable cannot animate the jump itself).
  useEffect(() => {
    if (!heroAnimating) {
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => setHeroAnimating(true));
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }
  }, [heroAnimating]);

  const handleHeroTransitionEnd = (
    e: ReactTransitionEvent<HTMLDivElement>,
  ) => {
    if (e.target !== e.currentTarget) return;
    const i = trackIndexRef.current;
    if (i === HERO_SLIDES.length + 1) {
      setHeroAnimating(false);
      goToHeroSlide(1);
    } else if (i === 0) {
      setHeroAnimating(false);
      goToHeroSlide(HERO_SLIDES.length);
    }
  };

  const onHeroPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    setHeroPaused(true);
    heroDraggingRef.current = true;
    heroDragStartX.current = e.clientX;
    setHeroDragX(0);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onHeroPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!heroDraggingRef.current) return;
    setHeroDragX(e.clientX - heroDragStartX.current);
  };
  const finishHeroDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!heroDraggingRef.current) return;
    heroDraggingRef.current = false;
    // A cancelled gesture has no reliable end position — just snap back.
    if (e.type !== "pointercancel") {
      const dx = e.clientX - heroDragStartX.current;
      if (dx <= -50) advanceHero(1);
      else if (dx >= 50) advanceHero(-1);
    }
    setHeroDragX(0);
    // Stay paused while the cursor is still hovering the card.
    setHeroPaused(heroHoveringRef.current);
  };

  // Home FAQ accordion (content shared with the Help Center).
  const [openItem, setOpenItem] = useState<number | null>(0);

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
      consumerType: protectedPace ? "protected" : "unprotected",
      sanctionedLoadKw: 1,
      fpaRatePerUnit: CURRENT_FPA_RATE,
      qtaRatePerUnit: CURRENT_QTA_RATE,
      electricityDutyRate: 0,
      isFiler: false,
    });
    const overTarget = forecastUnits > targetUnits;
    const dailyBudget = overTarget
      ? Math.max(0, (targetUnits - used) / Math.max(1, remainingDays))
      : null;
    // The 200-unit cliff, priced: a protected home at exactly 200 units
    // versus this forecast (unprotected once past 200). And the day of the
    // 30-day cycle when cumulative use crosses 200 at the current pace.
    const cliffProtected200 = !protectedPace
      ? calculateElectricityEstimate({
          units: 200,
          consumerType: "protected",
          sanctionedLoadKw: 1,
          fpaRatePerUnit: CURRENT_FPA_RATE,
          qtaRatePerUnit: CURRENT_QTA_RATE,
          electricityDutyRate: 0,
          isFiler: false,
        }).totalEstimatedBill
      : null;
    const crossDay =
      !protectedPace && used < 200 && dailyAvg > 0
        ? Math.min(30, days + Math.ceil((200 - used) / dailyAvg))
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
      cliffProtected200,
      crossDay,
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

  // Bill & Slab Estimator: live estimate from units + consumer type. The
  // adjustment defaults are the November 2026 figures; the visitor can
  // overwrite them from their own bill.
  const [estUnits, setEstUnits] = useState("300");
  const [estType, setEstType] = useState<ConsumerType>("unprotected");
  const [estLoad, setEstLoad] = useState("1");
  const [estFpa, setEstFpa] = useState(String(CURRENT_FPA_RATE));
  const [estQta, setEstQta] = useState(String(CURRENT_QTA_RATE));
  const [estDutyPct, setEstDutyPct] = useState("0");
  const [estFiler, setEstFiler] = useState(false);
  const estimate = useMemo(
    () =>
      calculateElectricityEstimate({
        units: Number(estUnits) || 0,
        consumerType: estType,
        sanctionedLoadKw: Math.max(0, Number(estLoad) || 0),
        fpaRatePerUnit: Math.max(0, Number(estFpa) || 0),
        qtaRatePerUnit: Math.max(0, Number(estQta) || 0),
        electricityDutyRate: Math.max(0, Number(estDutyPct) || 0) / 100,
        isFiler: estFiler,
      }),
    [estUnits, estType, estLoad, estFpa, estQta, estDutyPct, estFiler],
  );
  const handleEstimatorReset = () => {
    setEstUnits("300");
    setEstType("unprotected");
    setEstLoad("1");
    setEstFpa(String(CURRENT_FPA_RATE));
    setEstQta(String(CURRENT_QTA_RATE));
    setEstDutyPct("0");
    setEstFiler(false);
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
            <h2 className="text-xl font-semibold tracking-[-0.01em] text-ink">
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
              className="block text-[13px] font-semibold text-ink-2 mb-2 ml-0.5"
            >
              Company
            </span>
            <div
              role="tablist"
              aria-labelledby="home-company-tabs-label"
              className="flex gap-1 overflow-x-auto rounded-full bg-[#F1F5F9] dark:bg-white/5 border border-line p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                    className={`disco-card flex-none inline-flex items-center gap-2 h-9 pl-2 pr-3.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors ${
                      active
                        ? "bg-white dark:bg-surface-2 text-ink border-oneui shadow-sm"
                        : "text-ink-2 hover:text-ink"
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
              placeholder={spec.label}
              aria-label={spec.label}
              className="flex-1 min-h-[56px] px-[18px] rounded-2xl bg-surface-2 border border-line text-lg font-semibold font-mono-tabular text-ink placeholder:tracking-normal placeholder:text-[15px] placeholder:font-semibold placeholder:text-ink-3 focus:outline-none focus:border-oneui"
            />
            <button
              type="submit"
              className="btn-gradient min-h-[42px] px-6 rounded-full text-sm font-medium self-center inline-flex items-center justify-center gap-2 transition-all active:scale-[0.97] whitespace-nowrap"
            >
              <span>Check bill</span>
              <Search className="w-4 h-4" />
            </button>
          </div>
          {lookupError ? (
            <p
              role="alert"
              className="flex items-center gap-2 bg-oneui-red-soft text-oneui-red font-semibold text-sm px-4 py-2 rounded-[14px]"
            >
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{lookupError}</span>
            </p>
          ) : (
            <p className="text-[13px] font-normal text-ink-3">{spec.hint}</p>
          )}
        </form>

      </section>

      {/* 2. Hero carousel — compact gradient slider, stepped auto-scroll, pill dots */}
      <section
        aria-roledescription="carousel"
        aria-label="MyBill highlights"
        onMouseEnter={() => {
          heroHoveringRef.current = true;
          setHeroPaused(true);
        }}
        onMouseLeave={() => {
          heroHoveringRef.current = false;
          if (!heroDraggingRef.current) setHeroPaused(false);
        }}
        style={{
          background:
            "radial-gradient(120% 90% at 88% -10%, rgba(255,255,255,0.22), rgba(255,255,255,0) 55%), radial-gradient(90% 70% at 0% 110%, rgba(255,255,255,0.10), rgba(255,255,255,0) 50%), linear-gradient(135deg, #22C55E 0%, #0EA5E9 100%)",
          boxShadow:
            "inset 0 0 0 1px rgba(255,255,255,0.25), 0 12px 28px -8px rgba(14,165,233,0.28)",
        }}
        className="relative mx-auto w-[calc(100%-32px)] sm:w-full sm:max-w-[720px] rounded-[18px] sm:rounded-[20px] overflow-hidden"
      >
        {/* Faint geometric sheen: a soft ring peeking in from the top-right. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full border-[24px] border-white/10"
        />
        <div
          className="overflow-hidden touch-pan-y cursor-grab select-none active:cursor-grabbing"
          onPointerDown={onHeroPointerDown}
          onPointerMove={onHeroPointerMove}
          onPointerUp={finishHeroDrag}
          onPointerCancel={finishHeroDrag}
        >
          <div
            ref={heroTrackRef}
            className="hero-track flex"
            style={{
              width: `${(HERO_SLIDES.length + 2) * 100}%`,
              transform: `translateX(calc(${-trackIndex * (100 / (HERO_SLIDES.length + 2))}% - var(--hero-peek) + ${heroDragX}px))`,
              transition:
                heroDraggingRef.current || !heroAnimating
                  ? "none"
                  : "transform 500ms cubic-bezier(0.25, 1, 0.5, 1)",
            }}
            onTransitionEnd={handleHeroTransitionEnd}
          >
            {HERO_TRACK.map((slide, i) => {
              const isClone = i === 0 || i === HERO_TRACK.length - 1;
              const realIndex = isClone
                ? i === 0
                  ? HERO_SLIDES.length - 1
                  : 0
                : i - 1;
              const visible = trackIndex === i;
              return (
                <div
                  key={`${slide.title}-${i}`}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${realIndex + 1} of ${HERO_SLIDES.length}`}
                  aria-hidden={isClone || !visible}
                  style={{
                    width: `${100 / (HERO_SLIDES.length + 2)}%`,
                    // Faint left edge: marks each slide as its own card, so
                    // the desktop peek reads as the adjacent card's edge.
                    boxShadow: "inset 1px 0 0 rgba(255,255,255,0.18)",
                  }}
                  className="shrink-0 flex flex-col items-center justify-center text-center px-5 py-6 sm:px-6 sm:py-7 min-h-[170px] sm:min-h-[190px]"
                >
                  {!isClone && realIndex === 0 ? (
                    <h1 className="hero-slide-title">
                      {slide.title}
                      <br />
                      {slide.accent}
                    </h1>
                  ) : (
                    <p aria-hidden="true" className="hero-slide-title">
                      {slide.title}
                      <br />
                      {slide.accent}
                    </p>
                  )}
                  <p className="text-white/90 text-sm max-w-[44ch] mt-3 leading-relaxed">
                    {slide.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5">
          {HERO_SLIDES.map((slide, i) => {
            const activeDot =
              ((trackIndex - 1 + HERO_SLIDES.length) %
                HERO_SLIDES.length) ===
              i;
            return (
              <button
                key={slide.title}
                type="button"
                onClick={() => goToHeroSlide(i + 1)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={activeDot}
                className={`rounded-full transition-all duration-300 ${
                  activeDot
                    ? "w-[22px] h-[6px] bg-white"
                    : "w-1.5 h-1.5 bg-white/45 hover:bg-white/70"
                }`}
              />
            );
          })}
        </div>
      </section>

      <p className="urdu text-[15px] text-ink-3 text-center" dir="rtl" lang="ur">
        اپنا بجلی کا بل گھر بیٹھے چیک کریں
      </p>
      </div>

      {/* 3. Electricity companies */}
      <section aria-label="Electricity companies">
        <div className="flex items-baseline justify-between gap-3 mx-1 mb-[14px]">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.01em] text-ink">
              Electricity companies
            </h2>
            <p className="text-[13.5px] font-normal text-ink-3 mt-0.5">
              Tap a company to check its bill
            </p>
          </div>
          <span className="text-[13px] font-medium text-ink-3 whitespace-nowrap">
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

      {/* 4. Explore MyBill — real links to hubs, tools, top utilities, guides (SEO internal linking) */}
      <section aria-label="Explore MyBill">
        <div className="flex items-baseline justify-between gap-3 mx-1 mb-[14px]">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.01em] text-ink">
              Explore MyBill
            </h2>
            <p className="text-[13.5px] font-normal text-ink-3 mt-0.5">
              Bill hubs, tools, top utilities and guides
            </p>
          </div>
        </div>
        <div className="space-y-5">
          {[
            {
              label: "Bill hubs",
              links: [
                { label: "Electricity Bills", href: "/electricity-bills/" },
                { label: "Gas Bills", href: "/gas-bills/" },
                { label: "Water Bills", href: "/water-bills/" },
                { label: "Internet Bills", href: "/internet-bills/" },
              ],
            },
            {
              label: "Top utilities",
              links: [
                { label: "LESCO Bill", href: "/lesco-bill/" },
                { label: "MEPCO Bill", href: "/mepco-bill/" },
                { label: "FESCO Bill", href: "/fesco-bill/" },
                { label: "IESCO Bill", href: "/iesco-bill/" },
                { label: "GEPCO Bill", href: "/gepco-bill/" },
                { label: "K-Electric Bill", href: "/k-electric-bill/" },
                { label: "SNGPL Bill", href: "/sngpl-bill/" },
              ],
            },
            {
              label: "Tools",
              links: [
                {
                  label: "Meter Reading Tracker",
                  href: "/tools/meter-reading-tracker/",
                },
                {
                  label: "Electricity Bill Calculator",
                  href: "/tools/electricity-bill-calculator/",
                },
                {
                  label: "Bill Payment Status",
                  href: "/tools/bill-payment-status/",
                },
                {
                  label: "Net Metering Calculator",
                  href: "/tools/net-metering-calculator/",
                },
              ],
            },
            {
              label: "Guides",
              links: [
                {
                  label: "Protected vs Unprotected Slabs",
                  href: "/guides/protected-vs-unprotected-electricity-slabs/",
                },
                {
                  label: "Bill Taxes — FCA & QTA",
                  href: "/guides/electricity-bill-taxes-fca-qta-explained/",
                },
                {
                  label: "Find Your Reference Number",
                  href: "/guides/find-reference-number-consumer-id/",
                },
                {
                  label: "Peak Hours Schedule",
                  href: "/guides/wapda-peak-hours-schedule/",
                },
                {
                  label: "New Connection (ENC)",
                  href: "/guides/new-electricity-connection-enc-guide/",
                },
                {
                  label: "Helplines & Complaints",
                  href: "/guides/utility-helplines-complaint-numbers/",
                },
              ],
            },
          ].map((group) => (
            <div key={group.label} className="space-y-2">
              <h3 className="text-sm font-medium text-ink-2 mx-1">
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.links.map((link) => (
                  <a
                    key={link.href}
                    href={toHref(link.href)}
                    className="min-h-[36px] inline-flex items-center px-3.5 rounded-full border border-line bg-surface text-xs font-medium text-ink-2 hover:border-oneui hover:text-oneui transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Auto-saved references */}
      {(recentRefs.length > 0 || visibleTrackedBills.length > 0) && (
        <section
          aria-label="Auto-saved bill references"
          className="bg-surface rounded-3xl border border-line shadow-oneui p-5 sm:p-6 space-y-4"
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
              className="min-h-[36px] px-3.5 rounded-full bg-oneui-soft text-oneui text-xs font-medium inline-flex items-center gap-1.5 self-start sm:self-auto whitespace-nowrap shrink-0"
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
                    <span className="text-xs font-medium text-oneui truncate">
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

      {/* 6. Meter Reading Tracker & Bill Predictor */}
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
                  className="block text-sm font-medium"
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
                  className="block text-sm font-medium"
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
                  className="block text-sm font-medium"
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
                  className="block text-sm font-medium"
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
                  className="flex items-center gap-2 bg-oneui-red-soft text-oneui-red font-semibold text-sm px-4 py-2 rounded-[14px]"
                >
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{trackerError}</span>
                </p>
              )}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="btn-gradient min-h-[42px] px-5 rounded-full text-sm font-medium inline-flex items-center gap-2"
                >
                  <Gauge className="w-4 h-4" aria-hidden="true" />
                  <span>Forecast my bill</span>
                </button>
                <button
                  type="button"
                  onClick={handleTrackerReset}
                  className="min-h-[42px] px-5 rounded-full bg-surface-2 border border-line text-sm font-medium text-ink-2 hover:text-ink transition-colors"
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
                  <div className="text-base font-medium text-ink">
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
                  <div className="text-base font-medium text-ink">
                    Your month-end forecast
                  </div>
                  <dl className="divide-y divide-line text-sm">
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="text-ink-2">Units used so far</dt>
                      <dd className="font-mono-tabular font-semibold text-ink">
                        {trackerResult.used} units
                      </dd>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="text-ink-2">Daily average</dt>
                      <dd className="font-mono-tabular font-semibold text-ink">
                        {trackerResult.dailyAvg.toFixed(1)} units / day
                      </dd>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="text-ink-2">Month-end forecast</dt>
                      <dd className="font-mono-tabular font-semibold text-ink">
                        {Math.round(trackerResult.forecastUnits)} units
                      </dd>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="text-ink-2">Estimated bill</dt>
                      <dd className="font-mono-tabular font-semibold text-oneui text-base">
                        about {formatPKR(trackerResult.estimatedBill)}
                      </dd>
                    </div>
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="text-ink-2">Standing</dt>
                      <dd
                        className={`font-semibold ${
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
                  {trackerResult.cliffProtected200 !== null && (
                    <p
                      role="alert"
                      className="flex items-start gap-2 bg-oneui-amber-soft text-oneui-amber font-semibold text-sm px-4 py-3 rounded-2xl"
                    >
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        The 200-unit cliff: as a protected home, 200 units
                        costs about{" "}
                        {formatPKR(trackerResult.cliffProtected200)}. At your
                        forecast of {Math.round(trackerResult.forecastUnits)}{" "}
                        units you lose protected status and the same month
                        costs about{" "}
                        {formatPKR(trackerResult.estimatedBill)} — every unit
                        is re-priced at the unprotected slab.
                        {trackerResult.crossDay !== null &&
                          ` At this pace you will cross 200 units around day ${trackerResult.crossDay} of the billing cycle.`}
                      </span>
                    </p>
                  )}
                </>
              )}
            </div>
          </div>
          <p className="text-xs text-ink-3 mt-6">
            <strong>Estimate only; actual bill may differ.</strong> The
            forecast assumes a 30-day billing cycle and uses {TARIFF_SOURCE}{" "}
            with the November 2026 fuel adjustment (Rs 2.3673/unit) and the
            September–November 2026 quarterly adjustment (Rs 0.5194/unit).
            Arrears on a real bill are not included.
          </p>
        </div>
      </section>

      {/* 7. Bill & Slab Estimator */}
      <section aria-label="Electricity bill and slab estimator" className="space-y-8">
        <SectionHead
          eyebrow="Estimate"
          title={
            <>
              Electricity Bill &amp; <span className="text-oneui">Slab Estimator</span>
            </>
          }
          intro="Type your units and see what the month should cost — energy, fixed charge, adjustments and taxes, line by line, on the current NEPRA tariff. The total updates as you type."
        />
        <div className="bg-surface rounded-3xl border border-line shadow-oneui p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="estimator-units"
                  className="block text-sm font-medium"
                >
                  Units consumed (kWh)
                </label>
                <input
                  id="estimator-units"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={5000}
                  value={estUnits}
                  onChange={(e) => setEstUnits(e.target.value)}
                  placeholder="e.g. 300"
                  className="w-full min-h-[52px] px-4 rounded-2xl bg-surface-2 border border-line font-mono-tabular text-base font-semibold focus:outline-none focus:border-oneui"
                />
              </div>

              <div className="space-y-1.5">
                <span className="block text-sm font-medium" id="estimator-type-label">
                  Consumer type
                </span>
                <div
                  role="group"
                  aria-labelledby="estimator-type-label"
                  className="inline-flex flex-wrap gap-1 rounded-full bg-[#F1F5F9] dark:bg-white/5 border border-line p-1"
                >
                  {(
                    [
                      { id: "lifeline", label: "Lifeline (≤ 100)" },
                      { id: "protected", label: "Protected (≤ 200)" },
                      { id: "unprotected", label: "Unprotected" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={estType === opt.id}
                      onClick={() => setEstType(opt.id)}
                      className={`h-9 px-3.5 rounded-full text-xs font-medium transition-colors ${
                        estType === opt.id
                          ? "bg-white dark:bg-surface-2 text-ink shadow-sm ring-1 ring-line"
                          : "text-ink-2 hover:text-ink"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-ink-3">
                  {estType === "lifeline" &&
                    "Lifeline: 100 units or less, month after month. No fixed charge, no GST, no fuel or quarterly adjustment. Minimum bill Rs 75."}
                  {estType === "protected" &&
                    "Protected: 200 units or less in each of the last 6 months. Above 200 units in a month, that month is billed as unprotected."}
                  {estType === "unprotected" &&
                    "Unprotected: every unit is charged at the rate of the slab the month's total reaches — crossing a slab line re-prices all units."}
                </p>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="estimator-load"
                  className="block text-sm font-medium"
                >
                  Sanctioned load (kW){" "}
                  <span className="font-medium text-ink-3">
                    (printed on your bill)
                  </span>
                </label>
                <input
                  id="estimator-load"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={10}
                  step={0.5}
                  value={estLoad}
                  onChange={(e) => setEstLoad(e.target.value)}
                  placeholder="e.g. 1"
                  className="w-full min-h-[52px] px-4 rounded-2xl bg-surface-2 border border-line font-mono-tabular text-base font-semibold focus:outline-none focus:border-oneui"
                />
                {Number(estLoad) >= 5 && (
                  <p className="text-xs font-semibold text-oneui-amber">
                    5 kW or more is billed on time-of-use rates — this
                    estimate does not fit those connections.
                  </p>
                )}
              </div>

              <div className="space-y-3 rounded-2xl border border-line bg-surface-2 p-4">
                <div className="text-sm font-medium text-ink">Adjustments</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="estimator-fpa"
                      className="block text-xs font-medium"
                    >
                      FPA (Rs/unit)
                    </label>
                    <input
                      id="estimator-fpa"
                      type="number"
                      inputMode="decimal"
                      min={0}
                      step={0.0001}
                      value={estFpa}
                      onChange={(e) => setEstFpa(e.target.value)}
                      className="w-full min-h-[48px] px-3 rounded-xl bg-surface border border-line font-mono-tabular text-sm font-semibold focus:outline-none focus:border-oneui"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="estimator-qta"
                      className="block text-xs font-medium"
                    >
                      QTA (Rs/unit)
                    </label>
                    <input
                      id="estimator-qta"
                      type="number"
                      inputMode="decimal"
                      min={0}
                      step={0.0001}
                      value={estQta}
                      onChange={(e) => setEstQta(e.target.value)}
                      className="w-full min-h-[48px] px-3 rounded-xl bg-surface border border-line font-mono-tabular text-sm font-semibold focus:outline-none focus:border-oneui"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="estimator-duty"
                      className="block text-xs font-medium"
                    >
                      Duty (%)
                    </label>
                    <input
                      id="estimator-duty"
                      type="number"
                      inputMode="decimal"
                      min={0}
                      max={10}
                      step={0.1}
                      value={estDutyPct}
                      onChange={(e) => setEstDutyPct(e.target.value)}
                      className="w-full min-h-[48px] px-3 rounded-xl bg-surface border border-line font-mono-tabular text-sm font-semibold focus:outline-none focus:border-oneui"
                    />
                  </div>
                </div>
                <label className="flex items-start gap-2 text-xs text-ink-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={estFiler}
                    onChange={(e) => setEstFiler(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#2FB457]"
                  />
                  <span>
                    I am on the FBR Active Taxpayers List (filer) — no 7.5%
                    income tax above Rs 25,000.
                  </span>
                </label>
                <p className="text-xs text-ink-3">
                  FPA and QTA are pre-filled with the November 2026 figures
                  (Rs 2.3673 and Rs 0.5194 per unit). Duty defaults to 0% — it
                  was removed from most Punjab bills in July 2025; add 1.5%
                  only if your bill still shows a duty line.
                </p>
              </div>

              <button
                type="button"
                onClick={handleEstimatorReset}
                className="min-h-[40px] px-5 rounded-full bg-surface-2 border border-line text-sm font-medium text-ink-2 hover:text-ink transition-colors"
              >
                Reset to November 2026 defaults
              </button>
            </div>

            <div
              aria-live="polite"
              className="bg-surface-2 rounded-2xl border border-line p-6 space-y-4"
            >
              <div>
                <div className="text-base font-medium text-ink">
                  Your estimated bill
                </div>
                <div className="text-xs text-ink-3 mt-0.5">
                  {estimate.slabLabel}
                </div>
              </div>
              <div className="text-3xl font-semibold font-mono-tabular text-oneui">
                {formatPKR(estimate.totalEstimatedBill)}
              </div>
              <div className="text-sm text-ink-2">
                About{" "}
                <span className="font-mono-tabular font-semibold text-ink">
                  Rs {estimate.effectiveRatePerUnit}
                </span>{" "}
                per unit
              </div>
              <dl className="divide-y divide-line text-sm">
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-ink-2">Energy cost</dt>
                  <dd className="font-mono-tabular font-semibold text-ink">
                    {formatPKR(estimate.energyCost)}
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-ink-2">Fixed charge</dt>
                  <dd className="font-mono-tabular font-semibold text-ink">
                    {estimate.fixedCharges > 0
                      ? formatPKR(estimate.fixedCharges)
                      : "Rs 0 — no fixed charge"}
                  </dd>
                </div>
                {estimate.fpaAmount > 0 && (
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-ink-2">Fuel adjustment (FPA)</dt>
                    <dd className="font-mono-tabular font-semibold text-ink">
                      {formatPKR(estimate.fpaAmount)}
                    </dd>
                  </div>
                )}
                {estimate.qtaAmount > 0 && (
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-ink-2">Quarterly adjustment (QTA)</dt>
                    <dd className="font-mono-tabular font-semibold text-ink">
                      {formatPKR(estimate.qtaAmount)}
                    </dd>
                  </div>
                )}
                {estimate.fcSurcharge > 0 && (
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-ink-2">FC surcharge</dt>
                    <dd className="font-mono-tabular font-semibold text-ink">
                      {formatPKR(estimate.fcSurcharge)}
                    </dd>
                  </div>
                )}
                {estimate.electricityDuty > 0 && (
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-ink-2">Electricity duty</dt>
                    <dd className="font-mono-tabular font-semibold text-ink">
                      {formatPKR(estimate.electricityDuty)}
                    </dd>
                  </div>
                )}
                {estimate.gstAmount > 0 && (
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-ink-2">GST (18%)</dt>
                    <dd className="font-mono-tabular font-semibold text-ink">
                      {formatPKR(estimate.gstAmount)}
                    </dd>
                  </div>
                )}
                {estimate.incomeTax > 0 && (
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-ink-2">Income tax (7.5%, non-filer)</dt>
                    <dd className="font-mono-tabular font-semibold text-ink">
                      {formatPKR(estimate.incomeTax)}
                    </dd>
                  </div>
                )}
              </dl>
              {estimate.minimumChargeApplied && (
                <p className="text-xs font-semibold text-ink-2">
                  Lifeline minimum bill of Rs 75 applies.
                </p>
              )}
              <p className="text-xs text-ink-3">
                {TARIFF_SOURCE}. Lifeline homes pay no GST, fuel or quarterly
                adjustment. Arrears, late surcharge and instalments are not
                included.
              </p>
            </div>
          </div>
          <p className="text-xs text-ink-3 mt-6">
            <strong>Estimate only; your official bill is the amount to
            pay.</strong> The fuel and quarterly adjustments change every
            month or quarter — if your bill shows different figures, type
            them in above.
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
              <div className="text-sm font-medium text-ink">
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
                <span className="text-base font-medium text-ink">Summer</span>
                {isSummer && (
                  <span className="ml-auto text-xs font-medium text-oneui bg-oneui-soft rounded-full px-3 py-1">
                    Current season
                  </span>
                )}
              </div>
              <div className="text-xl font-semibold font-mono-tabular text-ink">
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
                <span className="text-base font-medium text-ink">Winter</span>
                {!isSummer && (
                  <span className="ml-auto text-xs font-medium text-oneui bg-oneui-soft rounded-full px-3 py-1">
                    Current season
                  </span>
                )}
              </div>
              <div className="text-xl font-semibold font-mono-tabular text-ink">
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
            <h3 className="text-base font-medium text-ink mb-3">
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

      {/* 9. Payment verification and helpline shortcuts */}
      <section
        aria-label="Payment verification and helpline shortcuts"
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div className="bg-oneui-green-soft rounded-3xl border border-line shadow-oneui p-6 sm:p-8 flex flex-col justify-between gap-6 text-center">
          <div className="space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-oneui">
              Payment Verification
            </div>
            <h2 className="text-2xl font-semibold tracking-[-0.01em]">
              Check Your Bill Payment Status
            </h2>
            <p className="text-sm text-ink-2">
              Keep track of your electricity bill payments and avoid late
              fees. Verify and mark bills paid in seconds.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab("status")}
            className="w-full min-h-[42px] px-5 py-2 rounded-full border border-oneui/40 bg-transparent text-oneui hover:bg-oneui-soft font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors"
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>Check If Bill Paid or Not</span>
          </button>
        </div>

        <div className="bg-oneui-teal-soft rounded-3xl border border-line shadow-oneui p-6 sm:p-8 flex flex-col justify-between gap-6 text-center">
          <div className="space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-oneui-teal">
              Electricity Help
            </div>
            <h2 className="text-2xl font-semibold tracking-[-0.01em]">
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
            className="w-full min-h-[42px] px-5 py-2 rounded-full border border-oneui-teal/40 bg-transparent text-oneui-teal hover:bg-oneui-teal-soft font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Headphones className="w-4 h-4" aria-hidden="true" />
            <span>View Help Center &amp; Helplines</span>
          </button>
        </div>
      </section>

      {/* 10. Latest Bill Guides — article cards (restored Push 12 teaser, reborn as guide cards) */}
      <section aria-label="Latest bill guides" className="space-y-8">
        <SectionHead
          eyebrow="Bill Guides"
          title={
            <>
              Latest <span className="text-oneui">Bill Guides</span>
            </>
          }
          intro="Six plain-language guides to reading your bill, staying protected and dealing with the companies."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GUIDE_CARDS.map((card) => (
            <a
              key={card.path}
              href={toHref(card.path)}
              className="disco-card group bg-surface rounded-3xl border border-line shadow-oneui overflow-hidden flex flex-col text-left"
            >
              <div
                className={`relative h-36 sm:h-40 bg-gradient-to-br ${card.coverClass} flex items-center justify-center overflow-hidden shrink-0`}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse 120% 100% at 50% 30%, rgba(255,255,255,0.55), rgba(255,255,255,0))",
                  }}
                  aria-hidden="true"
                />
                <card.icon
                  className={`relative w-12 h-12 ${card.iconClass}`}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </div>
              <div className="p-5 space-y-2.5 flex flex-col flex-1">
                <span
                  className={`self-start inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-[0.08em] ${card.pillClass}`}
                >
                  {card.pill}
                </span>
                <h3 className="text-base font-semibold leading-snug tracking-[-0.01em] text-ink group-hover:text-oneui transition-colors">
                  {card.title}
                </h3>
                <p className="text-sm text-ink-2 leading-relaxed line-clamp-2">
                  {card.excerpt}
                </p>
              </div>
              <div className="mt-auto flex items-center justify-between gap-2 border-t border-line px-5 py-3.5">
                <span className="inline-flex items-center gap-1.5 text-xs text-ink-3">
                  <CalendarDays
                    className="w-3.5 h-3.5"
                    aria-hidden="true"
                  />
                  3 Dec 2026 · MYBIILS
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-oneui">
                  Read the guide
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </a>
          ))}
        </div>
        <div className="text-center">
          <a
            href={toHref("/guides/")}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-5 rounded-full border border-line bg-surface text-sm font-medium text-ink-2 hover:border-oneui hover:text-oneui transition-colors"
          >
            Browse all bill guides
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* 11. FAQs — questions + bill guides & tips (merged, old One UI design) */}
      <section aria-label="Frequently asked questions" className="space-y-6">
        <div className="mx-1 space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-oneui">
            Questions
          </p>
          <h2 className="text-xl leading-[1.45] font-semibold tracking-[-0.01em] text-ink">
            Frequently asked questions
          </h2>
          <p className="text-[13.5px] font-normal text-ink-3">
            Understand your bill, lower your bill.
          </p>
        </div>
        <div className="space-y-2.5">
          {FAQ_ITEMS.map((item, idx) => {
            const expanded = openItem === idx;
            return (
              <div
                key={item.q}
                className="bg-surface rounded-[22px] border border-line shadow-oneui overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpenItem(expanded ? null : idx)}
                  className="w-full min-h-[48px] flex items-center justify-between gap-3 text-left px-5 py-3 font-medium text-[15px] text-ink"
                >
                  <span>{item.q}</span>
                  <span
                    aria-hidden="true"
                    className="w-[30px] h-[30px] shrink-0 rounded-full bg-surface-2 grid place-items-center"
                  >
                    <ChevronDown
                      className={`w-4 h-4 text-ink-3 transition-transform ${
                        expanded ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>
                {expanded && (
                  <div className="px-5 pb-5 text-[14.5px] text-ink-2 leading-relaxed space-y-2.5">
                    {item.body}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
