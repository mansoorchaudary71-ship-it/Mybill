/**
 * Mode B handoff — the shared "check on the official portal" box for
 * every provider that is NOT one of the 11 PITC DISCOs.
 *
 * Those providers each run their own billing portal behind their own
 * captcha/login, which MyBillPak never bypasses — so there is no bill
 * fetched or faked here. The visitor types the account ID the provider
 * asks for; the input is validated against the registry spec; the ID is
 * copied to the clipboard; a fire-and-forget POST logs only the
 * provider id (never the ID itself) to the Worker; and the verified
 * official portal opens in a new tab, where the visitor pastes the ID.
 *
 * The "Save ID for Next Month" toggle stores the validated ID in the
 * same localStorage key the home SavedRefsBar uses
 * (mybill_saved_refs_v1), with a custom nickname label and one-click
 * fill chips. A saved ID opens the provider page with ?ref=, which
 * prefills this input.
 *
 * Providers with no verified portal (Wi-Tribe: its customer portal no
 * longer resolves) show no portal button at all — the box becomes a
 * save-your-ID box with an honest explanation instead of a guessed link.
 */
import { useEffect, useState, type FormEvent } from "react";
import { AlertTriangle, Check, ExternalLink, X } from "lucide-react";
import { WORKER_URL } from "../config/billApi";
import { useRouteLocation } from "../router/router";
import { getProviderById, validateProviderId } from "../utils/providers";
import {
  loadSavedRefs,
  saveSavedRefs,
  type SavedRef,
} from "../utils/billStorage";

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Clipboard API unavailable (old browser, insecure context): fall back
    // to the legacy execCommand path. Mobile browsers need the field
    // focused and its text selected before execCommand will copy.
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, text.length);
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

/**
 * Fire-and-forget redirect log: only the provider id and a timestamp —
 * never the account ID. A failure (offline, Worker down) is swallowed:
 * it must never block the redirect.
 */
function logRedirect(providerId: string): void {
  try {
    void fetch(`${WORKER_URL}/redirect-log`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ providerId, at: Date.now() }),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Never block the redirect.
  }
}

export function PortalHandoff({ providerId }: { providerId: string }) {
  const provider = getProviderById(providerId);
  const { search } = useRouteLocation();
  const [value, setValue] = useState("");
  const [secondValue, setSecondValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [saveChecked, setSaveChecked] = useState(false);
  const [nickname, setNickname] = useState("Home");
  const [saved, setSaved] = useState<SavedRef[]>(() =>
    loadSavedRefs().filter((r) => r.providerId === providerId),
  );

  // Prefill once from ?ref= — SavedRefsBar chips and the home lookup
  // land here with the ID already in the URL. Client-only effect, so
  // the prerendered HTML (empty input) and the first paint agree.
  useEffect(() => {
    try {
      const ref = new URLSearchParams(search).get("ref");
      if (ref) setValue(ref);
    } catch {
      // Ignore malformed query strings.
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The toast dismisses itself after 4 s.
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(t);
  }, [toast]);

  if (!provider) return null;

  const spec = provider.input;
  const hasPortal = Boolean(provider.portalUrl);
  const primary = spec.primary;
  const secondary = spec.secondary;
  // What is being checked: 'bill' by default; '' for vehicle/challan
  // pages, where the provider name already says it (no stray "bill").
  const noun = provider.checkNoun ?? "bill";
  const isBill = noun === "bill";

  const persistSave = (cleaned: string, label: string) => {
    const entry: SavedRef = {
      providerId: provider.id,
      referenceNumber: cleaned,
      label: label.trim() || "Home",
    };
    const mine = [
      entry,
      ...saved.filter((r) => r.referenceNumber !== cleaned),
    ];
    setSaved(mine);
    const others = loadSavedRefs().filter((r) => r.providerId !== provider.id);
    saveSavedRefs([...mine, ...others]);
  };

  const removeSaved = (referenceNumber: string) => {
    const mine = saved.filter((r) => r.referenceNumber !== referenceNumber);
    setSaved(mine);
    const others = loadSavedRefs().filter((r) => r.providerId !== provider.id);
    saveSavedRefs([...mine, ...others]);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validation = validateProviderId(provider, value, secondValue);
    if (!validation.valid) {
      setError(validation.error ?? "Please check the ID format.");
      return;
    }
    setError(null);
    const cleaned = validation.cleaned;

    if (!hasPortal) {
      // No verified portal (Wi-Tribe): saving the ID is the whole
      // handoff — there is nowhere honest to send the visitor.
      persistSave(cleaned, nickname);
      setToast("ID saved on this device for next month.");
      return;
    }

    if (saveChecked) persistSave(cleaned, nickname);

    // Copy FIRST, while the page still has focus: opening the portal
    // tab first makes the document lose focus/activation, and then the
    // clipboard write (and the execCommand fallback) fails. The await
    // is short, so the transient user activation still covers the
    // window.open below and popup blockers stay out of the way.
    const copied = await copyText(cleaned);
    window.open(provider.portalUrl!, "_blank", "noopener,noreferrer");
    logRedirect(provider.id);
    // Only ever show the success toast. If the copy failed, say
    // nothing — the portal is open and the ID stays visible in the
    // input for manual typing.
    if (copied) {
      setToast(
        isBill
          ? "Account ID copied! Paste it directly on the official portal."
          : `${primary.label} copied! Paste it directly on the official portal.`,
      );
    }
  };

  const inputMode =
    primary.kind === "digits" || primary.kind === "mobile"
      ? "numeric"
      : "text";

  return (
    <div className="rounded-2xl border border-slate-200/80 dark:border-line bg-surface p-6 space-y-4 text-left">
      <div className="space-y-1.5">
        <h2 className="text-lg font-semibold text-ink">
          {hasPortal
            ? `Check your ${provider.name}${noun ? ` ${noun}` : ""} on the official portal`
            : `Save your ${provider.name} ID for next month`}
        </h2>
        <p className="text-sm leading-relaxed text-ink-2">
          {hasPortal
            ? isBill
              ? `MyBillPak does not fetch ${provider.name} bills — ${provider.name} runs its own billing system. Type your ${primary.label.toLowerCase()} below: this page checks the format, copies the ID, and opens the official portal, where you paste it and sign in.`
              : `MyBillPak cannot check this for you — ${provider.name} keeps its records behind its own security check. Type your ${primary.label.toLowerCase()} below: this page checks the format, copies it, and opens the official portal, where you paste it and complete the check.`
            : `${provider.name} no longer runs a customer bill portal you can open from here, so there is no portal button below. Save your ${primary.label.toLowerCase()} here and it is one tap next month — or check your bill through the email or SMS ${provider.name} sent, or call the helpline ${provider.helpline}.`}
        </p>
      </div>

      {/* How this works: Enter ID → copy → paste on the portal (or save). */}
      <ol
        aria-label="How this works"
        className="flex flex-wrap items-center gap-x-3 gap-y-2"
      >
        {(hasPortal
          ? ["Enter your ID", "We copy it", "Paste on the portal"]
          : ["Enter your ID", "Save it", "One tap next month"]
        ).map((label, i, arr) => (
          <li key={label} className="flex items-center gap-1.5">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#E0F2FE] text-teal-700 dark:bg-white/10 dark:text-teal-300 text-[11px] font-bold">
              {i + 1}
            </span>
            <span className="text-xs font-medium text-ink-2">{label}</span>
            {i < arr.length - 1 && (
              <span aria-hidden="true" className="text-ink-3">
                →
              </span>
            )}
          </li>
        ))}
      </ol>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="space-y-1.5">
          <label
            htmlFor={`handoff-${provider.id}`}
            className="block text-[13px] font-semibold text-ink-2 ml-0.5"
          >
            {primary.label}
          </label>
          {/* ID input — same search-bar pill as the home checker
              (gradient border + teal focus glow, no magnifier: this is
              an ID field, not a search). */}
          <div className="search-bar flex items-center rounded-full px-[18px]">
            <input
              id={`handoff-${provider.id}`}
              type="text"
              inputMode={inputMode}
              autoCapitalize={
                primary.kind === "ccode" ||
                primary.kind === "alphanumeric" ||
                primary.kind === "vehicle" ||
                primary.kind === "plate-or-cnic" ||
                primary.kind === "cnic-or-chassis"
                  ? "characters"
                  : "none"
              }
              autoComplete="off"
              spellCheck={false}
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                setError(null);
              }}
              placeholder={primary.placeholder}
              aria-label={primary.label}
              className="min-w-0 flex-1 bg-transparent min-h-[52px] font-mono-tabular text-lg font-semibold text-ink placeholder:tracking-normal placeholder:text-[15px] placeholder:font-semibold placeholder:text-ink-3 focus:outline-none"
            />
          </div>
          <p className="text-[13px] font-normal text-ink-3">{primary.hint}</p>
        </div>

        {secondary ? (
          <div className="space-y-1.5">
            <label
              htmlFor={`handoff-${provider.id}-2`}
              className="block text-[13px] font-semibold text-ink-2 ml-0.5"
            >
              {secondary.label}
            </label>
            <div className="search-bar flex items-center rounded-full px-[18px]">
              <input
                id={`handoff-${provider.id}-2`}
                type={secondary.kind === "date" ? "date" : "text"}
                inputMode={secondary.kind === "phone" ? "numeric" : "text"}
                autoCapitalize={
                  secondary.kind === "cnic-or-chassis" ? "characters" : "none"
                }
                autoComplete="off"
                spellCheck={false}
                value={secondValue}
                onChange={(e) => {
                  setSecondValue(e.target.value);
                  setError(null);
                }}
                placeholder={secondary.placeholder}
                aria-label={secondary.label}
                className="min-w-0 flex-1 bg-transparent min-h-[44px] font-mono-tabular text-base font-semibold text-ink placeholder:text-[14px] placeholder:font-semibold placeholder:text-ink-3 focus:outline-none"
              />
            </div>
            <p className="text-[13px] font-normal text-ink-3">
              {secondary.hint}
            </p>
          </div>
        ) : null}

        {error ? (
          <p
            role="alert"
            className="flex items-center gap-2 bg-oneui-red-soft text-oneui-red-text font-semibold text-sm px-4 py-2 rounded-[14px]"
          >
            <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </p>
        ) : null}

        {saved.length > 0 ? (
          <div className="space-y-2">
            <p className="text-[13px] font-semibold text-ink-2 ml-0.5">
              Saved IDs — tap to fill
            </p>
            <div className="flex flex-wrap gap-2">
              {saved.map((r) => (
                <span
                  key={r.referenceNumber}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 pl-3 pr-1.5 py-1"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setValue(r.referenceNumber);
                      setError(null);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-2 hover:text-oneui-text"
                    title={`Fill ${r.referenceNumber}`}
                  >
                    <span>{r.label}</span>
                    <span className="font-mono-tabular text-ink">
                      {r.referenceNumber}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => removeSaved(r.referenceNumber)}
                    aria-label={`Remove saved ID ${r.label}`}
                    className="inline-flex items-center justify-center w-5 h-5 rounded-full text-ink-3 hover:text-oneui-red-text hover:bg-oneui-red-soft"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        ) : null}

        {hasPortal ? (
          <label className="flex items-start gap-2.5 text-sm text-ink-2 cursor-pointer select-none pt-1">
            <input
              type="checkbox"
              checked={saveChecked}
              onChange={(e) => setSaveChecked(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#2FB457]"
            />
            <span>
              Save ID for Next Month
              <span className="block text-[13px] text-ink-3">
                Stored only in this browser, under a nickname you choose.
              </span>
            </span>
          </label>
        ) : null}

        {hasPortal && saveChecked ? (
          <div className="space-y-1.5">
            <label
              htmlFor={`handoff-${provider.id}-nick`}
              className="block text-[13px] font-semibold text-ink-2 ml-0.5"
            >
              Nickname for this ID
            </label>
            <div className="search-bar flex items-center rounded-full px-[18px]">
              <input
                id={`handoff-${provider.id}-nick`}
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="e.g. Home"
                className="min-w-0 flex-1 bg-transparent min-h-[44px] text-base font-medium text-ink placeholder:text-ink-3 focus:outline-none"
              />
            </div>
          </div>
        ) : null}

        <div className="pt-1">
          <button
            type="submit"
            className="btn-gradient min-h-[48px] w-full px-6 rounded-full text-sm font-medium text-center inline-flex items-center justify-center gap-2 transition-all active:scale-[0.97]"
          >
            {hasPortal ? (
              <>
                <span>
                  Check{isBill ? " Bill" : ""} on Official {provider.name}{" "}
                  Portal
                </span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </>
            ) : (
              <>
                <span>Save ID for Next Month</span>
                <Check className="w-4 h-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </form>

      {hasPortal ? (
        <p className="text-[13px] leading-relaxed text-ink-3">
          The portal opens in a new tab. Your ID is never sent to
          MyBillPak — it is only copied on your device. Prefer to go
          straight there?{" "}
          <a
            href={provider.portalUrl!}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-oneui-text hover:underline"
          >
            Open the portal without an ID →
          </a>
        </p>
      ) : null}

      {toast ? (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-white shadow-lg"
        >
          <Check className="w-4 h-4 shrink-0 text-[#7AC142]" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      ) : null}
    </div>
  );
}
