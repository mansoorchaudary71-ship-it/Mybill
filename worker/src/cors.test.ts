/**
 * CORS allowlist + per-IP rate-limit tests for worker/src/index.ts.
 *
 * These tests only exercise the gates (origin checks, preflight, rate
 * limit, /health) — no PITC calls are made: disallowed origins are
 * rejected before any upstream fetch, and the rate-limit test uses an
 * invalid payload that fails before the session logic.
 */
import test from "node:test";
import assert from "node:assert/strict";
import worker from "./index";

const ALLOWED = "https://mansoorchaudary71-ship-it.github.io";
const EVIL = "https://evil.example";
const ENV = { SESSION_SECRET: "test-secret-for-cors-tests-only" } as never;

function req(
  path: string,
  init: RequestInit & { ip?: string } = {},
): Request {
  const headers = new Headers(init.headers);
  if (init.ip) headers.set("CF-Connecting-IP", init.ip);
  return new Request(`https://mybill-bill-api.mybill-pk.workers.dev${path}`, {
    ...init,
    headers,
  });
}

test("OPTIONS from an allowed origin gets 200 + ACAO echo", async () => {
  const res = await worker.fetch(
    req("/challenge", { method: "OPTIONS", headers: { Origin: ALLOWED } }),
    ENV,
  );
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("Access-Control-Allow-Origin"), ALLOWED);
});

test("OPTIONS from a disallowed origin gets 403, no ACAO", async () => {
  const res = await worker.fetch(
    req("/challenge", { method: "OPTIONS", headers: { Origin: EVIL } }),
    ENV,
  );
  assert.equal(res.status, 403);
  assert.equal((await res.json() as { error: string }).error, "forbidden_origin");
  assert.equal(res.headers.get("Access-Control-Allow-Origin"), null);
});

test("OPTIONS with no Origin gets 200, no ACAO", async () => {
  const res = await worker.fetch(req("/challenge", { method: "OPTIONS" }), ENV);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("Access-Control-Allow-Origin"), null);
});

test("POST /bill/check from a disallowed origin gets 403", async () => {
  const res = await worker.fetch(
    req("/bill/check", {
      method: "POST",
      headers: { Origin: EVIL, "Content-Type": "application/json" },
      body: "{}",
    }),
    ENV,
  );
  assert.equal(res.status, 403);
  assert.equal((await res.json() as { error: string }).error, "forbidden_origin");
});

test("POST /bill/check from an allowed origin passes the gate (400, not 403)", async () => {
  const res = await worker.fetch(
    req("/bill/check", {
      method: "POST",
      headers: { Origin: ALLOWED, "Content-Type": "application/json" },
      body: "{}",
      ip: "203.0.113.1",
    }),
    ENV,
  );
  assert.equal(res.status, 400);
  assert.equal(res.headers.get("Access-Control-Allow-Origin"), ALLOWED);
});

test("GET /health stays open and echoes an allowed origin", async () => {
  const res = await worker.fetch(
    req("/health", { headers: { Origin: ALLOWED } }),
    ENV,
  );
  assert.equal(res.status, 200);
  assert.equal((await res.json() as { ok: boolean }).ok, true);
  assert.equal(res.headers.get("Access-Control-Allow-Origin"), ALLOWED);
});

test("rate limit: 121st POST from one IP gets 429", async () => {
  const ip = "203.0.113.99";
  let lastStatus = 0;
  for (let i = 0; i < 121; i++) {
    const res = await worker.fetch(
      req("/bill/check", {
        method: "POST",
        headers: { Origin: ALLOWED, "Content-Type": "application/json" },
        body: "{}",
        ip,
      }),
      ENV,
    );
    lastStatus = res.status;
    // Drain the body so the response is fully consumed.
    await res.text();
    if (i < 120) assert.notEqual(res.status, 429, `request ${i + 1} was 429`);
  }
  assert.equal(lastStatus, 429);
});

test("POST /redirect-log from an allowed origin returns 204, empty body", async () => {
  const res = await worker.fetch(
    req("/redirect-log", {
      method: "POST",
      headers: { Origin: ALLOWED, "Content-Type": "application/json" },
      body: JSON.stringify({ providerId: "sngpl", at: Date.now() }),
    }),
    ENV,
  );
  assert.equal(res.status, 204);
  assert.equal(await res.text(), "");
  assert.equal(res.headers.get("Access-Control-Allow-Origin"), ALLOWED);
});

test("POST /redirect-log from a disallowed origin gets 403", async () => {
  const res = await worker.fetch(
    req("/redirect-log", {
      method: "POST",
      headers: { Origin: EVIL, "Content-Type": "application/json" },
      body: JSON.stringify({ providerId: "sngpl", at: Date.now() }),
    }),
    ENV,
  );
  assert.equal(res.status, 403);
  assert.equal((await res.json() as { error: string }).error, "forbidden_origin");
});

test("POST /redirect-log with a malformed body is still 204 (best-effort signal)", async () => {
  for (const body of ["{}", JSON.stringify({ providerId: 123 }), "not json"]) {
    const res = await worker.fetch(
      req("/redirect-log", {
        method: "POST",
        headers: { Origin: ALLOWED, "Content-Type": "application/json" },
        body,
      }),
      ENV,
    );
    assert.equal(res.status, 204, `body ${body} should still be 204`);
    await res.text();
  }
});

test("POST /redirect-log with no Origin (curl) returns 204", async () => {
  const res = await worker.fetch(
    req("/redirect-log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ providerId: "jazz", at: Date.now() }),
    }),
    ENV,
  );
  assert.equal(res.status, 204);
});
