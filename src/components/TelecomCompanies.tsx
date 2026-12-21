import { PROVIDERS, getProviderIdentity } from "../utils/providers";
import { publicAsset, toHref } from "../router/router";

/**
 * Telecommunications Companies — separate company tabs/cards inside the
 * telecom tab (user 2026-12-16). Data comes only from the provider
 * registry: existing verified routes, real logos already in the repo,
 * helplines as registered. Wi-Tribe is excluded (licence revoked 2021,
 * no verified portal — see providers.ts).
 */
const GROUPS: Array<{ title: string; ids: string[] }> = [
  { title: "Mobile companies", ids: ["jazz", "ufone", "telenor", "zong"] },
  {
    title: "Internet & fibre companies",
    ids: ["ptcl", "nayatel", "stormfiber", "transworld", "worldcall"],
  },
];

export function TelecomCompanies() {
  return (
    <div className="space-y-5">
      {GROUPS.map((group) => (
        <div key={group.title} className="space-y-2.5">
          <h3 className="mx-1 text-[13px] font-bold uppercase tracking-[0.14em] text-ink-3">
            {group.title}
          </h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {group.ids.map((id) => {
              const provider = PROVIDERS.find((p) => p.id === id);
              if (!provider) return null;
              const identity = getProviderIdentity(provider);
              return (
                <a
                  key={provider.id}
                  href={toHref(provider.route)}
                  aria-label={`${provider.name} bill — check online`}
                  className="group relative flex min-h-[104px] items-center gap-3.5 overflow-hidden rounded-[20px] border border-white/10 p-4 text-white shadow-[0_14px_30px_rgba(0,0,0,0.35)] transition-transform hover:-translate-y-0.5"
                  style={{
                    background: `radial-gradient(90% 190% at 100% -20%, ${identity.brandColor}55 0%, transparent 55%), linear-gradient(115deg, #020d07, #07281c 58%, #04101f)`,
                  }}
                >
                  <span
                    className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full opacity-25 blur-2xl"
                    style={{ background: identity.brandColor }}
                    aria-hidden="true"
                  />
                  <span className="relative grid h-[54px] w-[54px] flex-none place-items-center overflow-hidden rounded-[16px] bg-white shadow-[0_8px_20px_rgba(0,0,0,0.35)] ring-1 ring-[#f5c542]/50">
                    {identity.logoImage ? (
                      <img
                        src={publicAsset(identity.logoImage)}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className="h-[78%] w-[78%] object-contain"
                      />
                    ) : (
                      <span className="text-[11px] font-extrabold text-slate-800">
                        {provider.name.slice(0, 6).toUpperCase()}
                      </span>
                    )}
                  </span>
                  <span className="relative min-w-0">
                    <span className="block truncate text-[16px] font-bold leading-tight tracking-[-0.01em]">
                      {provider.name}
                    </span>
                    <span className="mt-0.5 block truncate text-[12px] font-medium text-white/65">
                      {identity.scopeLabel ?? provider.region}
                    </span>
                    <span className="mt-1 block text-[11.5px] font-semibold text-[#2ee6a8]">
                      Helpline {provider.helpline}
                    </span>
                  </span>
                  <span className="relative ml-auto flex-none rounded-full bg-gradient-to-r from-[#ffe27a] via-[#f5c542] to-[#e8a812] px-3 py-2 text-[12px] font-extrabold text-[#231a00] shadow-[0_8px_20px_rgba(232,168,18,0.35)] transition-transform group-hover:translate-x-0.5">
                    Check bill →
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
