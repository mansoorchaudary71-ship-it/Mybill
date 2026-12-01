export type ProviderCategory = 'electricity' | 'gas' | 'water' | 'internet' | 'cellular';

export interface ProviderInfo {
  id: string;
  name: string;
  fullName: string;
  category: ProviderCategory;
  region: string;
  idLabel: string;
  idHint: string;
  expectedDigits: number[];
  sampleNumber: string;
  sampleLabel: string;
  helpline: string;
  smsCode: string;
  officialUrl: string;
}

export interface BillLineItem {
  label: string;
  amount: number;
}

export interface MonthlyHistoryPoint {
  month: string;
  units: number;
  amount: number;
}

export interface DuplicateBill {
  billId: string;
  providerId: string;
  providerName: string;
  providerFullName: string;
  category: ProviderCategory;
  referenceNumber: string;
  consumerId: string;
  consumerName: string;
  address: string;
  tariffOrPlan: string;
  billingMonth: string;
  issueDate: string;
  dueDate: string;
  unitsOrUsageLabel: string;
  unitsOrUsageValue: string;
  meterOrNumber: string;
  payableWithinDueDate: number;
  lateSurcharge: number;
  payableAfterDueDate: number;
  status: 'unpaid' | 'paid' | 'overdue';
  lineItems: BillLineItem[];
  history: MonthlyHistoryPoint[];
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
    idHint: 'Enter 14 digits printed at top-left of your IESCO bill (e.g. 04141112345678)',
    expectedDigits: [14],
    sampleNumber: '04141112345678',
    sampleLabel: 'Sector F-10 Home (285 kWh)',
    helpline: '118 / 051-9252933',
    smsCode: 'SMS Ref# to 8118',
    officialUrl: 'https://iesco.com.pk',
  },
  {
    id: 'lesco',
    name: 'LESCO',
    fullName: 'Lahore Electric Supply Company',
    category: 'electricity',
    region: 'Lahore, Sheikhupura, Kasur, Okara, Nankana',
    idLabel: '14-Digit Reference Number',
    idHint: 'Enter 14 digits without spaces or dashes (e.g. 12112145678901)',
    expectedDigits: [14],
    sampleNumber: '12112145678901',
    sampleLabel: 'Gulberg III Residence (410 kWh)',
    helpline: '118 / 042-99204811',
    smsCode: 'SMS Ref# to 8118',
    officialUrl: 'https://lesco.gov.pk',
  },
  {
    id: 'ke',
    name: 'K-Electric',
    fullName: 'K-Electric Limited Karachi',
    category: 'electricity',
    region: 'Karachi, Dhabeji, Gharo, Hub, Uthal',
    idLabel: '13-Digit Account or 11-Digit Consumer No',
    idHint: 'Enter 13-digit Account No (e.g. 0400012345678) or 11-digit Consumer No',
    expectedDigits: [11, 13],
    sampleNumber: '0400012345678',
    sampleLabel: 'Clifton Block 4 Apt (520 kWh)',
    helpline: '118 / 021-99000',
    smsCode: 'REG <Account#> to 8119',
    officialUrl: 'https://ke.com.pk',
  },
  {
    id: 'mepco',
    name: 'MEPCO',
    fullName: 'Multan Electric Power Company',
    category: 'electricity',
    region: 'Multan, Bahawalpur, DG Khan, Sahiwal, Vehari',
    idLabel: '14-Digit Reference Number',
    idHint: 'Enter 14-digit Reference No (e.g. 07152298765432)',
    expectedDigits: [14],
    sampleNumber: '07152298765432',
    sampleLabel: 'Model Town Multan (195 kWh)',
    helpline: '118 / 061-9220313',
    smsCode: 'SMS Ref# to 8118',
    officialUrl: 'https://mepco.com.pk',
  },
  {
    id: 'fesco',
    name: 'FESCO',
    fullName: 'Faisalabad Electric Supply Company',
    category: 'electricity',
    region: 'Faisalabad, Jhang, Sargodha, Mianwali, Toba Tek Singh',
    idLabel: '14-Digit Reference Number',
    idHint: 'Enter 14-digit Reference No (e.g. 08131144556677)',
    expectedDigits: [14],
    sampleNumber: '08131144556677',
    sampleLabel: 'Peoples Colony FSD (318 kWh)',
    helpline: '118 / 041-9220229',
    smsCode: 'SMS Ref# to 8118',
    officialUrl: 'https://fesco.com.pk',
  },
  {
    id: 'gepco',
    name: 'GEPCO',
    fullName: 'Gujranwala Electric Power Company',
    category: 'electricity',
    region: 'Gujranwala, Sialkot, Gujrat, Narowal, Mandi Bahauddin',
    idLabel: '14-Digit Reference Number',
    idHint: 'Enter 14-digit Reference No (e.g. 09123456789012)',
    expectedDigits: [14],
    sampleNumber: '09123456789012',
    sampleLabel: 'Cantt Sialkot Unit (260 kWh)',
    helpline: '118 / 055-9200516',
    smsCode: 'SMS Ref# to 8118',
    officialUrl: 'https://gepco.com.pk',
  },
  {
    id: 'pesco',
    name: 'PESCO',
    fullName: 'Peshawar Electric Supply Company',
    category: 'electricity',
    region: 'Peshawar, Mardan, Abbottabad, Swat, Kohat',
    idLabel: '14-Digit Reference Number',
    idHint: 'Enter 14-digit Reference No (e.g. 11261188990011)',
    expectedDigits: [14],
    sampleNumber: '11261188990011',
    sampleLabel: 'Hayatabad Phase 3 (240 kWh)',
    helpline: '118 / 091-9212010',
    smsCode: 'SMS Ref# to 8118',
    officialUrl: 'https://pesco.com.pk',
  },
  {
    id: 'hesco',
    name: 'HESCO',
    fullName: 'Hyderabad Electric Supply Company',
    category: 'electricity',
    region: 'Hyderabad, Mirpurkhas, Nawabshah, Thatta, Badin',
    idLabel: '14-Digit Reference Number',
    idHint: 'Enter 14-digit Reference No (e.g. 14371122334455)',
    expectedDigits: [14],
    sampleNumber: '14371122344551',
    sampleLabel: 'Latifabad Unit 7 (215 kWh)',
    helpline: '118 / 022-9260161',
    smsCode: 'SMS Ref# to 8118',
    officialUrl: 'https://hesco.gov.pk',
  },
  {
    id: 'hazeco',
    name: 'HAZECO',
    fullName: 'Hazara Electric Supply Company',
    category: 'electricity',
    region: 'Abbottabad, Mansehra, Haripur, Battagram, Kohistan',
    idLabel: '14-Digit Reference Number',
    idHint: 'Enter 14-digit HAZECO Reference No (e.g. 21261144556677)',
    expectedDigits: [14],
    sampleNumber: '21261144556677',
    sampleLabel: 'Supply Bazar Abbottabad (190 kWh)',
    helpline: '118 / 0992-9310124',
    smsCode: 'SMS Ref# to 8118',
    officialUrl: 'https://hazeco.gov.pk',
  },
  {
    id: 'sepco',
    name: 'SEPCO',
    fullName: 'Sukkur Electric Power Company',
    category: 'electricity',
    region: 'Sukkur, Larkana, Shikarpur, Jacobabad, Dadu',
    idLabel: '14-Digit Reference Number',
    idHint: 'Enter 14-digit Reference No (e.g. 15381155443322)',
    expectedDigits: [14],
    sampleNumber: '15381155443322',
    sampleLabel: 'Military Road Sukkur (230 kWh)',
    helpline: '118 / 071-9310801',
    smsCode: 'SMS Ref# to 8118',
    officialUrl: 'https://sepco.com.pk',
  },
  {
    id: 'ajk',
    name: 'AJK',
    fullName: 'AJK Electricity Department',
    category: 'electricity',
    region: 'Muzaffarabad, Mirpur, Rawalakot, Kotli, Bagh',
    idLabel: '14-Digit Reference Number',
    idHint: 'Enter 14-digit AJK Electricity Reference No (e.g. 24141188776655)',
    expectedDigits: [14],
    sampleNumber: '24141188776655',
    sampleLabel: 'Chattar Kalas Muzaffarabad (175 kWh)',
    helpline: '118 / 05822-920214',
    smsCode: 'SMS Ref# to 8118',
    officialUrl: 'https://ajked.gok.pk',
  },
  {
    id: 'qesco',
    name: 'QESCO',
    fullName: 'Quetta Electric Supply Company',
    category: 'electricity',
    region: 'Quetta, Gwadar, Turbat, Khuzdar, Sibi',
    idLabel: '14-Digit Reference Number',
    idHint: 'Enter 14-digit Reference No (e.g. 16481199887766)',
    expectedDigits: [14],
    sampleNumber: '16481199887766',
    sampleLabel: 'Jinnah Town Quetta (178 kWh)',
    helpline: '118 / 081-9202211',
    smsCode: 'SMS Ref# to 8118',
    officialUrl: 'https://qesco.com.pk',
  },
  {
    id: 'tesco',
    name: 'TESCO',
    fullName: 'Tribal Areas Electric Supply Company',
    category: 'electricity',
    region: 'Khyber, Bajaur, Kurram, Mohmand, Waziristan',
    idLabel: '14-Digit Reference Number',
    idHint: 'Enter 14-digit Reference No (e.g. 19261133445566)',
    expectedDigits: [14],
    sampleNumber: '19261133445566',
    sampleLabel: 'Jamrud Commercial (165 kWh)',
    helpline: '118 / 091-9217065',
    smsCode: 'SMS Ref# to 8118',
    officialUrl: 'https://tesco.gov.pk',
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
    sampleNumber: '41122334455',
    sampleLabel: 'DHA Phase 5 Lahore (1.42 HM3)',
    helpline: '1199 / 042-99082000',
    smsCode: 'BILL <Consumer#> to 8558',
    officialUrl: 'https://sngpl.com.pk',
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
    sampleNumber: '7234567890',
    sampleLabel: 'PECHS Block 6 Karachi (0.95 HM3)',
    helpline: '1199 / 021-99021000',
    smsCode: 'SSGC <Customer#> to 8558',
    officialUrl: 'https://ssgc.com.pk',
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
    sampleNumber: '30145892',
    sampleLabel: 'Johar Town Block G2',
    helpline: '1334 / 042-99260321',
    smsCode: 'WASA <ID> to 8334',
    officialUrl: 'https://wasa.punjab.gov.pk',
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
    sampleNumber: '51092341',
    sampleLabel: 'Satellite Town Block C',
    helpline: '1334 / 051-5552100',
    smsCode: 'SMS ID to 8334',
    officialUrl: 'https://wasarwp.punjab.gov.pk',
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
    sampleNumber: '62084119',
    sampleLabel: 'Peoples Colony No. 1',
    helpline: '1334 / 041-9210044',
    smsCode: 'WASA <ID> to 8334',
    officialUrl: 'https://wasafaisalabad.gop.pk',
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
    sampleNumber: '2100456789',
    sampleLabel: 'North Nazimabad Block H',
    helpline: '1339 / 021-99245158',
    smsCode: 'KWSC <Consumer#> to 8339',
    officialUrl: 'https://kwsc.gos.pk',
  },

  // Internet & Landline
  {
    id: 'ptcl',
    name: 'PTCL',
    fullName: 'Pakistan Telecommunication Company Ltd',
    category: 'internet',
    region: 'Nationwide (Landline, Broadband & Flash Fiber)',
    idLabel: 'Account ID or Landline Number',
    idHint: 'Enter 10-digit Account ID or Area Code + Phone (e.g. 0512891234)',
    expectedDigits: [9, 10, 11],
    sampleNumber: '0512891234',
    sampleLabel: 'Flash Fiber 100 Mbps Unlimited',
    helpline: '1218',
    smsCode: 'PTCL <Phone> to 1218',
    officialUrl: 'https://ptcl.com.pk',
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
    sampleNumber: '8841209',
    sampleLabel: 'Home Fiber 75 Mbps + HD TV',
    helpline: '111-114-444',
    smsCode: 'NTL <ID> to 8444',
    officialUrl: 'https://nayatel.com',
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
    sampleNumber: '74512098',
    sampleLabel: 'FTTH 60 Mbps Triple Play',
    helpline: '111-178-676',
    smsCode: 'SF <ID> to 8080',
    officialUrl: 'https://stormfiber.com',
  },

  // Cellular Providers
  {
    id: 'jazz',
    name: 'Jazz',
    fullName: 'Jazz Postpaid & Fiber',
    category: 'cellular',
    region: 'Nationwide 4G Network',
    idLabel: '11-Digit Mobile Number',
    idHint: 'Enter 030X / 032X mobile number (e.g. 03001234567)',
    expectedDigits: [11],
    sampleNumber: '03001234567',
    sampleLabel: 'Jazz Gold Postpaid 60GB',
    helpline: '111',
    smsCode: 'Dial *111# or *444#',
    officialUrl: 'https://jazz.com.pk',
  },
  {
    id: 'zong',
    name: 'Zong 4G',
    fullName: 'Zong CMPak Postpaid & MBB',
    category: 'cellular',
    region: 'Nationwide 4G Network',
    idLabel: '11-Digit Mobile or MBB Number',
    idHint: 'Enter 031X Zong number (e.g. 03131234567)',
    expectedDigits: [11],
    sampleNumber: '03131234567',
    sampleLabel: 'Zong MBB Bolt+ 120GB',
    helpline: '310',
    smsCode: 'Dial *310# or *6464#',
    officialUrl: 'https://zong.com.pk',
  },
  {
    id: 'telenor',
    name: 'Telenor',
    fullName: 'Telenor Pakistan Postpaid',
    category: 'cellular',
    region: 'Nationwide 4G Network',
    idLabel: '11-Digit Mobile Number',
    idHint: 'Enter 034X Telenor number (e.g. 03451234567)',
    expectedDigits: [11],
    sampleNumber: '03451234567',
    sampleLabel: 'Telenor Infinity Postpaid',
    helpline: '345',
    smsCode: 'Dial *345#',
    officialUrl: 'https://telenor.com.pk',
  },
  {
    id: 'ufone',
    name: 'Ufone 4G',
    fullName: 'Ufone PTML Postpaid & Super Card',
    category: 'cellular',
    region: 'Nationwide 4G Network',
    idLabel: '11-Digit Mobile Number',
    idHint: 'Enter 033X Ufone number (e.g. 03331234567)',
    expectedDigits: [11],
    sampleNumber: '03331234567',
    sampleLabel: 'Ufone Prime Postpaid 45GB',
    helpline: '333',
    smsCode: 'Dial *336# or *706#',
    officialUrl: 'https://ufone.com',
  },
  {
    id: 'scom',
    name: 'SCOM',
    fullName: 'Special Communications Organization',
    category: 'cellular',
    region: 'Azad Jammu & Kashmir and Gilgit-Baltistan',
    idLabel: '11-Digit Mobile Number',
    idHint: 'Enter 0355 SCOM number (e.g. 03551234567)',
    expectedDigits: [11],
    sampleNumber: '03551234567',
    sampleLabel: 'SCOM Gilgit Postpaid 4G',
    helpline: '111-726-726',
    smsCode: 'Dial *123#',
    officialUrl: 'https://sco.gov.pk',
  },
];

export const CATEGORY_LABELS: Record<ProviderCategory | 'all', string> = {
  all: 'All Providers',
  electricity: 'Electricity',
  gas: 'Gas',
  water: 'Water',
  internet: 'Internet',
  cellular: 'Cellular',
};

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
      error: 'Pakistani cellular numbers must start with 03 (e.g. 03001234567).',
    };
  }

  return { valid: true, cleaned };
}

function hashSeed(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

const SAMPLE_NAMES = [
  'Tariq Mahmood',
  'Ayesha Siddiqui',
  'Muhammad Usman Khan',
  'Fatima Zahra',
  'Bilal Ahmed Qureshi',
  'Sanaullah Malik',
  'Hina Javed',
  'Kamran Akram',
];

const SAMPLE_STREETS: Record<ProviderCategory, string[]> = {
  electricity: ['Street 14, Sector F-10/2', 'Block C, Model Town', 'Phase 4, Bahria Town', 'Street 7, Gulberg III'],
  gas: ['House 28-B, DHA Phase 5', 'Plot 12, PECHS Block 6', 'Street 9, Satellite Town', 'Block K, Gulshan-e-Iqbal'],
  water: ['House 41, Johar Town G2', 'Block H, North Nazimabad', 'Street 3, Chaklala Scheme III'],
  internet: ['Suite 4, Blue Area Plaza', 'House 19, Sector G-11/3', 'Flat 302, Clifton Block 2'],
  cellular: ['Postpaid Registered Subscriber', 'Corporate & Personal Line', '4G Data & Voice Account'],
};

const MONTHS_SHORT = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function lookupDuplicateBill(provider: ProviderInfo, rawInput: string): DuplicateBill {
  const { valid, cleaned, error } = validateReferenceNumber(provider, rawInput);
  if (!valid) {
    throw new Error(error || 'Invalid reference number');
  }

  const seed = hashSeed(`${provider.id}:${cleaned}`);
  const consumerName = SAMPLE_NAMES[seed % SAMPLE_NAMES.length];
  const streets = SAMPLE_STREETS[provider.category];
  const address = `${streets[seed % streets.length]}, ${provider.region.split(',')[0]}`;

  const dueDay = 12 + (seed % 14);
  const dueDate = `2026-12-${String(dueDay).padStart(2, '0')}`;
  const issueDate = `2026-12-01`;
  const billingMonth = 'November 2026';

  let unitsVal = 0;
  let unitsLabel = 'Units Consumed';
  let unitsValueDisplay = '';
  let tariffOrPlan = '';
  let lineItems: BillLineItem[] = [];
  let baseTotal = 0;

  if (provider.category === 'electricity') {
    unitsVal = 160 + (seed % 380);
    unitsLabel = 'Units Consumed';
    unitsValueDisplay = `${unitsVal} kWh`;
    tariffOrPlan = unitsVal > 300 ? 'A-1b Domestic (Unprotected)' : 'A-1a Domestic General';

    const energyCharge = Math.round(unitsVal * (unitsVal > 300 ? 37.4 : 26.8));
    const fpa = Math.round(unitsVal * 2.15);
    const fcSurcharge = Math.round(unitsVal * 3.23);
    const electricityDuty = Math.round(energyCharge * 0.015);
    const tvFee = 35;
    const gst = Math.round((energyCharge + fpa + fcSurcharge) * 0.18);

    lineItems = [
      { label: 'Cost of Electricity (Base Tariff)', amount: energyCharge },
      { label: 'Fuel Price Adjustment (FPA)', amount: fpa },
      { label: 'FC Surcharge', amount: fcSurcharge },
      { label: 'Electricity Duty', amount: electricityDuty },
      { label: 'PTV Fee', amount: tvFee },
      { label: 'General Sales Tax (18% GST)', amount: gst },
    ];
    baseTotal = lineItems.reduce((acc, item) => acc + item.amount, 0);
  } else if (provider.category === 'gas') {
    const hm3 = Number((0.65 + (seed % 190) / 100).toFixed(2));
    unitsVal = Math.round(hm3 * 100);
    unitsLabel = 'Gas Volume';
    unitsValueDisplay = `${hm3} HM3`;
    tariffOrPlan = hm3 > 1.5 ? 'Domestic Non-Protected Slab' : 'Domestic Protected Slab';

    const gasCharges = Math.round(hm3 * 1950);
    const meterRent = 40;
    const fixedCharges = 400;
    const gst = Math.round((gasCharges + meterRent + fixedCharges) * 0.18);

    lineItems = [
      { label: 'Gas Consumption Charges', amount: gasCharges },
      { label: 'Fixed Monthly Charges', amount: fixedCharges },
      { label: 'Meter Rent', amount: meterRent },
      { label: 'General Sales Tax (18% GST)', amount: gst },
    ];
    baseTotal = lineItems.reduce((acc, item) => acc + item.amount, 0);
  } else if (provider.category === 'water') {
    unitsVal = 12 + (seed % 24);
    unitsLabel = 'Connection Size';
    tariffOrPlan = 'Residential 10 Marla / 1 Kanal';
    unitsValueDisplay = `${unitsVal},000 Gal`;

    const waterTariff = 950 + (seed % 6) * 180;
    const sewerageFee = Math.round(waterTariff * 0.35);
    const aquiferCharge = 250;

    lineItems = [
      { label: 'Monthly Water Supply Tariff', amount: waterTariff },
      { label: 'Sewerage & Drainage Charge', amount: sewerageFee },
      { label: 'Aquifer Conservation Fee', amount: aquiferCharge },
    ];
    baseTotal = lineItems.reduce((acc, item) => acc + item.amount, 0);
  } else if (provider.category === 'internet') {
    unitsVal = 50 + (seed % 4) * 25;
    unitsLabel = 'Fiber Speed';
    unitsValueDisplay = `${unitsVal} Mbps Unlimited`;
    tariffOrPlan = provider.id === 'ptcl' ? 'Flash Fiber Unlimited' : 'Nayatel Home Fiber';

    const packageFee = 3800 + (unitsVal - 50) * 45;
    const advanceTax = Math.round(packageFee * 0.15);
    const provincialTax = Math.round(packageFee * 0.195);

    lineItems = [
      { label: `${unitsVal} Mbps Monthly Subscription`, amount: packageFee },
      { label: 'Provincial Telecom Sales Tax (19.5%)', amount: provincialTax },
      { label: 'Withholding Income Tax (15%)', amount: advanceTax },
    ];
    baseTotal = lineItems.reduce((acc, item) => acc + item.amount, 0);
  } else {
    unitsVal = 35 + (seed % 65);
    unitsLabel = 'Data + Voice Used';
    unitsValueDisplay = `${unitsVal} GB · 1,240 Mins`;
    tariffOrPlan = `${provider.name} Postpaid Monthly`;

    const planRent = 1800 + (seed % 5) * 450;
    const extraUsage = (seed % 3) * 180;
    const fedTax = Math.round((planRent + extraUsage) * 0.195);
    const withholdingTax = Math.round((planRent + extraUsage) * 0.15);

    lineItems = [
      { label: 'Monthly Postpaid Bundle Rent', amount: planRent },
      { label: 'Add-on Roaming / Call Charges', amount: extraUsage },
      { label: 'Federal Excise Duty (FED 19.5%)', amount: fedTax },
      { label: 'Advance Income Tax (15%)', amount: withholdingTax },
    ];
    baseTotal = lineItems.reduce((acc, item) => acc + item.amount, 0);
  }

  const lateSurcharge = Math.max(85, Math.round(baseTotal * 0.08));
  const payableAfterDueDate = baseTotal + lateSurcharge;

  const history: MonthlyHistoryPoint[] = MONTHS_SHORT.map((month, idx) => {
    const wave = 0.82 + ((seed + idx * 17) % 38) / 100;
    return {
      month,
      units: Math.max(1, Math.round(unitsVal * wave)),
      amount: Math.max(300, Math.round(baseTotal * wave)),
    };
  });

  const statusCycle = seed % 5;
  const status: DuplicateBill['status'] =
    statusCycle === 0 ? 'paid' : statusCycle === 4 ? 'overdue' : 'unpaid';

  return {
    billId: `${provider.id}-${cleaned}`,
    providerId: provider.id,
    providerName: provider.name,
    providerFullName: provider.fullName,
    category: provider.category,
    referenceNumber: cleaned,
    consumerId: `PK-${String(seed).slice(0, 7)}`,
    consumerName,
    address,
    tariffOrPlan,
    billingMonth,
    issueDate,
    dueDate,
    unitsOrUsageLabel: unitsLabel,
    unitsOrUsageValue: unitsValueDisplay,
    meterOrNumber:
      provider.category === 'cellular'
        ? `${cleaned.slice(0, 4)}-${cleaned.slice(4)}`
        : `MTR-${String(seed).slice(0, 6)}`,
    payableWithinDueDate: baseTotal,
    lateSurcharge,
    payableAfterDueDate,
    status,
    lineItems,
    history,
  };
}

export function formatPKR(amount: number): string {
  return `Rs. ${Math.round(amount).toLocaleString('en-PK')}`;
}
