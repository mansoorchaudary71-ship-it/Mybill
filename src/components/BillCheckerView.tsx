import { useState, useMemo, useEffect, useRef, useCallback, FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Download,
  Copy,
  Check,
  RotateCcw,
  ExternalLink,
  ChevronRight,
  Info,
  Loader2,
  RefreshCw,
  Search,
  ShieldCheck,
  UserCheck,
  FileText,
  Printer,
} from "lucide-react";
import {
  PROVIDERS,
  CATEGORY_LABELS,
  ProviderInfo,
  validateReferenceNumber,
  formatPKR,
} from "../utils/providers";
import type { RealBill } from "../utils/parseBill";
import {
  downloadOriginalBillPdf,
  billPdfFileName,
  warmPdfLibs,
} from "../utils/billPdf";
import { measureBillDocument, waitForBillAssets } from "../utils/billLayout";
import { setChunkReloadSuppressed } from "../utils/chunkReload";
import {
  BILL_API_CONFIGURED,
  warmChallenge,
  takeChallenge,
  checkBill,
  billApiErrorMessage,
} from "../config/billApi";
import { TrackedBill } from "../utils/billStorage";
import {
  loadPaidMarks,
  savePaidMarks,
  isMarkedPaid,
  togglePaidMark,
  resolveDisplayStatus,
  type PaidMark,
} from "../utils/paidMarks";
import { daysUntilDue, dueDateLabel } from "../utils/dueDate";
import { ProviderHeroBanner, ProviderLogo } from "./ProviderIdentity";

interface BillCheckerViewProps {
  trackedBills: TrackedBill[];
  prefillLookup?: { providerId: string; referenceNumber?: string } | null;
  onClearPrefill?: () => void;
  onNavigateHome: () => void;
  onRecordRecentRef?: (entry: {
    providerId: string;
    providerName: string;
    referenceNumber: string;
  }) => void;
}

type LookupStage = "idle" | "captcha" | "checking" | "done";

export function BillCheckerView({
  trackedBills,
  prefillLookup,
  onClearPrefill,
  onNavigateHome,
  onRecordRecentRef,
}: BillCheckerViewProps) {
  // Initialize from prefillLookup so the prerendered HTML (and first paint)
  // already shows the right company — the prefill effect below re-asserts
  // the same values on mount. Falls back to IESCO when there is no prefill.
  const [selectedProviderId, setSelectedProviderId] = useState<string>(() =>
    prefillLookup &&
    PROVIDERS.some((p) => p.id === prefillLookup.providerId)
      ? prefillLookup.providerId
      : "iesco",
  );
  const [referenceInput, setReferenceInput] = useState<string>(
    () => prefillLookup?.referenceNumber ?? "",
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [stage, setStage] = useState<LookupStage>("idle");
  // The sealed session token from the Worker (single-use with its
  // captcha). The visitor types the code; nothing is solved or bypassed.
  const [session, setSession] = useState<string | null>(null);
  const [captchaImage, setCaptchaImage] = useState<string | null>(null);
  const [captchaInput, setCaptchaInput] = useState("");
  const [captchaError, setCaptchaError] = useState<string | null>(null);
  const captchaInputRef = useRef<HTMLInputElement | null>(null);
  // Guards the auto-submit effect + manual submit against firing twice
  // for the same captcha input (set synchronously, so no race window).
  const captchaSubmittingRef = useRef(false);
  // Last captcha input already auto-submitted — the effect must not fire
  // twice for the same 6 characters. Reset when the input is cleared.
  const autoSubmittedRef = useRef("");
  const [activeBill, setActiveBill] = useState<RealBill | null>(null);
  const [paidMarks, setPaidMarks] = useState<PaidMark[]>(() => loadPaidMarks());
  const [billProvider, setBillProvider] = useState<ProviderInfo | null>(null);
  const [fullBillHtml, setFullBillHtml] = useState<string | null>(null);
  const [showFullBill, setShowFullBill] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);
  const [busy, setBusy] = useState(false);
  const [pdfBusy, setPdfBusy] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [printing, setPrinting] = useState(false);
  // The captcha block is open from the moment the challenge arrives until
  // the bill loads (or the lookup resets) — and the single primary button
  // follows the same state: Check Bill starts the lookup, Show My Bill
  // (verified emerald #10B981) submits the captcha.
  const showCaptcha = stage === "captcha" || stage === "checking";
  const primaryLabel = busy
    ? stage === "checking"
      ? "Fetching your bill…"
      : stage === "captcha"
        ? "Loading security code…"
        : "Connecting to the official portal…"
    : showCaptcha
      ? "Show My Bill"
      : "Check Bill";
  // Full-bill iframe auto-size: the iframe's own content size, measured
  // after load (see measureFullBill). Null = measurement failed, keep the
  // 80vh fallback.
  const fullBillRef = useRef<HTMLIFrameElement | null>(null);
  const fullBillWrapRef = useRef<HTMLDivElement | null>(null);
  const [fullBillSize, setFullBillSize] = useState<{
    width: number;
    height: number;
  } | null>(null);
  const [fullBillWrapWidth, setFullBillWrapWidth] = useState(0);

  const selectedProvider: ProviderInfo = useMemo(
    () => PROVIDERS.find((p) => p.id === selectedProviderId) || PROVIDERS[0],
    [selectedProviderId],
  );

  const siblingProviders = useMemo(
    () =>
      PROVIDERS.filter(
        (p) =>
          p.mode === 'fetch' &&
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
    setSession(null);
    setCaptchaImage(null);
    setCaptchaInput("");
    setCaptchaError(null);
    setActiveBill(null);
    setBillProvider(null);
    setFullBillHtml(null);
    setShowFullBill(false);
    setFullBillSize(null);
    setBusy(false);
  };

  /**
   * Start a real-bill lookup for a PITC DISCO (captcha step). Takes a
   * challenge — one pre-fetched in the background while the visitor typed
   * the reference number, if it is ready — so the captcha usually shows
   * immediately; otherwise this just waits on the in-flight request
   * instead of starting a second one. Returns true when a fresh
   * challenge arrived, false when the portal could not be reached (the
   * caller then decides what stays on screen).
   */
  const startLookup = async (
    provider: ProviderInfo,
    cleanedRef: string,
  ): Promise<boolean> => {
    if (!BILL_API_CONFIGURED) {
      setErrorMsg(billApiErrorMessage("not_configured"));
      return false;
    }
    setBusy(true);
    setErrorMsg(null);
    try {
      const started = await takeChallenge(provider.id);
      setSession(started.session);
      setCaptchaImage(started.captchaImage);
      setCaptchaInput("");
      setStage("captcha");
      return true;
    } catch (err) {
      setErrorMsg(
        billApiErrorMessage(err instanceof Error ? err.message : "upstream"),
      );
      return false;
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

  // Auto-focus the captcha input the moment the block opens, so the
  // visitor can type the code immediately. A short delay lets the
  // expand transition finish first.
  useEffect(() => {
    if (!showCaptcha) return;
    const t = window.setTimeout(() => {
      captchaInputRef.current?.focus();
    }, 300);
    return () => window.clearTimeout(t);
  }, [showCaptcha]);

  // Auto-submit the captcha the moment the 6th valid character is typed
  // — one less tap for the visitor. The busy flag plus the
  // captchaSubmittingRef guard inside handleCaptchaSubmit, plus
  // autoSubmittedRef here, keep one input from ever submitting twice.
  useEffect(() => {
    if (captchaInput.length === 0) {
      autoSubmittedRef.current = "";
      return;
    }
    if (stage !== "captcha" || busy) return;
    if (!/^[A-Z0-9]{6}$/.test(captchaInput)) return;
    if (autoSubmittedRef.current === captchaInput) return;
    autoSubmittedRef.current = captchaInput;
    void handleCaptchaSubmit();
    // handleCaptchaSubmit is intentionally not a dep: the effect fires on
    // the captcha input itself, and the captured handler reads the
    // current input, session and reference.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [captchaInput, stage, busy]);

  const handleSelectProvider = (provider: ProviderInfo) => {
    resetLookup();
    setSelectedProviderId(provider.id);
    setReferenceInput("");
    setErrorMsg(null);
  };

  const handleCheckSubmit = () => {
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
    setCaptchaError(null);
    setActiveBill(null);
    setBillProvider(null);
    setFullBillHtml(null);
    setShowFullBill(false);
    setFullBillSize(null);
    onRecordRecentRef?.({
      providerId: selectedProvider.id,
      providerName: selectedProvider.name,
      referenceNumber: validation.cleaned,
    });
    void startLookup(selectedProvider, validation.cleaned);
  };

  const handleCaptchaSubmit = async () => {
    if (!session || captchaSubmittingRef.current) return;
    const code = captchaInput.trim().toUpperCase();
    if (!/^[A-Z0-9]{6}$/.test(code)) {
      setCaptchaError("Please type the 6 characters shown in the security code image.");
      return;
    }
    captchaSubmittingRef.current = true;
    setBusy(true);
    setCaptchaError(null);
    setStage("checking");
    try {
      const result = await checkBill(
        session,
        referenceInput.replace(/\D/g, ""),
        code,
      );
      setActiveBill(result.bill);
      setBillProvider(selectedProvider);
      setFullBillHtml(result.fullBillHtml || null);
      // The original bill shows directly below the summary — no extra tap.
      setShowFullBill(true);
      setPdfError(null);
      setStage("done");
    } catch (err) {
      const code = err instanceof Error ? err.message : "upstream";
      if (code === "captcha") {
        // Wrong code: the session is spent, but the block stays open and
        // the button stays "Show My Bill" — show the inline error and
        // load a fresh challenge. The stale image is cleared so the
        // visitor never types the old code; a loading box holds its place
        // until the new one arrives.
        setStage("captcha");
        setCaptchaError(billApiErrorMessage("captcha"));
        setCaptchaInput("");
        setSession(null);
        setCaptchaImage(null);
        const refreshed = await startLookup(
          selectedProvider,
          referenceInput.replace(/\D/g, ""),
        );
        // Warm a spare for the attempt after this one, so the next code
        // is already loaded if this fresh one is typed wrong too.
        warmChallenge(selectedProvider.id);
        if (!refreshed) {
          // The fresh challenge never arrived: drop the stale error and
          // collapse the block — the portal error under the reference
          // field explains it, and Check Bill starts over.
          setCaptchaError(null);
          setStage("idle");
          setSession(null);
          setCaptchaImage(null);
        }
      } else {
        setErrorMsg(billApiErrorMessage(code));
        setStage("idle");
        setSession(null);
        setCaptchaImage(null);
        setCaptchaError(null);
      }
    } finally {
      captchaSubmittingRef.current = false;
      setBusy(false);
    }
  };

  /** Load a fresh captcha image for the current reference number. */
  const handleRefreshCaptcha = () => {
    const validation = validateReferenceNumber(
      selectedProvider,
      referenceInput,
    );
    if (!validation.valid) return;
    setCaptchaInput("");
    setCaptchaError(null);
    void startLookup(selectedProvider, validation.cleaned);
  };

  /** One form, one button: Check Bill starts the lookup, Show My Bill
   * submits the captcha. The stage decides which request runs. */
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (stage === "captcha" || stage === "checking") {
      void handleCaptchaSubmit();
    } else {
      handleCheckSubmit();
    }
  };

  const handleFillSavedRef = (refNum: string) => {
    resetLookup();
    setReferenceInput(refNum);
    setErrorMsg(null);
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

  /**
   * Make sure the original bill is mounted and laid out before printing
   * or capturing it: expand the (collapsible) full-bill view if needed,
   * then wait until the iframe document exists and has been measured.
   * The iframe stays mounted while collapsed, so this is usually instant.
   */
  const ensureFullBillVisible = async (): Promise<boolean> => {
    if (!fullBillHtml) return false;
    if (!showFullBill) setShowFullBill(true);
    const deadline = Date.now() + 2500;
    while (Date.now() < deadline) {
      const iframe = fullBillRef.current;
      if (iframe?.contentDocument?.body && iframe.contentWindow) {
        // Fonts/images must be in before we measure, print or capture.
        await waitForBillAssets(iframe.contentDocument);
        measureFullBill();
        await new Promise((r) => window.setTimeout(r, 150));
        return true;
      }
      await new Promise((r) => window.setTimeout(r, 100));
    }
    return !!fullBillRef.current?.contentDocument?.body;
  };

  /**
   * Print the ACTUAL original bill: the iframe's own document prints
   * through the browser engine (correct A4 pagination, real styles), not
   * the parent page. Needs sandbox="allow-modals" on the iframe, or the
   * browser blocks the print dialog. Falls back to the parent print
   * stylesheet (summary sheet only — the full-bill wrapper is hidden in
   * parent print so a clipped iframe can never print) when the iframe
   * window is unavailable.
   */
  const handlePrint = async () => {
    if (!fullBillHtml || printing) return;
    setPrinting(true);
    try {
      const ready = await ensureFullBillVisible();
      const iframe = fullBillRef.current;
      if (ready && iframe?.contentWindow) {
        iframe.contentWindow.focus();
        iframe.contentWindow.print();
      } else {
        window.print();
      }
    } finally {
      setPrinting(false);
    }
  };

  /**
   * Download PDF: capture the EXACT original bill displayed on screen
   * (the iframe's rendered bill document) into a high-resolution A4 PDF
   * and trigger a DIRECT download — no new tab, no rebuilt summary.
   * On failure, never show a raw technical error (e.g. a stale hashed
   * chunk after a deploy): the bill is already on screen, so fall back
   * to the Print flow, which prints the same original bill — the user
   * saves it as a PDF from the print dialog. The global stale-chunk
   * reload is suppressed while the PDF libs load, so a failed import
   * cannot reload the page and lose the loaded bill.
   */
  const handleDownloadPdf = async () => {
    if (!activeBill || !fullBillHtml || pdfBusy) return;
    setPdfBusy(true);
    setPdfError(null);
    setChunkReloadSuppressed(true);
    try {
      const ready = await ensureFullBillVisible();
      if (!ready || !fullBillRef.current) {
        throw new Error("The original bill is not loaded yet.");
      }
      await downloadOriginalBillPdf(
        fullBillRef.current,
        activeBill.referenceDigits,
      );
    } catch {
      try {
        await handlePrint();
        setPdfError(
          "The PDF download didn’t work, so the print view opened instead — choose “Save as PDF” in the print dialog to save your bill.",
        );
      } catch {
        setPdfError(
          "The PDF download didn’t work. Please try the PRINT BILL button — it prints the same original bill.",
        );
      }
    } finally {
      setChunkReloadSuppressed(false);
      setPdfBusy(false);
    }
  };

  /**
   * Full-bill iframe auto-size: read the bill document's own size and
   * scale it to fit the container, so the WHOLE bill shows — no fixed
   * 80vh window, no cut-off side on a phone. Needs
   * sandbox="allow-same-origin" (scripts stay blocked). Any failure
   * (not ready, cross-origin) leaves fullBillSize null and the render
   * falls back to the 80vh iframe.
   */
  const measureFullBill = useCallback(() => {
    const iframe = fullBillRef.current;
    if (!iframe) return;
    try {
      const doc = iframe.contentDocument;
      if (!doc || !doc.body) return;
      // Measure the bill ELEMENT, not documentElement.scrollHeight: that is
      // max(content, iframe height) and can never shrink once the iframe
      // was sized too tall (the old "blank gap under the bill" bug).
      const size = measureBillDocument(doc);
      if (size) {
        setFullBillSize((prev) =>
          prev && prev.width === size.width && prev.height === size.height
            ? prev
            : size,
        );
      }
    } catch {
      // Measurement unavailable — keep the fallback rendering.
    }
  }, []);

  // Track the bill's size CONTINUOUSLY instead of only at load + 500/1000ms:
  // late PITC stylesheets, webfonts and images can change the bill's
  // height after the first paint, and a fixed wrapper height with
  // overflow-hidden would clip the bottom. The observer re-measures on
  // every content change; the capture-phase load listener catches images
  // (and stylesheets) landing late. Sizes of 0 are ignored by
  // measureFullBill's guard, so a collapsed (display:none) bill is safe.
  const fullBillObserverRef = useRef<ResizeObserver | null>(null);
  const fullBillObservedRef = useRef(false);
  const attachFullBillObservers = useCallback(() => {
    const iframe = fullBillRef.current;
    const doc = iframe?.contentDocument;
    if (!doc?.documentElement || fullBillObservedRef.current) return;
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => measureFullBill());
    observer.observe(doc.documentElement);
    if (doc.body) observer.observe(doc.body);
    doc.addEventListener("load", measureFullBill, true);
    fullBillObserverRef.current = observer;
    fullBillObservedRef.current = true;
  }, [measureFullBill]);

  const detachFullBillObservers = useCallback(() => {
    fullBillObserverRef.current?.disconnect();
    fullBillObserverRef.current = null;
    const doc = fullBillRef.current?.contentDocument;
    doc?.removeEventListener("load", measureFullBill, true);
    fullBillObservedRef.current = false;
  }, [measureFullBill]);

  // (Re)attach the observers whenever the bill (re)appears — the iframe
  // mounts with the bill, and un-hiding it after a collapse re-flows it.
  useEffect(() => {
    if (!fullBillHtml) {
      detachFullBillObservers();
      return;
    }
    attachFullBillObservers();
    return () => detachFullBillObservers();
  }, [fullBillHtml, showFullBill, attachFullBillObservers, detachFullBillObservers]);

  // Re-measure shortly after the full bill opens (late PITC stylesheets
  // can change its height) and when its content changes.
  useEffect(() => {
    if (!showFullBill) return;
    const t1 = window.setTimeout(measureFullBill, 500);
    const t2 = window.setTimeout(measureFullBill, 1000);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [showFullBill, fullBillHtml, measureFullBill]);

  // Track the wrapper width so the scale follows the viewport.
  useEffect(() => {
    if (!showFullBill) return;
    const measureWrap = () => {
      if (fullBillWrapRef.current) {
        setFullBillWrapWidth(fullBillWrapRef.current.offsetWidth);
      }
    };
    measureWrap();
    window.addEventListener("resize", measureWrap);
    return () => window.removeEventListener("resize", measureWrap);
  }, [showFullBill]);

  const fullBillScale =
    fullBillSize && fullBillWrapWidth > 0
      ? Math.min(1, fullBillWrapWidth / fullBillSize.width)
      : 1;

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

  // "Mark as paid" — the visitor's own note, stored only in this
  // browser. A PITC-confirmed Paid always wins; the mark is ignored
  // then and the button is hidden.
  const markedPaid = activeBill
    ? isMarkedPaid(paidMarks, activeBill.referenceDigits, activeBill.billMonth ?? "")
    : false;
  const displayStatus = activeBill
    ? resolveDisplayStatus(activeBill.status, markedPaid)
    : null;

  const handleTogglePaidMark = useCallback(() => {
    if (!activeBill) return;
    const next = togglePaidMark(
      paidMarks,
      activeBill.referenceDigits,
      activeBill.billMonth ?? "",
    );
    setPaidMarks(next);
    savePaidMarks(next);
  }, [activeBill, paidMarks]);

  /**
   * Bill details as a document-style sheet: grouped rows under small-caps
   * section labels (Consumer / Billing / Meter), values right-aligned,
   * mono for numbers and dates. Same fields as before — nothing invented,
   * missing fields are skipped. PITC prints name & address as one
   * combined string, so it is shown once, in the sheet header.
   */
  const detailTariff = [activeBill?.tariff, activeBill?.tariffCategory]
    .filter(Boolean)
    .join(" · ");
  const detailGroups: Array<{
    label: string;
    rows: Array<{ label: string; value: string; mono?: boolean }>;
  }> = [
    {
      label: "Consumer",
      rows: [
        { label: "Reference No", value: activeBill?.referenceNo ?? "—", mono: true },
        { label: "Consumer ID", value: activeBill?.consumerId ?? "—", mono: true },
        ...(activeBill?.meterNo
          ? [{ label: "Meter No", value: activeBill.meterNo, mono: true }]
          : []),
        ...(detailTariff ? [{ label: "Tariff", value: detailTariff }] : []),
        ...(activeBill?.feeder
          ? [{ label: "Feeder", value: activeBill.feeder }]
          : []),
        ...(activeBill?.subDivision
          ? [{ label: "Sub Division", value: activeBill.subDivision }]
          : []),
      ],
    },
    {
      label: "Billing",
      rows: [
        ...(activeBill?.billMonth
          ? [{ label: "Bill Month", value: activeBill.billMonth, mono: true }]
          : []),
        ...(activeBill?.readingDate
          ? [{ label: "Reading Date", value: activeBill.readingDate, mono: true }]
          : []),
        ...(activeBill?.issueDate
          ? [{ label: "Issue Date", value: activeBill.issueDate, mono: true }]
          : []),
        ...(activeBill?.dueDate
          ? [{ label: "Due Date", value: activeBill.dueDate, mono: true }]
          : []),
      ],
    },
    {
      label: "Meter",
      rows: [
        ...(activeBill?.previousReading !== undefined
          ? [
              {
                label: "Previous Reading",
                value: String(activeBill.previousReading),
                mono: true,
              },
            ]
          : []),
        ...(activeBill?.presentReading !== undefined
          ? [
              {
                label: "Present Reading",
                value: String(activeBill.presentReading),
                mono: true,
              },
            ]
          : []),
        ...(activeBill?.units !== undefined
          ? [
              {
                label: "Units",
                value: `${activeBill.units} units`,
                mono: true,
              },
            ]
          : []),
      ],
    },
  ].filter((g) => g.rows.length > 0);

  // Days left until the due date ("11 DEC 26" from the bill, parsed as a
  // calendar date). Null when the bill carries no due date.
  const dueDays = daysUntilDue(activeBill?.dueDate);
  const dueLabel = dueDateLabel(activeBill?.dueDate);

  // Lookup progress, read from the existing stage machine — presentation
  // only, no new state: 1 Reference → 2 Security code → 3 Your bill.
  const lookupSteps = [
    { label: "Reference", state: stage === "idle" ? "active" : "done" },
    {
      label: "Security code",
      state: showCaptcha ? "active" : stage === "done" ? "done" : "todo",
    },
    {
      label: "Your bill",
      state: activeBill
        ? "done"
        : stage === "checking"
          ? "active"
          : "todo",
    },
  ] as const;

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
          onClick={() => onNavigateHome()}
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
            className="checker-bar bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-6 space-y-4 no-print"
          >
            <div>
              <h2 className="text-xl font-semibold tracking-[-0.01em]">
                Check {selectedProvider.name} Bill
              </h2>
              <p className="text-xs sm:text-sm text-ink-2 mt-0.5">
                Enter your details below to view your latest{" "}
                {selectedProvider.name} bill — your real bill, from the
                official portal, right here.
              </p>
            </div>

            {/* Lookup progress: Reference → Security code → Your bill */}
            <ol
              aria-label="Bill check progress"
              className="flex items-center gap-2 pt-1"
            >
              {lookupSteps.map((step, i) => (
                <li
                  key={step.label}
                  className="flex min-w-0 flex-1 items-center gap-2"
                >
                  <span
                    aria-current={step.state === "active" ? "step" : undefined}
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                      step.state === "done"
                        ? "bg-teal-600 text-white"
                        : step.state === "active"
                          ? "bg-teal-600 text-white ring-4 ring-teal-600/15"
                          : "bg-surface-3 text-ink-3"
                    }`}
                  >
                    {step.state === "done" ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      i + 1
                    )}
                  </span>
                  <span
                    className={`truncate text-xs font-semibold ${
                      step.state === "todo" ? "text-ink-3" : "text-ink"
                    }`}
                  >
                    {step.label}
                  </span>
                  {i < lookupSteps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-line"
                    />
                  )}
                </li>
              ))}
            </ol>

            {savedForProvider.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs font-normal text-ink-3">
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

            <form onSubmit={handleSubmit} noValidate>
              <div className="space-y-2">
                <label
                  htmlFor="reference-number-input"
                  className="block text-sm font-medium text-ink-2"
                >
                  {selectedProvider.idLabel}
                </label>
                {/* Reference input — same search-bar pill as the home
                    checker: white pill, sky→teal gradient border, teal
                    magnifier. The 6-char captcha input below stays as is. */}
                <div className="search-bar flex items-center gap-2.5 rounded-full px-4 py-1.5 transition-shadow">
                  <Search
                    className="h-5 w-5 shrink-0 text-teal-600 dark:text-teal-400"
                    aria-hidden="true"
                  />
                  <input
                    id="reference-number-input"
                    type="text"
                    inputMode="numeric"
                    value={referenceInput}
                    onFocus={() => {
                      // Start fetching the captcha challenge while the
                      // visitor is still typing — it is usually ready by
                      // the time Check Bill is pressed.
                      warmChallenge(selectedProvider.id);
                    }}
                    onChange={(e) => {
                      setReferenceInput(e.target.value);
                      if (errorMsg) setErrorMsg(null);
                      // Once the reference is a valid length, warm the
                      // challenge: typing 14 digits takes longer than the
                      // fetch, so the captcha is ready at button-press
                      // time. warmChallenge is a no-op while one is ready
                      // or in flight, so this is cheap on every keystroke.
                      if (
                        validateReferenceNumber(selectedProvider, e.target.value)
                          .valid
                      ) {
                        warmChallenge(selectedProvider.id);
                      }
                      // Editing the reference after the captcha appeared
                      // invalidates the Worker's captcha session (it is tied
                      // to the submitted ref): drop back to Step 1 so the
                      // next Check Bill starts a fresh session.
                      if (stage === "captcha") {
                        setStage("idle");
                        setSession(null);
                        setCaptchaImage(null);
                        setCaptchaInput("");
                        setCaptchaError(null);
                      }
                    }}
                    aria-describedby="reference-hint reference-error"
                    aria-invalid={Boolean(errorMsg)}
                    placeholder={inputPlaceholder}
                    className="min-w-0 flex-1 bg-transparent py-2.5 font-mono-tabular text-lg font-semibold text-ink placeholder:tracking-normal placeholder:text-[15px] placeholder:font-semibold placeholder:text-ink-3 focus:outline-none"
                  />
                </div>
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

              {/* Captcha block: expands directly above the primary button
                  once Check Bill returns a challenge, and collapses (no
                  layout jump) when the lookup resets. The grid-rows
                  transition animates the height; inert keeps the hidden
                  input out of the tab order. */}
              <div
                role="group"
                aria-label="Official portal security code"
                inert={!showCaptcha}
                className={`grid transition-all duration-300 ease-out ${
                  showCaptcha
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className="space-y-4 pt-4">
                    <div className="flex flex-wrap items-center gap-3">
                      {captchaImage ? (
                        <img
                          src={captchaImage}
                          alt="Security code image from the official electricity portal"
                          className="h-[60px] w-[200px] rounded-xl border border-line bg-white"
                        />
                      ) : (
                        <div
                          className="h-[60px] w-[200px] rounded-xl border border-line bg-surface-2 grid place-items-center"
                          aria-hidden="true"
                        >
                          <span className="text-xs font-normal text-ink-3">
                            Loading fresh code…
                          </span>
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={handleRefreshCaptcha}
                        disabled={busy}
                        className="min-h-[38px] px-3 rounded-xl bg-surface-2 border border-line hover:border-oneui text-xs font-medium text-ink-2 inline-flex items-center gap-1.5 disabled:opacity-60 transition-colors"
                      >
                        <RefreshCw className="w-4 h-4" aria-hidden="true" />
                        <span>New code</span>
                      </button>
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="captcha-input"
                        className="block text-sm font-medium text-ink-2"
                      >
                        Type the 6 characters
                      </label>
                      <input
                        ref={captchaInputRef}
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
                          if (captchaError) setCaptchaError(null);
                        }}
                        placeholder="6 characters"
                        className="w-full min-h-[52px] px-4 rounded-2xl bg-surface-2 border border-slate-300 dark:border-line font-mono-tabular text-base font-medium text-ink focus:outline-none focus:border-oneui"
                      />
                      {captchaError && (
                        <p
                          role="alert"
                          className="flex items-center gap-2 text-xs font-semibold text-oneui-red pt-1"
                        >
                          <AlertTriangle className="w-4 h-4 shrink-0" />
                          <span>{captchaError}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4">
                <button
                  type="submit"
                  disabled={busy}
                  className={`flex-1 min-h-[42px] px-5 py-2 rounded-full disabled:opacity-60 text-white font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${
                    showCaptcha
                      ? "bg-[#10B981] hover:bg-[#0B9E77]"
                      : "btn-gradient"
                  }`}
                >
                  {busy && stage === "checking" ? (
                    <Loader2
                      className="w-4 h-4 animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <ArrowRight className="w-4 h-4" />
                  )}
                  <span>{primaryLabel}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetLookup();
                    setReferenceInput("");
                    setErrorMsg(null);
                  }}
                  aria-label="Clear reference number input"
                  className="min-h-[42px] min-w-[42px] inline-flex items-center justify-center rounded-2xl bg-surface-2 text-ink-2 hover:bg-surface-3 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </form>

            <p className="flex items-start gap-2 text-xs text-ink-2 leading-relaxed">
              <ShieldCheck className="w-4 h-4 shrink-0 text-oneui-green mt-px" aria-hidden="true" />
              <span>
                Your real bill opens here — no other website opens. The
                official portal asks for a 6-character security code; after
                you press Check Bill it appears above the button — type it
                in and your bill loads.
              </span>
            </p>
          </section>

          {/* Real Bill Result Sheet */}
          {activeBill && billProvider && (
            <section
              aria-live="polite"
              aria-label="Duplicate bill summary"
              className="print-sheet bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-6 sm:p-8 space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-line">
                <div className="space-y-1">
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-oneui">
                    Duplicate Bill
                    {activeBill.billMonth ? ` · ${activeBill.billMonth}` : ""}
                  </div>
                  <h2 className="text-2xl font-semibold tracking-[-0.01em] text-ink">
                    {activeBill.consumerName}
                  </h2>
                  <div className="text-xs font-medium text-ink-2">
                    {billProvider.fullName}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {displayStatus === "paid" && (
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-oneui-green">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Paid</span>
                    </span>
                  )}
                  {displayStatus === "unpaid" && (
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-oneui-amber">
                      <Clock className="w-4 h-4" />
                      <span>
                        Unpaid
                        {activeBill.dueDate ? ` · Due ${activeBill.dueDate}` : ""}
                        {dueLabel ? ` · ${dueLabel}` : ""}
                      </span>
                    </span>
                  )}
                  {displayStatus === "unknown" && (
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-2">
                      <Info className="w-4 h-4" />
                      <span>
                        Payment not confirmed
                        {activeBill.dueDate ? ` · Due ${activeBill.dueDate}` : ""}
                        {dueLabel ? ` · ${dueLabel}` : ""}
                      </span>
                    </span>
                  )}
                  {displayStatus === "marked-paid" && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-line bg-surface-2 px-2.5 py-1 text-sm font-semibold text-ink">
                      <UserCheck className="w-4 h-4" />
                      <span>Paid — marked by you</span>
                    </span>
                  )}
                  {activeBill.status !== "paid" && (
                    <button
                      type="button"
                      onClick={handleTogglePaidMark}
                      aria-pressed={markedPaid}
                      title={
                        markedPaid
                          ? "Remove your paid mark"
                          : "Record that you paid this bill — your own note only, not an official confirmation"
                      }
                      className="min-h-[38px] px-3.5 py-1.5 rounded-full bg-surface-2 border border-line hover:bg-surface-3 text-sm font-medium inline-flex items-center gap-2 transition-colors no-print"
                    >
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>{markedPaid ? "Remove mark" : "Mark as paid"}</span>
                    </button>
                  )}
                  {fullBillHtml && (
                    <button
                      type="button"
                      onClick={handlePrint}
                      disabled={printing}
                      title="Print the full original bill"
                      className="relative z-10 min-h-[38px] px-3.5 py-1.5 rounded-full bg-surface-2 border border-line hover:bg-surface-3 text-sm font-medium inline-flex items-center gap-2 transition-colors disabled:opacity-60 no-print"
                    >
                      {printing ? (
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      ) : (
                        <Printer className="w-4 h-4" aria-hidden="true" />
                      )}
                      <span>{printing ? "Preparing…" : "PRINT BILL"}</span>
                    </button>
                  )}
                </div>
              </div>

              {activeBill.status === "unknown" && (
                <p className="text-xs leading-relaxed text-ink-2">
                  The official bill page only records a payment once the next
                  bill is issued, so it can&apos;t confirm this month yet. If
                  you paid, your bank or JazzCash / Easypaisa receipt
                  (Transaction ID) is the proof — and the payment will show
                  as Paid here on next month&apos;s bill.
                </p>
              )}

              {displayStatus === "marked-paid" && (
                <p className="text-xs leading-relaxed text-ink-2">
                  You marked this bill as paid on this device. This is your
                  own note — the official portal hasn&apos;t confirmed it
                  yet. When the official record confirms the payment, the
                  official Paid label takes over. Tap &ldquo;Remove
                  mark&rdquo; if you marked it by mistake.
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-6 border-b border-line">
                <div>
                  <div className="text-xs font-medium text-ink-2">
                    Payable Within Due Date
                  </div>
                  <div className="text-3xl font-semibold font-mono-tabular text-ink mt-1">
                    {activeBill.payableWithinDueDate !== undefined
                      ? formatPKR(activeBill.payableWithinDueDate)
                      : "—"}
                  </div>
                  {activeBill.dueDate && (
                    <div
                      className={`text-xs font-semibold mt-1 ${
                        dueDays !== null && dueDays < 0
                          ? "text-oneui-red"
                          : dueDays !== null && dueDays <= 3
                            ? "text-oneui-amber"
                            : "text-oneui-green"
                      }`}
                    >
                      Due {activeBill.dueDate}
                      {dueLabel ? ` · ${dueLabel}` : ""}
                    </div>
                  )}
                </div>
                <div>
                  <div className="text-xs font-medium text-ink-2">
                    After Due Date
                    {activeBill.lpSurcharge !== undefined &&
                      ` (+${formatPKR(activeBill.lpSurcharge)} surcharge)`}
                  </div>
                  <div className="text-xl font-semibold font-mono-tabular text-ink-2 mt-1.5">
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
                  <div className="text-xl font-semibold font-mono-tabular text-oneui mt-1.5">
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

              <div className="space-y-5 pb-6 border-b border-line">
                <h3 className="text-sm font-medium tracking-[-0.01em]">
                  Bill Details
                </h3>
                {detailGroups.map((group) => (
                  <div key={group.label} className="space-y-1">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-oneui">
                      {group.label}
                    </div>
                    <dl className="divide-y divide-line rounded-2xl border border-line overflow-hidden">
                      {group.rows.map((row) => (
                        <div
                          key={row.label}
                          className="flex items-baseline justify-between gap-4 px-4 py-2.5 bg-surface"
                        >
                          <dt className="text-sm text-ink-2 shrink-0">
                            {row.label}
                          </dt>
                          <dd
                            className={`text-sm text-right font-semibold text-ink break-all ${
                              row.mono ? "font-mono-tabular" : ""
                            }`}
                          >
                            {row.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
                {/* Payable total band — the amount due, at a glance. */}
                {activeBill.payableWithinDueDate !== undefined && (
                  <div className="flex flex-wrap items-baseline justify-between gap-2 rounded-2xl bg-[#E0F2FE] dark:bg-white/5 px-4 py-3.5">
                    <span className="text-sm font-medium text-ink">
                      Total payable
                      {activeBill.dueDate ? ` · by ${activeBill.dueDate}` : ""}
                    </span>
                    <span className="text-xl font-semibold font-mono-tabular text-teal-600 dark:text-teal-400">
                      {formatPKR(activeBill.payableWithinDueDate)}
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium tracking-[-0.01em]">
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
                              className="w-full rounded-t-xl bg-teal-600 transition-all"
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

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-line no-print">
                {fullBillHtml && (
                  <button
                    type="button"
                    onClick={() => setShowFullBill((v) => !v)}
                    className="min-h-[40px] px-5 py-2 rounded-full bg-teal-600 text-white hover:bg-teal-700 text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                  >
                    <FileText className="w-4 h-4" />
                    <span>{showFullBill ? "Hide Full Bill" : "View Full Bill"}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  onMouseEnter={warmPdfLibs}
                  onFocus={warmPdfLibs}
                  disabled={pdfBusy}
                  title={`Download the original bill as ${activeBill ? billPdfFileName(activeBill.referenceDigits) : "a PDF"}`}
                  className="min-h-[40px] px-5 py-2 rounded-full bg-surface-2 border border-line hover:bg-surface-3 text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
                >
                  {pdfBusy ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Download className="w-4 h-4" />
                  )}
                  <span>{pdfBusy ? "Preparing PDF…" : "Download PDF"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyRef}
                  className="min-h-[40px] px-5 py-2 rounded-full bg-surface-2 border border-line hover:bg-surface-3 text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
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

              {pdfError && (
                <p
                  role="alert"
                  className="flex items-start gap-2 text-xs font-semibold text-oneui-red pt-3"
                >
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-px" />
                  <span>{pdfError}</span>
                </p>
              )}

              {fullBillHtml && (
                <div className={`pt-2 space-y-2 ${showFullBill ? "" : "hidden"}`}>
                  <p className="text-xs text-ink-3">
                    Full bill as issued on the official portal (scripts
                    disabled for safety).
                  </p>
                  {/* No overflow-hidden here by design: the wrapper must
                      never clip the bill. The iframe height tracks the
                      bill's own size via ResizeObserver (see
                      attachFullBillObservers); the 80vh height below is
                      only the fallback while measurement has not run yet,
                      and the iframe itself scrolls rather than clips. */}
                  <div
                    ref={fullBillWrapRef}
                    className="full-bill-wrap rounded-2xl border border-line bg-white"
                    style={{
                      height: fullBillSize
                        ? `${Math.ceil(fullBillSize.height * fullBillScale)}px`
                        : "80vh",
                    }}
                  >
                    <iframe
                      ref={fullBillRef}
                      srcDoc={fullBillHtml}
                      sandbox="allow-same-origin allow-modals"
                      title={`Full ${billProvider.name} bill`}
                      onLoad={() => {
                        measureFullBill();
                        attachFullBillObservers();
                        // Re-measure once PITC's fonts/images have landed.
                        const loadedDoc = fullBillRef.current?.contentDocument;
                        if (loadedDoc) {
                          void waitForBillAssets(loadedDoc).then(measureFullBill);
                        }
                      }}
                      className="block border-0 bg-white"
                      style={{
                        width: fullBillSize ? `${fullBillSize.width}px` : "100%",
                        height: fullBillSize ? `${fullBillSize.height}px` : "80vh",
                        transform: `scale(${fullBillScale})`,
                        transformOrigin: "top left",
                      }}
                    />
                  </div>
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
            className="bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-6 space-y-4"
          >
            <div className="flex items-center gap-2 text-base font-medium">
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
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-oneui font-medium hover:underline"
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
            className="bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-6 space-y-4"
          >
            <h2 className="text-base font-medium">
              Other {CATEGORY_LABELS[selectedProvider.category]} Companies
            </h2>
            <div className="flex flex-wrap gap-2">
              {siblingProviders.map((prov) => (
                <button
                  key={prov.id}
                  type="button"
                  onClick={() => handleSelectProvider(prov)}
                  className="disco-card min-h-[36px] px-3 py-1.5 rounded-2xl bg-surface-2 border border-line hover:border-oneui text-xs font-medium text-ink transition-colors inline-flex items-center gap-2"
                >
                  <ProviderLogo provider={prov} size={20} />
                  {prov.name}
                </button>
              ))}
            </div>
          </section>

        </aside>
      </div>
    </div>
  );
}
