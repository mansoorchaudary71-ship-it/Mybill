import { useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  ProviderInfo,
  getProviderIdentity,
  providerInitials,
} from "../utils/providers";
import { publicAsset } from "../router/router";

/** Append a two-digit hex alpha to a 6-digit hex color (e.g. '#0373FC' + '14'). */
function withAlpha(hex: string, alpha: string): string {
  return hex.length === 7 ? `${hex}${alpha}` : hex;
}

interface ProviderLogoProps {
  provider: ProviderInfo;
  /** Diameter in px. */
  size?: number;
  /** Alt text when the logo is the main visual; empty (decorative) by default. */
  alt?: string;
  className?: string;
  /**
   * Lift the badge off its background with the soft studio drop shadow
   * (used by the company cards; other usages keep the flat shadow-sm).
   */
  elevated?: boolean;
}

/** Soft studio drop shadow for an elevated logo badge. */
const BADGE_ELEVATION_SHADOW =
  "0 6px 16px rgba(15, 23, 42, 0.08), 0 2px 4px rgba(15, 23, 42, 0.04)";

/**
 * Round company logo. Falls back to a two-letter monogram on the brand
 * color when no logo image is seeded or the image fails to load.
 */
export function ProviderLogo({
  provider,
  size = 40,
  alt,
  className = "",
  elevated = false,
}: ProviderLogoProps) {
  const identity = getProviderIdentity(provider);
  const [failed, setFailed] = useState(false);
  const showLogo = Boolean(identity.logoImage) && !failed;
  // Descriptive alt by default ("LESCO logo"); pass alt="" only to
  // deliberately hide a logo from assistive technology.
  const logoAlt = alt ?? `${provider.name} logo`;
  // The <img> renders at 72% of the badge — give it matching
  // width/height attributes so the layout reserves the right space.
  const imgSize = Math.round(size * 0.72);

  if (showLogo) {
    return (
      <span
        aria-hidden={alt === "" ? true : undefined}
        style={{
          width: size,
          height: size,
          ...(elevated ? { boxShadow: BADGE_ELEVATION_SHADOW } : {}),
        }}
        className={`inline-flex shrink-0 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-line ${className}`}
      >
        <img
          src={publicAsset(identity.logoImage)}
          alt={logoAlt}
          width={imgSize}
          height={imgSize}
          onError={() => setFailed(true)}
          loading="lazy"
          className="h-[72%] w-[72%] object-contain"
        />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        backgroundColor: identity.brandColor,
        ...(elevated ? { boxShadow: BADGE_ELEVATION_SHADOW } : {}),
      }}
      className={`inline-flex shrink-0 items-center justify-center rounded-full text-white font-semibold shadow-sm ${className}`}
    >
      <span style={{ fontSize: Math.max(10, Math.round(size * 0.32)) }}>
        {providerInitials(provider)}
      </span>
    </span>
  );
}

interface CompanyIdentityCardProps {
  provider: ProviderInfo;
  onOpen: (providerId: string) => void;
}

/**
 * Company card for the home category grid: logo centered on a
 * brand-tinted background on top, name + service-area caption below.
 * A missing logo falls back to the initials monogram.
 */
export function CompanyIdentityCard({
  provider,
  onOpen,
}: CompanyIdentityCardProps) {
  const identity = getProviderIdentity(provider);
  const caption = identity.scopeLabel;

  return (
    <button
      type="button"
      onClick={() => onOpen(provider.id)}
      className="group disco-card aspect-square sm:aspect-auto min-h-[150px] sm:min-h-[180px] flex flex-col overflow-hidden rounded-[12px] bg-surface border border-slate-200/80 shadow-oneui hover:border-oneui text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oneui"
    >
      <div
        className="relative flex h-[52%] sm:h-auto sm:aspect-[4/3] w-full shrink-0 items-center justify-center overflow-hidden"
        style={{
          // Understated radial wash in the brand tint — the logo pops
          // without the zone shouting. Faint inner top highlight for
          // crisp spatial depth.
          background: `radial-gradient(circle at 50% 38%, ${withAlpha(identity.brandColor, "16")}, ${withAlpha(identity.brandColor, "07")} 55%, transparent 78%)`,
          boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.6)",
        }}
      >
        <ProviderLogo
          provider={provider}
          size={76}
          alt={`${provider.name} logo`}
          elevated
          className="scale-[0.58] sm:scale-100"
        />
      </div>
      <div className="flex-1 px-2 py-2 sm:px-3 sm:py-3">
        <div className="truncate font-display text-sm font-bold text-[#111827] dark:text-ink group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors sm:font-bold sm:text-ink">
          {provider.name}
        </div>
        {caption && (
          <div className="mt-0.5 text-[11px] text-[#4B5563] dark:text-ink-3 line-clamp-1 sm:text-ink-3">
            {caption}
          </div>
        )}
        <div className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-teal-600 dark:text-teal-400 sm:text-[12.5px]">
          Check bill
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </div>
      </div>
    </button>
  );
}

/**
 * Company page hero: brand-tinted gradient banner with a large centered
 * logo + H1. A missing logo falls back to the initials monogram.
 */
export function ProviderHeroBanner({ provider }: { provider: ProviderInfo }) {
  const identity = getProviderIdentity(provider);

  return (
    <section
      className="overflow-hidden rounded-3xl border border-line shadow-oneui no-print"
      style={{
        background: `linear-gradient(135deg, ${withAlpha(identity.brandColor, "1f")}, ${withAlpha(identity.brandColor, "08")})`,
      }}
    >
      <div className="flex flex-col items-center gap-4 p-6 sm:p-8 text-center">
        <ProviderLogo
          provider={provider}
          size={88}
          alt={`${provider.name} logo`}
        />
        <div className="space-y-2">
          {identity.scopeLabel && (
            <span
              className="inline-flex rounded-full px-3 py-1 text-xs font-semibold"
              style={{
                backgroundColor: withAlpha(identity.brandColor, "14"),
                color: identity.brandColor,
              }}
            >
              {identity.scopeLabel}
            </span>
          )}
          {/* h2, not h1: DiscoPage already renders the page title as the
              single h1; this banner is a section heading. */}
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.01em] text-ink">
            {provider.name} Online Bill
          </h2>
          <p className="text-sm text-ink-2 max-w-2xl mx-auto">
            Check your latest {provider.fullName} bill in seconds. Enter your{" "}
            {provider.idLabel.toLowerCase()} below to view the amount due, due
            date, and printable duplicate bill.
          </p>
        </div>
      </div>
    </section>
  );
}
