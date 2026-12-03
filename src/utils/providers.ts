export type ProviderCategory = 'electricity' | 'gas' | 'water' | 'internet' | 'cellular' | 'other';

/**
 * Visual identity for a company. Data-driven: adding a company means adding
 * one record here, never a code change in the components.
 * Every company shows its logo centered on a brand-tinted background
 * (landmark photos were removed Dec 2026 — logos only, no photos anywhere).
 * scopeLabel is the short service-area caption shown under the company
 * name and on the company-page hero (a city, a region, or 'Nationwide service').
 * logoImage is optional: when missing, components render an initials
 * monogram on the brand color instead.
 */
export interface ProviderIdentity {
  logoImage?: string;
  brandColor: string;
  scopeLabel?: string;
}

export interface ProviderInfo {
  id: string;
  name: string;
  fullName: string;
  category: ProviderCategory;
  region: string;
  idLabel: string;
  idHint: string;
  expectedDigits: number[];
  helpline: string;
  smsCode: string;
  officialUrl: string;
  identity?: ProviderIdentity;
}

export const PROVIDERS: ProviderInfo[] = [
  // Electricity — the 11 PITC DISCOs (the whole site)
  {
    id: 'iesco',
    name: 'IESCO',
    fullName: 'Islamabad Electric Supply Company',
    category: 'electricity',
    region: 'Islamabad, Rawalpindi, Attock, Chakwal, Jhelum',
    idLabel: '14-Digit Reference Number',
    idHint: 'Enter 14 digits printed at top-left of your IESCO bill',
    expectedDigits: [14],
    helpline: '118 / 051-9252933',
    smsCode: 'SMS Ref# to 8118',
    officialUrl: 'https://iesco.com.pk',
    identity: {
      scopeLabel: 'Islamabad',
      logoImage: '/logos/iesco-logo.png',
      brandColor: '#1D4ED8',
    },
  },
  {
    id: 'lesco',
    name: 'LESCO',
    fullName: 'Lahore Electric Supply Company',
    category: 'electricity',
    region: 'Lahore, Sheikhupura, Kasur, Okara, Nankana',
    idLabel: '14-Digit Reference Number',
    idHint: 'Enter 14 digits without spaces or dashes',
    expectedDigits: [14],
    helpline: '118 / 042-99204811',
    smsCode: 'SMS Ref# to 8118',
    officialUrl: 'https://lesco.gov.pk',
    identity: {
      scopeLabel: 'Lahore',
      logoImage: '/logos/lesco-logo.png',
      brandColor: '#0F766E',
    },
  },
  {
    id: 'mepco',
    name: 'MEPCO',
    fullName: 'Multan Electric Power Company',
    category: 'electricity',
    region: 'Multan, Bahawalpur, DG Khan, Sahiwal, Vehari',
    idLabel: '14-Digit Reference Number',
    idHint: 'Enter 14-digit Reference No',
    expectedDigits: [14],
    helpline: '118 / 061-9220313',
    smsCode: 'SMS Ref# to 8118',
    officialUrl: 'https://mepco.com.pk',
    identity: {
      scopeLabel: 'Multan',
      logoImage: '/logos/mepco-logo.webp',
      brandColor: '#B91C1C',
    },
  },
  {
    id: 'fesco',
    name: 'FESCO',
    fullName: 'Faisalabad Electric Supply Company',
    category: 'electricity',
    region: 'Faisalabad, Jhang, Sargodha, Mianwali, Toba Tek Singh',
    idLabel: '14-Digit Reference Number',
    idHint: 'Enter 14-digit Reference No',
    expectedDigits: [14],
    helpline: '118 / 041-9220229',
    smsCode: 'SMS Ref# to 8118',
    officialUrl: 'https://fesco.com.pk',
    identity: {
      scopeLabel: 'Faisalabad',
      logoImage: '/logos/fesco-logo.png',
      brandColor: '#1E40AF',
    },
  },
  {
    id: 'gepco',
    name: 'GEPCO',
    fullName: 'Gujranwala Electric Power Company',
    category: 'electricity',
    region: 'Gujranwala, Sialkot, Gujrat, Narowal, Mandi Bahauddin',
    idLabel: '14-Digit Reference Number',
    idHint: 'Enter 14-digit Reference No',
    expectedDigits: [14],
    helpline: '118 / 055-9200516',
    smsCode: 'SMS Ref# to 8118',
    officialUrl: 'https://gepco.com.pk',
    identity: {
      scopeLabel: 'Gujranwala',
      logoImage: '/logos/gepco-logo.png',
      brandColor: '#15803D',
    },
  },
  {
    id: 'pesco',
    name: 'PESCO',
    fullName: 'Peshawar Electric Supply Company',
    category: 'electricity',
    region: 'Peshawar, Mardan, Swat, Kohat',
    idLabel: '14-Digit Reference Number',
    idHint: 'Enter 14-digit Reference No',
    expectedDigits: [14],
    helpline: '118 / 091-9212010',
    smsCode: 'SMS Ref# to 8118',
    officialUrl: 'https://pesco.com.pk',
    identity: {
      scopeLabel: 'Peshawar',
      logoImage: '/logos/pesco-logo.svg',
      brandColor: '#0369A1',
    },
  },
  {
    id: 'hesco',
    name: 'HESCO',
    fullName: 'Hyderabad Electric Supply Company',
    category: 'electricity',
    region: 'Hyderabad, Mirpurkhas, Nawabshah, Thatta, Badin',
    idLabel: '14-Digit Reference Number',
    idHint: 'Enter 14-digit Reference No',
    expectedDigits: [14],
    helpline: '118 / 022-9260161',
    smsCode: 'SMS Ref# to 8118',
    officialUrl: 'https://hesco.gov.pk',
    identity: {
      scopeLabel: 'Hyderabad',
      logoImage: '/logos/hesco-logo.png',
      brandColor: '#D97706',
    },
  },
  {
    id: 'hazeco',
    name: 'HAZECO',
    fullName: 'Hazara Electric Supply Company',
    category: 'electricity',
    region: 'Abbottabad, Mansehra, Haripur, Battagram, Kohistan',
    idLabel: '14-Digit Reference Number',
    idHint: 'Enter 14-digit HAZECO Reference No',
    expectedDigits: [14],
    helpline: '118 / 0992-9310124',
    smsCode: 'SMS Ref# to 8118',
    officialUrl: 'https://hazeco.com.pk',
    identity: {
      scopeLabel: 'Abbottabad',
      logoImage: '/logos/hazeco-logo.png',
      brandColor: '#0D9488',
    },
  },
  {
    id: 'sepco',
    name: 'SEPCO',
    fullName: 'Sukkur Electric Power Company',
    category: 'electricity',
    region: 'Sukkur, Larkana, Shikarpur, Jacobabad, Dadu',
    idLabel: '14-Digit Reference Number',
    idHint: 'Enter 14-digit Reference No',
    expectedDigits: [14],
    helpline: '118 / 071-9310801',
    smsCode: 'SMS Ref# to 8118',
    officialUrl: 'https://sepco.com.pk',
    identity: {
      scopeLabel: 'Sukkur',
      logoImage: '/logos/sepco-logo.webp',
      brandColor: '#3730A3',
    },
  },
  {
    id: 'qesco',
    name: 'QESCO',
    fullName: 'Quetta Electric Supply Company',
    category: 'electricity',
    region: 'Quetta, Gwadar, Turbat, Khuzdar, Sibi',
    idLabel: '14-Digit Reference Number',
    idHint: 'Enter 14-digit Reference No',
    expectedDigits: [14],
    helpline: '118 / 081-9202211',
    smsCode: 'SMS Ref# to 8118',
    officialUrl: 'https://qesco.com.pk',
    identity: {
      scopeLabel: 'Quetta',
      logoImage: '/logos/qesco-logo.png',
      brandColor: '#047857',
    },
  },
  {
    id: 'tesco',
    name: 'TESCO',
    fullName: 'Tribal Areas Electric Supply Company',
    category: 'electricity',
    region: 'Khyber, Bajaur, Kurram, Mohmand, Waziristan',
    idLabel: '14-Digit Reference Number',
    idHint: 'Enter 14-digit Reference No',
    expectedDigits: [14],
    helpline: '118 / 091-9217065',
    smsCode: 'SMS Ref# to 8118',
    officialUrl: 'https://tesco.gov.pk',
    identity: {
      brandColor: '#0F766E',
      scopeLabel: 'Multi-district service',
    },
  },





];

export const CATEGORY_LABELS: Record<ProviderCategory | 'all', string> = {
  all: 'All Providers',
  electricity: 'Electricity',
  gas: 'Gas',
  water: 'Water',
  internet: 'Internet',
  cellular: 'Cellular',
  other: 'Other Services',
};

/** Fallback identity for any provider without seeded identity data. */
export function getProviderIdentity(provider: ProviderInfo): ProviderIdentity {
  if (provider.identity) return provider.identity;
  return {
    brandColor: '#0373FC',
    scopeLabel: 'Nationwide service',
  };
}

/** Parse a 6-digit hex color ("#1D4ED8") into RGB channels. */
export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace('#', '');
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

/** Linear mix of two RGB colors: t = 0 gives `a`, t = 1 gives `b`. */
function mixRgb(
  a: { r: number; g: number; b: number },
  b: { r: number; g: number; b: number },
  t: number,
): { r: number; g: number; b: number } {
  return {
    r: Math.round(a.r + (b.r - a.r) * t),
    g: Math.round(a.g + (b.g - a.g) * t),
    b: Math.round(a.b + (b.b - a.b) * t),
  };
}

/** Format RGB channels as an uppercase 6-digit hex color. */
function rgbToHex(c: { r: number; g: number; b: number }): string {
  const part = (v: number) => v.toString(16).padStart(2, '0').toUpperCase();
  return `#${part(c.r)}${part(c.g)}${part(c.b)}`;
}

export interface SpotlightStops {
  /** Soft, airy near-white tint at the top-left of the sweep, behind the logo badge. */
  light: string;
  /** The card's existing pastel tone (brand at ~8% over white). */
  mid: string;
  /** Gentle, slightly richer pastel of the same hue at the edges — never dark. */
  edge: string;
}

/**
 * Ultra-soft ambient studio-sweep stops for a company card's logo area,
 * derived from the brand color so the sweep stays inside the card's own
 * color family: a near-white airy light, the existing pastel tone at
 * the middle, and only a slightly richer pastel of the same hue at the
 * deep end — a 6–10 point tonal shift, never dark or muddy.
 */
export function spotlightGradientStops(brandColor: string): SpotlightStops {
  const brand = hexToRgb(brandColor);
  const white = { r: 255, g: 255, b: 255 };
  return {
    light: rgbToHex(mixRgb(white, brand, 0.04)),
    mid: rgbToHex(mixRgb(white, brand, 0.08)),
    edge: rgbToHex(mixRgb(white, brand, 0.15)),
  };
}

/**
 * Full studio-sweep gradient value for a company card's logo area: a
 * subtle diagonal sweep (135deg) from the airy light tint at the top-left
 * through the existing pastel tone into a slightly richer pastel of the
 * same hue toward the bottom-right edges — a soft studio backdrop, with
 * no ring, no vignette, and no banding.
 */
export function companySpotlightGradient(brandColor: string): string {
  const { light, mid, edge } = spotlightGradientStops(brandColor);
  return `linear-gradient(135deg, ${light} 0%, ${mid} 55%, ${edge} 100%)`;
}

/**
 * Resolve a public/ asset path (e.g. '/logos/x.png') against the Vite
 * base, so images load both from a domain root and from a subpath
 * (e.g. GitHub Pages project URL /Mybill/). In dev and plain builds the
 * base is '/', so the path is unchanged. Safe to import under Node (tests):
 * import.meta.env is undefined there and the base falls back to '/'.
 */
export function assetUrl(path?: string): string | undefined {
  if (!path) return undefined;
  const base =
    (import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL ?? '/';
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

/** Two-letter monogram used when no logo image is available (e.g. "LE"). */
export function providerInitials(provider: ProviderInfo): string {
  const letters = provider.name.replace(/[^A-Za-z]/g, '');
  return (letters.slice(0, 2) || '??').toUpperCase();
}

export function normalizeReferenceInput(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function validateReferenceNumber(
  provider: ProviderInfo,
  rawInput: string
): { valid: boolean; cleaned: string; error?: string } {
  const cleaned = normalizeReferenceInput(rawInput);
  if (!cleaned) {
    return {
      valid: false,
      cleaned,
      error: `Please enter your ${provider.name} ${provider.idLabel.toLowerCase()}.`,
    };
  }

  if (!provider.expectedDigits.includes(cleaned.length)) {
    const expectedText =
      provider.expectedDigits.length === 1
        ? `${provider.expectedDigits[0]} digits`
        : `${provider.expectedDigits[0]} to ${provider.expectedDigits[provider.expectedDigits.length - 1]} digits`;
    return {
      valid: false,
      cleaned,
      error: `${provider.name} requires ${expectedText} (you entered ${cleaned.length}).`,
    };
  }

  return { valid: true, cleaned };
}

/** The 11 PITC DISCOs — the only companies on the site. All eleven serve
 * the same official PITC form, so the Worker talks to PITC the same way
 * for each of them. There is no portal fallback: every company here has
 * an in-site real-bill check. */
export const PITC_DISCO_IDS = [
  'iesco',
  'lesco',
  'mepco',
  'fesco',
  'gepco',
  'pesco',
  'hesco',
  'hazeco',
  'sepco',
  'qesco',
  'tesco',
] as const;

export function isPitcDisco(provider: ProviderInfo): boolean {
  return (PITC_DISCO_IDS as readonly string[]).includes(provider.id);
}

export function formatPKR(amount: number): string {
  return `Rs. ${Math.round(amount).toLocaleString('en-PK')}`;
}
