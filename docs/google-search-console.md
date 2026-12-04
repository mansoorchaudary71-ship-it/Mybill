# Google Search Console — MyBillPak

Property to verify: **https://mybillpak.com/**
Sitemap to submit: **https://mybillpak.com/sitemap.xml** (53 URLs)

## Status

The site is ready for verification. No verification code exists yet —
nothing is pasted anywhere, and no code has been invented. The owner must
supply the code from Search Console (see below); that is the only manual
input for this phase.

## Method 1 — Meta tag (recommended)

1. Open [Google Search Console](https://search.google.com/search-console)
   and add the property `https://mybillpak.com/` (URL-prefix property).
2. Choose the **HTML tag** verification method and copy the code Google
   shows (it looks like a long mix of letters, numbers, `-` and `_`).
3. In `index.html`, find the comment block right after
   `<!-- ROUTE_HEAD_END -->` (it says "GOOGLE SEARCH CONSOLE
   VERIFICATION"). Uncomment the meta line there and paste the code in
   place of `PASTE_YOUR_CODE_HERE`:
   `<meta name="google-site-verification" content="YOUR_CODE" />`
4. Push the change (one tap). The next deploy carries the tag live on
   every page.
5. Back in Search Console, click **Verify**.

Why the tag sits outside the `ROUTE_HEAD` markers: the prerender
(`scripts/prerender.mjs`) replaces everything between
`<!-- ROUTE_HEAD_START -->` and `<!-- ROUTE_HEAD_END -->` with the
per-route head, so a tag placed inside them would be stripped on every
build. Outside the markers it survives the prerender and is emitted on
all 53 pages. The client-side SEO code (`src/router/useSeo.ts`) only
upserts the tags it manages and never removes this meta.

## Method 2 — HTML file

1. In Search Console choose the **HTML file** method and download the
   file (named like `googleXXXXXXXXXXXXXXXX.html`).
2. Give Muse the file name and its exact contents. It is a plain text
   file, so it can be pushed to the repo root like any other file — no
   web-UI upload needed.
3. After the deploy, the file is live at
   `https://mybillpak.com/googleXXXXXXXXXXXXXXXX.html`.
4. Back in Search Console, click **Verify**.

## After verification — submit the sitemap

1. In Search Console, open **Sitemaps** (left menu, under Indexing).
2. Enter `sitemap.xml` and submit. The full URL is
   `https://mybillpak.com/sitemap.xml`.
3. Then request indexing for the priority pages, in the order listed in
   `docs/gsc-url-priority-list.md` (home first, then the 11 DISCO pages,
   then tools, guides, and info pages).

## Notes

- Do not use the DNS TXT method unless the Hostinger DNS is being edited
  anyway — the two methods above need no DNS change.
- The `og:image` (`https://mybillpak.com/og-default.png`) is still a 404
  until the owner uploads the regenerated image via the GitHub web UI
  (binary files cannot be pushed through the API route). It does not
  block Search Console verification or indexing.
