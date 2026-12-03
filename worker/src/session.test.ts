import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { sealSession, openSession, type SessionPayload } from './session';

const SECRET = 'test-secret-not-a-real-one';
const TTL_MS = 8 * 60 * 1000;

function payload(createdAt = Date.now()): SessionPayload {
  return {
    pitcId: 'lescobill',
    cookies: 'ASP.NET_SessionId=abc123; __RequestVerificationToken=xyz',
    viewState: '/wEPDwUKLTk2',
    viewStateGenerator: 'A1B2C3',
    eventValidation: '/wEdAAL',
    requestToken: 'tok-123',
    createdAt,
  };
}

describe('sealSession / openSession', () => {
  test('round-trip returns the sealed payload', async () => {
    const p = payload();
    const token = await sealSession(p, SECRET);
    const opened = await openSession(token, SECRET, TTL_MS);
    assert.deepEqual(opened, p);
  });

  test('tampered token returns null', async () => {
    const token = await sealSession(payload(), SECRET);
    const [iv, ct] = token.split('.');
    // Flip one character inside the ciphertext part.
    const tamperedCt = (ct[0] === 'A' ? 'B' : 'A') + ct.slice(1);
    assert.equal(await openSession(`${iv}.${tamperedCt}`, SECRET, TTL_MS), null);
    // And a token with a truncated IV part.
    assert.equal(await openSession(`x.${ct}`, SECRET, TTL_MS), null);
    // And garbage that is not a token at all.
    assert.equal(await openSession('not-a-token', SECRET, TTL_MS), null);
  });

  test('expired token returns null', async () => {
    const old = payload(Date.now() - TTL_MS - 1000);
    const token = await sealSession(old, SECRET);
    assert.equal(await openSession(token, SECRET, TTL_MS), null);
  });

  test('wrong secret returns null', async () => {
    const token = await sealSession(payload(), SECRET);
    assert.equal(await openSession(token, 'a-different-secret', TTL_MS), null);
  });
});
