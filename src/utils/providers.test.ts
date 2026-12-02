import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
  PROVIDERS,
  buildLiveCheckUrl,
  getProviderIdentity,
  validateReferenceNumber,
  lookupDuplicateBill,
  normalizeReferenceInput,
} from './providers';

function repoFile(relPath: string): string {
  return fileURLToPath(new URL(`../../${relPath}`, import.meta.url));
}

test('normalizeReferenceInput strips dashes and spaces', () => {
  assert.equal(normalizeReferenceInput('0414-1112-345678'), '04141112345678');
  assert.equal(normalizeReferenceInput(' 0300 1234567 '), '03001234567');
});

test('validateReferenceNumber validates 14-digit DISCO and 11-digit cellular rules', () => {
  const iesco = PROVIDERS.find((p) => p.id === 'iesco')!;
  assert.equal(validateReferenceNumber(iesco, '').valid, false);
  assert.equal(validateReferenceNumber(iesco, '12345').valid, false);
  assert.equal(validateReferenceNumber(iesco, '04141112345678').valid, true);

  const jazz = PROVIDERS.find((p) => p.id === 'jazz')!;
  assert.equal(validateReferenceNumber(jazz, '04001234567').valid, false);
  assert.equal(validateReferenceNumber(jazz, '03001234567').valid, true);
});

test('lookupDuplicateBill returns deterministic itemized bill for all sample providers', () => {
  for (const provider of PROVIDERS) {
    const bill = lookupDuplicateBill(provider, provider.sampleNumber);
    assert.equal(bill.providerId, provider.id);
    assert.equal(bill.referenceNumber, provider.sampleNumber);
    assert.ok(bill.payableWithinDueDate > 0);
    assert.ok(bill.payableAfterDueDate > bill.payableWithinDueDate);
    assert.equal(bill.history.length, 6);
    assert.ok(bill.lineItems.length >= 3);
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
  assert.ok(withLogo.length >= 21, `expected at least 21 providers with logos, got ${withLogo.length}`);
  for (const provider of withLogo) {
    const identity = getProviderIdentity(provider);
    assert.ok(
      existsSync(repoFile('public/' + identity.logoImage!.replace(/^\//, ''))),
      `${provider.id}: logo ${identity.logoImage} missing on disk`
    );
  }
  // Providers without a clean logo use the initials monogram by design:
  // AJK (emblem unusable), TESCO, PTCL, StormFiber, Suthra Punjab,
  // WASA Lahore, WASA Rawalpindi.
  const withoutLogo = PROVIDERS.filter((p) => !getProviderIdentity(p).logoImage).map((p) => p.id);
  assert.deepEqual(
    withoutLogo.sort(),
    ['ajk', 'ptcl', 'stormfiber', 'suthra-punjab', 'tesco', 'wasa-lahore', 'wasa-rwp'].sort()
  );
});

test('buildLiveCheckUrl builds the verified official-portal URL for every DISCO', () => {
  const expected: Record<string, string> = {
    iesco: 'https://bill.pitc.com.pk/iescobill/general?refno=04141112345678',
    lesco: 'https://bill.pitc.com.pk/lescobill/general?refno=12112145678901',
    mepco: 'https://bill.pitc.com.pk/mepcobill/general?refno=',
    fesco: 'https://bill.pitc.com.pk/fescobill/general?refno=',
    gepco: 'https://bill.pitc.com.pk/gepcobill/general?refno=',
    pesco: 'https://bill.pitc.com.pk/pescobill/general?refno=',
    hesco: 'https://bill.pitc.com.pk/hescobill/general?refno=',
    hazeco: 'https://bill.pitc.com.pk/hazecobill/general?refno=',
    sepco: 'https://bill.pitc.com.pk/sepcobill/general?refno=',
    qesco: 'https://bill.pitc.com.pk/qescobill/general?refno=',
    tesco: 'https://bill.pitc.com.pk/tescobill/general?refno=',
  };
  for (const [id, prefix] of Object.entries(expected)) {
    const provider = PROVIDERS.find((p) => p.id === id)!;
    const url = buildLiveCheckUrl(provider, provider.sampleNumber);
    assert.ok(url, `${id}: expected a live-check URL`);
    assert.ok(url!.startsWith(prefix), `${id}: ${url}`);
    // The sample reference number itself must be carried in the URL.
    assert.ok(url!.includes(provider.sampleNumber), `${id}: ref missing from URL`);
  }
});

test('buildLiveCheckUrl covers KE, gas, water and returns null where no direct check exists', () => {
  const ke = PROVIDERS.find((p) => p.id === 'ke')!;
  assert.equal(
    buildLiveCheckUrl(ke, ke.sampleNumber),
    `https://ke.com.pk/customer-services/duplicate-bill/?ref=${ke.sampleNumber}`
  );
  const sngpl = PROVIDERS.find((p) => p.id === 'sngpl')!;
  assert.ok(buildLiveCheckUrl(sngpl, sngpl.sampleNumber)!.includes(`consumer=${sngpl.sampleNumber}`));
  const ssgc = PROVIDERS.find((p) => p.id === 'ssgc')!;
  assert.ok(buildLiveCheckUrl(ssgc, ssgc.sampleNumber)!.startsWith('https://viewbill.ssgc.com.pk/web/?ref='));
  const kwsb = PROVIDERS.find((p) => p.id === 'kwsb')!;
  assert.ok(buildLiveCheckUrl(kwsb, kwsb.sampleNumber)!.includes(`consumerId=${kwsb.sampleNumber}`));
  const wasaLhr = PROVIDERS.find((p) => p.id === 'wasa-lahore')!;
  assert.ok(buildLiveCheckUrl(wasaLhr, wasaLhr.sampleNumber)!.includes(`acctnum=${wasaLhr.sampleNumber}`));
  const wasaRwp = PROVIDERS.find((p) => p.id === 'wasa-rwp')!;
  assert.ok(buildLiveCheckUrl(wasaRwp, wasaRwp.sampleNumber)!.endsWith(`/${wasaRwp.sampleNumber}`));
  const wasaFsd = PROVIDERS.find((p) => p.id === 'wasa-fsd')!;
  assert.ok(buildLiveCheckUrl(wasaFsd, wasaFsd.sampleNumber)!.endsWith(`/${wasaFsd.sampleNumber}`));

  for (const id of ['ajk', 'ptcl', 'nayatel', 'suthra-punjab', 'stormfiber', 'jazz', 'zong', 'telenor', 'ufone', 'scom']) {
    const provider = PROVIDERS.find((p) => p.id === id)!;
    assert.equal(buildLiveCheckUrl(provider, provider.sampleNumber), null, `${id}: expected null`);
  }
  // Invalid reference numbers never produce a URL.
  const iesco = PROVIDERS.find((p) => p.id === 'iesco')!;
  assert.equal(buildLiveCheckUrl(iesco, '12345'), null);
  assert.equal(buildLiveCheckUrl(iesco, ''), null);
});

test('Suthra Punjab is seeded as an other-category provider with a 20-digit PSID', () => {
  const sp = PROVIDERS.find((p) => p.id === 'suthra-punjab')!;
  assert.equal(sp.category, 'other');
  assert.deepEqual(sp.expectedDigits, [20]);
  assert.equal(validateReferenceNumber(sp, '12345678901234567890').valid, true);
  assert.equal(validateReferenceNumber(sp, '12345').valid, false);
});
