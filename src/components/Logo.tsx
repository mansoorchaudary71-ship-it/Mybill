/**
 * MYBIILS logo — Concept A (Unified Electricity Bill + Checkmark).
 *
 * Icon mark: a soft-rounded bill document (Electric Royal Blue #2563EB
 * outline, white paper fill) with a folded top-right corner, a Solar Amber
 * #F59E0B lightning bolt in the upper-middle, two summary bars underneath
 * (billing units + payable amount), and a Verified Emerald #10B981 circular
 * checkmark badge overlapping the bottom-right corner with a white cutout
 * ring so it separates crisply from the bill border.
 *
 * Wordmark: MYBIILS in Inter ExtraBold (800), tight tracking (-0.03em).
 * MY in the site ink token (#0F172A in light mode), BIILS in #2563EB with
 * the double II picked out in amber #F59E0B as the energy accent.
 *
 * The document stays white-filled in both themes (it is a paper bill);
 * the wordmark's MY uses text-ink so it stays legible in dark mode too.
 */

const ARIA_LABEL = "MYBIILS - Pakistan Electricity Bill Checker";

export function IconMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      role="img"
      aria-label={ARIA_LABEL}
      className={className}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Bill document: rounded corners (r 6) with a folded top-right corner */}
      <path
        d="M11 4 H20 L27 11 V26 A6 6 0 0 1 21 32 H11 A6 6 0 0 1 5 26 V10 A6 6 0 0 1 11 4 Z"
        fill="#FFFFFF"
        stroke="#2563EB"
        strokeWidth="2.5"
      />
      {/* Folded corner flap + crease */}
      <path d="M20 4 L27 11 L20 11 Z" fill="#DBEAFE" />
      <path
        d="M20 11 H27"
        stroke="#2563EB"
        strokeWidth="1.5"
        opacity="0.45"
      />
      {/* Lightning bolt */}
      <path
        d="M17 7.5 L11.5 16.5 H15 L13.8 22.5 L20 14.5 H16.5 L17 7.5 Z"
        fill="#F59E0B"
        stroke="#F59E0B"
        strokeWidth="1"
      />
      {/* Summary bars: billing units + payable amount */}
      <path d="M9.5 25.5 H18.5" stroke="#60A5FA" strokeWidth="2" />
      <path d="M9.5 28.5 H15.5" stroke="#60A5FA" strokeWidth="2" />
      {/* Verification badge: emerald disc + white cutout ring + white check */}
      <circle
        cx="26.5"
        cy="26.5"
        r="7.5"
        fill="#10B981"
        stroke="#FFFFFF"
        strokeWidth="2"
      />
      <path
        d="M22.5 26.5 L25.5 29.5 L31 23.5"
        stroke="#FFFFFF"
        strokeWidth="2.5"
      />
    </svg>
  );
}

export function LogoLockup({
  subtitle = false,
  subtitleClassName = "",
  iconClassName = "h-10 w-10",
}: {
  /** Show the "Pakistan Electricity Bills Online" tagline under the wordmark. */
  subtitle?: boolean;
  /** Extra classes for the tagline (e.g. "hidden sm:block" for the header). */
  subtitleClassName?: string;
  /** Size classes for the icon mark (e.g. "h-8 w-8 sm:h-10 sm:w-10"). */
  iconClassName?: string;
}) {
  return (
    <span className="flex items-center gap-[11px]">
      <IconMark className={`${iconClassName} shrink-0`} />
      <span className="text-left leading-none">
        <span className="block text-[19px] font-extrabold tracking-[-0.03em] whitespace-nowrap">
          <span className="text-ink">MY</span>
          <span className="text-[#2563EB]">B</span>
          <span className="text-[#F59E0B]">II</span>
          <span className="text-[#2563EB]">LS</span>
        </span>
        {subtitle && (
          <span
            className={`block text-[11.5px] font-semibold text-ink-3 mt-0.5 ${subtitleClassName}`}
          >
            Pakistan Electricity Bills Online
          </span>
        )}
      </span>
    </span>
  );
}
