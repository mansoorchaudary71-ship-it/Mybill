# Weekly GSC Query-Driven Optimizer — MyBillPak

Run every **Monday, 09:00 PKT** (this is the runbook for the scheduled
`mybill-weekly-seo-loop`; the loop and this file describe the same job).
Each run is **stage-only**: build the changes, verify them, and report
them for the owner's decision. **Never push, publish, or submit anything
without his explicit confirmation.** There is no GSC API and no automatic
submission — GSC is read through the live browser only.

## Prerequisites (once, not every week)

- The `https://mybillpak.com/` property is verified in Search Console
  (see `docs/google-search-console.md`).
- The sitemap `https://mybillpak.com/sitemap.xml` is submitted.
- If either is missing, report that plainly and stop — do not invent
  search numbers.

## Step 1 — Read Search Console (last 28 days vs previous 28 days)

1. Open Search Console → **Performance → Search results** for the
   `mybillpak.com` property.
2. Set the date range to the **last 28 days** and compare with the
   **previous 28 days**.
3. Record, per page and overall: clicks, impressions, average CTR,
   average position.
4. Open **Pages → Coverage** (Indexing → Pages) and note any page that
   is not indexed, has an error, or is excluded for a reason that needs
   a fix.
5. Export the query table (or copy the rows) — never type numbers from
   memory.

## Step 2 — Classify every query

Put each query into exactly one bucket:

| Bucket | Rule | Action |
|--------|------|--------|
| **New query** | Impressions rising, no page on the site targets it | Draft a NEW page (Step 4) |
| **Striking distance** | Average position 4–20 | Refine the existing page (Step 3) |
| **Low CTR** | High impressions, low CTR | Rework title / meta description / answer block (Step 3) |
| **Coverage problem** | Page not indexed or excluded | Fix the cause first (noindex, canonical, 404, redirect), then re-check |

Ignore brand queries for content work (they already rank); note them
only in the report.

## Step 3 — Refine an existing page

For each striking-distance or low-CTR query:

1. Find the page that already ranks for it (or the closest page).
2. Add the query's keywords naturally: an H2/H3 section, a short
   answer-first paragraph, or 1–2 FAQs — never keyword-stuff, never
   change a verified fact to fit a keyword.
3. If the title or meta description is weak, rewrite it (title ≤ 60
   characters, description 145–154 characters, unique per page).
4. Check the page still reads naturally and the JSON-LD still matches
   the visible content (FAQPage questions must appear on the page).
5. Reuse only numbers already verified in the repo
   (`src/utils/calculator.ts`, `src/data/routes/*`, the A-to-Z
   execution report). Never invent a tariff rate, helpline, or date.

## Step 4 — Draft a new page when nothing fits

When a new query has no dedicated page:

1. Pick the right family: a **guide** (`src/data/routes/guides.ts`)
   for how-to/explainer queries, a **tool** for calculator-style
   queries, an **info page** for a new utility.
2. Follow the existing pattern for that family: answer-first summary,
   H2/H3 sections, 4–6 FAQs, Article + FAQPage JSON-LD, a related-links
   block, and an Urdu-script section where the pattern applies.
3. Title ≤ 60 characters, description 145–154 characters, unique.
4. Wire it in so it is not an orphan: add it to the guides index
   (`src/data/routes/guidesIndex.ts`) or the matching hub, add
   related-links entries, and confirm it appears in the built sitemap
   (the prerender writes the sitemap from the route registry).
5. If the query is for a utility that is NOT one of the 11 PITC
   DISCOs, the page is **informational only**: official-portal link,
   how to find the account number, no fake lookup, no invented data.

## Step 5 — Build-verify, stage, report (never publish)

1. Run `npm run lint`, `npm test`, `npm run build` — all must pass.
   Fix every error before reporting.
2. Confirm the sitemap count rose by the number of new pages and the
   new pages are prerendered with correct titles and JSON-LD.
3. Stage the changed files (do not push). Write the report:
   - What changed, file by file, and why (which query drove it).
   - The GSC numbers behind each change (query, impressions, position).
   - What is staged and waiting for his decision.
   - Anything that needs him (a verification code, an upload, a fact
     only he can confirm).
4. Stop there. The owner decides; the push happens only on his word,
   one tap per push.

## Step 6 — Keep the lists in step

When a new page is added, update in the same staged batch:

- `docs/gsc-url-priority-list.md` — add the URL to the matching tier
  and fix the totals (they must equal the sitemap count).
- The guides index / hub links / related-links blocks (Step 4.4).
- Nothing else: do not touch the Worker, `vite base`, `SITE_BASE`,
  the CNAME, `.github/workflows`, or the logo.

## Standing rules (every run)

- **Free-only:** no paid service, no card, no upgrade.
- **Never fake bill data. Never solve or bypass CAPTCHAs.**
- Electricity lookup is the 11 PITC DISCOs only. Gas, water and
  telecom pages are informational only.
- Never invent facts. If a query needs a number the repo cannot verify,
  leave the number out and flag it in the report.
- Stage-only. No push, no submission, no auto-publish — ever — without
  the owner's explicit confirmation for that batch.
