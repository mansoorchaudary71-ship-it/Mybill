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
import { EstimatorPanel } from "./tools/EstimatorPanel";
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
import { TelecomCompanies } from "./TelecomCompanies";
// HubSearch is lazy: its code (and the search index it loads on first
// use) stays out of the client main chunk. The Suspense fallback mirrors
// the search bar, so the prerendered home page still shows it.
const HubSearch = lazy(() =>
  import("./hub/HubSearch").then((m) => ({ default: m.HubSearch })),
);
import { FAQS } from "../data/homeFaqs";
import { FaqAccordion } from "./ContentBlocks";
import { toHref, publicAsset } from "../router/router";
import { ensureWorkerPreconnect } from "../config/billApi";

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
    pillClass: "bg-oneui-green-soft text-oneui-green-text",
    cover: "/guides/slabs.svg",
    title: "Protected vs Unprotected Electricity Slabs",
    excerpt:
      "Protected or unprotected? The 200-unit rule, the 6-month test and the 200-vs-201 unit bill jump — worked out from the Feb 2026 NEPRA tariff.",
  },
  {
    path: "/guides/electricity-bill-taxes-fca-qta-explained/",
    pill: "Taxes & FCA",
    pillClass: "bg-oneui-amber-soft text-oneui-amber-text",
    cover: "/guides/taxes-fca-qta.svg",
    title: "Electricity Bill Taxes, FCA & QTA Explained",
    excerpt:
      "Every line on your electricity bill explained: FPA/FCA, QTA, FC surcharge, fixed charge, 18% GST and income tax — plus the PTV fee, removed in July 2025.",
  },
  {
    path: "/guides/find-reference-number-consumer-id/",
    pill: "Reference No.",
    pillClass: "bg-oneui-sky-soft text-oneui-sky-text",
    cover: "/guides/find-reference-number.svg",
    title: "Find Your Reference Number & Consumer ID",
    excerpt:
      "Where the 14-digit reference number, the 10-digit consumer ID and K-Electric's 13-digit account number sit on your bill — and what to do if the bill is lost.",
  },
  {
    path: "/guides/wapda-peak-hours-schedule/",
    pill: "Peak Hours",
    pillClass: "bg-oneui-orange-soft text-oneui-orange-text",
    cover: "/guides/peak-hours.svg",
    title: "WAPDA Peak Hours Schedule 2026",
    excerpt:
      "Seasonal time-of-use peak hours for all DISCOs and K-Electric: Dec–Feb 5–9 PM, Mar–May and Sep–Nov 6–10 PM, Jun–Aug 7–11 PM, plus who actually pays them.",
  },
  {
    path: "/guides/new-electricity-connection-enc-guide/",
    pill: "New Connection",
    pillClass: "bg-oneui-teal-soft text-oneui-teal-text",
    cover: "/guides/new-connection.svg",
    title: "New Electricity Connection (ENC) Guide",
    excerpt:
      "Apply for a new electricity connection online on PITC's ENC portal: which portal for your DISCO, the documents, the demand notice and the timelines.",
  },
  {
    path: "/guides/utility-helplines-complaint-numbers/",
    pill: "Helplines",
    pillClass: "bg-oneui-red-soft text-oneui-red-text",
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

/** The 5 government & citizen services portals (the hub). Counts are
 * the verified institution counts per portal (10 Dec 2026, v2): 35 +
 * 64 + 29 + 29 + 20 = 177 listings (175 unique pages — SNGPL and SSGC
 * each appear on two portals).
 *
 * NOTE: this list is deliberately hardcoded here instead of importing
 * HUB_PORTALS from src/data/hub/hubTypes.ts — that module statically
 * imports InstitutionPage + PortalPage, so importing it would pull the
 * whole hub chunk into the client main chunk. The emblem paths below
 * mirror hubTypes.ts and must stay in sync with it.
 *
 * Emblems are the verified ORIGINAL state/provincial emblem SVGs in
 * public/emblems/ — never hotlinked, never recoloured or cropped. */
const PORTAL_CARDS: Array<{
  href: string;
  title: string;
  text: string;
  count: number;
  /** Distinct institution categories in this portal (counted from
   * src/data/hub/hub-<portal>{,-v2}.ts, verified 2026-12-15:
   * pak 35/10, punjab 64/11, sindh 29/9, kpk 29/9, balochistan 20/9). */
  categories: number;
  eyebrow: string;
  /** Local original emblem, e.g. "/emblems/punjab.svg". */
  emblem: string;
}> = [
  {
    href: "/pak-portal/",
    title: "Pakistan",
    text: "Federal & nationwide — FBR filer check, PTA IMEI, BISP 8171, HEC attestation, FPSC and more.",
    count: 35,
    categories: 10,
    eyebrow: "Federal Portal",
    emblem: "/emblems/pakistan.svg",
  },
  {
    href: "/punjab-portal/",
    title: "Punjab",
    text: "PLRA land record & Fard, e-Stamping, DLIMS licence, Dastak, PPSC and all 9 BISE boards.",
    count: 64,
    categories: 11,
    eyebrow: "Provincial Portal",
    emblem: "/emblems/punjab.svg",
  },
  {
    href: "/sindh-portal/",
    title: "Sindh",
    text: "Sindh Zameen land record, TRACS e-challan, driving licence, SPSC and the 5 BISE boards.",
    count: 29,
    categories: 9,
    eyebrow: "Provincial Portal",
    emblem: "/emblems/sindh.svg",
  },
  {
    href: "/kpk-portal/",
    title: "Khyber Pakhtunkhwa",
    text: "eFard land record, Zama KP tax app, e-challan, driving licence, KPPSC and 8 BISE boards.",
    count: 29,
    categories: 9,
    eyebrow: "Provincial Portal",
    emblem: "/emblems/khyber-pakhtunkhwa.svg",
  },
  {
    href: "/balochistan-portal/",
    title: "Balochistan",
    text: "Q-WASA water, land record guide, excise vehicle verification, BPSC and BBISE results.",
    count: 20,
    categories: 9,
    eyebrow: "Provincial Portal",
    emblem: "/emblems/balochistan.svg",
  },
];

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
  const [telecomOpen, setTelecomOpen] = useState(false);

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
                ["5", "Government portals"],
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
                <p className="hero3d-prov">SNGPL · Gas</p>
                <p className="hero3d-amt">Rs 3,240</p>
                <p className="hero3d-due">Due 28 Dec</p>
              </div>
              <div className="hero3d-bill hero3d-mid">
                <p className="hero3d-prov">WASA · Water</p>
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

        {/* Telecommunications Companies — L6 Sky Blue Tower light tab (user
            2026-12-16), full width below the DISCO grid, no company
            names on the tab; opens the existing telecom/internet hub. */}
        <button
          type="button"
          onClick={() => setTelecomOpen((v) => !v)}
          aria-expanded={telecomOpen}
          aria-label="Telecommunications Companies — mobile, internet and fibre bills"
          className="group relative mt-10 flex h-[172px] w-full items-center gap-3 overflow-hidden rounded-[22px] border border-[#bae6fd] p-4 text-left text-[#082f49] shadow-[0_16px_36px_rgba(2,132,199,0.14)] transition-transform hover:-translate-y-0.5 sm:gap-5 sm:p-6"
          style={{
            background:
              "linear-gradient(180deg, #e0f2fe, #f0f9ff 65%, #ffffff)",
          }}
        >
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 500 148"
            preserveAspectRatio="xMaxYMid slice"
            aria-hidden="true"
          >
            <defs>
              <filter id="telecom-glow">
                <feGaussianBlur stdDeviation="3" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <g fill="#ffffff" opacity=".9"><ellipse cx="300" cy="24" rx="34" ry="10"/><ellipse cx="322" cy="18" rx="22" ry="9"/><ellipse cx="452" cy="34" rx="30" ry="9"/><ellipse cx="472" cy="28" rx="18" ry="8"/></g>
            <g fill="#7dd3fc">
              <circle cx="90" cy="18" r="1.4" />
              <circle cx="210" cy="11" r="1.2" />
              <circle cx="310" cy="20" r="1.5" />
              <circle cx="470" cy="14" r="1.2" />
            </g>
            <g className="telecom-trail-glow" fill="none" strokeLinecap="round" filter="url(#telecom-glow)">
              <path d="M-10 124 C150 46,300 154,510 50" stroke="#0284c7" strokeWidth="2.4" opacity=".8" />
              <path d="M-10 140 C180 84,340 164,510 86" stroke="#38bdf8" strokeWidth="2" opacity=".75" />
              <path d="M-10 106 C140 24,300 128,510 28" stroke="#f5c542" strokeWidth="1.6" opacity=".55" />
            </g>
            {/* Signal packets gliding along the fibre trails (refined
                glare demo 2026-12-16); hidden under reduced motion. */}
            <circle className="telecom-pulse" r="3" fill="#0369a1" color="#0369a1">
              <animateMotion dur="7.6s" repeatCount="indefinite" path="M-10 124 C150 46,300 154,510 50" />
              <animate attributeName="opacity" values="0;.85;.85;0" keyTimes="0;.14;.86;1" dur="7.6s" repeatCount="indefinite" />
            </circle>
            <circle className="telecom-pulse" r="2.4" fill="#0284c7" color="#0284c7">
              <animateMotion dur="7.6s" begin="2.4s" repeatCount="indefinite" path="M-10 140 C180 84,340 164,510 86" />
              <animate attributeName="opacity" begin="2.4s" values="0;.85;.85;0" keyTimes="0;.14;.86;1" dur="7.6s" repeatCount="indefinite" />
            </circle>
            <circle className="telecom-pulse" r="2.5" fill="#d99a06" color="#d99a06">
              <animateMotion dur="6.4s" begin="1.6s" repeatCount="indefinite" path="M-10 106 C140 24,300 128,510 28" />
              <animate attributeName="opacity" begin="1.6s" values="0;.85;.85;0" keyTimes="0;.14;.86;1" dur="6.4s" repeatCount="indefinite" />
            </circle>
            <circle className="telecom-pulse" r="2.2" fill="#0369a1" color="#0369a1">
              <animateMotion dur="7.6s" begin="4.6s" repeatCount="indefinite" path="M-10 124 C150 46,300 154,510 50" />
              <animate attributeName="opacity" begin="4.6s" values="0;.85;.85;0" keyTimes="0;.14;.86;1" dur="7.6s" repeatCount="indefinite" />
            </circle>
            <g fill="#cdeafb">
              <rect x="272" y="96" width="36" height="52" />
              <rect x="314" y="108" width="26" height="40" />
              <rect x="446" y="84" width="40" height="64" />
              <rect x="0" y="126" width="500" height="22" />
            </g>
            <g fill="#ffffff" opacity=".85">
              <rect x="282" y="106" width="5" height="6" />
              <rect x="294" y="120" width="5" height="6" />
              <rect x="456" y="96" width="5" height="6" />
              <rect x="470" y="112" width="5" height="6" />
              <rect x="456" y="124" width="5" height="6" />
            </g>
            <g fill="#fde68a">
              <rect x="322" y="118" width="4" height="5" />
              <rect x="282" y="134" width="4" height="5" />
            </g>
            <g fill="none" stroke="#075985" strokeWidth="3.2" strokeLinecap="round">
              <path d="M392 148 L412 54 L432 148 M398 118 H426 M403 90 H421 M407 66 H417 M398 118 L421 90 M426 118 L403 90" />
            </g>
            <circle className="telecom-beacon" cx="412" cy="49" r="5.5" fill="#f59e0b" filter="url(#telecom-glow)" />
            <g fill="none" strokeLinecap="round" filter="url(#telecom-glow)">
              <path className="telecom-arc" d="M392 34a28 28 0 0 1 40 0" stroke="#0284c7" strokeWidth="1.6" />
              <path className="telecom-arc telecom-arc-2" d="M380 20a45 45 0 0 1 64 0" stroke="#38bdf8" strokeWidth="1.6" />
              <path className="telecom-arc telecom-arc-3" d="M368 6a62 62 0 0 1 88 0" stroke="#d99a06" strokeWidth="1.6" />
            </g>
          </svg>
          <span
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(240,249,255,.9), rgba(240,249,255,.45) 52%, transparent 76%)",
            }}
            aria-hidden="true"
          />
          {/* Refined signal glare sweeping through the tab (8s cycle,
              soft band + mint echo; off under reduced motion). */}
          <span className="telecom-glare" aria-hidden="true" />
          <span className="telecom-glare telecom-glare-second" aria-hidden="true" />
          <span className="relative z-[3] grid h-[52px] w-[52px] flex-none place-items-center rounded-[16px] border border-[#bae6fd] bg-white/80 shadow-[0_4px_12px_rgba(2,132,199,0.12)] sm:h-[60px] sm:w-[60px] sm:rounded-[19px]">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M12 21 8 8h8l-4 13M9.4 14h5.2M10.4 10.5h3.2" />
              <path d="M5.5 5.5a9 9 0 0 1 13 0" />
            </svg>
          </span>
          <span className="relative z-[3] min-w-0 ">
            <span className="mb-1 block whitespace-nowrap text-[9px] sm:text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#0284c7]">
              Check bill · Free
            </span>
            <span className="block max-w-[148px] sm:max-w-none text-[14px] sm:text-[23px] font-bold leading-[1.12] tracking-[-0.02em]">
              Telecommunications Companies
            </span>
            <span className="mt-2.5 flex flex-nowrap gap-1.5">
              {["Mobile", "Internet", "Fibre"].map((chip) => (
                <span
                  key={chip}
                  className="rounded-full bg-white/75 px-2.5 py-1.5 text-[10px] sm:px-3 sm:text-[10.5px] font-bold text-[#075985]"
                >
                  {chip}
                </span>
              ))}
            </span>
          </span>
          <span className="relative z-[3] ml-auto flex-none rounded-full bg-[#0284c7] whitespace-nowrap px-2.5 py-2 text-[11px] sm:text-[12.5px] font-extrabold text-white shadow-[0_8px_18px_rgba(2,132,199,0.35)] transition-transform group-hover:translate-x-0.5 sm:px-[17px] sm:py-[11px]">
            {telecomOpen ? "Close ↑" : "View companies ↓"}
          </span>
        </button>
        {telecomOpen && (
          <div className="mt-4 rounded-[22px] border border-line bg-surface p-4 sm:p-5">
            <TelecomCompanies />
            <a href={toHref("/internet-bills/")} className="mt-4 inline-flex text-[13px] font-bold text-teal-700 dark:text-teal-300">Open Telecommunications Companies hub →</a>
          </div>
        )}
      </section>


      {/* Bill hubs — all five, including the new civic hub */}
      <section aria-label="Bill hubs">
        <SectionHead
          eyebrow="All Your Bills"
          title={
            <>
              Every Bill, <span className="text-teal-600 dark:text-teal-400">One Place</span>
            </>
          }
          intro="Electricity, gas, water, internet and civic services — each hub explains who supplies it, what it costs and where to check it."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
          {HUB_CARDS.map((hub) => (
            <a
              key={hub.href}
              href={toHref(hub.href)}
              className="disco-card group bg-surface rounded-[22px] border border-slate-200/80 dark:border-line shadow-sm p-5 space-y-1.5 text-left"
            >
              <h3 className="text-base font-semibold text-ink group-hover:text-oneui-text transition-colors">
                {hub.title}
              </h3>
              <p className="text-sm text-ink-2 leading-relaxed">{hub.text}</p>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-oneui-text pt-1">
                Open hub
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </a>
          ))}
          <a
            href={toHref("/help-center/")}
            className="disco-card group bg-surface rounded-[22px] border border-slate-200/80 dark:border-line shadow-sm p-5 space-y-1.5 text-left"
          >
            <h3 className="text-base font-semibold text-ink group-hover:text-oneui-text transition-colors">
              Help Center
            </h3>
            <p className="text-sm text-ink-2 leading-relaxed">
              Every utility helpline, SMS code and complaint portal — 118,
              1199, 1218, 1334, 1139 and the regulators — in one searchable
              table.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-oneui-text pt-1">
              Search helplines
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </a>
        </div>
      </section>

      {/* Government & citizen services — the 5-portal hub: live search
          across all 177 institutions, then one card per portal. */}
      <section aria-label="Government and citizen services" className="space-y-8">
        <SectionHead
          eyebrow="Government Services"
          title={
            <>
              Government &amp; Citizen Services,{" "}
              <span className="text-teal-600 dark:text-teal-400">
                All of Pakistan
              </span>
            </>
          }
          intro="Federal and provincial services in one place — land record, licences, results, jobs and welfare. Every page links to the department's own official portal; MyBillPak runs none of these services."
        />
        <Suspense
          fallback={
            <div className="space-y-3">
              <div className="search-bar flex min-w-0 items-center gap-1 rounded-full py-1.5 pl-6 pr-1.5">
                <input
                  type="search"
                  disabled
                  placeholder='Search all services — try "Fard", "Vehicle", "e-Stamp", "LESCO", "PPSC", "e-Pay", "IMEI"…'
                  aria-label="Search all government services"
                  className="min-w-0 flex-1 bg-transparent py-3 text-base font-medium text-ink placeholder:font-normal placeholder:text-ink-3 focus:outline-none"
                />
                <span className="search-bar-seg hidden cursor-default min-[420px]:block" aria-hidden="true">
                  All
                </span>
                <span className="search-bar-btn" aria-hidden="true">
                  <Search className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <p className="text-sm text-ink-3">
                Search 177 government services across Pakistan — by name,
                acronym or task.
              </p>
            </div>
          }
        >
          <HubSearch />
        </Suspense>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {PORTAL_CARDS.map((portal, i) => (
            <a
              key={portal.href}
              href={toHref(portal.href)}
              className="portal-card portal-4c disco-card group relative flex flex-col overflow-hidden text-left"
            >
              {/* 4C Vertical Index Rail (user 2026-12-15): rotated
                  index rail, centred emblem watermark, ruled stats,
                  underlined CTA. Hover: lift, gold border, rail
                  turns gold. */}
              <span className="portal-4c-rail" aria-hidden="true">
                <span>{String(i + 1).padStart(2, "0")} — {portal.eyebrow}</span>
              </span>
              <img
                src={publicAsset(portal.emblem)}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="portal-4c-wm"
              />
              <span className="portal-4c-body relative z-[2] flex flex-1 flex-col">
                <span className="flex min-w-0 items-center gap-2.5">
                  <span className="medallion inline-flex h-11 w-11 shrink-0 items-center justify-center p-2">
                    <img
                      src={publicAsset(portal.emblem)}
                      alt={`${portal.title} government emblem`}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <h3 className="font-display min-w-0 text-[24px] font-extrabold leading-tight tracking-tight text-[#0b2e1f] dark:text-[#e6f4e8]">
                    {portal.title}
                  </h3>
                </span>
                <span className="portal-4c-rule" aria-hidden="true" />
                <p className="flex-1 text-[14px] leading-relaxed line-clamp-3 text-[#3d4a41] dark:text-ink-2">
                  {portal.text}
                </p>
                <span className="portal-4c-stats mt-3 grid grid-cols-3">
                  <span className="portal-4c-stat min-w-0">
                    <b>{portal.count}</b>
                    <span>Services</span>
                  </span>
                  <span className="portal-4c-stat min-w-0">
                    <b>{portal.categories}</b>
                    <span>Groups</span>
                  </span>
                  <span className="portal-4c-stat min-w-0">
                    <b>Free</b>
                    <span>No login</span>
                  </span>
                </span>
                <span className="portal-4c-cta mt-3 inline-flex items-center gap-1.5 text-[14px] font-extrabold text-[#0b2e1f] dark:text-[#e6f4e8]">
                  <u>Open portal</u>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </span>
            </a>
          ))}
          <a
            href={toHref("/disclaimer/")}
            className="disco-card group bg-surface rounded-[22px] border border-slate-200/80 dark:border-line shadow-sm p-6 space-y-2 text-left"
          >
            <h3 className="text-[17px] font-semibold text-ink group-hover:text-oneui-text transition-colors">
              Independent directory
            </h3>
            <p className="text-[14px] text-ink-2 leading-relaxed line-clamp-4">
              MyBillPak is an independent information &amp; utility platform —
              not affiliated with any federal or provincial government
              department. Every portal link opens the department&apos;s own
              official website.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-oneui-text pt-1">
              Read the disclaimer
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </a>
        </div>
      </section>

      {/* 5. Auto-saved references */}
      {(recentRefs.length > 0 || visibleTrackedBills.length > 0) && (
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


      {/* 7. Bill & Slab Estimator */}
      <section aria-label="Electricity bill and slab estimator" className="space-y-8">
        <SectionHead
          eyebrow="Estimate"
          title={
            <>
              Electricity Bill &amp; <span className="text-teal-600 dark:text-teal-400">Slab Estimator</span>
            </>
          }
          intro="Type your units — or two meter readings — and see what the month should cost: energy, fixed charge, adjustments and taxes, line by line, on the current NEPRA tariff. The total updates as you type."
        />
        <div className="bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-6 sm:p-8">
          <EstimatorPanel idPrefix="estimator" />
        </div>
      </section>

      {/* 8. Peak hours */}
      <section aria-label="Electricity peak hours" className="space-y-8">
        <SectionHead
          eyebrow="Daily Info"
          title={
            <>
              Electricity Peak Hours <span className="text-oneui-text">Schedule</span>
            </>
          }
          intro="On time-of-use meters, units consumed during peak hours are billed at a higher rate. This block checks the clock for you — Pakistan time, updated live."
        />
        <div className="bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-6 sm:p-8 space-y-6">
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
                    <span className="w-11 h-11 rounded-[12px] bg-oneui-amber-soft text-oneui-amber-text inline-flex items-center justify-center">
                      <Clock className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="text-base font-medium text-ink">
                      {period.label}
                    </span>
                    {current && (
                      <span className="ml-auto text-xs font-medium text-oneui-text bg-oneui-soft rounded-full px-3 py-1">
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
                <CheckCircle2 className="w-5 h-5 shrink-0 text-oneui-text" aria-hidden="true" />
                <span>
                  <strong className="text-ink">Shift the heavy loads.</strong>{" "}
                  Run the washing machine, iron, water motor and dishwasher
                  outside the peak window — the same work costs less a few hours
                  later.
                </span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 shrink-0 text-oneui-text" aria-hidden="true" />
                <span>
                  <strong className="text-ink">Choose inverter appliances.</strong>{" "}
                  Inverter ACs, fridges and fans sip power instead of gulping
                  it, which matters most when every unit is priced at the peak
                  rate.
                </span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 shrink-0 text-oneui-text" aria-hidden="true" />
                <span>
                  <strong className="text-ink">Pre-cool before peak.</strong>{" "}
                  Run the AC a little cooler in the late afternoon, then raise
                  the thermostat during peak — the room holds its cool while the
                  meter slows down.
                </span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="w-5 h-5 shrink-0 text-oneui-text" aria-hidden="true" />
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

      {/* 9. Helpline shortcuts */}
      <section aria-label="Helpline shortcuts">
        <div className="glow-card rounded-3xl border border-teal-300/20 p-6 sm:p-8 flex flex-col justify-between gap-6 text-center">
          <div className="space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-teal-300">
              Electricity Help
            </div>
            <h2 className="text-2xl font-semibold tracking-[-0.01em] text-white">
              Helplines &amp; Reference Guides
            </h2>
            <p className="text-sm text-slate-300">
              Need help finding your 14-digit reference number, SMS alert code,
              or official complaint helpline?
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab("help")}
            className="w-full min-h-[42px] px-5 py-2 rounded-full border border-teal-300/50 bg-transparent text-teal-200 hover:bg-teal-400/10 font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors"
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
              Latest <span className="text-oneui-text">Bill Guides</span>
            </>
          }
          intro="Six plain-language guides to reading your bill, staying protected and dealing with the companies."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GUIDE_CARDS.map((card) => (
            <a
              key={card.path}
              href={toHref(card.path)}
              className="disco-card group bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm overflow-hidden flex flex-col text-left"
            >
              <img
                src={publicAsset(card.cover)}
                alt={card.title}
                width={800}
                height={450}
                loading="lazy"
                className="h-36 sm:h-40 w-full object-cover shrink-0"
              />
              <div className="p-5 space-y-2.5 flex flex-col flex-1">
                <span
                  className={`self-start inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-[0.08em] ${card.pillClass}`}
                >
                  {card.pill}
                </span>
                <h3 className="text-base font-semibold leading-snug tracking-[-0.01em] text-ink group-hover:text-oneui-text transition-colors">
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
                <span className="inline-flex items-center gap-1 text-xs font-medium text-oneui-text">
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
            className="inline-flex items-center gap-1.5 min-h-[40px] px-5 rounded-lg border border-line bg-surface text-sm font-medium text-ink-2 hover:border-oneui hover:text-oneui-text transition-colors"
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
