/**
 * SSR-only hub registration.
 *
 * Imported ONLY by `src/entry-server.tsx` (the prerender / server
 * entry) — never by the client bundle. It statically imports all five
 * portal data files and registers their routes (5 portals + 81
 * institution pages) into the route registry before the prerender
 * pass, so every hub route is prerendered and listed in the sitemap.
 *
 * The client instead lazy-loads portal data through `ensureHubRoutes`
 * in `src/router/routes.ts` (driven by the light search index), so the
 * hub data stays out of the main chunk (CI limit 921,600 bytes).
 */

import { registerRoutes } from "../../router/routes";
import { buildHubRecords as buildPakRecords } from "./hub-pak";
import { buildHubRecords as buildPunjabRecords } from "./hub-punjab";
import { buildHubRecords as buildSindhRecords } from "./hub-sindh";
import { buildHubRecords as buildKpkRecords } from "./hub-kpk";
import { buildHubRecords as buildBalochistanRecords } from "./hub-balochistan";

registerRoutes(buildPakRecords());
registerRoutes(buildPunjabRecords());
registerRoutes(buildSindhRecords());
registerRoutes(buildKpkRecords());
registerRoutes(buildBalochistanRecords());
