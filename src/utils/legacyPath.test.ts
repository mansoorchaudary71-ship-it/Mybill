import test from 'node:test';
import assert from 'node:assert/strict';
import { stripLegacyMybillPrefix } from './legacyPath';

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
