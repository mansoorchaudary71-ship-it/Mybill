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
} from "lucide-react";
import {
  PROVIDERS,
  CATEGORY_LABELS,
  ProviderCategory,
  ProviderInfo,
  DuplicateBill,
  buildLiveCheckUrl,
  validateReferenceNumber,
  lookupDuplicateBill,
  formatPKR,
} from "../utils/providers";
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
  const [referenceInput, setReferenceInput] =
    useState<string>("04141112345678");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeBill, setActiveBill] = useState<DuplicateBill | null>(() => {
    const defaultProvider = PROVIDERS.find((p) => p.id === "iesco")!;
    return lookupDuplicateBill(defaultProvider, defaultProvider.sampleNumber);
  });
  const [copiedRef, setCopiedRef] = useState(false);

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

  useEffect(() => {
    if (!prefillLookup) return;
    const found = PROVIDERS.find((p) => p.id === prefillLookup.providerId);
    if (found) {
      const targetRef = prefillLookup.referenceNumber || found.sampleNumber;
      setSelectedProviderId(found.id);
      setReferenceInput(targetRef);
      setErrorMsg(null);
      try {
        const result = lookupDuplicateBill(found, targetRef);
        setActiveBill(result);
        // Only record a ref the visitor actually typed or tapped — never samples.
        if (prefillLookup.referenceNumber) {
          onRecordRecentRef?.({
            providerId: found.id,
            providerName: found.name,
            referenceNumber: targetRef,
          });
        }
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : "Unable to load bill");
      }
    }
    onClearPrefill?.();
  }, [prefillLookup, onClearPrefill, onRecordRecentRef]);

  const handleSelectProvider = (provider: ProviderInfo) => {
    setSelectedProviderId(provider.id);
    setReferenceInput(provider.sampleNumber);
    setErrorMsg(null);
    setActiveBill(lookupDuplicateBill(provider, provider.sampleNumber));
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
    const result = lookupDuplicateBill(selectedProvider, validation.cleaned);
    setActiveBill(result);
    // Land straight on the real bill: open the official portal's bill page
    // with this reference number (new tab). Same as the home search — the
    // in-app page below keeps the clearly-labelled demo preview.
    const liveUrl = buildLiveCheckUrl(
      selectedProvider,
      validation.cleaned,
    );
    if (liveUrl) {
      window.open(liveUrl, "_blank", "noopener");
    }
    onRecordRecentRef?.({
      providerId: selectedProvider.id,
      providerName: selectedProvider.name,
      referenceNumber: validation.cleaned,
    });
  };

  const handleUseSample = (refNum?: string) => {
    const val = refNum || selectedProvider.sampleNumber;
    setReferenceInput(val);
    setErrorMsg(null);
    setActiveBill(lookupDuplicateBill(selectedProvider, val));
  };

  const isAlreadyTracked = useMemo(() => {
    if (!activeBill) return false;
    return trackedBills.some(
      (b) =>
        b.providerId === activeBill.providerId &&
        b.referenceNumber === activeBill.referenceNumber,
    );
  }, [activeBill, trackedBills]);

  // Direct live check on the official portal for the bill currently shown.
  const liveCheckUrl = useMemo(
    () =>
      activeBill
        ? buildLiveCheckUrl(selectedProvider, activeBill.referenceNumber)
        : null,
    [selectedProvider, activeBill],
  );

  const handleSaveToTracker = () => {
    if (!activeBill) return;
    onSaveBill({
      id: `trk-${activeBill.providerId}-${activeBill.referenceNumber}`,
      nickname: `${activeBill.providerName} (${activeBill.consumerName.split(" ")[0]})`,
      providerId: activeBill.providerId,
      providerName: activeBill.providerName,
      category: activeBill.category,
      referenceNumber: activeBill.referenceNumber,
      amount: activeBill.payableWithinDueDate,
      dueDate: activeBill.dueDate,
      status: activeBill.status,
      autoRemindDays: 3,
    });
  };

  const handleCopyRef = async () => {
    if (!activeBill) return;
    try {
      await navigator.clipboard.writeText(activeBill.referenceNumber);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const maxHistoryAmount = useMemo(() => {
    if (!activeBill) return 1;
    return Math.max(...activeBill.history.map((h) => h.amount), 1);
  }, [activeBill]);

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
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-extrabold tracking-[-0.02em]">
                  Check {selectedProvider.name} Bill
                </h2>
                <p className="text-xs sm:text-sm text-ink-2 mt-0.5">
                  Enter your details below to view your latest{" "}
                  {selectedProvider.name} bill
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleUseSample()}
                className="min-h-[40px] px-3.5 rounded-xl text-xs font-semibold text-oneui bg-oneui-soft hover:bg-oneui-soft transition-colors whitespace-nowrap shrink-0"
              >
                Sample Ref
              </button>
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
                    onClick={() => handleUseSample(saved.referenceNumber)}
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
                  placeholder={selectedProvider.sampleNumber}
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
                  className="flex-1 min-h-[56px] px-5 py-3 rounded-full bg-oneui hover:bg-oneui-dark text-white font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-[0_10px_22px_-10px_var(--blue)] transition-colors whitespace-nowrap"
                >
                  <span>Check Duplicate Bill</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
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
          </section>

          {/* Duplicate Bill Result Sheet */}
          {activeBill && (
            <section
              aria-live="polite"
              aria-label="Duplicate bill summary"
              className="print-sheet bg-surface rounded-3xl border border-line shadow-oneui p-6 sm:p-8 space-y-6"
            >
              {/* Demo notice — the sheet below is a sample, never a real bill. */}
              <div className="flex items-start gap-2.5 rounded-2xl bg-oneui-amber-soft border border-oneui-amber/30 px-4 py-3 no-print">
                <AlertTriangle
                  className="w-4 h-4 shrink-0 text-[#9a6206] dark:text-[#ffc95e] mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-xs sm:text-sm text-[#9a6206] dark:text-[#ffc95e] leading-relaxed">
                  <span className="font-bold">
                    Demo preview — not your real bill.
                  </span>{" "}
                  {liveCheckUrl
                    ? "Use the “Check live bill” button below to see your actual bill on the official portal."
                    : `No direct live check exists for ${selectedProvider.name} — use the official website link in Quick Info.`}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-line">
                <div className="space-y-1">
                  <div className="text-xs font-medium text-ink-2">
                    {activeBill.providerFullName} · {activeBill.billingMonth}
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
                      <span>Unpaid · Due {activeBill.dueDate}</span>
                    </span>
                  )}
                  {activeBill.status === "overdue" && (
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-oneui-red">
                      <AlertTriangle className="w-4 h-4" />
                      <span>Overdue · Due {activeBill.dueDate}</span>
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
                    {formatPKR(activeBill.payableWithinDueDate)}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-medium text-ink-2">
                    After Due Date (+LPS)
                  </div>
                  <div className="text-xl font-bold font-mono-tabular text-ink-2 mt-1.5">
                    {formatPKR(activeBill.payableAfterDueDate)}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-medium text-ink-2">
                    {activeBill.unitsOrUsageLabel}
                  </div>
                  <div className="text-xl font-bold font-mono-tabular text-oneui mt-1.5">
                    {activeBill.unitsOrUsageValue}
                  </div>
                </div>
              </div>

              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm pb-6 border-b border-line">
                <div>
                  <dt className="text-xs text-ink-3">Reference No</dt>
                  <dd className="font-mono-tabular font-semibold mt-0.5 break-all">
                    {activeBill.referenceNumber}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-3">Consumer ID</dt>
                  <dd className="font-mono-tabular font-semibold mt-0.5">
                    {activeBill.consumerId}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-3">Meter / SIM</dt>
                  <dd className="font-mono-tabular font-semibold mt-0.5">
                    {activeBill.meterOrNumber}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-3">Tariff / Plan</dt>
                  <dd className="font-semibold mt-0.5">
                    {activeBill.tariffOrPlan}
                  </dd>
                </div>
              </dl>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <h3 className="text-sm font-bold tracking-tight">
                    Itemized Breakdown
                  </h3>
                  <ul className="divide-y divide-line">
                    {activeBill.lineItems.map((item) => (
                      <li
                        key={item.label}
                        className="py-2.5 flex items-center justify-between gap-4 text-sm"
                      >
                        <span className="text-ink-2">{item.label}</span>
                        <span className="font-mono-tabular font-semibold text-ink shrink-0">
                          {formatPKR(item.amount)}
                        </span>
                      </li>
                    ))}
                    <li className="pt-3 flex items-center justify-between gap-4 text-sm font-bold">
                      <span>Total Within Due Date</span>
                      <span className="font-mono-tabular text-oneui">
                        {formatPKR(activeBill.payableWithinDueDate)}
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold tracking-tight">
                      6-Month History
                    </h3>
                    <span className="text-xs text-ink-3">PKR / Month</span>
                  </div>
                  <div
                    className="h-44 flex items-end gap-2.5 pt-4"
                    role="img"
                    aria-label="6-month billing history bar chart"
                  >
                    {activeBill.history.map((point) => {
                      const heightPct = Math.max(
                        18,
                        Math.round((point.amount / maxHistoryAmount) * 100),
                      );
                      return (
                        <div
                          key={point.month}
                          className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end"
                        >
                          <span className="text-[11px] font-mono-tabular text-ink-2">
                            {Math.round(point.amount / 1000)}k
                          </span>
                          <div className="w-full flex-1 flex items-end">
                            <div
                              style={{ height: `${heightPct}%` }}
                              className="w-full rounded-t-xl bg-oneui-soft0 dark:bg-oneui transition-all"
                              title={`${point.month}: ${formatPKR(point.amount)}`}
                            />
                          </div>
                          <span className="text-xs font-medium text-ink-2">
                            {point.month}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-line no-print">
                {liveCheckUrl && (
                  <a
                    href={liveCheckUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[50px] px-5 py-2 rounded-full bg-oneui text-white hover:bg-oneui-dark text-sm font-semibold inline-flex items-center gap-2 shadow-[0_10px_22px_-10px_var(--blue)] transition-colors whitespace-nowrap shrink-0"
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
