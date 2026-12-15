/**
 * MYBILLPAK logo — Shield + Receipt + Check (chosen 2026-12-15).
 *
 * Icon mark: deep-green (#0B3D1E) shield with gold (#C9A227) border and
 * inner rule, gold star at the crest, cream receipt with green/gold
 * summary bars, and a gold check badge overlapping the bottom-right.
 * Official-emblem style, original artwork (not a government logo).
 * Same artwork as public/favicon.svg.
 *
 * Wordmark: MYBILLPAK ExtraBold, tight tracking (-0.03em). MY in the
 * site ink token, BILL in deep green, PAK in gold to match the shield.
 */

const ARIA_LABEL = "MYBILLPAK - Pakistan Bill Checker";

export function IconMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 240"
      role="img"
      aria-label={ARIA_LABEL}
      className={className}
    >
      <path
        d="M120,14 L198,42 V112 C198,168 164,204 120,226 C76,204 42,168 42,112 V42 Z"
        fill="#0B3D1E"
        stroke="#C9A227"
        strokeWidth="8"
        strokeLinejoin="round"
      />
      <path
        d="M120,32 L182,54 V112 C182,158 155,188 120,206 C85,188 58,158 58,112 V54 Z"
        fill="none"
        stroke="#C9A227"
        strokeWidth="2.5"
        opacity="0.75"
      />
      <polygon
        points="120.0,39.0 123.4,47.3 132.4,48.0 125.6,53.8 127.6,62.5 120.0,57.9 112.4,62.5 114.4,53.8 107.6,48.0 116.6,47.3"
        fill="#C9A227"
      />
      <path
        d="M86,74 h68 v88 l-5.7,-9 l-5.7,9 l-5.7,-9 l-5.7,9 l-5.7,-9 l-5.7,9 l-5.7,-9 l-5.7,9 l-5.7,-9 l-5.7,9 l-5.7,-9 l-5.7,9 Z"
        fill="#FFFEF9"
      />
      <rect x="97" y="92" width="29" height="8" rx="4" fill="#14532d" />
      <rect x="97" y="109" width="36" height="8" rx="4" fill="#C9A227" />
      <rect x="97" y="126" width="23" height="8" rx="4" fill="#14532d" />
      <circle cx="156" cy="156" r="27" fill="#C9A227" stroke="#FFFEF9" strokeWidth="5" />
      <path
        d="M144,156 l9,9 l16,-17"
        fill="none"
        stroke="#0B3D1E"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LogoLockup({
  iconClassName = "h-12 w-12",
  wordmarkClassName = "text-[24px]",
}: {
  /** Size classes for the icon mark (e.g. "h-10 w-10 sm:h-12 sm:w-12"). */
  iconClassName?: string;
  /** Size classes for the wordmark (e.g. "text-[19px] md:text-[24px]"). */
  wordmarkClassName?: string;
}) {
  return (
    <span className="flex items-center gap-[11px]">
      <IconMark className={`${iconClassName} shrink-0`} />
      <span className="text-left leading-none">
        <span className={`block ${wordmarkClassName} font-extrabold tracking-[-0.03em] whitespace-nowrap`}>
          <span className="text-ink">MY</span>
          <span className="text-[#14532d] dark:text-[#7fc98f]">BILL</span>
          <span className="text-[#C9A227]">PAK</span>
        </span>
      </span>
    </span>
  );
}
