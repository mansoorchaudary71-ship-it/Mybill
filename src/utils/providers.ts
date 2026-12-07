/**
 * Central provider registry for MyBillPak.
 *
 * Two modes live here side by side:
 * - mode 'fetch' — the 11 PITC DISCOs. Their bills are fetched live
 *   in-site through the Cloudflare Worker (bill.pitc.com.pk + captcha).
 *   These are the ONLY providers with a live lookup on this site.
 * - mode 'handoff' — every other provider (K-Electric, gas, WASA,
 *   KWSC, Suthra Punjab, PTCL, Nayatel, ISPs, cellular, vehicle
 *   verification and e-challan). Their portals each have their own
 *   captcha/login, which we never bypass, so the
 *   site hands the visitor off to the verified official portal with
 *   their ID copied to the clipboard (Mode B). No bill is ever fetched
 *   or faked for these providers.
 *
 * The registry is the single source of truth: the home grid, the
 * lookup bar, the saved-refs bar, the DISCO pages, the info pages and
 * the Mode B handoff component all read from it. Never invent an ID
 * format or a portal URL — every value here was verified against the
 * provider's own portal or published help pages.
 */

export type ProviderCategory = 'electricity' | 'gas' | 'water' | 'internet' | 'cellular' | 'sanitation' | 'vehicle' | 'challan' | 'other';

/**
 * 'fetch' = the Worker fetches the real bill in-site (DISCOs only).
 * 'handoff' = the site validates the ID, copies it, and opens the
 * provider's own verified portal in a new tab. Never a fake viewer.
 */
export type ProviderMode = 'fetch' | 'handoff';

/**
 * How the provider's account ID is shaped. Only formats verified
 * against the provider's own portal/help pages are listed here.
 * - 'digits': fixed-length digits (DISCO ref, KE account, SNGPL/SSGC
 *   consumer, WASA consumer numbers, Suthra PSID).
 * - 'ccode': WASA Rawalpindi C-Code — one letter + digits, ≤10 chars.
 * - 'multan': WASA Multan — 3 digits + '/' + 6 digits.
 * - 'alphanumeric': KWSC — 12 chars starting with a letter.
 * - 'mobile': Pakistani mobile — 11 digits starting with 03.
 * - 'phone': PTCL landline — 7–8 digits (area code stripped).
 * - 'freetext': no fixed format (Nayatel IDs, Transworld/WorldCall
 *   customer IDs, Wi-Tribe customer ID) — non-empty only, never guessed.
 * - 'vehicle': registration plate — 2–4 letters then 2–8 digits
 *   (e.g. LEA-1234, ABC-123, LXZ-07-1111), spaces/dashes stripped.
 * - 'plate-or-cnic': Islamabad e-challan — plate as above, or the
 *   owner's 13-digit CNIC.
 * - 'cnic-or-chassis': Punjab e-challan second field — the owner's
 *   13-digit CNIC, or the 6–20 char chassis number from the book.
 * - 'date': registration date (MTMIS second field) — YYYY-MM-DD,
 *   not in the future.
 */
export type ProviderInputKind =
  | 'digits'
  | 'ccode'
  | 'multan'
  | 'alphanumeric'
  | 'mobile'
  | 'phone'
  | 'freetext'
  | 'vehicle'
  | 'plate-or-cnic'
  | 'cnic-or-chassis'
  | 'date';

export interface ProviderInputField {
  kind: ProviderInputKind;
  /** Field label, e.g. '13-digit Account Number'. */
  label: string;
  /** Input placeholder (X-patterns only — never a real-looking number). */
  placeholder: string;
  /** Format example, X-pattern only. */
  example: string;
  /** Exact digit count for kind 'digits'. */
  length?: number;
  /** Short "where to find it" hint shown under the input. */
  hint: string;
}

export interface ProviderInputSpec {
  primary: ProviderInputField;
  /** Optional second field: PTCL phone, Nayatel NTL number. */
  secondary?: ProviderInputField;
}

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
  /** SMS short code for bill alerts; '' when the provider has none. */
  smsCode: string;
  officialUrl: string;
  identity?: ProviderIdentity;
  /** 'fetch' (DISCOs) or 'handoff' (everything else). */
  mode: ProviderMode;
  /**
   * Verified official bill-check URL. `null` only when no portal could
   * be verified (Wi-Tribe: the ISP's licence was revoked in 2021 and
   * its customer portal no longer resolves) — the page then shows no
   * portal button at all instead of a guessed link.
   */
  portalUrl: string | null;
  /** Input spec for the ID the handoff (and DISCO lookup) validates. */
  input: ProviderInputSpec;
  /**
   * Noun for the check, used by the handoff copy ("Check your {name}
   * {checkNoun} on the official portal"). Omit for the default 'bill'.
   * '' (empty) means the name already says what is checked — vehicle
   * and challan pages use it, so the heading reads "Check your Punjab
   * e-Challan on the official portal" with no stray "bill".
   */
  checkNoun?: string;
  /** Bill page route — the actual registered page path. This is NOT
   * always `/${id}-bill/`: four ids differ from their slugs (ke →
   * /k-electric-bill/, wasa-fsd → /wasa-faisalabad-bill/, wasa-rwp →
   * /wasa-rawalpindi-bill/, kwsc → /kwsc-karachi-bill/). Never build a
   * provider URL from the id — always use this field. */
  route: string;
}

export const PROVIDERS: ProviderInfo[] = [
  // Electricity — the 11 PITC DISCOs (mode 'fetch': live in-site lookup)
  {
    id: 'iesco',
    mode: 'fetch',
    portalUrl: 'https://bill.pitc.com.pk',
    input: {
      primary: {
        kind: 'digits',
        label: '14-digit Reference Number',
        placeholder: '14-digit reference number',
        example: 'XXXXXXXXXXXXXX',
        length: 14,
        hint: 'Printed at the top of your bill, top-left.',
      },
    },
    route: '/iesco-bill/',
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
    mode: 'fetch',
    portalUrl: 'https://bill.pitc.com.pk',
    input: {
      primary: {
        kind: 'digits',
        label: '14-digit Reference Number',
        placeholder: '14-digit reference number',
        example: 'XXXXXXXXXXXXXX',
        length: 14,
        hint: 'Printed at the top of your bill, top-left.',
      },
    },
    route: '/lesco-bill/',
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
    mode: 'fetch',
    portalUrl: 'https://bill.pitc.com.pk',
    input: {
      primary: {
        kind: 'digits',
        label: '14-digit Reference Number',
        placeholder: '14-digit reference number',
        example: 'XXXXXXXXXXXXXX',
        length: 14,
        hint: 'Printed at the top of your bill, top-left.',
      },
    },
    route: '/mepco-bill/',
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
    mode: 'fetch',
    portalUrl: 'https://bill.pitc.com.pk',
    input: {
      primary: {
        kind: 'digits',
        label: '14-digit Reference Number',
        placeholder: '14-digit reference number',
        example: 'XXXXXXXXXXXXXX',
        length: 14,
        hint: 'Printed at the top of your bill, top-left.',
      },
    },
    route: '/fesco-bill/',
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
    mode: 'fetch',
    portalUrl: 'https://bill.pitc.com.pk',
    input: {
      primary: {
        kind: 'digits',
        label: '14-digit Reference Number',
        placeholder: '14-digit reference number',
        example: 'XXXXXXXXXXXXXX',
        length: 14,
        hint: 'Printed at the top of your bill, top-left.',
      },
    },
    route: '/gepco-bill/',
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
    mode: 'fetch',
    portalUrl: 'https://bill.pitc.com.pk',
    input: {
      primary: {
        kind: 'digits',
        label: '14-digit Reference Number',
        placeholder: '14-digit reference number',
        example: 'XXXXXXXXXXXXXX',
        length: 14,
        hint: 'Printed at the top of your bill, top-left.',
      },
    },
    route: '/pesco-bill/',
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
    mode: 'fetch',
    portalUrl: 'https://bill.pitc.com.pk',
    input: {
      primary: {
        kind: 'digits',
        label: '14-digit Reference Number',
        placeholder: '14-digit reference number',
        example: 'XXXXXXXXXXXXXX',
        length: 14,
        hint: 'Printed at the top of your bill, top-left.',
      },
    },
    route: '/hesco-bill/',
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
    mode: 'fetch',
    portalUrl: 'https://bill.pitc.com.pk',
    input: {
      primary: {
        kind: 'digits',
        label: '14-digit Reference Number',
        placeholder: '14-digit reference number',
        example: 'XXXXXXXXXXXXXX',
        length: 14,
        hint: 'Printed at the top of your bill, top-left.',
      },
    },
    route: '/hazeco-bill/',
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
    mode: 'fetch',
    portalUrl: 'https://bill.pitc.com.pk',
    input: {
      primary: {
        kind: 'digits',
        label: '14-digit Reference Number',
        placeholder: '14-digit reference number',
        example: 'XXXXXXXXXXXXXX',
        length: 14,
        hint: 'Printed at the top of your bill, top-left.',
      },
    },
    route: '/sepco-bill/',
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
    mode: 'fetch',
    portalUrl: 'https://bill.pitc.com.pk',
    input: {
      primary: {
        kind: 'digits',
        label: '14-digit Reference Number',
        placeholder: '14-digit reference number',
        example: 'XXXXXXXXXXXXXX',
        length: 14,
        hint: 'Printed at the top of your bill, top-left.',
      },
    },
    route: '/qesco-bill/',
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
      logoImage: '/logos/qesco-logo.webp',
      brandColor: '#047857',
    },
  },
  {
    id: 'tesco',
    mode: 'fetch',
    portalUrl: 'https://bill.pitc.com.pk',
    input: {
      primary: {
        kind: 'digits',
        label: '14-digit Reference Number',
        placeholder: '14-digit reference number',
        example: 'XXXXXXXXXXXXXX',
        length: 14,
        hint: 'Printed at the top of your bill, top-left.',
      },
    },
    route: '/tesco-bill/',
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
      scopeLabel: 'Multi-district service',
      logoImage: '/logos/tesco-logo.webp',
      brandColor: '#0F766E',
    },
  },

  // Electricity (non-PITC) — K-Electric, mode 'handoff'.
  // The duplicate-bill form itself lives on KE's staging host
  // (verified live 2026-12-06: "K-Electric Duplicate Bill", 13-digit
  // account number + its own captcha), reached from ke.com.pk's
  // Bills & e-Payments page — so the handoff opens the form directly
  // instead of the ke.com.pk homepage.
  {
    id: 'ke',
    mode: 'handoff',
    portalUrl: 'https://staging.ke.com.pk:24555/ReBrand/DuplicateBill.aspx',
    input: {
      primary: {
        kind: 'digits',
        label: '13-digit Account Number',
        placeholder: '0400XXXXXXXXX',
        example: '0400XXXXXXXXX',
        length: 13,
        hint: 'Printed on your K-Electric bill, usually starting with 0400.',
      },
    },
    route: '/k-electric-bill/',
    name: 'K-Electric',
    fullName: 'K-Electric Limited',
    category: 'electricity',
    region: 'Karachi',
    idLabel: '13-digit Account Number',
    idHint: '13-digit account number, usually starting with 0400',
    expectedDigits: [13],
    helpline: '118 / 99000',
    smsCode: '',
    officialUrl: 'https://www.ke.com.pk',
    identity: {
      scopeLabel: 'Karachi',
      logoImage: '/logos/ke-logo.svg',
      brandColor: '#B45309',
    },
  },

  // Gas — SNGPL + SSGC, mode 'handoff'
  {
    id: 'sngpl',
    mode: 'handoff',
    portalUrl: 'https://www.sngpl.com.pk/login.jsp?mdids=85',
    input: {
      primary: {
        kind: 'digits',
        label: '11-digit Consumer Number',
        placeholder: 'XXXXXXXXXXX',
        example: 'XXXXXXXXXXX',
        length: 11,
        hint: 'Printed on your SNGPL bill, next to your name and address.',
      },
    },
    route: '/sngpl-bill/',
    name: 'SNGPL',
    fullName: 'Sui Northern Gas Pipelines Limited',
    category: 'gas',
    region: 'Punjab, Khyber Pakhtunkhwa, Islamabad',
    idLabel: '11-digit Consumer Number',
    idHint: '11-digit consumer number on your SNGPL bill',
    expectedDigits: [11],
    helpline: '1199',
    smsCode: '',
    officialUrl: 'https://www.sngpl.com.pk',
    identity: {
      scopeLabel: 'Punjab & KP',
      logoImage: '/logos/sngpl-logo.webp',
      brandColor: '#1D4ED8',
    },
  },
  {
    id: 'ssgc',
    mode: 'handoff',
    portalUrl: 'https://viewbill.ssgc.com.pk',
    input: {
      primary: {
        kind: 'digits',
        label: '10-digit Customer Number',
        placeholder: 'XXXXXXXXXX',
        example: 'XXXXXXXXXX',
        length: 10,
        hint: 'Printed on your SSGC bill.',
      },
    },
    route: '/ssgc-bill/',
    name: 'SSGC',
    fullName: 'Sui Southern Gas Company',
    category: 'gas',
    region: 'Sindh, Balochistan',
    idLabel: '10-digit Customer Number',
    idHint: '10-digit customer number on your SSGC bill',
    expectedDigits: [10],
    helpline: '1199',
    smsCode: '',
    officialUrl: 'https://www.ssgc.com.pk',
    identity: {
      scopeLabel: 'Sindh & Balochistan',
      logoImage: '/logos/ssgc-logo.webp',
      brandColor: '#0E7490',
    },
  },

  // Water — the five WASAs + KWSC, mode 'handoff'
  {
    id: 'wasa-lahore',
    mode: 'handoff',
    portalUrl: 'https://cms.wasalhr.pk/DuplicateBill/searchBill',
    input: {
      primary: {
        kind: 'digits',
        label: '8-digit Consumer Number',
        placeholder: 'XXXXXXXX',
        example: 'XXXXXXXX',
        length: 8,
        hint: 'Printed on your WASA Lahore bill.',
      },
    },
    route: '/wasa-lahore-bill/',
    name: 'WASA Lahore',
    fullName: 'Water and Sanitation Agency Lahore',
    category: 'water',
    region: 'Lahore',
    idLabel: '8-digit Consumer Number',
    idHint: '8-digit consumer number on your WASA Lahore bill',
    expectedDigits: [8],
    helpline: '1334',
    smsCode: '',
    officialUrl: 'https://wasa.punjab.gov.pk',
    identity: {
      scopeLabel: 'Lahore',
      logoImage: '/logos/wasa-lahore-logo.webp',
      brandColor: '#0369A1',
    },
  },
  {
    id: 'wasa-fsd',
    mode: 'handoff',
    portalUrl: 'https://wasafaisalabad.gop.pk',
    input: {
      primary: {
        kind: 'digits',
        label: '10-digit Consumer Number',
        placeholder: 'XXXXXXXXXX',
        example: 'XXXXXXXXXX',
        length: 10,
        hint: 'Printed on your WASA Faisalabad bill.',
      },
    },
    route: '/wasa-faisalabad-bill/',
    name: 'WASA Faisalabad',
    fullName: 'Water and Sanitation Agency Faisalabad',
    category: 'water',
    region: 'Faisalabad',
    idLabel: '10-digit Consumer Number',
    idHint: '10-digit consumer number on your WASA Faisalabad bill',
    expectedDigits: [10],
    helpline: '1334',
    smsCode: '',
    officialUrl: 'https://wasafaisalabad.gop.pk',
    identity: {
      scopeLabel: 'Faisalabad',
      logoImage: '/logos/wasa-fsd-logo.webp',
      brandColor: '#0284C7',
    },
  },
  {
    id: 'wasa-rwp',
    mode: 'handoff',
    portalUrl: 'https://wasarwp.gop.pk',
    input: {
      primary: {
        kind: 'ccode',
        label: 'C-Code',
        placeholder: 'A123456789',
        example: 'A123456789',
        hint: 'Printed on your WASA Rawalpindi bill — one letter followed by digits.',
      },
    },
    route: '/wasa-rawalpindi-bill/',
    name: 'WASA Rawalpindi',
    fullName: 'Water and Sanitation Agency Rawalpindi',
    category: 'water',
    region: 'Rawalpindi',
    idLabel: 'C-Code',
    idHint: 'C-Code: one letter followed by digits, up to 10 characters',
    expectedDigits: [],
    helpline: '1334',
    smsCode: '',
    officialUrl: 'https://wasarwp.gop.pk',
    identity: {
      scopeLabel: 'Rawalpindi',
      logoImage: '/logos/wasa-rwp-logo.webp',
      brandColor: '#155E75',
    },
  },
  {
    id: 'wasa-multan',
    mode: 'handoff',
    portalUrl: 'https://cms.wasamultan.gop.pk/online_bill',
    input: {
      primary: {
        kind: 'multan',
        label: 'Consumer Number (3 digits / 6 digits)',
        placeholder: '001/000006',
        example: '001/000006',
        hint: 'Printed on your WASA Multan bill as 3 digits, a slash, then 6 digits.',
      },
    },
    route: '/wasa-multan-bill/',
    name: 'WASA Multan',
    fullName: 'Water and Sanitation Agency Multan',
    category: 'water',
    region: 'Multan',
    idLabel: 'Consumer Number',
    idHint: 'Consumer number: 3 digits, a slash, then 6 digits',
    expectedDigits: [],
    helpline: '1334',
    smsCode: '',
    officialUrl: 'https://wasamultan.gop.pk',
    identity: {
      scopeLabel: 'Multan',
      logoImage: '/logos/wasa-multan-logo.webp',
      brandColor: '#4338CA',
    },
  },
  {
    id: 'wasa-gujranwala',
    mode: 'handoff',
    portalUrl: 'https://onlinebill.wasagujranwala.gop.pk',
    input: {
      primary: {
        kind: 'digits',
        label: '6-digit Consumer Number',
        placeholder: 'XXXXXX',
        example: 'XXXXXX',
        length: 6,
        hint: 'Printed on your WASA Gujranwala bill.',
      },
    },
    route: '/wasa-gujranwala-bill/',
    name: 'WASA Gujranwala',
    fullName: 'Water and Sanitation Agency Gujranwala',
    category: 'water',
    region: 'Gujranwala',
    idLabel: '6-digit Consumer Number',
    idHint: '6-digit consumer number on your WASA Gujranwala bill',
    expectedDigits: [6],
    helpline: '1334',
    smsCode: '',
    officialUrl: 'https://wasagujranwala.gop.pk',
    identity: {
      scopeLabel: 'Gujranwala',
      logoImage: '/logos/wasa-gujranwala-logo.webp',
      brandColor: '#6D28D9',
    },
  },
  {
    id: 'kwsc',
    mode: 'handoff',
    portalUrl: 'https://www.kwsc.gos.pk/',
    input: {
      primary: {
        kind: 'alphanumeric',
        label: '12-character Consumer Number',
        placeholder: 'H0020635000A',
        example: 'H0020635000A',
        hint: 'Printed on your KWSC bill — 12 characters starting with a letter.',
      },
    },
    route: '/kwsc-karachi-bill/',
    name: 'KWSC',
    fullName: 'Karachi Water and Sewerage Corporation',
    category: 'water',
    region: 'Karachi',
    idLabel: '12-character Consumer Number',
    idHint: '12-character consumer number starting with a letter',
    expectedDigits: [],
    helpline: '1339',
    smsCode: '',
    officialUrl: 'https://www.kwsc.gos.pk',
    identity: {
      scopeLabel: 'Karachi',
      logoImage: '/logos/kwsc-logo.webp',
      brandColor: '#0891B2',
    },
  },

  // Sanitation — Suthra Punjab, mode 'handoff'
  {
    id: 'suthra-punjab',
    mode: 'handoff',
    portalUrl: 'https://suthra.punjab.gov.pk/bill-check.php',
    input: {
      primary: {
        kind: 'digits',
        label: '20-digit PSID',
        placeholder: 'XXXXXXXXXXXXXXXXXXXX',
        example: 'XXXXXXXXXXXXXXXXXXXX',
        length: 20,
        hint: 'Printed on your Suthra Punjab bill.',
      },
    },
    route: '/suthra-punjab-bill/',
    name: 'Suthra Punjab',
    fullName: 'Suthra Punjab (Clean Punjab)',
    category: 'sanitation',
    region: 'Punjab',
    idLabel: '20-digit PSID',
    idHint: '20-digit PSID on your Suthra Punjab bill',
    expectedDigits: [20],
    helpline: '1139',
    smsCode: '',
    officialUrl: 'https://suthra.punjab.gov.pk',
    identity: {
      scopeLabel: 'Punjab',
      logoImage: '/logos/suthra-punjab-logo.webp',
      brandColor: '#15803D',
    },
  },

  // Internet — PTCL + Nayatel + the four new ISPs, mode 'handoff'
  {
    id: 'ptcl',
    mode: 'handoff',
    portalUrl: 'https://dbill.ptcl.net.pk/PTCLSearchInvoice.aspx',
    input: {
      primary: {
        kind: 'digits',
        label: '10-digit Account ID',
        placeholder: 'XXXXXXXXXX',
        example: 'XXXXXXXXXX',
        length: 10,
        hint: 'Printed on your PTCL bill.',
      },
      secondary: {
        kind: 'phone',
        label: 'Phone Number (without area code)',
        placeholder: 'XXXXXXX',
        example: 'XXXXXXX',
        hint: 'Your PTCL landline number without the area code.',
      },
    },
    route: '/ptcl-bill/',
    name: 'PTCL',
    fullName: 'Pakistan Telecommunication Company Limited',
    category: 'internet',
    region: 'Pakistan',
    idLabel: '10-digit Account ID',
    idHint: '10-digit account ID on your PTCL bill',
    expectedDigits: [10],
    helpline: '1218',
    smsCode: '',
    officialUrl: 'https://www.ptcl.com.pk',
    identity: {
      scopeLabel: 'Nationwide service',
      logoImage: '/logos/ptcl-logo.webp',
      brandColor: '#1E40AF',
    },
  },
  {
    id: 'nayatel',
    mode: 'handoff',
    portalUrl: 'https://customer.nayatel.com',
    input: {
      primary: {
        kind: 'freetext',
        label: 'User ID',
        placeholder: 'Your Nayatel User ID',
        example: 'Your Nayatel User ID',
        hint: 'Printed on your Nayatel bill.',
      },
      secondary: {
        kind: 'freetext',
        label: 'NTL Number',
        placeholder: 'Your NTL number',
        example: 'Your NTL number',
        hint: 'Printed on your Nayatel bill, next to your User ID.',
      },
    },
    route: '/nayatel-bill/',
    name: 'Nayatel',
    fullName: 'Nayatel (Pvt) Ltd',
    category: 'internet',
    region: 'Islamabad, Rawalpindi, Lahore, Karachi, Faisalabad, Peshawar',
    idLabel: 'User ID',
    idHint: 'Your Nayatel User ID',
    expectedDigits: [],
    helpline: '1441',
    smsCode: '',
    officialUrl: 'https://nayatel.com',
    identity: {
      scopeLabel: 'Nationwide service',
      logoImage: '/logos/nayatel-logo.svg',
      brandColor: '#7C2D12',
    },
  },
  {
    id: 'stormfiber',
    mode: 'handoff',
    portalUrl: 'https://my.stormfiber.com',
    input: {
      primary: {
        kind: 'mobile',
        label: 'Registered Mobile Number',
        placeholder: '0300XXXXXXX',
        example: '0300XXXXXXX',
        hint: 'The mobile number you registered with StormFiber — it is your portal username.',
      },
    },
    route: '/stormfiber-bill/',
    name: 'StormFiber',
    fullName: 'StormFiber',
    category: 'internet',
    region: 'Karachi, Lahore, Islamabad, Rawalpindi and other cities',
    idLabel: 'Registered Mobile Number',
    idHint: 'The mobile number registered with StormFiber',
    expectedDigits: [],
    helpline: '(city code) 111-1-78676',
    smsCode: '',
    officialUrl: 'https://stormfiber.com',
    identity: {
      scopeLabel: 'Karachi · Lahore · Islamabad',
      logoImage: '/logos/stormfiber-logo.svg',
      brandColor: '#1E3A8A',
    },
  },
  {
    id: 'transworld',
    mode: 'handoff',
    portalUrl: 'https://customer.transworld-home.com/login.php',
    input: {
      primary: {
        kind: 'freetext',
        label: 'Customer ID',
        placeholder: 'Your Customer ID',
        example: 'Your Customer ID',
        hint: 'Printed on your Transworld bill.',
      },
    },
    route: '/transworld-bill/',
    name: 'Transworld',
    fullName: 'Transworld Home',
    category: 'internet',
    region: 'Karachi, Lahore, Islamabad',
    idLabel: 'Customer ID',
    idHint: 'Your Transworld Customer ID',
    expectedDigits: [],
    helpline: '1837',
    smsCode: '',
    officialUrl: 'https://www.transworld-home.com',
    identity: {
      scopeLabel: 'Karachi · Lahore · Islamabad',
      logoImage: '/logos/transworld-logo.svg',
      brandColor: '#0F766E',
    },
  },
  {
    id: 'worldcall',
    mode: 'handoff',
    portalUrl: 'https://www.worldcall.net.pk/login.php',
    input: {
      primary: {
        kind: 'freetext',
        label: 'Customer ID',
        placeholder: 'Your customer username or account ID',
        example: 'Your customer username or account ID',
        hint: 'Printed on your WorldCall bill.',
      },
    },
    route: '/worldcall-bill/',
    name: 'WorldCall',
    fullName: 'WorldCall Telecom Limited',
    category: 'internet',
    region: 'Lahore, Karachi, Islamabad and other cities',
    idLabel: 'Customer ID',
    idHint: 'Your WorldCall customer username or account ID',
    expectedDigits: [],
    helpline: '111-111-965',
    smsCode: '',
    officialUrl: 'https://www.worldcall.net.pk',
    identity: {
      scopeLabel: 'Lahore · Karachi · Islamabad',
      logoImage: '/logos/worldcall-logo.webp',
      brandColor: '#991B1B',
    },
  },
  {
    id: 'wi-tribe',
    mode: 'handoff',
    // No verified customer portal: portal.wi-tribe.pk does not resolve
    // and the ISP's PTA licence was revoked in 2021 — the brand is now
    // a web-hosting/ISP-information site, not an operating ISP portal.
    // The page shows no portal button instead of a guessed link.
    portalUrl: null,
    input: {
      primary: {
        kind: 'freetext',
        label: 'Customer ID',
        placeholder: 'Your Customer ID',
        example: 'Your Customer ID',
        hint: 'Printed on your Wi-Tribe bill.',
      },
    },
    route: '/wi-tribe-bill/',
    name: 'Wi-Tribe',
    fullName: 'Wi-Tribe Pakistan',
    category: 'internet',
    region: 'Karachi, Lahore, Islamabad',
    idLabel: 'Customer ID',
    idHint: 'Your Wi-Tribe Customer ID',
    expectedDigits: [],
    helpline: '111-187-423',
    smsCode: '',
    officialUrl: 'https://wi-tribe.pk',
    identity: {
      scopeLabel: 'Karachi · Lahore · Islamabad',
      logoImage: '/logos/wi-tribe-logo.webp',
      brandColor: '#6D28D9',
    },
  },

  // Cellular — the four mobile operators, mode 'handoff'
  {
    id: 'jazz',
    mode: 'handoff',
    portalUrl: 'https://jazz.com.pk/bill-payments',
    input: {
      primary: {
        kind: 'mobile',
        label: 'Mobile Number',
        placeholder: '0300XXXXXXX',
        example: '0300XXXXXXX',
        hint: 'Your Jazz postpaid mobile number.',
      },
    },
    route: '/jazz-bill/',
    name: 'Jazz',
    fullName: 'Jazz (PMCL)',
    category: 'cellular',
    region: 'Pakistan',
    idLabel: 'Mobile Number',
    idHint: 'Your Jazz mobile number (11 digits starting with 03)',
    expectedDigits: [],
    helpline: '111',
    smsCode: '',
    officialUrl: 'https://jazz.com.pk',
    identity: {
      scopeLabel: 'Nationwide service',
      logoImage: '/logos/jazz-logo.webp',
      brandColor: '#DC2626',
    },
  },
  {
    id: 'zong',
    mode: 'handoff',
    portalUrl: 'https://www.zong.com.pk/postpaid',
    input: {
      primary: {
        kind: 'mobile',
        label: 'Mobile Number',
        placeholder: '0300XXXXXXX',
        example: '0300XXXXXXX',
        hint: 'Your Zong postpaid mobile number.',
      },
    },
    route: '/zong-bill/',
    name: 'Zong',
    fullName: 'Zong (CMPak)',
    category: 'cellular',
    region: 'Pakistan',
    idLabel: 'Mobile Number',
    idHint: 'Your Zong mobile number (11 digits starting with 03)',
    expectedDigits: [],
    helpline: '310',
    smsCode: '',
    officialUrl: 'https://www.zong.com.pk',
    identity: {
      scopeLabel: 'Nationwide service',
      logoImage: '/logos/zong-logo.svg',
      brandColor: '#059669',
    },
  },
  {
    id: 'telenor',
    mode: 'handoff',
    portalUrl: 'https://www.telenor.com.pk/postpaid/',
    input: {
      primary: {
        kind: 'mobile',
        label: 'Mobile Number',
        placeholder: '0300XXXXXXX',
        example: '0300XXXXXXX',
        hint: 'Your Telenor postpaid mobile number.',
      },
    },
    route: '/telenor-bill/',
    name: 'Telenor',
    fullName: 'Telenor Pakistan',
    category: 'cellular',
    region: 'Pakistan',
    idLabel: 'Mobile Number',
    idHint: 'Your Telenor mobile number (11 digits starting with 03)',
    expectedDigits: [],
    helpline: '345',
    smsCode: '',
    officialUrl: 'https://www.telenor.com.pk',
    identity: {
      scopeLabel: 'Nationwide service',
      logoImage: '/logos/telenor-logo.svg',
      brandColor: '#2563EB',
    },
  },
  {
    id: 'ufone',
    mode: 'handoff',
    portalUrl: 'https://www.ufone.com/postpaid/',
    input: {
      primary: {
        kind: 'mobile',
        label: 'Mobile Number',
        placeholder: '0300XXXXXXX',
        example: '0300XXXXXXX',
        hint: 'Your Ufone postpaid mobile number.',
      },
    },
    route: '/ufone-bill/',
    name: 'Ufone',
    fullName: 'Ufone (PTML)',
    category: 'cellular',
    region: 'Pakistan',
    idLabel: 'Mobile Number',
    idHint: 'Your Ufone mobile number (11 digits starting with 03)',
    expectedDigits: [],
    helpline: '333',
    smsCode: '',
    officialUrl: 'https://www.ufone.com',
    identity: {
      scopeLabel: 'Nationwide service',
      logoImage: '/logos/ufone-logo.svg',
      brandColor: '#EA580C',
    },
  },

  // Traffic e-challan + vehicle verification (Mode B handoffs, Dec 2026).
  // All four portals are captcha/session-gated with no public API and no
  // URL pre-fill, so they hand off like the other 20 — never a fake
  // lookup. Portal URLs verified Dec 2026: PSCA's own page source
  // (echallan.psca.gop.pk — plate + CNIC/chassis + captcha), ITP guides
  // (traffic.islamabadpolice.gov.pk/Echallan), MTMIS guides + firewall
  // block (mtmis.excise.punjab.gov.pk — plate + registration date +
  // captcha), Sindh Excise official link (excise.gos.pk/online-services/
  // vehicle-verification). SMS 8119/9988 from the brief could NOT be
  // verified for e-challan (8119 is K-Electric's SMS) and are not used.
  {
    id: 'punjab-echallan',
    name: 'Punjab e-Challan',
    fullName: 'Punjab Safe Cities Authority (PSCA) e-Challan',
    category: 'challan',
    region: 'Punjab',
    idLabel: 'Plate number',
    idHint: 'As on the number plate, e.g. ABC-1234',
    expectedDigits: [],
    helpline: '15',
    smsCode: '',
    officialUrl: 'https://psca.gop.pk',
    identity: {
      scopeLabel: 'Punjab',
      logoImage: '/logos/punjab-echallan-logo.svg',
      brandColor: '#1D4ED8',
    },
    mode: 'handoff',
    portalUrl: 'https://echallan.psca.gop.pk',
    checkNoun: '',
    input: {
      primary: {
        kind: 'vehicle',
        label: 'Plate number',
        placeholder: 'ABC-1234',
        example: 'ABC-1234',
        hint: 'As printed on the number plate — letters then digits.',
      },
      secondary: {
        kind: 'cnic-or-chassis',
        label: 'CNIC or chassis number',
        placeholder: '13-digit CNIC or chassis no.',
        example: 'XXXXXXXXXXXXX',
        hint: "The registered owner's 13-digit CNIC without dashes, or the chassis number from the registration book.",
      },
    },
    route: '/punjab-e-challan/',
  },
  {
    id: 'islamabad-echallan',
    name: 'Islamabad e-Challan',
    fullName: 'Islamabad Traffic Police (ITP) e-Challan',
    category: 'challan',
    region: 'Islamabad',
    idLabel: 'Vehicle number or CNIC',
    idHint: 'Plate as on the vehicle, or 13-digit CNIC',
    expectedDigits: [],
    helpline: '1915',
    smsCode: '',
    officialUrl: 'https://islamabadpolice.gov.pk',
    identity: {
      scopeLabel: 'Islamabad',
      logoImage: '/logos/islamabad-echallan-logo.svg',
      brandColor: '#0E7490',
    },
    mode: 'handoff',
    portalUrl: 'https://traffic.islamabadpolice.gov.pk/Echallan',
    checkNoun: '',
    input: {
      primary: {
        kind: 'plate-or-cnic',
        label: 'Vehicle number or CNIC',
        placeholder: 'ABC-1234 or CNIC',
        example: 'ABC-1234',
        hint: "Your plate number as on the vehicle, or the owner's 13-digit CNIC without dashes.",
      },
    },
    route: '/islamabad-e-challan/',
  },
  {
    id: 'punjab-vehicle',
    name: 'Punjab Vehicle Verification',
    fullName: 'Punjab MTMIS — Excise, Taxation & Narcotics Control Department',
    category: 'vehicle',
    region: 'Punjab',
    idLabel: 'Registration number',
    idHint: 'As on the number plate, e.g. ABC-1234',
    expectedDigits: [],
    helpline: '1035',
    smsCode: '8785',
    officialUrl: 'https://excise.punjab.gov.pk',
    identity: {
      scopeLabel: 'Punjab',
      logoImage: '/logos/punjab-vehicle-logo.svg',
      brandColor: '#166534',
    },
    mode: 'handoff',
    portalUrl: 'https://mtmis.excise.punjab.gov.pk',
    checkNoun: '',
    input: {
      primary: {
        kind: 'vehicle',
        label: 'Registration number',
        placeholder: 'ABC-1234',
        example: 'ABC-1234',
        hint: 'As printed on the number plate and the registration book.',
      },
      secondary: {
        kind: 'date',
        label: 'Registration date',
        placeholder: 'YYYY-MM-DD',
        example: 'YYYY-MM-DD',
        hint: 'The date on the registration book or smart card — the portal will not search without it.',
      },
    },
    route: '/punjab-vehicle-verification/',
  },
  {
    id: 'sindh-vehicle',
    name: 'Sindh Vehicle Verification',
    fullName: 'Excise, Taxation & Narcotics Control Department, Government of Sindh',
    category: 'vehicle',
    region: 'Sindh',
    idLabel: 'Registration number',
    idHint: 'As on the number plate, e.g. ABC-1234',
    expectedDigits: [],
    helpline: '021-111-374-634',
    smsCode: '',
    officialUrl: 'https://excise.gos.pk',
    identity: {
      scopeLabel: 'Sindh',
      logoImage: '/logos/sindh-vehicle-logo.svg',
      brandColor: '#B45309',
    },
    mode: 'handoff',
    portalUrl: 'https://excise.gos.pk/online-services/vehicle-verification',
    checkNoun: '',
    input: {
      primary: {
        kind: 'vehicle',
        label: 'Registration number',
        placeholder: 'ABC-1234',
        example: 'ABC-1234',
        hint: 'As printed on the number plate — for example ABC-123 or KHI-1234.',
      },
    },
    route: '/sindh-vehicle-verification/',
  },





];

export const CATEGORY_LABELS: Record<ProviderCategory | 'all', string> = {
  all: 'All Providers',
  electricity: 'Electricity',
  gas: 'Gas',
  water: 'Water',
  internet: 'Internet',
  cellular: 'Cellular',
  sanitation: 'Sanitation',
  vehicle: 'Vehicle Record',
  challan: 'Traffic e-Challan',
  other: 'Other Services',
};

/** The 11 PITC DISCOs — the only providers with a live in-site lookup. */
export const FETCH_PROVIDERS: ProviderInfo[] = PROVIDERS.filter(
  (p) => p.mode === 'fetch',
);

/** Every provider that hands off to its own verified portal. */
export const HANDOFF_PROVIDERS: ProviderInfo[] = PROVIDERS.filter(
  (p) => p.mode === 'handoff',
);

export function getProviderById(id: string): ProviderInfo | undefined {
  return PROVIDERS.find((p) => p.id === id);
}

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
 * (e.g. a GitHub Pages project URL). In dev and plain builds the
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

export interface ProviderIdValidation {
  valid: boolean;
  /** Normalised primary ID (digits stripped of spaces/dashes; Multan with slash; C-Code/KWSC upper-cased). */
  cleaned: string;
  /** Normalised second field (PTCL phone, Nayatel NTL number), when present. */
  cleanedSecondary?: string;
  error?: string;
}

/** Validate one input field against its kind. Never invents a format — every kind is a verified provider format. */
function validateIdField(
  field: ProviderInputField,
  raw: string,
): ProviderIdValidation {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      valid: false,
      cleaned: '',
      error: `Please enter your ${field.label.toLowerCase()}.`,
    };
  }
  switch (field.kind) {
    case 'digits': {
      const cleaned = normalizeReferenceInput(trimmed);
      const len = field.length ?? 0;
      if (!cleaned) {
        return {
          valid: false,
          cleaned,
          error: `Please enter your ${field.label.toLowerCase()}.`,
        };
      }
      if (len > 0 && cleaned.length !== len) {
        return {
          valid: false,
          cleaned,
          error: `${field.label} must be ${len} digits (you entered ${cleaned.length}).`,
        };
      }
      return { valid: true, cleaned };
    }
    case 'ccode': {
      const cleaned = trimmed.replace(/[\s-]/g, '').toUpperCase();
      if (!/^[A-Z][0-9]{1,9}$/.test(cleaned)) {
        return {
          valid: false,
          cleaned,
          error: `${field.label} starts with a letter followed by digits, up to 10 characters (e.g. ${field.example}).`,
        };
      }
      return { valid: true, cleaned };
    }
    case 'multan': {
      const digits = normalizeReferenceInput(trimmed);
      if (digits.length !== 9) {
        return {
          valid: false,
          cleaned: digits,
          error: `${field.label} is 3 digits, a slash, then 6 digits (e.g. ${field.example}).`,
        };
      }
      return { valid: true, cleaned: `${digits.slice(0, 3)}/${digits.slice(3)}` };
    }
    case 'alphanumeric': {
      const cleaned = trimmed.replace(/[\s-]/g, '').toUpperCase();
      if (!/^[A-Z][A-Z0-9]{11}$/.test(cleaned)) {
        return {
          valid: false,
          cleaned,
          error: `${field.label} is 12 characters starting with a letter (e.g. ${field.example}).`,
        };
      }
      return { valid: true, cleaned };
    }
    case 'mobile': {
      const cleaned = normalizeReferenceInput(trimmed);
      if (!/^03\d{9}$/.test(cleaned)) {
        return {
          valid: false,
          cleaned,
          error: 'Enter your 11-digit mobile number starting with 03.',
        };
      }
      return { valid: true, cleaned };
    }
    case 'phone': {
      const cleaned = normalizeReferenceInput(trimmed);
      if (cleaned.length < 7 || cleaned.length > 8) {
        return {
          valid: false,
          cleaned,
          error: `${field.label} is 7–8 digits (without the area code).`,
        };
      }
      return { valid: true, cleaned };
    }
    case 'freetext': {
      if (trimmed.length > 64) {
        return {
          valid: false,
          cleaned: trimmed,
          error: `${field.label} is too long — check it and try again.`,
        };
      }
      return { valid: true, cleaned: trimmed };
    }
    case 'vehicle': {
      // Plate: 2–4 letters then 2–8 digits (LEA-1234, ABC-123,
      // LXZ-07-1111). Spaces/dashes stripped, uppercased.
      const cleaned = trimmed.replace(/[\s-]/g, '').toUpperCase();
      if (!/^[A-Z]{2,4}[0-9]{2,8}$/.test(cleaned)) {
        return {
          valid: false,
          cleaned,
          error: `${field.label} is letters then digits, as on the plate (e.g. ${field.example}).`,
        };
      }
      return { valid: true, cleaned };
    }
    case 'plate-or-cnic': {
      // Islamabad e-challan: plate (as 'vehicle') or 13-digit CNIC.
      const cleaned = trimmed.replace(/[\s-]/g, '').toUpperCase();
      if (/^\d{13}$/.test(cleaned)) {
        return { valid: true, cleaned };
      }
      if (/^[A-Z]{2,4}[0-9]{2,8}$/.test(cleaned)) {
        return { valid: true, cleaned };
      }
      return {
        valid: false,
        cleaned,
        error: `Enter the plate number as on the vehicle, or the owner's 13-digit CNIC (e.g. ${field.example}).`,
      };
    }
    case 'cnic-or-chassis': {
      // Punjab e-challan second field: 13-digit CNIC or chassis number.
      const cleaned = trimmed.replace(/[\s-]/g, '').toUpperCase();
      if (/^\d{13}$/.test(cleaned)) {
        return { valid: true, cleaned };
      }
      if (/^[A-Z0-9]{6,20}$/.test(cleaned)) {
        return { valid: true, cleaned };
      }
      return {
        valid: false,
        cleaned,
        error: `Enter the owner's 13-digit CNIC, or the chassis number from the registration book.`,
      };
    }
    case 'date': {
      // MTMIS registration date: YYYY-MM-DD, a real past date.
      const cleaned = trimmed;
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(cleaned);
      if (!m) {
        return {
          valid: false,
          cleaned,
          error: `${field.label} is the date on the registration book — pick it from the calendar.`,
        };
      }
      const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (
        d.getFullYear() !== Number(m[1]) ||
        d.getMonth() !== Number(m[2]) - 1 ||
        d.getDate() !== Number(m[3]) ||
        Number(m[1]) < 1950 ||
        d > today
      ) {
        return {
          valid: false,
          cleaned,
          error: `${field.label} must be a real date in the past.`,
        };
      }
      return { valid: true, cleaned };
    }
  }
}

/**
 * Validate a provider ID (primary field, plus the optional second field)
 * against the provider's registry input spec. The cleaned value is what
 * gets copied to the clipboard, saved, and carried in ?ref=.
 */
export function validateProviderId(
  provider: ProviderInfo,
  rawInput: string,
  rawSecondary?: string,
): ProviderIdValidation {
  const primary = validateIdField(provider.input.primary, rawInput);
  if (!primary.valid) return primary;
  if (provider.input.secondary) {
    const secondary = validateIdField(
      provider.input.secondary,
      rawSecondary ?? '',
    );
    if (!secondary.valid) {
      return { valid: false, cleaned: primary.cleaned, error: secondary.error };
    }
    return {
      valid: true,
      cleaned: primary.cleaned,
      cleanedSecondary: secondary.cleaned,
    };
  }
  return primary;
}

/**
 * Backwards-compatible single-field validation for the DISCO lookup,
 * saved-refs bar and tracker: same { valid, cleaned, error } shape as
 * before, now driven by the registry input spec.
 */
export function validateReferenceNumber(
  provider: ProviderInfo,
  rawInput: string
): { valid: boolean; cleaned: string; error?: string } {
  const result = validateProviderId(provider, rawInput);
  return { valid: result.valid, cleaned: result.cleaned, error: result.error };
}

/** The 11 PITC DISCOs — the only providers with a live in-site lookup
 * (mode 'fetch'). All eleven serve the same official PITC form, so the
 * Worker talks to PITC the same way for each of them. There is no
 * portal fallback for these: every company here has an in-site
 * real-bill check. Handoff providers live in the same registry but
 * are NOT in this list. */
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
