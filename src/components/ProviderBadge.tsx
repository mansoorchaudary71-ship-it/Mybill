import { useState } from "react";
import {
  ProviderCategory,
  PROVIDERS,
  getProviderIdentity,
} from "../utils/providers";
import { publicAsset } from "../router/router";

interface ProviderBadgeProps {
  providerId: string;
  name: string;
  category: ProviderCategory;
  size?: "md" | "lg";
}

const BADGE_PALETTE: Record<
  string,
  { from: string; to: string; code: string }
> = {
  iesco: { from: "#1D4ED8", to: "#1E3A8A", code: "IESCO" },
  pesco: { from: "#0369A1", to: "#0F172A", code: "PESCO" },
  lesco: { from: "#0F766E", to: "#134E4A", code: "LESCO" },
  mepco: { from: "#B91C1C", to: "#7F1D1D", code: "MEPCO" },
  gepco: { from: "#15803D", to: "#14532D", code: "GEPCO" },
  fesco: { from: "#1E40AF", to: "#1E293B", code: "FESCO" },
  ke: { from: "#EA580C", to: "#9A3412", code: "KE" },
  hesco: { from: "#D97706", to: "#92400E", code: "HESCO" },
  hazeco: { from: "#0D9488", to: "#115E59", code: "HAZECO" },
  sepco: { from: "#3730A3", to: "#1E1B4B", code: "SEPCO" },
  ajk: { from: "#0284C7", to: "#065F46", code: "AJK" },
  qesco: { from: "#047857", to: "#064E3B", code: "QESCO" },
  tesco: { from: "#0F766E", to: "#334155", code: "TESCO" },
  sngpl: { from: "#2563EB", to: "#1E40AF", code: "SNGPL" },
  ssgc: { from: "#0284C7", to: "#0369A1", code: "SSGC" },
  "wasa-lahore": { from: "#0891B2", to: "#155E75", code: "WASA" },
  "wasa-rwp": { from: "#0284C7", to: "#075985", code: "WASA" },
  "wasa-fsd": { from: "#0D9488", to: "#155E75", code: "WASA" },
  kwsb: { from: "#0369A1", to: "#1E3A8A", code: "KW&SC" },
  ptcl: { from: "#16A34A", to: "#14532D", code: "PTCL" },
  nayatel: { from: "#4F46E5", to: "#312E81", code: "NTL" },
  stormfiber: { from: "#7C3AED", to: "#4C1D95", code: "SF" },
  jazz: { from: "#DC2626", to: "#7F1D1D", code: "JAZZ" },
  zong: { from: "#16A34A", to: "#166534", code: "ZONG" },
  telenor: { from: "#0284C7", to: "#075985", code: "TELENOR" },
  ufone: { from: "#EA580C", to: "#9A3412", code: "UFONE" },
  scom: { from: "#0F766E", to: "#134E4A", code: "SCOM" },
};

const CATEGORY_FALLBACK: Record<
  ProviderCategory,
  { from: string; to: string }
> = {
  electricity: { from: "#1D4ED8", to: "#1E3A8A" },
  gas: { from: "#0284C7", to: "#0369A1" },
  water: { from: "#0891B2", to: "#155E75" },
  internet: { from: "#4F46E5", to: "#312E81" },
  cellular: { from: "#059669", to: "#065F46" },
  sanitation: { from: "#65A30D", to: "#3F6212" },
  vehicle: { from: "#166534", to: "#14532D" },
  challan: { from: "#1D4ED8", to: "#1E3A8A" },
  other: { from: "#65A30D", to: "#3F6212" },
};

export function ProviderBadge({
  providerId,
  name,
  category,
  size = "md",
}: ProviderBadgeProps) {
  const [logoFailed, setLogoFailed] = useState(false);
  const provider = PROVIDERS.find((p) => p.id === providerId);
  const identity = provider ? getProviderIdentity(provider) : null;
  const dims =
    size === "lg" ? "w-16 h-16 rounded-2xl" : "w-14 h-14 rounded-2xl";

  // Real logo when one is seeded for this company (white tile, contained).
  if (identity?.logoImage && !logoFailed) {
    return (
      <div
        aria-hidden="true"
        className={`${dims} shrink-0 flex items-center justify-center bg-white shadow-sm ring-1 ring-line relative overflow-hidden select-none`}
      >
        <img
          src={publicAsset(identity.logoImage)}
          alt=""
          onError={() => setLogoFailed(true)}
          loading="lazy"
          className="h-[78%] w-[78%] object-contain"
        />
      </div>
    );
  }

  const palette = BADGE_PALETTE[providerId] ?? {
    ...CATEGORY_FALLBACK[category],
    code: name.slice(0, 6).toUpperCase(),
  };

  const textSize = palette.code.length > 5 ? "text-[10px]" : "text-[11px]";

  return (
    <div
      aria-hidden="true"
      style={{
        background: `linear-gradient(145deg, ${palette.from}, ${palette.to})`,
      }}
      className={`${dims} shrink-0 flex flex-col items-center justify-center text-white shadow-sm relative overflow-hidden select-none`}
    >
      {/* Subtle category silhouette */}
      <svg
        viewBox="0 0 48 20"
        className="w-10 h-4 opacity-30 absolute bottom-0 inset-x-0 mx-auto pointer-events-none"
        fill="currentColor"
      >
        {category === "electricity" && (
          <path d="M4 20V11l4-4 4 4v9h4V8l8-6 8 6v12h4v-8l4-3 4 3v8H4z" />
        )}
        {category === "gas" && (
          <path d="M24 2c4 5 7 9 7 13a7 7 0 11-14 0c0-4 3-8 7-13z" />
        )}
        {category === "water" && (
          <path d="M2 14c5-3 10-3 15 0s10 3 15 0 10-3 14 0v6H2v-6z" />
        )}
        {(category === "internet" || category === "cellular") && (
          <path d="M8 18a16 16 0 0132 0h-4a12 12 0 00-24 0H8zm6 0a10 10 0 0120 0h-4a6 6 0 00-12 0h-4z" />
        )}
      </svg>

      {/* Lightning / Signal Micro-mark + Crisp Code */}
      <span
        className={`font-semibold tracking-[-0.01em] ${textSize} leading-none relative z-10`}
      >
        {palette.code}
      </span>
    </div>
  );
}
