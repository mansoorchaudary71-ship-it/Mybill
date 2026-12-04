import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CHUNK_RELOAD_KEY,
  CHUNK_RELOAD_WINDOW_MS,
  tryChunkReload,
} from './chunkReload';

function fakeStorage(initial: Record<string, string> = {}) {
  const store = { ...initial };
  return {
    store,
    getItem: (k: string) => store[k] ?? null,
    setItem: (k: string, v: string) => {
      store[k] = v;
    },
  };
}

test('tryChunkReload reloads once and records the timestamp', () => {
  const storage = fakeStorage();
  let reloads = 0;
  const ok = tryChunkReload({
    storage,
    reload: () => {
      reloads += 1;
    },
    now: () => 1_000_000,
  });
  assert.equal(ok, true);
  assert.equal(reloads, 1);
  assert.equal(storage.store[CHUNK_RELOAD_KEY], '1000000');
});

test('tryChunkReload does not reload twice inside the guard window', () => {
  const storage = fakeStorage({ [CHUNK_RELOAD_KEY]: '1000000' });
  let reloads = 0;
  const ok = tryChunkReload({
    storage,
    reload: () => {
      reloads += 1;
    },
    now: () => 1_000_000 + CHUNK_RELOAD_WINDOW_MS - 1,
  });
  assert.equal(ok, false);
  assert.equal(reloads, 0);
});

test('tryChunkReload reloads again once the guard window has passed', () => {
  const storage = fakeStorage({ [CHUNK_RELOAD_KEY]: '1000000' });
  let reloads = 0;
  const ok = tryChunkReload({
    storage,
    reload: () => {
      reloads += 1;
    },
    now: () => 1_000_000 + CHUNK_RELOAD_WINDOW_MS,
  });
  assert.equal(ok, true);
  assert.equal(reloads, 1);
});

test('tryChunkReload does nothing while suppressed', () => {
  const storage = fakeStorage();
  let reloads = 0;
  const ok = tryChunkReload({
    storage,
    reload: () => {
      reloads += 1;
    },
    now: () => 1_000_000,
    suppressed: true,
  });
  assert.equal(ok, false);
  assert.equal(reloads, 0);
  assert.equal(storage.store[CHUNK_RELOAD_KEY], undefined);
});

test('tryChunkReload never throws when storage is unavailable', () => {
  const throwing = {
    getItem: () => {
      throw new Error('denied');
    },
    setItem: () => {
      throw new Error('denied');
    },
  };
  let reloads = 0;
  const ok = tryChunkReload({
    storage: throwing,
    reload: () => {
      reloads += 1;
    },
    now: () => 1_000_000,
  });
  assert.equal(ok, false);
  assert.equal(reloads, 0);
});
