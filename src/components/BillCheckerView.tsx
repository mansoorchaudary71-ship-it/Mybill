import { useState, useMemo, useEffect, FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Download,
  BookmarkPlus,
  BookmarkCheck,
  Copy,
  Check,
  RotateCcw,
  ExternalLink,
  ChevronRight,
  Info,
  ShieldCheck,
  FileText,
} from "lucide-react";
import {
  PROVIDERS,
  CATEGORY_LABELS,
  ProviderCategory,
  ProviderInfo,
  buildLiveCheckUrl,
  validateReferenceNumber,
  isPitcDisco,
  formatPKR,
} from "../utils/providers";
import type { RealBill } from "../utils/parseBill";
import {
  BILL_API_CONFIGURED,
  startBillLookup,
  checkBillCaptcha,
  billApiErrorMessage,
} from "../config/billApi";
import { TrackedBill } from "../utils/billStorage";
import { ProviderHeroBanner, ProviderLogo } from "./ProviderIdentity";

interface BillCheckerViewProps {
  trackedBills: TrackedBill[];
  onSaveBill: (bill: TrackedBill) => void;
  prefillLookup?: { providerId: string; referenceNumber?: string } | null;
  onClearPrefill?: () => void;
  onNavigateHome: (category?: ProviderCategory) => void;
  onNavigateAlerts: () => void;
  onRecordRecentRef?: (entry: {
    providerId: string;
    providerName: string;
    referenceNumber: string;
  }) => void;
}

type LookupStage = "idle" | "captcha" | "checking" | "done";

/** Labels for the parsed PITC charges, in bill order. */
const CHARGE_ROWS: Array<{ label: string; key: keyof RealBill["charges"] }> = [
  { label: "Total Electricity Charges", key: "totalElectricityCharges" },
  { label: "Subsidies", key: "subsidies" },
  { label: "Net Electricity Charges", key: "netElectricityCharges" },
  { label: "Taxes", key: "taxes" },
  { label: "Current Bill", key: "currentBill" },
  { label: "Arrears", key: "arrears" },
  { label: "Installment", key: "installment" },
  { label: "Adjustments", key: "adjustments" },
  { label: "W.E Credit", key: "weCredit" },
  { label: "Lock Open Credit", key: "lockOpenCredit" },
  { label: "Total FPA", key: "totalFpa" },
  { label: "Grand Total", key: "grandTotal" },
];

export function BillCheckerView({
  trackedBills,
  onSaveBill,
  prefillLookup,
  onClearPrefill,
  onNavigateHome,
  onNavigateAlerts,
  onRecordRecentRef,
}: BillCheckerViewProps) {
  const [selectedProviderId, setSelectedProviderId] = useState<string>("iesco");
  const [referenceInput, setReferenceInput] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [stage, setStage] = useState<LookupStage>("idle");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [captchaImage, setCaptchaImage] = useState<string | null>(null);
  const [captchaInput, setCaptchaInput] = useState("");
  const [activeBill, setActiveBill] = useState<RealBill | null>(null);
  const [billProvider, setBillProvider] = useState<ProviderInfo | null>(null);
  const [fullBillHtml, setFullBillHtml] = useState<string | null>(null);
  const [showFullBill, setShowFullBill] = useState(false);
  const [portalOnlyRef, setPortalOnlyRef] = useState<string | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);
  const [busy, setBusy] = useState(false);

  const selectedProvider: ProviderInfo = useMemo(
    () => PROVIDERS.find((p) => p.id === selectedProviderId) || PROVIDERS[0],
    [selectedProviderId],
  );

  const siblingProviders = useMemo(
    () =>
      PROVIDERS.filter(
        (p) =>
          p.category === selectedProvider.category &&
          p.id !== selectedProvider.id,
      ),
    [selectedProvider],
  );

  const savedForProvider = useMemo(
    () => trackedBills.filter((b) => b.providerId === selectedProvider.id),
    [trackedBills, selectedProvider.id],
  );

  const inputPlaceholder =
    selectedProvider.expectedDigits.length === 1
      ? `${selectedProvider.expectedDigits[0]} digits`
      : "Your consumer / account number";

  const resetLookup = () => {
    setStage("idle");
    setSessionId(null);
    setCaptchaImage(null);
    setCaptchaInput("");
    setActiveBill(null);
    setBillProvider(null);
    setFullBillHtml(null);
    setShowFullBill(false);
    setPortalOnlyRef(null);
    setBusy(false);
  };

  /** Start a real-bill lookup for a PITC DISCO (captcha step). */
  const startLookup = async (provider: ProviderInfo, cleanedRef: string) => {
    if (!isPitcDisco(provider)) {
      // No in-site check for this company: show its official-portal link.
      setPortalOnlyRef(cleanedRef);
      return;
    }
    if (!BILL_API_CONFIGURED) {
      setErrorMsg(billApiErrorMessage("not_configured"));
      return;
    }
    setBusy(true);
    setErrorMsg(null);
    try {
      const started = await startBillLookup(provider.id, cleanedRef);
      setSessionId(started.sessionId);
      setCaptchaImage(started.captchaImage);
      setCaptchaInput("");
      setStage("captcha");
    } catch (err) {
      setErrorMsg(
        billApiErrorMessage(err instanceof Error ? err.message : "upstream"),
      );
    } finally {
      setBusy(false);
    }
  };

  // Arriving from the home search (or a saved bill): select the company and,
  // when a reference number came with it, start the real lookup at once.
  useEffect(() => {
    if (!prefillLookup) return;
    const found = PROVIDERS.find((p) => p.id === prefillLookup.providerId);
    if (found) {
      resetLookup();
      setSelectedProviderId(found.id);
      const targetRef = prefillLookup.referenceNumber ?? "";
      setReferenceInput(targetRef);
      setErrorMsg(null);
      if (targetRef) {
        const validation = validateReferenceNumber(found, targetRef);
        if (validation.valid) {
          onRecordRecentRef?.({
            providerId: found.id,
            providerName: found.name,
            referenceNumber: validation.cleaned,
          });
          void startLookup(found, validation.cleaned);
        } else {
          setErrorMsg(validation.error || "Please check the reference number format.");
        }
      }
    }
    onClearPrefill?.();
    // startLookup is stable by construction (no changing deps); run once per prefill.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefillLookup, onClearPrefill, onRecordRecentRef]);

  const handleSelectProvider = (provider: ProviderInfo) => {
    resetLookup();
    setSelectedProviderId(provider.id);
    setReferenceInput("");
    setErrorMsg(null);
  };

  const handleCheckSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateReferenceNumber(
      selectedProvider,
      referenceInput,
    );
    if (!validation.valid) {
      setErrorMsg(
        validation.error || "Please check the reference number format.",
      );
      return;
    }
    setErrorMsg(null);
    setActiveBill(null);
    setBillProvider(null);
    setFullBillHtml(null);
    setShowFullBill(false);
    setPortalOnlyRef(null);
    onRecordRecentRef?.({
      providerId: selectedProvider.id,
      providerName: selectedProvider.name,
      referenceNumber: validation.cleaned,
    });
    void startLookup(selectedProvider, validation.cleaned);
  };

  const handleCaptchaSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!sessionId) return;
    const code = captchaInput.trim().toUpperCase();
    if (!/^[A-Z0-9]{6}$/.test(code)) {
      setErrorMsg("Please type the 6 characters shown in the security code image.");
      return;
    }
    setBusy(true);
    setErrorMsg(null);
    setStage("checking");
    try {
      const result = await checkBillCaptcha(sessionId, code);
      setActiveBill(result.bill);
      setBillProvider(selectedProvider);
      setFullBillHtml(result.fullBillHtml || null);
      setShowFullBill(false);
      setStage("done");
    } catch (err) {
      const code = err instanceof Error ? err.message : "upstream";
      setErrorMsg(billApiErrorMessage(code));
      if (code === "captcha") {
        // Wrong code: the session is spent — load a fresh captcha image.
        setStage("idle");
        setSessionId(null);
        setCaptchaImage(null);
        void startLookup(selectedProvider, referenceInput.replace(/\D/g, ""));
      } else {
        setStage("idle");
        setSessionId(null);
        setCaptchaImage(null);
      }
    } finally {
      setBusy(false);
    }
  };

  const handleFillSavedRef = (refNum: string) => {
    resetLookup();
    setReferenceInput(refNum);
    setErrorMsg(null);
  };

  const isAlreadyTracked = useMemo(() => {
    if (!activeBill || !billProvider) return false;
    return trackedBills.some(
      (b) =>
        b.providerId === billProvider.id &&
        b.referenceNumber === activeBill.referenceDigits,
    );
  }, [activeBill, billProvider, trackedBills]);

  // Direct live check on the official portal for the bill currently shown.
  const liveCheckUrl = useMemo(
    () =>
      activeBill && billProvider
        ? buildLiveCheckUrl(billProvider, activeBill.referenceDigits)
        : portalOnlyRef
          ? buildLiveCheckUrl(selectedProvider, portalOnlyRef)
          : null,
    [selectedProvider, activeBill, billProvider, portalOnlyRef],
  );

  const handleSaveToTracker = () => {
    if (!activeBill || !billProvider) return;
    const amount =
      activeBill.payableWithinDueDate ?? activeBill.charges.grandTotal ?? 0;
    onSaveBill({
      id: `trk-${billProvider.id}-${activeBill.referenceDigits}`,
      nickname: `${billProvider.name} (${activeBill.consumerName.split(" ")[0]})`,
      providerId: billProvider.id,
      providerName: billProvider.name,
      category: billProvider.category,
      referenceNumber: activeBill.referenceDigits,
      amount,
      dueDate: activeBill.dueDate ?? "",
      status: activeBill.status,
      autoRemindDays: 3,
    });
  };

  const handleCopyRef = async () => {
    if (!activeBill) return;
    try {
      await navigator.clipboard.writeText(activeBill.referenceDigits);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const recentHistory = useMemo(
    () => (activeBill ? activeBill.history.slice(-6) : []),
    [activeBill],
  );
  const maxHistoryAmount = useMemo(() => {
    if (recentHistory.length === 0) return 1;
    return Math.max(...recentHistory.map((h) => h.bill), 1);
  }, [recentHistory]);

  const afterDueTotal =
    activeBill?.payableAfterDueDate?.after14Ec ??
    activeBill?.payableAfterDueDate?.till14Ec;

  return (
    <div className="space-y-8">
      {/* Breadcrumb bar */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 text-xs sm:text-sm text-ink-2 no-print"
      >
        <button
          type="button"
          onClick={() => onNavigateHome()}
          className="hover:text-oneui font-medium transition-colors"
        >
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-ink-3" aria-hidden="true" />
        <button
          type="button"
          onClick={() => onNavigateHome(selectedProvider.category)}
          className="hover:text-oneui font-medium transition-colors"
        >
          {CATEGORY_LABELS[selectedProvider.category]}
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-ink-3" aria-hidden="true" />
        <span className="font-semibold text-ink">{selectedProvider.name}</span>
      </nav>

      {/* Provider Hero Banner: brand-tinted logo banner */}
      <ProviderHeroBanner provider={selectedProvider} />

      {/* Provider workspace: lookup + bill sheet, quick info sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Left Column */}
        <div className="lg:col-span-8 space-y-6">
          {/* Reference Lookup Form */}
          <section
            aria-label="Enter reference number"
            className="checker-bar bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-4 no-print"
          >
            <div>
              <h2 className="text-xl font-extrabold tracking-[-0.02em]">
                Check {selectedProvider.name} Bill
              </h2>
              <p className="text-xs sm:text-sm text-ink-2 mt-0.5">
                Enter your details below to view your latest{" "}
                {selectedProvider.name} bill — your real bill, from the
                official portal, right here.
              </p>
            </div>

            {savedForProvider.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs font-semibold text-ink-3">
                  Saved {selectedProvider.name}:
                </span>
                {savedForProvider.map((saved) => (
                  <button
                    key={saved.id}
                    type="button"
                    onClick={() => handleFillSavedRef(saved.referenceNumber)}
                    className="min-h-[36px] px-3 rounded-xl bg-surface-2 border border-line hover:border-oneui text-xs font-medium inline-flex items-center gap-1.5"
                  >
                    <span>{saved.nickname}</span>
                    <span className="font-mono-tabular text-ink-3">
                      ({saved.referenceNumber})
                    </span>
                  </button>
                ))}
              </div>
            )}

            <form onSubmit={handleCheckSubmit} noValidate className="space-y-4">
              <div className="space-y-2">
                <label
                  htmlFor="reference-number-input"
                  className="block text-sm font-semibold text-ink-2"
                >
                  {selectedProvider.idLabel}
                </label>
                <input
                  id="reference-number-input"
                  type="text"
                  inputMode="numeric"
                  value={referenceInput}
                  onChange={(e) => {
                    setReferenceInput(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  aria-describedby="reference-hint reference-error"
                  aria-invalid={Boolean(errorMsg)}
                  placeholder={inputPlaceholder}
                  className="w-full min-h-[52px] px-4 rounded-2xl bg-surface-2 border-2 border-transparent font-mono-tabular text-base font-medium text-ink focus:outline-none focus:border-oneui focus:bg-surface"
                />
                <p id="reference-hint" className="text-xs text-ink-2">
                  {selectedProvider.idHint}
                </p>
                {errorMsg && (
                  <p
                    id="reference-error"
                    role="alert"
                    className="flex items-center gap-2 text-xs font-semibold text-oneui-red pt-1"
                  >
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={busy}
                  className="flex-1 min-h-[56px] px-5 py-3 rounded-full bg-oneui hover:bg-oneui-dark disabled:opacity-60 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-[0_10px_22px_-10px_var(--blue)] transition-colors whitespace-nowrap"
                >
                  <span>{busy ? "Connecting…" : "Check Bill"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetLookup();
                    setReferenceInput("");
                    setErrorMsg(null);
                  }}
                  aria-label="Clear reference number input"
                  className="min-h-[48px] min-w-[48px] inline-flex items-center justify-center rounded-2xl bg-surface-2 text-ink-2 hover:bg-surface-3 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </form>

            {isPitcDisco(selectedProvider) && (
              <p className="flex items-start gap-2 text-xs text-ink-2 leading-relaxed">
                <ShieldCheck className="w-4 h-4 shrink-0 text-oneui-green mt-px" aria-hidden="true" />
                <span>
                  Your real bill opens here — no other website opens. The
                  official portal asks for a 6-character security code; you
                  type it once below and your bill appears.
                </span>
              </p>
            )}
          </section>

          {/* Security-code step: PITC's own captcha, shown in-site */}
          {(stage === "captcha" || stage === "checking") && captchaImage && (
            <section
              aria-label="Official portal security code"
              className="bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-4 no-print"
            >
              <div className="space-y-1">
                <h2 className="text-base font-bold tracking-tight">
                  Security code from the official portal
                </h2>
                <p className="text-xs sm:text-sm text-ink-2">
                  {selectedProvider.name}&apos;s portal shows this code to stop
                  automated lookups. Read the 6 characters and type them in —
                  your bill loads right after.
                </p>
              </div>
              <form onSubmit={handleCaptchaSubmit} noValidate className="space-y-4">
                <img
                  src={captchaImage}
                  alt="Security code image from the official electricity portal"
                  className="h-[60px] w-[200px] rounded-xl border border-line bg-white"
                />
                <div className="space-y-2">
                  <label
                    htmlFor="captcha-input"
                    className="block text-sm font-semibold text-ink-2"
                  >
                    Type the 6 characters
                  </label>
                  <input
                    id="captcha-input"
                    type="text"
                    inputMode="text"
                    autoComplete="off"
                    autoCapitalize="characters"
                    spellCheck={false}
                    maxLength={6}
                    value={captchaInput}
                    onChange={(e) => {
                      setCaptchaInput(e.target.value.toUpperCase());
                      if (errorMsg) setErrorMsg(null);
                    }}
                    placeholder="6 characters"
                    className="w-full min-h-[52px] px-4 rounded-2xl bg-surface-2 border-2 border-transparent font-mono-tabular text-base font-bold tracking-[0.3em] text-ink focus:outline-none focus:border-oneui focus:bg-surface"
                  />
                </div>
                <button
                  type="submit"
                  disabled={busy}
                  className="w-full min-h-[52px] px-5 py-3 rounded-full bg-oneui hover:bg-oneui-dark disabled:opacity-60 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-[0_10px_22px_-10px_var(--blue)] transition-colors"
                >
                  <span>{busy ? "Loading your bill…" : "Show My Bill"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </section>
          )}

          {/* No in-site check for this company: official-portal link only */}
          {portalOnlyRef && !activeBill && (
            <section
              aria-label="Official portal check"
              className="bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-3 no-print"
            >
              <div className="flex items-start gap-2.5">
                <Info className="w-5 h-5 shrink-0 text-oneui mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <h2 className="text-base font-bold tracking-tight">
                    {selectedProvider.name} bills open on the official portal
                  </h2>
                  <p className="text-xs sm:text-sm text-ink-2 leading-relaxed">
                    In-site bill check works for the 11 PITC electricity
                    companies. For {selectedProvider.name}, your bill opens on
                    its own official portal with this reference number.
                  </p>
                </div>
              </div>
              {liveCheckUrl && (
                <a
                  href={liveCheckUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[50px] px-5 py-2 rounded-full bg-oneui text-white hover:bg-oneui-dark text-sm font-semibold inline-flex items-center gap-2 shadow-[0_10px_22px_-10px_var(--blue)] transition-colors whitespace-nowrap"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Check Live Bill on Official Portal</span>
                </a>
              )}
            </section>
          )}

          {/* Real Bill Result Sheet */}
          {activeBill && billProvider && (
            <section
              aria-live="polite"
              aria-label="Duplicate bill summary"
              className="print-sheet bg-surface rounded-3xl border border-line shadow-oneui p-6 sm:p-8 space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-line">
                <div className="space-y-1">
                  <div className="text-xs font-medium text-ink-2">
                    {billProvider.fullName}
                    {activeBill.billMonth ? ` · ${activeBill.billMonth}` : ""}
                  </div>
                  <h2 className="text-2xl font-bold tracking-tight text-ink">
                    {activeBill.consumerName}
                  </h2>
                  <p className="text-sm text-ink-2">{activeBill.address}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {activeBill.status === "paid" && (
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-oneui-green">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Paid</span>
                    </span>
                  )}
                  {activeBill.status === "unpaid" && (
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-oneui-amber">
                      <Clock className="w-4 h-4" />
                      <span>
                        Unpaid
                        {activeBill.dueDate ? ` · Due ${activeBill.dueDate}` : ""}
                      </span>
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-6 border-b border-line">
                <div>
                  <div className="text-xs font-medium text-ink-2">
                    Payable Within Due Date
                  </div>
                  <div className="text-3xl font-bold tracking-tight font-mono-tabular text-ink mt-1">
                    {activeBill.payableWithinDueDate !== undefined
                      ? formatPKR(activeBill.payableWithinDueDate)
                      : "—"}
                  </div>
                  {activeBill.dueDate && (
                    <div className="text-xs font-semibold text-oneui-red mt-1">
                      Due {activeBill.dueDate}
                    </div>
                  )}
                </div>
                <div>
                  <div className="text-xs font-medium text-ink-2">
                    After Due Date
                    {activeBill.lpSurcharge !== undefined &&
                      ` (+${formatPKR(activeBill.lpSurcharge)} surcharge)`}
                  </div>
                  <div className="text-xl font-bold font-mono-tabular text-ink-2 mt-1.5">
                    {afterDueTotal !== undefined
                      ? formatPKR(afterDueTotal)
                      : "—"}
                  </div>
                  {activeBill.payableAfterDueDate?.till14Ec !== undefined &&
                    activeBill.payableAfterDueDate?.after14Ec !== undefined && (
                      <div className="text-xs text-ink-3 mt-1">
                        Till 14th: {formatPKR(activeBill.payableAfterDueDate.till14Ec)}
                        {" · "}After 14th:{" "}
                        {formatPKR(activeBill.payableAfterDueDate.after14Ec)}
                      </div>
                    )}
                </div>
                <div>
                  <div className="text-xs font-medium text-ink-2">Units</div>
                  <div className="text-xl font-bold font-mono-tabular text-oneui mt-1.5">
                    {activeBill.units !== undefined
                      ? `${activeBill.units} units`
                      : "—"}
                  </div>
                  {activeBill.presentReading !== undefined &&
                    activeBill.previousReading !== undefined && (
                      <div className="text-xs text-ink-3 mt-1">
                        {activeBill.previousReading} → {activeBill.presentReading}
                      </div>
                    )}
                </div>
              </div>

              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm pb-6 border-b border-line">
                <div>
                  <dt className="text-xs text-ink-3">Reference No</dt>
                  <dd className="font-mono-tabular font-semibold mt-0.5 break-all">
                    {activeBill.referenceNo}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-3">Consumer ID</dt>
                  <dd className="font-mono-tabular font-semibold mt-0.5">
                    {activeBill.consumerId}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-3">Meter No</dt>
                  <dd className="font-mono-tabular font-semibold mt-0.5">
                    {activeBill.meterNo ?? "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-3">Tariff</dt>
                  <dd className="font-semibold mt-0.5">
                    {activeBill.tariff ?? "—"}
                    {activeBill.tariffCategory
                      ? ` · ${activeBill.tariffCategory}`
                      : ""}
                  </dd>
                </div>
                {activeBill.feeder && (
                  <div>
                    <dt className="text-xs text-ink-3">Feeder</dt>
                    <dd className="font-semibold mt-0.5">{activeBill.feeder}</dd>
                  </div>
                )}
                {activeBill.subDivision && (
                  <div>
                    <dt className="text-xs text-ink-3">Sub Division</dt>
                    <dd className="font-semibold mt-0.5">
                      {activeBill.subDivision}
                    </dd>
                  </div>
                )}
                {activeBill.readingDate && (
                  <div>
                    <dt className="text-xs text-ink-3">Reading Date</dt>
                    <dd className="font-semibold mt-0.5">
                      {activeBill.readingDate}
                    </dd>
                  </div>
                )}
                {activeBill.issueDate && (
                  <div>
                    <dt className="text-xs text-ink-3">Issue Date</dt>
                    <dd className="font-semibold mt-0.5">
                      {activeBill.issueDate}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <h3 className="text-sm font-bold tracking-tight">
                    Itemized Breakdown
                  </h3>
                  <ul className="divide-y divide-line">
                    {CHARGE_ROWS.filter(
                      (row) => activeBill.charges[row.key] !== undefined,
                    ).map((row) => (
                      <li
                        key={row.label}
                        className="py-2.5 flex items-center justify-between gap-4 text-sm"
                      >
                        <span className="text-ink-2">{row.label}</span>
                        <span className="font-mono-tabular font-semibold text-ink shrink-0">
                          {formatPKR(activeBill.charges[row.key]!)}
                        </span>
                      </li>
                    ))}
                    {activeBill.payableWithinDueDate !== undefined && (
                      <li className="pt-3 flex items-center justify-between gap-4 text-sm font-bold">
                        <span>Total Within Due Date</span>
                        <span className="font-mono-tabular text-oneui">
                          {formatPKR(activeBill.payableWithinDueDate)}
                        </span>
                      </li>
                    )}
                  </ul>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold tracking-tight">
                      6-Month History
                    </h3>
                    <span className="text-xs text-ink-3">PKR / Month</span>
                  </div>
                  {recentHistory.length > 0 ? (
                    <div
                      className="h-44 flex items-end gap-2.5 pt-4"
                      role="img"
                      aria-label="6-month billing history bar chart"
                    >
                      {recentHistory.map((point) => {
                        const heightPct = Math.max(
                          18,
                          Math.round((point.bill / maxHistoryAmount) * 100),
                        );
                        return (
                          <div
                            key={point.month}
                            className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end"
                          >
                            <span className="text-[11px] font-mono-tabular text-ink-2">
                              {Math.round(point.bill / 1000)}k
                            </span>
                            <div className="w-full flex-1 flex items-end">
                              <div
                                style={{ height: `${heightPct}%` }}
                                className="w-full rounded-t-xl bg-oneui-soft0 dark:bg-oneui transition-all"
                                title={`${point.month}: ${formatPKR(point.bill)}`}
                              />
                            </div>
                            <span className="text-xs font-medium text-ink-2">
                              {point.month}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-sm text-ink-2">
                      No billing history on the official bill.
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-line no-print">
                {fullBillHtml && (
                  <button
                    type="button"
                    onClick={() => setShowFullBill((v) => !v)}
                    className="min-h-[50px] px-5 py-2 rounded-full bg-oneui text-white hover:bg-oneui-dark text-sm font-semibold inline-flex items-center gap-2 shadow-[0_10px_22px_-10px_var(--blue)] transition-colors whitespace-nowrap shrink-0"
                  >
                    <FileText className="w-4 h-4" />
                    <span>{showFullBill ? "Hide Full Bill" : "View Full Bill"}</span>
                  </button>
                )}

                {liveCheckUrl && (
                  <a
                    href={liveCheckUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[50px] px-5 py-2 rounded-full bg-surface-2 hover:bg-surface-3 text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Check Live Bill on Official Portal</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleSaveToTracker}
                  className={`min-h-[50px] px-5 py-2 rounded-full text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
                    isAlreadyTracked
                      ? "bg-oneui-green-soft text-oneui-green"
                      : "bg-oneui text-white hover:bg-oneui-dark"
                  }`}
                >
                  {isAlreadyTracked ? (
                    <>
                      <BookmarkCheck className="w-4 h-4" />
                      <span>Saved in Payment Tracker</span>
                    </>
                  ) : (
                    <>
                      <BookmarkPlus className="w-4 h-4" />
                      <span>Save to Payment Tracker</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="min-h-[50px] px-5 py-2 rounded-full bg-surface-2 hover:bg-surface-3 text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyRef}
                  className="min-h-[50px] px-5 py-2 rounded-full bg-surface-2 hover:bg-surface-3 text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedRef ? (
                    <>
                      <Check className="w-4 h-4 text-oneui-green" />
                      <span>Copied Ref</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Ref No</span>
                    </>
                  )}
                </button>
              </div>

              {showFullBill && fullBillHtml && (
                <div className="pt-2 space-y-2">
                  <p className="text-xs text-ink-3">
                    Full bill as issued on the official portal (scripts
                    disabled for safety).
                  </p>
                  <iframe
                    srcDoc={fullBillHtml}
                    sandbox=""
                    title={`Full ${billProvider.name} bill`}
                    className="w-full h-[80vh] rounded-2xl border border-line bg-white"
                  />
                </div>
              )}
            </section>
          )}
        </div>

        {/* Right sidebar: quick info, other companies, estimator link */}
        <aside className="lg:col-span-4 space-y-6 no-print">
          {/* Quick Info Card */}
          <section
            aria-label="Provider quick info"
            className="bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-4"
          >
            <div className="flex items-center gap-2 text-base font-bold">
              <Info className="w-4 h-4 text-oneui" aria-hidden="true" />
              <h2>Quick Info</h2>
            </div>

            <dl className="divide-y divide-line text-sm">
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-ink-3">Category</dt>
                <dd className="font-semibold">
                  {CATEGORY_LABELS[selectedProvider.category]}
                </dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-ink-3">Helpline</dt>
                <dd className="font-mono-tabular font-semibold">
                  {selectedProvider.helpline}
                </dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-ink-3">SMS Code</dt>
                <dd className="font-medium text-right">
                  {selectedProvider.smsCode}
                </dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-ink-3">Official Site</dt>
                <dd>
                  <a
                    href={selectedProvider.officialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-oneui font-semibold hover:underline"
                  >
                    <span>
                      {selectedProvider.officialUrl.replace("https://", "")}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
          </section>

          {/* Other Companies in Category */}
          <section
            aria-label={`Other ${CATEGORY_LABELS[selectedProvider.category]} companies`}
            className="bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-4"
          >
            <h2 className="text-base font-bold">
              Other {CATEGORY_LABELS[selectedProvider.category]} Companies
            </h2>
            <div className="flex flex-wrap gap-2">
              {siblingProviders.map((prov) => (
                <button
                  key={prov.id}
                  type="button"
                  onClick={() => handleSelectProvider(prov)}
                  className="min-h-[40px] px-3.5 py-2 rounded-2xl bg-surface-2 border border-line hover:border-oneui text-xs font-semibold text-ink transition-colors inline-flex items-center gap-2"
                >
                  <ProviderLogo provider={prov} size={20} />
                  {prov.name}
                </button>
              ))}
            </div>
          </section>

          {/* Quick Jump to Alerts & Slab Calculator */}
          <section className="bg-surface rounded-3xl border border-line shadow-oneui p-6 space-y-3">
            <h2 className="text-base font-bold">
              Estimate Units &amp; Set Alerts
            </h2>
            <p className="text-xs sm:text-sm text-ink-2">
              Want to calculate next month&apos;s NEPRA tariff slabs or schedule
              a due-date alert?
            </p>
            <button
              type="button"
              onClick={onNavigateAlerts}
              className="w-full min-h-[44px] px-4 rounded-full bg-surface-2 hover:border-oneui border border-line text-sm font-semibold text-oneui inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Open Alerts &amp; Estimator</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </section>
        </aside>
      </div>
    </div>
  );
}
