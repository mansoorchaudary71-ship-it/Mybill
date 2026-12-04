/**
 * Client-side SEO: keeps <title>, meta description, canonical, OG tags
 * and the JSON-LD block in sync with the current route when the user
 * navigates without a full page load. The prerendered HTML already
 * carries the same head for the first load; this effect only re-applies
 * it after client-side navigation.
 *
 * All tags are managed under stable ids so repeated navigation never
 * duplicates them. JSON-LD is emitted as one <script> per schema object,
 * matching the prerender output.
 */

import { useEffect } from "react";
import type { RouteRecord } from "./routes";
import { SITE_URL } from "./router";

function upsertMeta(
  key: string,
  attrs: Record<string, string>,
  content: string,
): void {
  if (typeof document === "undefined") return;
  const selector = Object.entries(attrs)
    .map(([k, v]) => `[${k}="${v}"]`)
    .join("");
  let el = document.head.querySelector<HTMLMetaElement>(`meta${selector}`);
  if (!el) {
    el = document.createElement("meta");
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLinkCanonical(href: string): void {
  if (typeof document === "undefined") return;
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function upsertJsonLd(jsonLd: Array<Record<string, unknown>>): void {
  if (typeof document === "undefined") return;
  document
    .querySelectorAll('script[data-route-jsonld]')
    .forEach((el) => el.remove());
  for (const obj of jsonLd) {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-route-jsonld", "true");
    script.textContent = JSON.stringify(obj);
    document.head.appendChild(script);
  }
}

export const NOT_FOUND_SEO = {
  title: "Page not found — MyBillPak",
  description:
    "That page does not exist on MyBillPak. Check a duplicate electricity bill for any of the 11 DISCOs, free and without sign-up.",
};

const NASTALIQ_HREF =
  "https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400&display=swap";

const OG_IMAGE = `${SITE_URL}/og-default.png`;

/** Apply a route's head tags (or the 404 head when there is no route). */
export function useSeo(route: RouteRecord | undefined): void {
  useEffect(() => {
    if (typeof document === "undefined") return;
    const title = route?.title ?? NOT_FOUND_SEO.title;
    const description = route?.description ?? NOT_FOUND_SEO.description;
    const canonical = route?.canonical ?? `${SITE_URL}/`;
    document.title = title;
    upsertMeta("description", { name: "description" }, description);
    upsertMeta("og:title", { property: "og:title" }, route?.ogTitle ?? title);
    upsertMeta(
      "og:description",
      { property: "og:description" },
      route?.ogDescription ?? description,
    );
    upsertMeta("og:url", { property: "og:url" }, canonical);
    upsertMeta("og:image", { property: "og:image" }, OG_IMAGE);
    upsertMeta("og:site_name", { property: "og:site_name" }, "MyBillPak");
    upsertMeta("og:locale", { property: "og:locale" }, "en_PK");
    upsertMeta(
      "twitter:card",
      { name: "twitter:card" },
      "summary_large_image",
    );
    upsertMeta(
      "twitter:title",
      { name: "twitter:title" },
      route?.ogTitle ?? title,
    );
    upsertMeta(
      "twitter:description",
      { name: "twitter:description" },
      route?.ogDescription ?? description,
    );
    upsertMeta("twitter:image", { name: "twitter:image" }, OG_IMAGE);
    upsertMeta("theme-color", { name: "theme-color" }, "#2FB457");
    upsertLinkCanonical(canonical);
    upsertJsonLd(route?.jsonLd ?? []);
    // Noto Nastaliq Urdu loads only on routes that show Urdu text
    // (home tagline + the Urdu bill guides on company pages); remove
    // it again when leaving such a route.
    const existing = document.querySelector<HTMLLinkElement>(
      "link[data-nastaliq-font]",
    );
    if (route?.usesUrdu) {
      if (!existing) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = NASTALIQ_HREF;
        link.dataset.nastaliqFont = "true";
        document.head.appendChild(link);
      }
    } else if (existing) {
      existing.remove();
    }
  }, [route]);
}
