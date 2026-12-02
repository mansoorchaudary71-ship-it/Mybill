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
  liveCheckUrl?: string;
  identity?: ProviderIdentity;
}

export const PROVIDERS: ProviderInfo[] = [
  // Electricity (WAPDA / DISCOs + K-Electric)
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
    liveCheckUrl: 'https://bill.pitc.com.pk/iescobill/general?refno={ref}',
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
    liveCheckUrl: 'https://bill.pitc.com.pk/lescobill/general?refno={ref}',
    identity: {
      scopeLabel: 'Lahore',
      logoImage: '/logos/lesco-logo.png',
      brandColor: '#0F766E',
    },
  },
  {
    id: 'ke',
    name: 'K-Electric',
    fullName: 'K-Electric Limited Karachi',
    category: 'electricity',
    region: 'Karachi, Dhabeji, Gharo, Hub, Uthal',
    idLabel: '13-Digit Account or 11-Digit Consumer No',
    idHint: 'Enter 13-digit Account No or 11-digit Consumer No',
    expectedDigits: [11, 13],
    helpline: '118 / 021-99000',
    smsCode: 'REG <Account#> to 8119',
    officialUrl: 'https://ke.com.pk',
    liveCheckUrl: 'https://ke.com.pk/customer-services/duplicate-bill/?ref={ref}',
    identity: {
      scopeLabel: 'Karachi',
      logoImage: '/logos/ke-logo.webp',
      brandColor: '#EA580C',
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
    liveCheckUrl: 'https://bill.pitc.com.pk/mepcobill/general?refno={ref}',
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
    liveCheckUrl: 'https://bill.pitc.com.pk/fescobill/general?refno={ref}',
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
    liveCheckUrl: 'https://bill.pitc.com.pk/gepcobill/general?refno={ref}',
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
    region: 'Peshawar, Mardan, Abbottabad, Swat, Kohat',
    idLabel: '14-Digit Reference Number',
    idHint: 'Enter 14-digit Reference No',
    expectedDigits: [14],
    helpline: '118 / 091-9212010',
    smsCode: 'SMS Ref# to 8118',
    officialUrl: 'https://pesco.com.pk',
    liveCheckUrl: 'https://bill.pitc.com.pk/pescobill/general?refno={ref}',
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
    liveCheckUrl: 'https://bill.pitc.com.pk/hescobill/general?refno={ref}',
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
    liveCheckUrl: 'https://bill.pitc.com.pk/hazecobill/general?refno={ref}',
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
    liveCheckUrl: 'https://bill.pitc.com.pk/sepcobill/general?refno={ref}',
    identity: {
      scopeLabel: 'Sukkur',
      logoImage: '/logos/sepco-logo.webp',
      brandColor: '#3730A3',
    },
  },
  {
    id: 'ajk',
    name: 'AJK',
    fullName: 'AJK Electricity Department',
    category: 'electricity',
    region: 'Muzaffarabad, Mirpur, Rawalakot, Kotli, Bagh',
    idLabel: '14-Digit Reference Number',
    idHint: 'Enter 14-digit AJK Electricity Reference No',
    expectedDigits: [14],
    helpline: '118 / 05822-920214',
    smsCode: 'SMS Ref# to 8118',
    officialUrl: 'https://ajked.gok.pk',
    identity: {
      scopeLabel: 'Muzaffarabad',
      brandColor: '#0284C7',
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
    liveCheckUrl: 'https://bill.pitc.com.pk/qescobill/general?refno={ref}',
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
    liveCheckUrl: 'https://bill.pitc.com.pk/tescobill/general?refno={ref}',
    identity: {
      brandColor: '#0F766E',
      scopeLabel: 'Multi-district service',
    },
  },

  // Gas
  {
    id: 'sngpl',
    name: 'SNGPL',
    fullName: 'Sui Northern Gas Pipelines Limited',
    category: 'gas',
    region: 'Punjab, Khyber Pakhtunkhwa, Islamabad & AJK',
    idLabel: '11-Digit Consumer Number',
    idHint: 'Enter 11-digit Consumer No printed on top right of your gas bill',
    expectedDigits: [11],
    helpline: '1199 / 042-99082000',
    smsCode: 'BILL <Consumer#> to 8558',
    officialUrl: 'https://sngpl.com.pk',
    liveCheckUrl: 'https://www.sngpl.com.pk/login.jsp?mdids=85&consumer={ref}#frmDomesticConsumNo',
    identity: {
      logoImage: '/logos/sngpl-logo.png',
      brandColor: '#2563EB',
      scopeLabel: 'Multi-province service',
    },
  },
  {
    id: 'ssgc',
    name: 'SSGC',
    fullName: 'Sui Southern Gas Company',
    category: 'gas',
    region: 'Sindh & Balochistan',
    idLabel: '10-Digit Customer Number',
    idHint: 'Enter 10-digit Customer No from your SSGC duplicate bill',
    expectedDigits: [10],
    helpline: '1199 / 021-99021000',
    smsCode: 'SSGC <Customer#> to 8558',
    officialUrl: 'https://ssgc.com.pk',
    liveCheckUrl: 'https://viewbill.ssgc.com.pk/web/?ref={ref}',
    identity: {
      logoImage: '/logos/ssgc-logo.png',
      brandColor: '#0284C7',
      scopeLabel: 'Multi-province service',
    },
  },

  // Water
  {
    id: 'wasa-lahore',
    name: 'WASA Lahore',
    fullName: 'Water and Sanitation Agency Lahore',
    category: 'water',
    region: 'Lahore Metropolitan',
    idLabel: '8 to 10-Digit Account Number',
    idHint: 'Enter your WASA Lahore Consumer / Account ID (8-10 digits)',
    expectedDigits: [8, 9, 10],
    helpline: '1334 / 042-99260321',
    smsCode: 'WASA <ID> to 8334',
    officialUrl: 'https://wasa.punjab.gov.pk',
    liveCheckUrl: 'https://cms.wasalhr.pk/DuplicateBill/showBill?acctnum={ref}',
    identity: {
      scopeLabel: 'Lahore',
      brandColor: '#0891B2',
    },
  },
  {
    id: 'wasa-rwp',
    name: 'WASA Rawalpindi',
    fullName: 'Water and Sanitation Agency Rawalpindi',
    category: 'water',
    region: 'Rawalpindi City & Cantonment',
    idLabel: '8 to 10-Digit Consumer Number',
    idHint: 'Enter 8-10 digit WASA Rawalpindi Consumer No',
    expectedDigits: [8, 9, 10],
    helpline: '1334 / 051-5552100',
    smsCode: 'SMS ID to 8334',
    officialUrl: 'https://wasarwp.punjab.gov.pk',
    liveCheckUrl: 'https://wasarwp.gop.pk/bill/{ref}',
    identity: {
      scopeLabel: 'Rawalpindi',
      brandColor: '#0284C7',
    },
  },
  {
    id: 'wasa-fsd',
    name: 'WASA Faisalabad',
    fullName: 'Water and Sanitation Agency Faisalabad',
    category: 'water',
    region: 'Faisalabad Metropolitan',
    idLabel: '8 to 10-Digit Consumer Number',
    idHint: 'Enter 8-10 digit WASA Faisalabad Consumer ID',
    expectedDigits: [8, 9, 10],
    helpline: '1334 / 041-9210044',
    smsCode: 'WASA <ID> to 8334',
    officialUrl: 'https://wasafaisalabad.gop.pk',
    liveCheckUrl: 'https://billingdev.wasafaisalabad.gop.pk/BillView/{ref}',
    identity: {
      logoImage: '/logos/wasa-fsd-logo.webp',
      brandColor: '#0D9488',
      scopeLabel: 'Faisalabad',
    },
  },
  {
    id: 'kwsb',
    name: 'KW&SC',
    fullName: 'Karachi Water & Sewerage Corporation',
    category: 'water',
    region: 'Karachi Division',
    idLabel: '10-Digit Consumer Number',
    idHint: 'Enter 10-digit KW&SC Consumer Number',
    expectedDigits: [10],
    helpline: '1339 / 021-99245158',
    smsCode: 'KWSC <Consumer#> to 8339',
    officialUrl: 'https://kwsc.gos.pk',
    liveCheckUrl: 'https://www.kwsc.gos.pk/bill/view?consumerId={ref}',
    identity: {
      scopeLabel: 'Karachi',
      logoImage: '/logos/kwsb-logo.png',
      brandColor: '#0369A1',
    },
  },

  // Internet & Landline
  {
    id: 'ptcl',
    name: 'PTCL',
    fullName: 'Pakistan Telecommunication Company Ltd',
    category: 'internet',
    region: 'Nationwide (Landline, Broadband & Flash Fiber)',
    idLabel: 'Account ID or Landline Number',
    idHint: 'Enter 10-digit Account ID or Area Code + Phone',
    expectedDigits: [9, 10, 11],
    helpline: '1218',
    smsCode: 'PTCL <Phone> to 1218',
    officialUrl: 'https://ptcl.com.pk',
    identity: {
      brandColor: '#16A34A',
      scopeLabel: 'Nationwide service',
    },
  },
  {
    id: 'nayatel',
    name: 'Nayatel',
    fullName: 'Nayatel Fiber Internet & Cable',
    category: 'internet',
    region: 'Islamabad, Rawalpindi, Faisalabad, Peshawar, Multan',
    idLabel: '7 to 9-Digit Customer ID',
    idHint: 'Enter your Nayatel NTL Customer ID (7-9 digits)',
    expectedDigits: [7, 8, 9],
    helpline: '111-114-444',
    smsCode: 'NTL <ID> to 8444',
    officialUrl: 'https://nayatel.com',
    identity: {
      logoImage: '/logos/nayatel-logo.webp',
      brandColor: '#4F46E5',
      scopeLabel: 'Multi-city service',
    },
  },
  {
    id: 'stormfiber',
    name: 'StormFiber',
    fullName: 'StormFiber FTTH Broadband',
    category: 'internet',
    region: 'Karachi, Lahore, Islamabad, Multan, Faisalabad, Quetta',
    idLabel: '7 to 10-Digit Customer ID',
    idHint: 'Enter your StormFiber Customer ID (7-10 digits)',
    expectedDigits: [7, 8, 9, 10],
    helpline: '111-178-676',
    smsCode: 'SF <ID> to 8080',
    officialUrl: 'https://stormfiber.com',
    identity: {
      brandColor: '#7C3AED',
      scopeLabel: 'Multi-city service',
    },
  },

  // Cellular Providers
  {
    id: 'jazz',
    name: 'Jazz',
    fullName: 'Jazz Postpaid & Fiber',
    category: 'cellular',
    region: 'Nationwide 4G Network',
    idLabel: '11-Digit Mobile Number',
    idHint: 'Enter 030X / 032X mobile number',
    expectedDigits: [11],
    helpline: '111',
    smsCode: 'Dial *111# or *444#',
    officialUrl: 'https://jazz.com.pk',
    identity: {
      logoImage: '/logos/jazz-logo.svg',
      brandColor: '#DC2626',
      scopeLabel: 'Nationwide service',
    },
  },
  {
    id: 'zong',
    name: 'Zong 4G',
    fullName: 'Zong CMPak Postpaid & MBB',
    category: 'cellular',
    region: 'Nationwide 4G Network',
    idLabel: '11-Digit Mobile or MBB Number',
    idHint: 'Enter 031X Zong number',
    expectedDigits: [11],
    helpline: '310',
    smsCode: 'Dial *310# or *6464#',
    officialUrl: 'https://zong.com.pk',
    identity: {
      logoImage: '/logos/zong-logo.svg',
      brandColor: '#16A34A',
      scopeLabel: 'Nationwide service',
    },
  },
  {
    id: 'telenor',
    name: 'Telenor',
    fullName: 'Telenor Pakistan Postpaid',
    category: 'cellular',
    region: 'Nationwide 4G Network',
    idLabel: '11-Digit Mobile Number',
    idHint: 'Enter 034X Telenor number',
    expectedDigits: [11],
    helpline: '345',
    smsCode: 'Dial *345#',
    officialUrl: 'https://telenor.com.pk',
    identity: {
      logoImage: '/logos/telenor-logo.svg',
      brandColor: '#0284C7',
      scopeLabel: 'Nationwide service',
    },
  },
  {
    id: 'ufone',
    name: 'Ufone 4G',
    fullName: 'Ufone PTML Postpaid & Super Card',
    category: 'cellular',
    region: 'Nationwide 4G Network',
    idLabel: '11-Digit Mobile Number',
    idHint: 'Enter 033X Ufone number',
    expectedDigits: [11],
    helpline: '333',
    smsCode: 'Dial *336# or *706#',
    officialUrl: 'https://ufone.com',
    identity: {
      logoImage: '/logos/ufone-logo.png',
      brandColor: '#EA580C',
      scopeLabel: 'Nationwide service',
    },
  },
  {
    id: 'scom',
    name: 'SCOM',
    fullName: 'Special Communications Organization',
    category: 'cellular',
    region: 'Azad Jammu & Kashmir and Gilgit-Baltistan',
    idLabel: '11-Digit Mobile Number',
    idHint: 'Enter 0355 SCOM number',
    expectedDigits: [11],
    helpline: '111-726-726',
    smsCode: 'Dial *123#',
    officialUrl: 'https://sco.gov.pk',
    identity: {
      logoImage: '/logos/scom-logo.webp',
      brandColor: '#0F766E',
      scopeLabel: 'AJK & Gilgit-Baltistan',
    },
  },

  // Other services (province-wide programmes)
  {
    id: 'suthra-punjab',
    name: 'Suthra Punjab',
    fullName: 'Suthra Punjab Sanitation Programme',
    category: 'other',
    region: 'Punjab Province (All 36 Districts)',
    idLabel: '20-Digit PSID Number',
    idHint: 'Enter the 20-digit PSID printed on your Suthra Punjab sanitation bill',
    expectedDigits: [20],
    helpline: '1139',
    smsCode: 'Call 1139 (no SMS service)',
    officialUrl: 'https://suthra.punjab.gov.pk',
    identity: {
      brandColor: '#15803D',
      scopeLabel: 'Province-wide service',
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

  if (provider.category === 'cellular' && !cleaned.startsWith('03')) {
    return {
      valid: false,
      cleaned,
      error: 'Pakistani cellular numbers must start with 03.',
    };
  }

  return { valid: true, cleaned };
}

/** The 11 PITC DISCOs — the only companies with an in-site real-bill
 * check (Phase 1). All eleven serve the same official PITC form, so the
 * Worker talks to PITC the same way for each of them. Every other company
 * keeps its official-portal link; its bill is never faked in-site. */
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

/**
 * Build the official-portal live-check URL for a provider + reference number.
 * The URL templates were read from each company's own bill page (verified
 * 2026-12-02); they point at the official portal (PITC / DISCO / utility),
 * never at a third-party checker. Returns null when the provider has no
 * direct live-check URL (AJK, PTCL, Nayatel, Suthra, StormFiber, cellular)
 * or when the reference number is invalid. The portal itself still shows
 * its own CAPTCHA — this only carries the reference number over.
 */
export function buildLiveCheckUrl(provider: ProviderInfo, rawInput: string): string | null {
  if (!provider.liveCheckUrl) return null;
  const { valid, cleaned } = validateReferenceNumber(provider, rawInput);
  if (!valid) return null;
  return provider.liveCheckUrl.replace('{ref}', encodeURIComponent(cleaned));
}

export function formatPKR(amount: number): string {
  return `Rs. ${Math.round(amount).toLocaleString('en-PK')}`;
}
