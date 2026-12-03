# MyBill bill API — Cloudflare Worker

Small backend for the real-bill checker. The site is static (GitHub Pages)
and cannot fetch PITC's bill pages itself: PITC needs a captcha-solved
ASP.NET session, and browsers cannot call PITC cross-origin. This Worker
carries the official PITC form to the visitor and the visitor's answers
back to PITC — nothing else.

## What it does

| Endpoint | Request | Response |
|---|---|---|
| `POST /challenge` | `{ company }` (company = `iesco`, `lesco`, … — the 11 PITC DISCOs; no ref yet) | `{ ok: true, session, captchaImage, expiresAt }` — `session` is a sealed token (AES-GCM, 8-minute TTL) carrying the PITC form tokens + cookies; `captchaImage` is a base64 PNG data URL of PITC's own captcha; `expiresAt` is the session expiry in epoch ms. Errors: `invalid_company`, `upstream_form` (portal unreachable), `upstream_parse` (portal answered but its form was unusable), `upstream_captcha` (captcha image failed), `upstream` (SESSION_SECRET not set on the Worker). |
| `POST /bill` | `{ company, ref? }` — alias of `/challenge`, kept so the old client keeps working during deploy (the ref, if sent, is ignored) | Same as `/challenge`, plus `sessionId` — the same sealed token under the old field name. |
| `POST /bill/check` | `{ session, ref, captcha }` (ref = 14 digits, validated here; captcha = 6 characters the visitor read from the image; `sessionId` is still accepted as the old field name for `session`) | `{ ok: true, bill, fullBillHtml }` — `bill` is the parsed bill (see `src/utils/parseBill.ts`), `fullBillHtml` is PITC's bill page, sanitised (with a `<base>` back to the official portal so its stylesheets load). Errors: `captcha` (wrong code — start again), `invalid_ref`, `expired` (session older than 8 min, tampered, or for a different secret), `upstream_post` (bill POST unreachable), `upstream_parse` (portal answered with an unusable page). |
| `GET /health` | — | `{ ok: true, service: "mybill-bill-api" }` |

## What it never does

- Never solves or bypasses PITC's captcha (no OCR, no solving service).
  The visitor reads PITC's own captcha and types it in; the captcha still
  stands, it is just presented on our site.
- Never calls billhelp.pk or any third-party checker. The only upstream is
  `https://bill.pitc.com.pk` (the official portal).
- Never stores a bill, a reference number or a captcha answer. Sessions
  are stateless AES-GCM sealed tokens (see `worker/src/session.ts`, 8-minute
  TTL) carried by the visitor; the Worker stores nothing, and a replayed
  token simply fails at PITC because the captcha/form tokens are spent
  server-side there.

## Deploy (100% free — no card, no paid plan)

Cloudflare Workers Free: $0, 100,000 requests/day, no card needed.
Over-limit requests fail until the next UTC midnight reset — they are
never billed. Do **not** upgrade to the $5/mo Paid plan for this; the free
tier is the design.

```bash
# 1. From the repo root (one time): log in to Cloudflare (free account).
npx wrangler login

# 2. Set the session secret FIRST (one time; any long random string).
#    The Worker returns `upstream` on /challenge and /bill/check without it.
npx wrangler secret put SESSION_SECRET --config worker/wrangler.toml

# 3. Deploy the Worker from the repo root.
npx wrangler deploy --config worker/wrangler.toml

# 4. Copy the workers.dev URL wrangler prints, e.g.
#    https://mybill-bill-api.<your-subdomain>.workers.dev
#    and paste it as WORKER_URL in src/config/billApi.ts (one line).
#    Then push the site to GitHub as usual.
```

Check it is live:

```bash
curl https://mybill-bill-api.<your-subdomain>.workers.dev/health
# {"ok":true,"service":"mybill-bill-api"}
```

## CORS + rate limit

- **Allowed origins only.** The API answers browsers only from the live
  site origin (`https://mansoorchaudary71-ship-it.github.io`) and localhost
  (`http://localhost:3000`, `http://localhost:5173` for dev), via the
  `ALLOWED_ORIGINS` variable in `worker/wrangler.toml` (comma-separated;
  change it if the site moves to its own domain). Requests from any other
  `Origin` get `403 { ok: false, error: "forbidden_origin" }` on the POST
  endpoints, and preflight (`OPTIONS`) is refused the same way. Requests
  with no `Origin` header (curl, health checks) are allowed. The
  `Access-Control-Allow-Origin` header is set only for allowed origins —
  never `*`.
- **Per-IP soft limit.** 120 POST requests per IP per 10 minutes across
  `/challenge`, `/bill` and `/bill/check`, then `429 { ok: false, error:
  "rate_limited" }`. A real visitor makes ~2 requests per bill check, so
  the limit only bites a hammering client. It is best-effort and
  in-memory: Cloudflare isolates rotate, so the count is per-isolate and
  resets when the isolate does. The free plan has no built-in rate
  limiting; a stricter rule would need a paid WAF rule, which this
  project does not use.

## Known limits

- **Sessions are stateless, so the old per-isolate limit NO LONGER
  APPLIES.** The PITC form tokens + cookies travel inside the sealed
  `session` token, so a `/bill/check` landing on a different Cloudflare
  isolate than its `/challenge` start still works. No KV or Durable Object
  follow-up is needed for sessions.
- **Phase 1 covers the 11 PITC DISCOs only** (IESCO, LESCO, MEPCO, FESCO,
  GEPCO, PESCO, HESCO, HAZECO, SEPCO, QESCO, TESCO — the same ASP.NET
  form). KE, SNGPL, SSGC and the WASA companies keep the official-portal
  link in the site; their own forms differ and need a separate probe each.
- **PITC can change its form.** If PITC renames its fields or its captcha
  handler, `/challenge` starts returning `upstream_parse` and the site shows
  "the official portal did not respond". The fix is to re-read the form
  page and update `worker/src/pitc.ts` (`parsePitcForm`).
- **PITC flaps.** The portal goes quiet for minutes at a time (verified
  2026-12-02: unreachable from two separate networks while `/health`
  stayed fine). Every PITC fetch is hedged or retried briefly inside one
  wall-clock budget per lookup (form GET hedged at 2.5 s, 7 s per attempt;
  captcha one attempt at 5 s + one retry after 250 ms; POST 12 s, retried
  once only if the first attempt threw; `/challenge` budget 12 s,
  `/bill/check` budget 20 s) and reports the failing stage
  (`upstream_form`, `upstream_captcha`, `upstream_post`,
  `upstream_parse`). No retry can fetch a bill while PITC itself is down.

## Local check (no deploy needed)

```bash
# Type-check the Worker together with the site:
npx tsc --noEmit
# Parser tests (the Worker reuses src/utils/parseBill.ts):
npx tsx --test src/utils/parseBill.test.ts
# Sealed-session tests (round-trip, tampered, expired, wrong secret):
npx tsx --test worker/src/session.test.ts
```
