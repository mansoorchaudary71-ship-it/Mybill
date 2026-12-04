import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveMovedSlug, stripLegacyMybillPrefix } from './legacyPath';

test('stripLegacyMybillPrefix strips "/Mybill/" and "/mybill/" to "/"', () => {
  assert.equal(stripLegacyMybillPrefix('/Mybill/'), '/');
  assert.equal(stripLegacyMybillPrefix('/mybill/'), '/');
  assert.equal(stripLegacyMybillPrefix('/MYBILL/'), '/');
});

test('stripLegacyMybillPrefix maps a bare "/Mybill" or "/mybill" to "/"', () => {
  assert.equal(stripLegacyMybillPrefix('/Mybill'), '/');
  assert.equal(stripLegacyMybillPrefix('/mybill'), '/');
});

test('stripLegacyMybillPrefix keeps the subpath after the prefix', () => {
  assert.equal(stripLegacyMybillPrefix('/Mybill/lesco-bill/'), '/lesco-bill/');
  assert.equal(stripLegacyMybillPrefix('/mybill/iesco-bill/'), '/iesco-bill/');
  assert.equal(stripLegacyMybillPrefix('/MYBILL/tools/electricity-bill-calculator/'), '/tools/electricity-bill-calculator/');
});

test('stripLegacyMybillPrefix returns null for paths without the prefix', () => {
  assert.equal(stripLegacyMybillPrefix('/lesco-bill/'), null);
  assert.equal(stripLegacyMybillPrefix('/'), null);
  assert.equal(stripLegacyMybillPrefix('/guides/'), null);
});

test('stripLegacyMybillPrefix returns null for lookalike prefixes', () => {
  assert.equal(stripLegacyMybillPrefix('/MybillXYZ/'), null);
  assert.equal(stripLegacyMybillPrefix('/mybillpak/'), null);
  assert.equal(stripLegacyMybillPrefix('/mybill-pak/'), null);
});

test('resolveMovedSlug maps the four old id-derived slugs to their real pages', () => {
  // Dec 2026 404 bug: navigation built /<id>-bill/ from the registry id,
  // but these four ids differ from their slugs. Old bookmarks/links to
  // the wrong slugs must redirect instead of 404ing.
  assert.equal(resolveMovedSlug('/ke-bill/'), '/k-electric-bill/');
  assert.equal(resolveMovedSlug('/wasa-fsd-bill/'), '/wasa-faisalabad-bill/');
  assert.equal(resolveMovedSlug('/wasa-rwp-bill/'), '/wasa-rawalpindi-bill/');
  assert.equal(resolveMovedSlug('/kwsc-bill/'), '/kwsc-karachi-bill/');
  // The trailing slash is optional.
  assert.equal(resolveMovedSlug('/ke-bill'), '/k-electric-bill/');
  assert.equal(resolveMovedSlug('/kwsc-bill'), '/kwsc-karachi-bill/');
});

test('resolveMovedSlug returns null for real pages and other paths', () => {
  assert.equal(resolveMovedSlug('/k-electric-bill/'), null);
  assert.equal(resolveMovedSlug('/lesco-bill/'), null);
  assert.equal(resolveMovedSlug('/'), null);
  assert.equal(resolveMovedSlug('/guides/'), null);
});
