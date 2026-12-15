/**
 * HeroShowcase — Ronin-style featured banner for the home page.
 *
 * A large rounded showcase card (28px radius) on a diagonal
 * white → sky → teal gradient, in MYBILLPAK's blue-green identity.
 * Left column: pill badge, sub-headline, MYBILLPAK display title,
 * feature pills, CTA that smooth-scrolls to the provider grid.
 * Right column: a hand-crafted inline SVG "pile of bills" — layered,
 * slightly fanned Pakistani utility bill sheets (electricity, gas,
 * water, PTCL) with a verified checkmark badge. Inline SVG on purpose:
 * the push route takes text files only, so no raster image could ship.
 */

function BillSheet({
  x,
  y,
  rotate,
  header,
  label,
  amount,
  bars,
}: {
  x: number;
  y: number;
  rotate: number;
  header: string;
  label: string;
  amount: string;
  bars: number[];
}) {
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${rotate})`}
      filter="url(#bill-shadow)"
    >
      {/* Sheet */}
      <rect width="230" height="300" rx="10" fill="#FFFFFF" />
      <rect width="230" height="300" rx="10" fill="none" stroke="#E2E8F0" />
      {/* Header band */}
      <path
        d="M0 10 A10 10 0 0 1 10 0 H220 A10 10 0 0 1 230 0 V58 H0 Z"
        fill={header}
      />
      <rect x="16" y="16" width="86" height="10" rx="5" fill="#FFFFFF" opacity="0.95" />
      <rect x="16" y="32" width="54" height="7" rx="3.5" fill="#FFFFFF" opacity="0.65" />
      <circle cx="206" cy="26" r="13" fill="#FFFFFF" opacity="0.25" />
      <text
        x="206"
        y="30.5"
        textAnchor="middle"
        fontSize="11"
        fontWeight="700"
        fill="#FFFFFF"
        fontFamily="'Mona Sans', Inter, sans-serif"
      >
        {label}
      </text>
      {/* Body text lines */}
      <rect x="16" y="76" width="150" height="8" rx="4" fill="#CBD5E1" />
      <rect x="16" y="92" width="198" height="8" rx="4" fill="#E2E8F0" />
      <rect x="16" y="108" width="120" height="8" rx="4" fill="#E2E8F0" />
      {/* Mini bar chart */}
      {bars.map((h, i) => (
        <rect
          key={i}
          x={16 + i * 24}
          y={168 - h}
          width="14"
          height={h}
          rx="3"
          fill={header}
          opacity={0.85}
        />
      ))}
      <rect x="16" y="168" width="104" height="2" rx="1" fill="#E2E8F0" />
      {/* Amount row */}
      <text
        x="16"
        y="200"
        fontSize="12"
        fontWeight="600"
        fill="#64748B"
        fontFamily="'Mona Sans', Inter, sans-serif"
      >
        Amount due
      </text>
      <text
        x="214"
        y="200"
        textAnchor="end"
        fontSize="13"
        fontWeight="800"
        fill="#0F172A"
        fontFamily="'Mona Sans', Inter, sans-serif"
      >
        {amount}
      </text>
      {/* Barcode */}
      <g fill="#0F172A">
        {[0, 6, 12, 20, 26, 34, 40, 48, 54, 62, 68, 76, 82, 90, 96, 104, 112, 118, 126, 132, 140, 148, 154, 162, 168, 176, 182, 190, 196].map(
          (dx, i) => (
            <rect
              key={i}
              x={16 + dx}
              y="224"
              width={i % 3 === 0 ? 4 : 2}
              height="34"
              rx="1"
            />
          ),
        )}
      </g>
      <text
        x="16"
        y="278"
        fontSize="9"
        fill="#94A3B8"
        letterSpacing="2"
        fontFamily="'JetBrains Mono', monospace"
      >
        01123456789011
      </text>
    </g>
  );
}

/** Layered pile of Pakistani utility bills, fanned in perspective. */
export function BillPileSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 440"
      role="img"
      aria-label="A pile of Pakistani utility bills — electricity, gas, water and PTCL — with a verified checkmark"
      className={className}
    >
      <defs>
        <filter id="bill-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy="10"
            stdDeviation="12"
            floodColor="#0F172A"
            floodOpacity="0.16"
          />
        </filter>
      </defs>
      {/* Ground shadow */}
      <ellipse cx="280" cy="424" rx="205" ry="13" fill="#0F172A" opacity="0.08" />
      {/* Back sheets */}
      <BillSheet x={18} y={58} rotate={-9} header="#0284C7" label="GAS" amount="Rs 2,340" bars={[22, 34, 28, 44]} />
      <BillSheet x={312} y={38} rotate={8} header="#475569" label="PTCL" amount="Rs 1,850" bars={[30, 22, 40, 34]} />
      {/* Middle sheet */}
      <BillSheet x={150} y={52} rotate={-2} header="#0D9488" label="WASA" amount="Rs 980" bars={[18, 30, 26, 38]} />
      {/* Front sheet — electricity */}
      <BillSheet x={128} y={118} rotate={3} header="#16A34A" label="LESCO" amount="Rs 4,215" bars={[26, 40, 32, 48]} />
      {/* Verified checkmark badge */}
      <g transform="translate(398 118)">
        <circle r="30" fill="#10B981" stroke="#FFFFFF" strokeWidth="5" />
        <path
          d="M-11 1 L-4 8 L12 -8"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

export function HeroShowcase() {
  return (
    <section
      aria-label="MyBillPak — all Pakistani utilities in one place"
      className="rounded-[28px]"
      style={{
        background:
          "linear-gradient(135deg, #FFFFFF 0%, #E0F2FE 45%, #0D9488 100%)",
        boxShadow:
          "inset 0 0 0 1px rgba(255,255,255,0.6), 0 18px 40px -18px rgba(13,148,136,0.45)",
      }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-2 lg:gap-6 px-6 py-8 sm:px-10 sm:py-10">
        {/* Left: copy */}
        <div className="text-left">
          <span className="inline-flex items-center rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-slate-700 backdrop-blur-sm">
            All Pakistani Utilities in One Place
          </span>
          <p className="mt-3 text-lg font-medium text-slate-600 sm:text-xl">
            Instant Duplicate Bills
          </p>
          <p className="mt-1 text-3xl font-extrabold leading-none tracking-tight text-slate-900 sm:text-5xl">
            MYBILLPAK
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "25+ Utility Companies",
              "1-Click PDF & Print",
              "Zero Fees",
            ].map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-slate-400/40 bg-white/40 px-3 py-1 text-xs text-slate-800 backdrop-blur-[2px]"
              >
                {pill}
              </span>
            ))}
          </div>
          <a
            href="#providers"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("providers")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-slate-900 px-6 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-700 active:scale-[0.97]"
          >
            Select Utility Below
            <span aria-hidden="true">↓</span>
          </a>
        </div>
        {/* Right: pile of bills, overlapping the card's top edge on desktop */}
        <div className="relative -mt-2 lg:-mt-10 lg:-mb-2">
          <BillPileSvg className="h-auto w-full max-w-[520px] mx-auto drop-shadow-sm" />
          <p className="mt-1 text-center text-xs text-slate-600">
            Sample bills shown — illustration only, not real bills.
          </p>
        </div>
      </div>
    </section>
  );
}
