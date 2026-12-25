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
  qesco: { from: "#047857", to: "#064E3B", code: "QESCO" },
  tesco: { from: "#0F766E", to: "#334155", code: "TESCO" },
};

const CATEGORY_FALLBACK: Record<ProviderCategory, { from: string; to: string }> = {
  electricity: { from: "#1D4ED8", to: "#1E3A8A" },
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
