# GSC URL Submission Priority List — MyBillPak

Property: **https://mybillpak.com/**
Sitemap: **https://mybillpak.com/sitemap.xml** (53 URLs, generated from the
route registry at build time — this list was built from the sitemap, so it
cannot drift from the live site).

## Before submitting

1. Verify the property in Search Console first — see
   `docs/google-search-console.md` (meta tag or HTML file method).
2. Submit the sitemap (`sitemap.xml`) under **Sitemaps**, then request
   indexing for the URLs below with **URL Inspection → Request indexing**,
   in tier order.
3. There is no GSC API and no automatic submission: every URL below is
   submitted by hand in the Search Console UI.

## Readiness (verified 2026-12-04)

- `robots.txt`: `Allow: /` + sitemap line. Nothing blocked.
- Zero `noindex` on real routes. `noindex` exists only on the
  `/Mybill/` and `/mybill/` legacy redirect pages and on `404.html`,
  which is correct.
- Every URL below has a unique title and meta description, a clean
  canonical, and matching JSON-LD.
- The `og:image` (`https://mybillpak.com/og-default.png`) is still a 404
  until the owner uploads the regenerated image via the GitHub web UI.
  It does not block indexing.

## Tier 1 — Home + hubs (6 URLs, submit first)

| # | URL | Why first |
|---|-----|-----------|
| 1 | https://mybillpak.com/ | Home — the entry point and the strongest page |
| 2 | https://mybillpak.com/electricity-bills/ | Electricity hub |
| 3 | https://mybillpak.com/gas-bills/ | Gas hub |
| 4 | https://mybillpak.com/water-bills/ | Water hub |
| 5 | https://mybillpak.com/internet-bills/ | Internet hub |
| 6 | https://mybillpak.com/suthra-punjab/ | Civic hub |

## Tier 2 — The 11 DISCO pages (11 URLs, the money pages)

| # | URL |
|---|-----|
| 1 | https://mybillpak.com/lesco-bill/ |
| 2 | https://mybillpak.com/iesco-bill/ |
| 3 | https://mybillpak.com/mepco-bill/ |
| 4 | https://mybillpak.com/fesco-bill/ |
| 5 | https://mybillpak.com/gepco-bill/ |
| 6 | https://mybillpak.com/pesco-bill/ |
| 7 | https://mybillpak.com/hesco-bill/ |
| 8 | https://mybillpak.com/hazeco-bill/ |
| 9 | https://mybillpak.com/sepco-bill/ |
| 10 | https://mybillpak.com/qesco-bill/ |
| 11 | https://mybillpak.com/tesco-bill/ |

LESCO, IESCO and MEPCO first — they carry the most search demand.

## Tier 3 — Tools (5 URLs)

| # | URL |
|---|-----|
| 1 | https://mybillpak.com/tools/electricity-bill-calculator/ |
| 2 | https://mybillpak.com/tools/meter-reading-tracker/ |
| 3 | https://mybillpak.com/tools/bill-payment-status/ |
| 4 | https://mybillpak.com/tools/net-metering-calculator/ |
| 5 | https://mybillpak.com/tools/peak-hours/ |

## Tier 4 — Guides + index (12 URLs)

| # | URL |
|---|-----|
| 1 | https://mybillpak.com/guides/ |
| 2 | https://mybillpak.com/guides/check-electricity-bill-online-pakistan/ |
| 3 | https://mybillpak.com/guides/duplicate-electricity-bill-download/ |
| 4 | https://mybillpak.com/guides/protected-vs-unprotected-electricity-slabs/ |
| 5 | https://mybillpak.com/guides/electricity-bill-taxes-fca-qta-explained/ |
| 6 | https://mybillpak.com/guides/find-reference-number-consumer-id/ |
| 7 | https://mybillpak.com/guides/wapda-peak-hours-schedule/ |
| 8 | https://mybillpak.com/guides/sngpl-ssgc-duplicate-gas-bill/ |
| 9 | https://mybillpak.com/guides/new-electricity-connection-enc-guide/ |
| 10 | https://mybillpak.com/guides/utility-helplines-complaint-numbers/ |
| 11 | https://mybillpak.com/guides/correct-wrong-meter-reading-overbilling/ |
| 12 | https://mybillpak.com/guides/net-metering-solar-import-export-readings/ |

## Tier 5 — Info pages + Help Center + legal (19 URLs)

| # | URL |
|---|-----|
| 1 | https://mybillpak.com/k-electric-bill/ |
| 2 | https://mybillpak.com/ajk-electricity-bill/ |
| 3 | https://mybillpak.com/sngpl-bill/ |
| 4 | https://mybillpak.com/ssgc-bill/ |
| 5 | https://mybillpak.com/wasa-lahore-bill/ |
| 6 | https://mybillpak.com/wasa-rawalpindi-bill/ |
| 7 | https://mybillpak.com/wasa-faisalabad-bill/ |
| 8 | https://mybillpak.com/wasa-multan-bill/ |
| 9 | https://mybillpak.com/wasa-gujranwala-bill/ |
| 10 | https://mybillpak.com/kwsc-karachi-bill/ |
| 11 | https://mybillpak.com/suthra-punjab-bill/ |
| 12 | https://mybillpak.com/ptcl-bill/ |
| 13 | https://mybillpak.com/nayatel-bill/ |
| 14 | https://mybillpak.com/help-center/ |
| 15 | https://mybillpak.com/about/ |
| 16 | https://mybillpak.com/contact/ |
| 17 | https://mybillpak.com/privacy-policy/ |
| 18 | https://mybillpak.com/terms/ |
| 19 | https://mybillpak.com/disclaimer/ |

## Totals

- Tier 1: 6 · Tier 2: 11 · Tier 3: 5 · Tier 4: 12 · Tier 5: 19 = **53 URLs**.
- When a new page is added, add its URL here in the matching tier and
  keep the total in step with the sitemap count.
