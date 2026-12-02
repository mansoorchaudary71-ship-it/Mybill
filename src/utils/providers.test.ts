import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
  PROVIDERS,
  PITC_DISCO_IDS,
  getProviderIdentity,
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
