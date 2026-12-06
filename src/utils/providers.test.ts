import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
  PROVIDERS,
  FETCH_PROVIDERS,
  HANDOFF_PROVIDERS,
  PITC_DISCO_IDS,
  companySpotlightGradient,
  getProviderIdentity,
  hexToRgb,
  spotlightGradientStops,
  validateProviderId,
  validateReferenceNumber,
  normalizeReferenceInput,
} from './providers';
import { routes as discoRoutes } from '../data/routes/disco';
import { routes as infoRoutes } from '../data/routes/info';

function repoFile(relPath: string): string {
  return fileURLToPath(new URL(`../../${relPath}`, import.meta.url));
}

test('normalizeReferenceInput strips dashes and spaces', () => {
  assert.equal(normalizeReferenceInput('0414-1112-345678'), '04141112345678');
  assert.equal(normalizeReferenceInput(' 0300 1234567 '), '03001234567');
});

test('validateReferenceNumber validates 14-digit DISCO reference numbers', () => {
  const iesco = PROVIDERS.find((p) => p.id === 'iesco')!;
  assert.equal(validateReferenceNumber(iesco, '').valid, false);
  assert.equal(validateReferenceNumber(iesco, '12345').valid, false);
  assert.equal(validateReferenceNumber(iesco, '04141112345678').valid, true);

  const lesco = PROVIDERS.find((p) => p.id === 'lesco')!;
  assert.equal(validateReferenceNumber(lesco, '12112145678901').valid, true);
  assert.equal(validateReferenceNumber(lesco, '1211214567890').valid, false);
});

test('fetch mode is exactly the 11 PITC DISCOs — the only live in-site lookup', () => {
  assert.equal(FETCH_PROVIDERS.length, 11);
  assert.deepEqual(
    FETCH_PROVIDERS.map((p) => p.id).sort(),
    [...PITC_DISCO_IDS].sort(),
  );
  for (const provider of FETCH_PROVIDERS) {
    assert.equal(provider.category, 'electricity', `${provider.id}: must be electricity`);
    assert.equal(provider.mode, 'fetch', `${provider.id}: must be fetch`);
    assert.deepEqual(provider.expectedDigits, [14], `${provider.id}: must be 14 digits`);
    assert.equal(provider.route, `/${provider.id}-bill/`, `${provider.id}: route must match id`);
  }
});

test('the registry also carries the 24 handoff providers (verified portal, no fake lookup)', () => {
  assert.equal(PROVIDERS.length, 35);
  assert.equal(HANDOFF_PROVIDERS.length, 24);
  const handoffIds = HANDOFF_PROVIDERS.map((p) => p.id).sort();
  assert.deepEqual(handoffIds, [
    'islamabad-echallan', 'jazz', 'ke', 'kwsc', 'nayatel', 'ptcl',
    'punjab-echallan', 'punjab-vehicle', 'sindh-vehicle', 'sngpl', 'ssgc',
    'stormfiber', 'suthra-punjab', 'telenor', 'transworld', 'ufone',
    'wasa-fsd', 'wasa-gujranwala', 'wasa-lahore', 'wasa-multan',
    'wasa-rwp', 'wi-tribe', 'worldcall', 'zong',
  ]);
  for (const provider of HANDOFF_PROVIDERS) {
    assert.equal(provider.mode, 'handoff', `${provider.id}: must be handoff`);
    // The route is the real page path — it is NOT always /<id>-bill/:
    // ke → /k-electric-bill/, wasa-fsd → /wasa-faisalabad-bill/,
    // wasa-rwp → /wasa-rawalpindi-bill/, kwsc → /kwsc-karachi-bill/.
    // Vehicle/challan pages do not end in -bill/ at all
    // (/punjab-e-challan/, /punjab-vehicle-verification/).
    // The cross-check test below pins every route to a registered page.
    assert.ok(
      provider.route.startsWith('/') && provider.route.endsWith('/'),
      `${provider.id}: route must be a /.../ page path`,
    );
    if (provider.category !== 'vehicle' && provider.category !== 'challan') {
      assert.ok(
        provider.route.endsWith('-bill/'),
        `${provider.id}: route must be a /...-bill/ page path`,
      );
    }
    // Every handoff provider has a verified portal URL — except Wi-Tribe,
    // whose customer portal no longer resolves (licence revoked 2021):
    // a missing link is honest, a guessed one is not.
    if (provider.id === 'wi-tribe') {
      assert.equal(provider.portalUrl, null, 'wi-tribe: no verified portal');
    } else {
      assert.ok(
        provider.portalUrl?.startsWith('https://'),
        `${provider.id}: must have a verified https portal URL`,
      );
    }
    // No handoff provider may be mistaken for a DISCO.
    assert.ok(!PITC_DISCO_IDS.includes(provider.id as never), `${provider.id}: not a DISCO`);
  }
  // Companies that genuinely are not on the site must not come back.
  for (const id of ['ajk', 'kwsb', 'scom']) {
    assert.equal(
      PROVIDERS.find((p) => p.id === id),
      undefined,
      `${id}: must not be on the site`,
    );
  }
});

test('every provider route resolves to a registered page — no card may 404', () => {
  // The Dec 2026 404 bug: navigation built /<id>-bill/ from the registry
  // id, but ke/wasa-fsd/wasa-rwp/kwsc have different slugs, so tapping
  // their cards went to /ke-bill/ etc. — all 404. The registry `route`
  // is now the single source of truth; pin it to the route tables.
  const registered = new Set([
    ...discoRoutes.map((r) => r.path),
    ...infoRoutes.map((r) => r.path),
  ]);
  for (const provider of PROVIDERS) {
    assert.ok(
      registered.has(provider.route),
      `${provider.id}: route ${provider.route} is not a registered page`,
    );
  }
  // The four mismatched ids, pinned explicitly.
  const byId = (id: string) => PROVIDERS.find((p) => p.id === id)!;
  assert.equal(byId('ke').route, '/k-electric-bill/');
  assert.equal(byId('wasa-fsd').route, '/wasa-faisalabad-bill/');
  assert.equal(byId('wasa-rwp').route, '/wasa-rawalpindi-bill/');
  assert.equal(byId('kwsc').route, '/kwsc-karachi-bill/');
  // And the old id-derived slugs must NOT be registered pages.
  for (const slug of ['/ke-bill/', '/wasa-fsd-bill/', '/wasa-rwp-bill/', '/kwsc-bill/']) {
    assert.ok(!registered.has(slug), `${slug} must not be a registered page`);
  }
});

test('validateProviderId handles every verified ID format', () => {
  const byId = (id: string) => PROVIDERS.find((p) => p.id === id)!;
  // Fixed-length digits: KE 13, SNGPL 11, SSGC 10, WASA Lahore 8, Suthra 20.
  assert.equal(validateProviderId(byId('ke'), '0400123456789').valid, true);
  assert.equal(validateProviderId(byId('ke'), '040012345678').valid, false);
  assert.equal(validateProviderId(byId('sngpl'), '12345678901').valid, true);
  assert.equal(validateProviderId(byId('sngpl'), '1234567890').valid, false);
  assert.equal(validateProviderId(byId('ssgc'), '1234567890').valid, true);
  assert.equal(validateProviderId(byId('wasa-lahore'), '12345678').valid, true);
  assert.equal(validateProviderId(byId('suthra-punjab'), '12345678901234567890').valid, true);
  assert.equal(validateProviderId(byId('suthra-punjab'), '1234567890123456789').valid, false);
  // WASA Rawalpindi C-Code: one letter + digits, up to 10 chars.
  assert.equal(validateProviderId(byId('wasa-rwp'), 'A123456789').valid, true);
  assert.equal(validateProviderId(byId('wasa-rwp'), 'a123456789').cleaned, 'A123456789');
  assert.equal(validateProviderId(byId('wasa-rwp'), '1234567890').valid, false);
  assert.equal(validateProviderId(byId('wasa-rwp'), 'AB12345678').valid, false);
  // WASA Multan: 3 digits + slash + 6 digits (slash optional on input).
  const multan = validateProviderId(byId('wasa-multan'), '001000006');
  assert.equal(multan.valid, true);
  assert.equal(multan.cleaned, '001/000006');
  assert.equal(validateProviderId(byId('wasa-multan'), '001/000006').valid, true);
  assert.equal(validateProviderId(byId('wasa-multan'), '001/00006').valid, false);
  // KWSC: 12 chars starting with a letter.
  assert.equal(validateProviderId(byId('kwsc'), 'H0020635000A').valid, true);
  assert.equal(validateProviderId(byId('kwsc'), '10020635000A').valid, false);
  assert.equal(validateProviderId(byId('kwsc'), 'H0020635000').valid, false);
  // Cellular + StormFiber: 11-digit mobile starting with 03.
  assert.equal(validateProviderId(byId('jazz'), '03001234567').valid, true);
  assert.equal(validateProviderId(byId('jazz'), '0300123456').valid, false);
  assert.equal(validateProviderId(byId('jazz'), '02001234567').valid, false);
  assert.equal(validateProviderId(byId('stormfiber'), '03001234567').valid, true);
  // PTCL: 10-digit Account ID + 7–8 digit phone.
  const ptcl = validateProviderId(byId('ptcl'), '1234567890', '1234567');
  assert.equal(ptcl.valid, true);
  assert.equal(ptcl.cleanedSecondary, '1234567');
  assert.equal(validateProviderId(byId('ptcl'), '1234567890').valid, false);
  assert.equal(validateProviderId(byId('ptcl'), '123456789').valid, false);
  // Nayatel: freetext User ID + NTL number.
  assert.equal(validateProviderId(byId('nayatel'), 'NTL-12345', 'NTL-67890').valid, true);
  assert.equal(validateProviderId(byId('nayatel'), '').valid, false);
  // Freetext IDs: non-empty only, never a guessed format.
  assert.equal(validateProviderId(byId('transworld'), 'CUST-001').valid, true);
  assert.equal(validateProviderId(byId('worldcall'), '   ').valid, false);
  // Vehicle/challan (Dec 2026): plates are 2–4 letters then 2–8 digits.
  // Punjab e-challan: plate + CNIC or chassis (secondary required).
  assert.equal(validateProviderId(byId('punjab-echallan'), 'LEA-1234', '3520112345678').valid, true);
  assert.equal(validateProviderId(byId('punjab-echallan'), 'abc1234', 'ABC12345678901234').valid, true);
  assert.equal(validateProviderId(byId('punjab-echallan'), 'lea-1234', '3520112345678').cleaned, 'LEA1234');
  assert.equal(validateProviderId(byId('punjab-echallan'), 'LEA-1234').valid, false);
  assert.equal(validateProviderId(byId('punjab-echallan'), 'LEA-123456789').valid, false);
  assert.equal(validateProviderId(byId('punjab-echallan'), 'LEA-1234', '123').valid, false);
  // Islamabad e-challan: plate OR 13-digit CNIC, single field.
  assert.equal(validateProviderId(byId('islamabad-echallan'), 'ABC-1234').valid, true);
  assert.equal(validateProviderId(byId('islamabad-echallan'), '3520112345678').valid, true);
  assert.equal(validateProviderId(byId('islamabad-echallan'), 'ABC').valid, false);
  // MTMIS: plate + registration date (required, must be a real past date).
  const mtmis = validateProviderId(byId('punjab-vehicle'), 'LXZ-07-1111', '2020-05-14');
  assert.equal(mtmis.valid, true);
  assert.equal(mtmis.cleanedSecondary, '2020-05-14');
  assert.equal(validateProviderId(byId('punjab-vehicle'), 'LXZ-07-1111').valid, false);
  assert.equal(validateProviderId(byId('punjab-vehicle'), 'LXZ-07-1111', '2099-01-01').valid, false);
  assert.equal(validateProviderId(byId('punjab-vehicle'), 'LXZ-07-1111', 'not-a-date').valid, false);
  assert.equal(validateProviderId(byId('punjab-vehicle'), 'LXZ-07-1111', '2020-02-30').valid, false);
  // Sindh: plate only.
  assert.equal(validateProviderId(byId('sindh-vehicle'), 'KHI-1234').valid, true);
  assert.equal(validateProviderId(byId('sindh-vehicle'), '123').valid, false);
});

test('no demo-bill generation exists in providers (real bills only)', () => {
  // The demo path was removed Dec 2026: there is no deterministic bill
  // generator and no sample reference number on any provider record.
  const moduleText = readFileSync(
    fileURLToPath(new URL('./providers.ts', import.meta.url)),
    'utf-8',
  );
  assert.ok(!moduleText.includes('lookupDuplicateBill'), 'demo generator must be gone');
  assert.ok(!moduleText.includes('sampleNumber'), 'sample refs must be gone');
  assert.ok(!moduleText.includes('sampleLabel'), 'sample labels must be gone');
  for (const provider of PROVIDERS) {
    assert.ok(
      !('sampleNumber' in provider) && !('sampleLabel' in provider),
      `${provider.id}: must not carry a sample ref`,
    );
  }
});

test('every provider has a seeded visual identity with a valid brand color', () => {
  for (const provider of PROVIDERS) {
    const identity = getProviderIdentity(provider);
    assert.match(identity.brandColor, /^#[0-9A-Fa-f]{6}$/, `${provider.id}: bad brandColor`);
  }
});

test('every provider carries a scope label and any referenced logo file exists', () => {
  for (const provider of PROVIDERS) {
    const identity = getProviderIdentity(provider);
    assert.ok(identity.scopeLabel, `${provider.id}: missing scopeLabel`);
    if (identity.logoImage) {
      assert.ok(
        existsSync(repoFile('public/' + identity.logoImage.replace(/^\//, ''))),
        `${provider.id}: logo missing on disk`
      );
    }
  }
});

test('every provider that declares a logoImage has the file on disk', () => {
  const withLogo = PROVIDERS.filter((p) => getProviderIdentity(p).logoImage);
  assert.strictEqual(
    withLogo.length,
    PROVIDERS.length,
    `expected all ${PROVIDERS.length} providers to have logos, got ${withLogo.length}`,
  );
  for (const provider of withLogo) {
    const identity = getProviderIdentity(provider);
    assert.ok(
      existsSync(repoFile('public/' + identity.logoImage!.replace(/^\//, ''))),
      `${provider.id}: logo ${identity.logoImage} missing on disk`
    );
  }
  // Every provider now has a real logo seeded (Dec 2026 logo sweep):
  // 7 true-vector SVGs (pushable) + raster logos (PNG/WebP) that live in
  // public/logos/ on disk and are uploaded via the GitHub web UI. The
  // initials monogram stays only as a runtime fallback when an image
  // fails to load — no provider relies on it by design any more,
  // except the 4 vehicle/challan pages (Dec 2026), whose government
  // marks are not reproduced: their logos are brand-color monogram
  // SVGs by design, not fakes of the official marks.
  const withoutLogo = PROVIDERS.filter((p) => !getProviderIdentity(p).logoImage).map((p) => p.id);
  assert.deepEqual(withoutLogo.sort(), []);
});

test('no provider carries a portal live-check URL (no portal fallback left)', () => {
  const moduleText = readFileSync(
    fileURLToPath(new URL('./providers.ts', import.meta.url)),
    'utf-8',
  );
  assert.ok(!moduleText.includes('liveCheckUrl'), 'liveCheckUrl field must be gone');
  assert.ok(!moduleText.includes('buildLiveCheckUrl'), 'buildLiveCheckUrl must be gone');
  for (const provider of PROVIDERS) {
    assert.ok(!('liveCheckUrl' in provider), `${provider.id}: must not carry liveCheckUrl`);
  }
});

/** WCAG relative luminance of a 6-digit hex color. */
function relativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const f = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

/** Hue in degrees (0–360) of a 6-digit hex color. */
function hueDegrees(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  if (max === min) return 0;
  const d = max - min;
  let h = max === rn ? (gn - bn) / d : max === gn ? (bn - rn) / d + 2 : (rn - gn) / d + 4;
  h *= 60;
  return h < 0 ? h + 360 : h;
}

/** HSL lightness (0–100) of a 6-digit hex color. */
function hslLightness(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const max = Math.max(r, g, b) / 255;
  const min = Math.min(r, g, b) / 255;
  return ((max + min) / 2) * 100;
}

test('company spotlight gradient: diagonal studio sweep, subtle tonal shift, no dark edge', () => {
  for (const provider of PROVIDERS) {
    const brand = getProviderIdentity(provider).brandColor;
    const stops = spotlightGradientStops(brand);
    const gradient = companySpotlightGradient(brand);
    assert.match(
      gradient,
      /^linear-gradient\(135deg, #[0-9A-F]{6} 0%, #[0-9A-F]{6} 55%, #[0-9A-F]{6} 100%\)$/,
      `${provider.id}: gradient shape`,
    );
    // Luminance still falls top-left -> mid -> bottom-right, but gently (soft sweep).
    const l = relativeLuminance(stops.light);
    const m = relativeLuminance(stops.mid);
    const e = relativeLuminance(stops.edge);
    assert.ok(l > m && m > e, `${provider.id}: luminance must fall light > mid > edge`);
    assert.ok(l > 0.93, `${provider.id}: top-left light must be airy near-white`);
    // Edge stays a light pastel, never dark. The brief's own example edge
    // tones measure ~0.75–0.79, so the bar is 0.75: a 0.80 bar would force
    // the edge paler than the brief's examples for saturated brands.
    assert.ok(e > 0.75, `${provider.id}: edge must stay light, never dark`);
    // Tonal shift from top-left light to bottom-right edge is a whisper: 5–10 HSL-lightness points.
    const shift = hslLightness(stops.light) - hslLightness(stops.edge);
    assert.ok(
      shift >= 5 && shift <= 10,
      `${provider.id}: tonal shift must be 5–10 points, got ${shift.toFixed(1)}`,
    );
    // Mid is exactly the old flat fill (brand at ~8% over white).
    const brandRgb = hexToRgb(brand);
    const expectedMid =
      '#' +
      [brandRgb.r, brandRgb.g, brandRgb.b]
        .map((v) =>
          Math.round(255 + (v - 255) * 0.08)
            .toString(16)
            .padStart(2, '0')
            .toUpperCase(),
        )
        .join('');
    assert.equal(stops.mid, expectedMid, `${provider.id}: mid must equal the existing pastel`);
    // Edge keeps the brand hue (within 15 degrees).
    const hueDiff = Math.abs(hueDegrees(stops.edge) - hueDegrees(brand));
    assert.ok(
      Math.min(hueDiff, 360 - hueDiff) < 15,
      `${provider.id}: edge must keep the brand hue`,
    );
  }
});
