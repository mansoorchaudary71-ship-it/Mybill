# MyBill bill API — Cloudflare Worker

Small backend for the real-bill checker. The site is static (GitHub Pages)
and cannot fetch PITC's bill pages itself: PITC needs a captcha-solved
ASP.NET session, and browsers cannot call PITC cross-origin. This Worker
carries the official PITC form to the visitor and the visitor's answers
back to PITC — nothing else.

## What it does

| Endpoint | Request | Response |
|---|---|---|
| `POST /bill` | `{ company, ref }` (company = `iesco`, `lesco`, … — the 11 PITC DISCOs; ref = 14 digits) | `{ ok: true, sessionId, captchaImage }` — `captchaImage` is a base64 PNG data URL of PITC's own captcha. Errors: `invalid_company`, `invalid_ref`, `upstream_form` (portal unreachable), `upstream_parse` (portal answered but its form was unusable), `upstream_captcha` (captcha image failed). |
| `POST /bill/check` | `{ sessionId, captcha }` (6 characters the visitor read from the image) | `{ ok: true, bill, fullBillHtml }` — `bill` is the parsed bill (see `src/utils/parseBill.ts`), `fullBillHtml` is PITC's bill page, sanitised (with a `<base>` back to the official portal so its stylesheets load). Errors: `captcha` (wrong code — start again), `invalid_ref`, `expired` (session older than 10 min or spent), `upstream_post` (bill POST unreachable), `upstream_parse` (portal answered with an unusable page). |
| `GET /health` | — | `{ ok: true, service: "mybill-bill-api" }` |

## What it never does

- Never solves or bypasses PITC's captcha (no OCR, no solving service).
  The visitor reads PITC's own captcha and types it in; the captcha still
  stands, it is just presented on our site.
- Never calls billhelp.pk or any third-party checker. The only upstream is
  `https://bill.pitc.com.pk` (the official portal).
- Never stores a bill, a reference number or a captcha answer. Sessions
  live in an in-memory `Map` (10-minute TTL) and are deleted after one
  `/bill/check`, success or failure.

## Deploy (100% free — no card, no paid plan)

Cloudflare Workers Free: $0, 100,000 requests/day, no card needed.
Over-limit requests fail until the next UTC midnight reset — they are
never billed. Do **not** upgrade to the $5/mo Paid plan for this; the free
tier is the design.

```bash
# 1. From the repo root (one time): log in to Cloudflare (free account).
npx wrangler login

# 2. Deploy the Worker from the repo root.
npx wrangler deploy --config worker/wrangler.toml

# 3. Copy the workers.dev URL wrangler prints, e.g.
#    https://mybill-bill-api.<your-subdomain>.workers.dev
#    and paste it as WORKER_URL in src/config/billApi.ts (one line).
#    Then push the site to GitHub as usual.
```

Check it is live:

```bash
curl https://mybill-bill-api.<your-subdomain>.workers.dev/health
# {"ok":true,"service":"mybill-bill-api"}
```

## Known limits

- **Sessions are per-isolate.** The in-memory `Map` is not shared across
  Cloudflare's isolates, so a `/bill/check` that lands on a different
  isolate than its `/bill` start sees `expired` and the visitor simply
  starts the lookup again. At this site's traffic that is rare. If it ever
  becomes a real problem, the production follow-up is KV or a Durable
  Object (both have free tiers) — never a paid plan without the owner's
  explicit word.
- **Phase 1 covers the 11 PITC DISCOs only** (IESCO, LESCO, MEPCO, FESCO,
  GEPCO, PESCO, HESCO, HAZECO, SEPCO, QESCO, TESCO — the same ASP.NET
  form). KE, SNGPL, SSGC and the WASA companies keep the official-portal
  link in the site; their own forms differ and need a separate probe each.
- **PITC can change its form.** If PITC renames its fields or its captcha
  handler, `/bill` starts returning `upstream_parse` and the site shows
  "the official portal did not respond". The fix is to re-read the form
  page and update `worker/src/pitc.ts` (`parsePitcForm`).
- **PITC flaps.** The portal goes quiet for minutes at a time (verified
  2026-12-02: unreachable from two separate networks while `/health`
  stayed fine). Every PITC fetch retries briefly inside one wall-clock
  budget per lookup (`fetchUpstream` in `worker/src/pitc.ts`: form/captcha
  2 attempts at 8 s, POST 2 attempts at 10 s, `/bill` budget 18 s,
  `/bill/check` budget 22 s) and reports the failing stage
  (`upstream_form`, `upstream_captcha`, `upstream_post`,
  `upstream_parse`). No retry can fetch a bill while PITC itself is down.

## Local check (no deploy needed)

```bash
# Type-check the Worker together with the site:
npx tsc --noEmit
# Parser tests (the Worker reuses src/utils/parseBill.ts):
npx tsx --test src/utils/parseBill.test.ts
```
