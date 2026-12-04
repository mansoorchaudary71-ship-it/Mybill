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
  Gauge,
  CalendarDays,
} from "lucide-react";
import {
  FETCH_PROVIDERS,
  PROVIDERS,
  ProviderCategory,
  ProviderInfo,
  formatPKR,
  validateReferenceNumber,
} from "../utils/providers";
import { EstimatorPanel } from "./tools/EstimatorPanel";
import { MeterLogPredictor } from "./tools/MeterLogPredictor";
import {
  PEAK_PERIODS,
  peakHoursLabel,
  peakPeriodForMonth,
} from "../utils/peakHours";
import {
  TrackedBill,
  loadSavedRefs,
  saveSavedRefs,
  type SavedRef,
} from "../utils/billStorage";
import { CompanyIdentityCard, ProviderLogo } from "./ProviderIdentity";
import { FAQS } from "./GuidesView";
import { FaqAccordion } from "./ContentBlocks";
import { toHref, publicAsset } from "../router/router";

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

/** Hero carousel slides: MyBillPak's own copy. The gradient is uniform —
 * emerald to ocean blue — on the carousel surface, not per slide. */
const HERO_SLIDES: Array<{
  title: string;
  accent: string;
  text: string;
}> = [
  {
    title: "Check your electricity bill.",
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
 * billhelp.pk. Cover art is a flat SVG illustration per guide
 * (public/guides/*.svg, no external images, no fake numbers or logos).
 * Date is the day the guide pages were published (3 Dec 2026,
 * commit 481bcf6c); attribution is MyBillPakPak only.
 */
const GUIDE_CARDS: Array<{
  path: string;
  pill: string;
  pillClass: string;
  cover: string;
  title: string;
  excerpt: string;
}> = [
  {
    path: "/guides/protected-vs-unprotected-electricity-slabs/",
    pill: "Slabs",
    pillClass: "bg-oneui-green-soft text-oneui-green",
    cover: "/guides/slabs.svg",
    title: "Protected vs Unprotected Electricity Slabs",
    excerpt:
      "Protected or unprotected? The 200-unit rule, the 6-month test and the 200-vs-201 unit bill jump — worked out from the Feb 2026 NEPRA tariff.",
  },
  {
    path: "/guides/electricity-bill-taxes-fca-qta-explained/",
    pill: "Taxes & FCA",
    pillClass: "bg-oneui-amber-soft text-oneui-amber",
    cover: "/guides/taxes-fca-qta.svg",
    title: "Electricity Bill Taxes, FCA & QTA Explained",
    excerpt:
      "Every line on your electricity bill explained: FPA/FCA, QTA, FC surcharge, fixed charge, 18% GST and income tax — plus the PTV fee, removed in July 2025.",
  },
  {
    path: "/guides/find-reference-number-consumer-id/",
    pill: "Reference No.",
    pillClass: "bg-oneui-sky-soft text-oneui-sky",
    cover: "/guides/find-reference-number.svg",
    title: "Find Your Reference Number & Consumer ID",
    excerpt:
      "Where the 14-digit reference number, the 10-digit consumer ID and K-Electric's 13-digit account number sit on your bill — and what to do if the bill is lost.",
  },
  {
    path: "/guides/wapda-peak-hours-schedule/",
    pill: "Peak Hours",
    pillClass: "bg-oneui-violet-soft text-oneui-violet",
    cover: "/guides/peak-hours.svg",
    title: "WAPDA Peak Hours Schedule 2026",
    excerpt:
      "Seasonal time-of-use peak hours for all DISCOs and K-Electric: Dec–Feb 5–9 PM, Mar–May and Sep–Nov 6–10 PM, Jun–Aug 7–11 PM, plus who actually pays them.",
  },
  {
    path: "/guides/new-electricity-connection-enc-guide/",
    pill: "New Connection",
    pillClass: "bg-oneui-teal-soft text-oneui-teal",
    cover: "/guides/new-connection.svg",
    title: "New Electricity Connection (ENC) Guide",
    excerpt:
      "Apply for a new electricity connection online on PITC's ENC portal: which portal for your DISCO, the documents, the demand notice and the timelines.",
  },
  {
    path: "/guides/utility-helplines-complaint-numbers/",
    pill: "Helplines",
    pillClass: "bg-oneui-red-soft text-oneui-red",
    cover: "/guides/helplines.svg",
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
      className="bg-surface rounded-3xl border border-line shadow-oneui p-5 sm:p-6 space-y-4"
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
        <input
          id="saved-ref-number"
          type="text"
          inputMode="numeric"
          value={ref}
          onChange={(e) => {
            setRef(e.target.value);
            setError(null);
          }}
          placeholder="14-digit reference number"
          className="flex-1 min-h-[48px] px-4 rounded-2xl bg-surface-2 border border-line text-[15px] font-semibold font-mono-tabular text-ink placeholder:text-ink-3 placeholder:font-medium focus:outline-none focus:border-oneui"
        />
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
          className="flex items-center gap-2 bg-oneui-red-soft text-oneui-red font-semibold text-sm px-4 py-2 rounded-[14px]"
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
                  className="inline-flex items-center gap-1.5 font-medium text-ink hover:text-oneui"
                  aria-label={`Check ${chip.label} bill, ${p?.name ?? chip.providerId} ${chip.referenceNumber}`}
                >
                  <span className="text-oneui font-semibold">{chip.label}</span>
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
                    className="w-6 h-6 inline-flex items-center justify-center rounded-full text-ink-3 hover:text-oneui-red hover:bg-oneui-red-soft text-sm leading-none"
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

/** The 5 bill hubs, as overview cards on the home page. */
const HUB_CARDS: Array<{ href: string; title: string; text: string }> = [
  {
    href: "/electricity-bills/",
    title: "Electricity",
    text: "All 11 DISCOs — live bill check, the Feb 2026 tariff and the slab guides.",
  },
  {
    href: "/gas-bills/",
    title: "Gas",
    text: "SNGPL & SSGC — who serves you, the OGRA tariff and helpline 1199.",
  },
  {
    href: "/water-bills/",
    title: "Water & Sanitation",
    text: "WASA by city and KWSC Karachi — helpline 1334 and the official portals.",
  },
  {
    href: "/internet-bills/",
    title: "Telecom / Internet",
    text: "PTCL and Nayatel — helplines 1218 and 1441, and what to do when it is down.",
  },
  {
    href: "/suthra-punjab/",
    title: "Municipal / Civic",
    text: "Suthra Punjab sanitation — the monthly fee, PSID bill check and helpline 1139.",
  },
];

/** "How to Check & Download Duplicate Bills in 3 Steps" — home section. */
const CHECK_STEPS: Array<{ n: string; title: string; text: string }> = [
  {
    n: "1",
    title: "Select Company",
    text: "Pick your electricity company from the checker above — IESCO, LESCO, MEPCO and the other 8 DISCOs.",
  },
  {
    n: "2",
    title: "Enter Reference / Consumer ID",
    text: "Type the 14-digit reference number (or the 10-digit consumer ID) from the top-left box of any old bill.",
  },
  {
    n: "3",
    title: "View, Print, or Save PDF",
    text: "Your real bill opens from the official portal — check the amount and due date, then print it or download the PDF.",
  },
];

export function HomeView({
  onOpenProvider,
  onNavigateTab,
  trackedBills,
  recentRefs,
}: HomeViewProps) {
  // Provider grid: every company in the registry, filtered by the
  // category tabs below. DISCOs fetch the bill in-site; every other
  // provider hands off to its own verified portal from its page.
  const [providerTab, setProviderTab] = useState<"all" | ProviderCategory>(
    "all",
  );
  const PROVIDER_TABS: Array<{
    key: "all" | ProviderCategory;
    label: string;
  }> = [
    { key: "all", label: "All" },
    { key: "electricity", label: "Electricity" },
    { key: "gas", label: "Gas" },
    { key: "water", label: "Water & WASA" },
    { key: "internet", label: "Telecom & Internet" },
    { key: "cellular", label: "Cellular" },
    { key: "sanitation", label: "Sanitation" },
  ];
  const categoryProviders: ProviderInfo[] =
    providerTab === "all"
      ? PROVIDERS
      : PROVIDERS.filter((p) => p.category === providerTab);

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

  // Peak hours: live Pakistan time (Asia/Karachi), checked every 30 s.
  // The clock starts after mount so the server HTML and the first
  // client render match (no hydration mismatch from the live time).
  // Windows come from the single source of truth in
  // src/utils/peakHours.ts (four NEPRA periods).
  const [mounted, setMounted] = useState(false);
  const [pkNow, setPkNow] = useState<Date | null>(null);
  useEffect(() => {
    setMounted(true);
    setPkNow(new Date());
    const timer = window.setInterval(() => setPkNow(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);
  const pkParts = pkNow
    ? new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Karachi",
        hour: "numeric",
        minute: "2-digit",
        hour12: false,
        month: "numeric",
      }).formatToParts(pkNow)
    : [];
  const pkHour = Number(pkParts.find((p) => p.type === "hour")?.value ?? 0);
  const pkMonth = Number(pkParts.find((p) => p.type === "month")?.value ?? 1);
  const peakPeriod = peakPeriodForMonth(pkMonth);
  const inPeak =
    mounted &&
    pkHour >= peakPeriod.startHour &&
    pkHour < peakPeriod.endHour;
  const pkClock = pkNow
    ? new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Karachi",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(pkNow)
    : "--:--";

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
              className="flex gap-1 overflow-x-auto rounded-xl bg-[#F1F5F9] dark:bg-white/5 border border-line p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {FETCH_PROVIDERS.map((p) => {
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
                    className={`disco-card flex-none inline-flex items-center gap-2 h-9 pl-2 pr-3.5 rounded-lg text-[13px] font-medium whitespace-nowrap transition-colors ${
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
        aria-label="MyBillPak highlights"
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
        className="relative mx-auto w-[calc(100%-32px)] sm:w-full sm:max-w-[720px] rounded-[14px] overflow-hidden"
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

      {/* Saved reference numbers — label a number once, one-tap lookup after */}
      <SavedRefsBar trackedBills={visibleTrackedBills} onOpenProvider={onOpenProvider} />

      {/* 3. All providers — category filter tabs above the grid */}
      <section aria-label="All providers">
        <div className="flex items-baseline justify-between gap-3 mx-1 mb-[14px]">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.01em] text-ink">
              All providers
            </h2>
            <p className="text-[13.5px] font-normal text-ink-3 mt-0.5">
              Tap a provider to check its bill
            </p>
          </div>
          <span className="text-[13px] font-medium text-ink-3 whitespace-nowrap">
            {categoryProviders.length} providers
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Filter providers by category"
          className="flex gap-1 overflow-x-auto rounded-xl bg-[#F1F5F9] dark:bg-white/5 border border-line p-1 mb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {PROVIDER_TABS.map((tab) => {
            const active = tab.key === providerTab;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setProviderTab(tab.key)}
                className={`flex-none inline-flex items-center h-9 px-3.5 rounded-lg text-[13px] font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "bg-white dark:bg-surface-2 text-ink border-oneui shadow-sm"
                    : "text-ink-2 hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(158px,1fr))]">
          {categoryProviders.map((provider) => (
            <CompanyIdentityCard
              key={provider.id}
              provider={provider}
              onOpen={onOpenProvider}
            />
          ))}
        </div>
      </section>

      {/* 4. Explore MyBillPak — real links to hubs, tools, top utilities, guides (SEO internal linking) */}
      <section aria-label="Explore MyBillPak">
        <div className="flex items-baseline justify-between gap-3 mx-1 mb-[14px]">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.01em] text-ink">
              Explore MyBillPak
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
                { label: "Suthra Punjab", href: "/suthra-punjab/" },
                { label: "Help Center", href: "/help-center/" },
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
                {
                  label: "Peak Hours",
                  href: "/tools/peak-hours/",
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
                {
                  label: "Correct a Wrong Meter Reading",
                  href: "/guides/correct-wrong-meter-reading-overbilling/",
                },
                {
                  label: "Net Metering & Solar Export",
                  href: "/guides/net-metering-solar-import-export-readings/",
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
                    className="min-h-[36px] inline-flex items-center px-3.5 rounded-lg border border-line bg-surface text-xs font-medium text-ink-2 hover:border-oneui hover:text-oneui transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How to check & download duplicate bills in 3 steps */}
      <section aria-label="How to check and download duplicate bills">
        <SectionHead
          eyebrow="How It Works"
          title={
            <>
              Check &amp; Download Duplicate Bills in{" "}
              <span className="text-oneui">3 Steps</span>
            </>
          }
          intro="No sign-up, no queue — your real bill from the official portal, in under a minute."
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
          {CHECK_STEPS.map((step) => (
            <div
              key={step.n}
              className="bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-3"
            >
              <span className="w-10 h-10 rounded-full bg-oneui-soft text-oneui inline-flex items-center justify-center text-base font-semibold">
                {step.n}
              </span>
              <h3 className="text-base font-semibold text-ink">{step.title}</h3>
              <p className="text-sm text-ink-2 leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bill hubs — all five, including the new civic hub */}
      <section aria-label="Bill hubs">
        <SectionHead
          eyebrow="All Your Bills"
          title={
            <>
              Every Bill, <span className="text-oneui">One Place</span>
            </>
          }
          intro="Electricity, gas, water, internet and civic services — each hub explains who supplies it, what it costs and where to check it."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
          {HUB_CARDS.map((hub) => (
            <a
              key={hub.href}
              href={toHref(hub.href)}
              className="disco-card group bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-2 text-left"
            >
              <h3 className="text-base font-semibold text-ink group-hover:text-oneui transition-colors">
                {hub.title}
              </h3>
              <p className="text-sm text-ink-2 leading-relaxed">{hub.text}</p>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-oneui pt-1">
                Open hub
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </a>
          ))}
          <a
            href={toHref("/help-center/")}
            className="disco-card group bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-2 text-left"
          >
            <h3 className="text-base font-semibold text-ink group-hover:text-oneui transition-colors">
              Help Center
            </h3>
            <p className="text-sm text-ink-2 leading-relaxed">
              Every utility helpline, SMS code and complaint portal — 118,
              1199, 1218, 1334, 1139 and the regulators — in one searchable
              table.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-oneui pt-1">
              Search helplines
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </a>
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
          <MeterLogPredictor idPrefix="home-log" />
          <p className="text-xs text-ink-3 mt-6">
            <strong>Estimate only; actual bill may differ.</strong> The
            forecast assumes a 30-day billing cycle and is priced on the
            current NEPRA tariff with the November 2026 fuel adjustment (Rs
            2.3673/unit) and the September–November 2026 quarterly adjustment
            (Rs 0.5194/unit). Arrears on a real bill are not included. Your
            readings are stored only in this browser, and the same log is
            shared with the{" "}
            <a href={toHref("/tools/meter-reading-tracker/")} className="font-medium text-oneui hover:underline">
              Meter Reading Tracker tool page
            </a>
            .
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
          intro="Type your units — or two meter readings — and see what the month should cost: energy, fixed charge, adjustments and taxes, line by line, on the current NEPRA tariff. The total updates as you type."
        />
        <div className="bg-surface rounded-3xl border border-line shadow-oneui p-6 sm:p-8">
          <EstimatorPanel idPrefix="estimator" />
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
                {!mounted
                  ? "Checking Pakistan time…"
                  : inPeak
                    ? "Peak hours are on right now — electricity costs more per unit."
                    : "Off-peak right now — the cheaper window is open."}
              </div>
              <div className="text-xs text-ink-3">
                {mounted
                  ? `${peakPeriod.label} schedule · Pakistan time (Asia/Karachi).`
                  : "Pakistan time (Asia/Karachi)."}
              </div>
            </div>
            <span className="text-xs font-mono-tabular font-semibold text-ink-3 ml-auto shrink-0">
              {pkClock} PKT
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PEAK_PERIODS.map((period) => {
              const current = mounted && period.label === peakPeriod.label;
              return (
                <div
                  key={period.label}
                  className="bg-surface-2 rounded-2xl border border-line p-5 space-y-2"
                >
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="w-11 h-11 rounded-[12px] bg-oneui-amber-soft text-oneui-amber inline-flex items-center justify-center">
                      <Clock className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="text-base font-medium text-ink">
                      {period.label}
                    </span>
                    {current && (
                      <span className="ml-auto text-xs font-medium text-oneui bg-oneui-soft rounded-full px-3 py-1">
                        Current season
                      </span>
                    )}
                  </div>
                  <div className="text-xl font-semibold font-mono-tabular text-ink">
                    {peakHoursLabel(period)}
                  </div>
                  <p className="text-xs text-ink-3">{period.monthsLabel}</p>
                  <p className="text-sm text-ink-2">{period.blurb}</p>
                </div>
              );
            })}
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
              <img
                src={publicAsset(card.cover)}
                alt={card.title}
                loading="lazy"
                className="h-36 sm:h-40 w-full object-cover shrink-0"
              />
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
                  3 Dec 2026 · MyBillPakPak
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
            className="inline-flex items-center gap-1.5 min-h-[40px] px-5 rounded-lg border border-line bg-surface text-sm font-medium text-ink-2 hover:border-oneui hover:text-oneui transition-colors"
          >
            Browse all bill guides
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>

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
