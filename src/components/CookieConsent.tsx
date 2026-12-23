import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";

export const COOKIE_CONSENT_KEY = "mybill_cookie_consent_v1";
type Choice = "accepted" | "declined";

const GA_MEASUREMENT_ID = "G-7RZLTTJG1W";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let analyticsLoaded = false;

/**
 * Loads Google Analytics 4 — called ONLY after the visitor accepts
 * the consent banner (or on a later visit where "accepted" is already
 * stored). Declining, or not answering yet, loads nothing: no gtag
 * script, no analytics cookies. Advertising signals stay off; this is
 * visit measurement only. Idempotent, so accepting twice or
 * re-rendering can never inject the tag twice.
 */
function loadGoogleAnalytics() {
  if (analyticsLoaded || typeof window === "undefined") return;
  analyticsLoaded = true;
  window.dataLayer = window.dataLayer ?? [];
  window.gtag =
    window.gtag ??
    function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
}

/**
 * Dribbble-style consent card (user 2026-12-15): a soft white bottom
 * card, Mona Sans, green/gold MyBillPak accents, dark-green Accept
 * pill and a soft Decline pill. Shown once; the choice is kept in
 * localStorage and the banner never reappears after either answer.
 *
 * Honest copy: local storage remembers Saved Bills and theme, and
 * Google Analytics loads only if the visitor accepts (see the Cookie
 * Policy, which lists this key and the analytics cookies too).
 */
export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(COOKIE_CONSENT_KEY);
      if (saved === "accepted") loadGoogleAnalytics();
      else if (saved !== "declined") setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const choose = (choice: Choice) => {
    try {
      localStorage.setItem(COOKIE_CONSENT_KEY, choice);
    } catch {
      // Storage blocked: still dismiss for this visit.
    }
    if (choice === "accepted") loadGoogleAnalytics();
    setVisible(false);
  };

  return (
    <div
      className="cookie-consent"
      role="region"
      aria-label="Cookie consent"
    >
      <div className="cookie-consent-card">
        <span className="cookie-consent-icon" aria-hidden="true">
          <Cookie size={20} strokeWidth={2} />
        </span>
        <div className="cookie-consent-text">
          <p className="cookie-consent-title">Cookies &amp; local storage</p>
          <p className="cookie-consent-body">
            MyBillPak uses your browser&apos;s local storage to remember
            your saved bills and theme, and — only if you accept — Google
            Analytics cookies to understand how the site is used. Decline
            and analytics never loads. Read our{" "}
            <a href="/cookie-policy/">Cookie Policy</a>.
          </p>
        </div>
        <div className="cookie-consent-actions">
          <button
            type="button"
            className="cookie-consent-decline"
            onClick={() => choose("declined")}
          >
            Decline
          </button>
          <button
            type="button"
            className="cookie-consent-accept"
            onClick={() => choose("accepted")}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
