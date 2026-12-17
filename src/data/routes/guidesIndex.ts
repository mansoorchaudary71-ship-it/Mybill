/**
 * Clean backup skeleton — shell records only.
 *
 * This branch (backup-clean-skeleton) preserves the core app, UI and
 * tools with the bulk page copy stripped out. Each record below keeps
 * its route, title, description and breadcrumbs so the page can be
 * rebuilt from verified sources; the full copy lives on the main
 * branch. See BACKUP_MANIFEST.md at the repo root.
 */


import type { RouteRecord } from "../../router/routes";
import { SITE_URL } from "../../router/router";

export const routes: RouteRecord[] = [
  {"path": "/guides/", "title": "Bill Guides 2026 — Read, Pay & Understand | MyBillPak", "description": "Step-by-step guides to reading your bill: slabs, FCA/QTA taxes, reference numbers, detection bills, installments, CNIC recovery and more.", "canonical": `${SITE_URL}/guides/`, "ogTitle": "Bill Guides 2026 — Read, Pay & Understand | MyBillPak", "ogDescription": "Step-by-step guides to reading your bill: slabs, FCA/QTA taxes, reference numbers, detection bills, installments, CNIC recovery and more.", "jsonLd": [{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://mybillpak.com/"}, {"@type": "ListItem", "position": 2, "name": "Bill Guides", "item": "https://mybillpak.com/guides/"}]}], "kind": "guide", "breadcrumbs": [{"label": "Home", "href": "/"}, {"label": "Bill Guides"}], "heading": "Bill Guides", "content": [{"type": "paragraph", "text": "Shell page in the clean backup skeleton. The full copy for this route lives on the main branch; this branch keeps the route, its title and the page layout so the page can be rebuilt from verified sources."}], "lookup": "informational"},
];
