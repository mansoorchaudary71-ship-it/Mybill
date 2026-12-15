import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";

export const COOKIE_CONSENT_KEY = "mybill_cookie_consent_v1";
type Choice = "accepted" | "declined";

/**
 * Dribbble-style consent card (user 2026-12-15): a soft white bottom
 * card, Mona Sans, green/gold MyBillPak accents, dark-green Accept
 * pill and a soft Decline pill. Shown once; the choice is kept in
 * localStorage and the banner never reappears after either answer.
 *
 * Honest copy: MyBillPak sets no tracking/advertising cookies — it
 * uses browser local storage for Saved Bills and theme (see the
 * Cookie Policy storage table, which lists this key too).
 */
export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(COOKIE_CONSENT_KEY);
      if (saved !== "accepted" && saved !== "declined") setVisible(true);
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
            MyBillPak uses your browser&apos;s local storage — not tracking
            cookies — to remember your saved bills and theme. Read our{" "}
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
