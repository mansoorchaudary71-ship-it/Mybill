import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
  PROVIDERS,
  PITC_DISCO_IDS,
  companySpotlightGradient,
  getProviderIdentity,
  hexToRgb,
  spotlightGradientStops,
  validateReferenceNumber,
  normalizeReferenceInput,
} from './providers';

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

test('the site is electricity-only: exactly the 11 PITC DISCOs, nothing else', () => {
  assert.equal(PROVIDERS.length, 11);
  assert.deepEqual(
    PROVIDERS.map((p) => p.id).sort(),
    [...PITC_DISCO_IDS].sort(),
  );
  for (const provider of PROVIDERS) {
    assert.equal(provider.category, 'electricity', `${provider.id}: must be electricity`);
    assert.deepEqual(provider.expectedDigits, [14], `${provider.id}: must be 14 digits`);
  }
  // Removed companies must not come back (KE, AJK, gas, water, internet,
  // cellular, Suthra Punjab).
  for (const id of [
    'ke', 'ajk', 'sngpl', 'ssgc', 'wasa-lahore', 'wasa-rwp', 'wasa-fsd',
    'kwsb', 'ptcl', 'nayatel', 'stormfiber', 'jazz', 'zong', 'telenor',
    'ufone', 'scom', 'suthra-punjab',
  ]) {
    assert.equal(
      PROVIDERS.find((p) => p.id === id),
      undefined,
      `${id}: must not be on the site`,
    );
  }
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
  assert.ok(withLogo.length >= 10, `expected at least 10 providers with logos, got ${withLogo.length}`);
  for (const provider of withLogo) {
    const identity = getProviderIdentity(provider);
    assert.ok(
      existsSync(repoFile('public/' + identity.logoImage!.replace(/^\//, ''))),
      `${provider.id}: logo ${identity.logoImage} missing on disk`
    );
  }
  // Providers without a clean logo use the initials monogram by design:
  // TESCO only (its emblem is unusable).
  const withoutLogo = PROVIDERS.filter((p) => !getProviderIdentity(p).logoImage).map((p) => p.id);
  assert.deepEqual(withoutLogo.sort(), ['tesco']);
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
