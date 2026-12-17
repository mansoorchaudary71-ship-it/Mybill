# MyBillPak clean backup skeleton

Branch `backup-clean-skeleton`, created 17 December 2026 from `main`
commit `d8d1867368f70ec5603c8e6c75f0bc843cf67326`.

Purpose: a clean starting point that keeps the working app — bill
checker, tools, layout and trust pages — with the bulk page copy
stripped down to route shells, so pages can be rebuilt from verified
sources without carrying the old copy. The live site is built from
`main`; this branch is not deployed. The full copy for every shell
route remains on `main`.

## Preserved in full

- App and UI: `src/App.tsx`, `src/main.tsx`, `src/entry-server.tsx`,
  everything under `src/components/` (header, footer, home view, bill
  checker, portal handoff, hub components and the four tools), and
  `src/index.css`.
- Router and SEO plumbing: `src/router/` and `scripts/prerender.mjs`.
- Bill logic and utilities: `src/utils/` (including tests),
  `src/config/billApi.ts`, `src/data/homeFaqs.ts`, and the Cloudflare
  Worker under `worker/`.
- Hub data shapes and builders: `src/data/hub/hubTypes.ts`,
  `src/data/hub/hubSsr.ts`. The hub search catalogue
  (`src/data/hub/search-index.ts`) keeps every entry's name, path,
  portal, category and mode; only the keyword copy was dropped.
- Static assets: everything under `public/` (logos, fonts, icons, OG
  images, `robots.txt`, `ads.txt`, and the Google Search Console
  verification file `public/google8cfd5be562aa10bc.html`), plus
  `index.html`, `CNAME`, `package.json`, `package-lock.json`,
  `vite.config.ts`, `tsconfig.json` and `.github/workflows/deploy.yml`.
- Routes kept with their full copy (24): home, the
  11 DISCO bill checker pages, the 4 tool pages, and the trust pages
  (help center, about, contact, privacy policy, terms, disclaimer,
  cookie policy, methodology):

- `/`
- `/iesco-bill/`
- `/lesco-bill/`
- `/mepco-bill/`
- `/fesco-bill/`
- `/gepco-bill/`
- `/pesco-bill/`
- `/hesco-bill/`
- `/hazeco-bill/`
- `/sepco-bill/`
- `/qesco-bill/`
- `/tesco-bill/`
- `/tools/meter-reading-tracker/`
- `/tools/electricity-bill-calculator/`
- `/tools/net-metering-calculator/`
- `/tools/peak-hours/`
- `/help-center/`
- `/about/`
- `/contact/`
- `/privacy-policy/`
- `/terms/`
- `/disclaimer/`
- `/cookie-policy/`
- `/methodology/`

## Stripped to shells (209 routes)

Each shell record keeps the route path, title, description and
breadcrumbs, and shows one short shell paragraph. Guide, pillar and
hub shells render through the generic page renderer; the 25 utility
handoff pages keep their working official-portal handoff form
(`InfoPage` + provider handoff block) with the article copy removed.
The per-portal institution data files (`src/data/hub/hub-*-v2.ts`)
are empty arrays, and `src/data/hub/diagrams.ts` returns one plain
shell diagram for every diagram id.

Shell routes, by group — guides (23), guides index
(1), pillars (6), utility
handoff pages (25), hub portals and institutions
(154):

- `/guides/protected-vs-unprotected-electricity-slabs/`
- `/guides/electricity-bill-taxes-fca-qta-explained/`
- `/guides/find-reference-number-consumer-id/`
- `/guides/wapda-peak-hours-schedule/`
- `/guides/new-electricity-connection-enc-guide/`
- `/guides/utility-helplines-complaint-numbers/`
- `/guides/correct-wrong-meter-reading-overbilling/`
- `/guides/net-metering-solar-import-export-readings/`
- `/guides/check-electricity-bill-online-pakistan/`
- `/guides/duplicate-electricity-bill-download/`
- `/guides/sngpl-ssgc-duplicate-gas-bill/`
- `/guides/lesco-detection-bill/`
- `/guides/electricity-bill-installment-plan/`
- `/guides/check-electricity-bill-by-cnic/`
- `/guides/suthra-punjab-fee-rates/`
- `/guides/net-metering-apply-lesco/`
- `/guides/electricity-meter-name-change/`
- `/guides/sngpl-gas-tariff-rates/`
- `/guides/check-electricity-bill-from-abroad/`
- `/guides/how-to-reduce-electricity-bill/`
- `/guides/winter-electricity-bill-tips/`
- `/guides/bijli-ka-bill-check-karne-ka-tarika/`
- `/bijli-ka-bill-check-karne-ka-tariqa/`
- `/guides/`
- `/electricity-bills/`
- `/gas-bills/`
- `/water-bills/`
- `/internet-bills/`
- `/suthra-punjab/`
- `/vehicle-challan/`
- `/ajk-electricity-bill/`
- `/k-electric-bill/`
- `/sngpl-bill/`
- `/ssgc-bill/`
- `/wasa-lahore-bill/`
- `/wasa-rawalpindi-bill/`
- `/wasa-faisalabad-bill/`
- `/wasa-multan-bill/`
- `/wasa-gujranwala-bill/`
- `/kwsc-karachi-bill/`
- `/suthra-punjab-bill/`
- `/ptcl-bill/`
- `/nayatel-bill/`
- `/stormfiber-bill/`
- `/transworld-bill/`
- `/worldcall-bill/`
- `/wi-tribe-bill/`
- `/jazz-bill/`
- `/zong-bill/`
- `/telenor-bill/`
- `/ufone-bill/`
- `/punjab-e-challan/`
- `/islamabad-e-challan/`
- `/punjab-vehicle-verification/`
- `/sindh-vehicle-verification/`
- `/pak-portal/`
- `/institution/pta-dirbs-imei-check/`
- `/institution/pakistan-citizen-portal/`
- `/institution/wafaqi-mohtasib-complaint/`
- `/institution/fbr-atl-filer-check/`
- `/institution/secp-company-search/`
- `/institution/raast-sbp/`
- `/institution/national-savings-digital/`
- `/institution/prize-bond-draw-search/`
- `/institution/nhmp-motorway-police/`
- `/institution/pakistan-railways-ticket/`
- `/institution/pakistan-airports-authority/`
- `/institution/fpsc-apply-result/`
- `/institution/hec-degree-attestation/`
- `/institution/pec-engineer-verification/`
- `/institution/pmdc-doctor-verification/`
- `/institution/pnmc-nurse-verification/`
- `/institution/pakistan-bar-council-verification/`
- `/institution/bisp-8171-eligibility/`
- `/institution/sehat-sahulat-eligibility/`
- `/institution/pm-youth-business-loan/`
- `/institution/akhuwat-interest-free-loan/`
- `/institution/eobi-pension-check/`
- `/institution/pakistan-bait-ul-mal-assistance/`
- `/institution/navttc-free-courses/`
- `/institution/hec-scholarships/`
- `/institution/pm-laptop-scheme-status/`
- `/institution/digiskills-free-courses/`
- `/institution/pakistan-post-tracking/`
- `/institution/nepra-electricity-complaint/`
- `/institution/ogra-gas-complaint/`
- `/institution/wwf-scholarship-workers-children/`
- `/institution/apna-ghar-housing-loan/`
- `/punjab-portal/`
- `/institution/plra-land-record-fard/`
- `/institution/pulse-land-verification/`
- `/institution/board-of-revenue-punjab/`
- `/institution/e-stamp-paper-punjab/`
- `/institution/lda-approval-check/`
- `/institution/fda-approval-check/`
- `/institution/rda-approval-check/`
- `/institution/mda-approval-check/`
- `/institution/gda-approval-check/`
- `/institution/ebiz-punjab-building-plan/`
- `/institution/epay-punjab/`
- `/institution/dlims-driving-licence/`
- `/institution/punjab-route-permit/`
- `/institution/e-khidmat-domicile/`
- `/institution/maryam-ki-dastak/`
- `/institution/ppsc-apply-merit-list/`
- `/institution/bise-lahore-result/`
- `/institution/bise-rawalpindi-result/`
- `/institution/bise-multan-result/`
- `/institution/bise-faisalabad-result/`
- `/institution/bise-gujranwala-result/`
- `/institution/bise-bahawalpur-result/`
- `/institution/bise-sargodha-result/`
- `/institution/bise-sahiwal-result/`
- `/institution/bise-dg-khan-result/`
- `/institution/sed-punjab-sis/`
- `/institution/punjab-irrigation-canal-water/`
- `/institution/punjab-kissan-card/`
- `/institution/pbte-result/`
- `/institution/asaan-karobar-card-finance/`
- `/institution/apni-chhat-apna-ghar/`
- `/institution/apni-zameen-apna-ghar/`
- `/institution/punjab-bait-ul-maal/`
- `/institution/himmat-card-punjab/`
- `/institution/punjab-zakat-assistance/`
- `/institution/rehmat-card-punjab/`
- `/institution/punjab-green-tractor-scheme/`
- `/institution/punjab-livestock-card/`
- `/institution/pec-grade-5-8-result/`
- `/institution/honhaar-scholarship/`
- `/institution/peef-scholarship/`
- `/institution/pef-voucher-scheme/`
- `/institution/punjab-solar-panel-scheme/`
- `/institution/punjab-rashan-card/`
- `/institution/psdf-free-courses/`
- `/institution/tevta-admission/`
- `/institution/pessi-social-security-card/`
- `/institution/punjab-food-authority-complaint/`
- `/institution/punjab-healthcare-commission/`
- `/institution/pra-sales-tax-efiling/`
- `/sindh-portal/`
- `/institution/sindh-zameen-land-record/`
- `/institution/e-stamping-sindh/`
- `/institution/sindh-e-challan/`
- `/institution/sindh-driving-licence-verification/`
- `/institution/sindh-e-payments/`
- `/institution/spsc-jobs/`
- `/institution/biek-karachi-result/`
- `/institution/bsek-karachi-result/`
- `/institution/bise-hyderabad-result/`
- `/institution/bise-sukkur-result/`
- `/institution/bise-larkana-result/`
- `/institution/bise-mirpurkhas-result/`
- `/institution/sbte-karachi-result/`
- `/institution/sindh-trade-testing-board-result/`
- `/institution/sef-sindh-scholarship/`
- `/institution/sindh-zakat-guzara-allowance/`
- `/institution/benazir-hari-card-sindh/`
- `/institution/sphf-sindh-housing-status/`
- `/institution/srb-sindh-sales-tax-efiling/`
- `/institution/kda-karachi-complaint/`
- `/institution/sindh-worker-welfare-card/`
- `/institution/sessi-benazir-mazdoor-card/`
- `/institution/sindh-youth-card/`
- `/kpk-portal/`
- `/institution/wssp-peshawar-bill/`
- `/institution/wssc-kpk/`
- `/institution/zama-kp/`
- `/institution/kp-land-record-efard/`
- `/institution/kp-vehicle-verification/`
- `/institution/kp-e-challan/`
- `/institution/kp-driving-licence-verification/`
- `/institution/kppsc-jobs/`
- `/institution/bise-peshawar-result/`
- `/institution/bise-abbottabad-result/`
- `/institution/bise-mardan-result/`
- `/institution/bise-swat-result/`
- `/institution/bise-bannu-result/`
- `/institution/bise-kohat-result/`
- `/institution/bise-malakand-result/`
- `/institution/bise-di-khan-result/`
- `/institution/kpbte-peshawar-result/`
- `/institution/kp-trade-testing-board-result/`
- `/institution/kp-retp-youth-grant/`
- `/institution/kp-zakat-sahara-card-widow-search/`
- `/institution/kp-sehat-card-plus-eligibility/`
- `/institution/kp-e-stamping-eregistry/`
- `/institution/kp-ehsaas-naujawan-loan/`
- `/institution/dastak-kp-citizen-portal/`
- `/institution/pda-peshawar-housing-schemes/`
- `/institution/kpra-sales-tax-efiling/`
- `/balochistan-portal/`
- `/institution/qwasa-quetta-bill/`
- `/institution/balochistan-land-record/`
- `/institution/balochistan-vehicle-verification/`
- `/institution/quetta-driving-licence-verification/`
- `/institution/bpsc-jobs/`
- `/institution/bbise-quetta-result/`
- `/institution/bbte-quetta-result/`
- `/institution/b-tevta-balochistan-courses/`
- `/institution/bef-balochistan-schools/`
- `/institution/beef-balochistan-scholarship/`
- `/institution/balochistan-social-welfare-kumak/`
- `/institution/bwwf-balochistan-worker-grants/`
- `/institution/balochistan-health-card/`
- `/institution/balochistan-e-stamping/`
- `/institution/bra-balochistan-sales-tax/`
- `/institution/qda-quetta-housing-schemes/`
- `/institution/gda-gwadar/`
- `/institution/benazir-kissan-card-balochistan/`

## Rebuilding a shell page

Write fresh copy from the official source for that page, replace the
shell record's `content` in its group file under `src/data/routes/`
(or the portal file under `src/data/hub/`), and restore `faq`,
`siblings` and a real `lastmod` date when the page is done. Keep the
visible date, JSON-LD `dateModified` and sitemap `<lastmod>` in step.
