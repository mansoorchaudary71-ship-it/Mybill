/**
 * Stale-chunk recovery for a statically hosted Vite app.
 *
 * After each deploy, Vite emits new hashed chunks (e.g.
 * `html2canvas-BUAX1B-H.js`) and the old ones are gone from the server.
 * A tab opened before the deploy still references the old hashes, so a
 * lazy chunk load 404s and the dynamic import rejects. Instead of
 * surfacing a raw technical error, reload the page once so the fresh
 * index.html and chunks load.
 *
 * The reload is guarded by a timestamp in sessionStorage (one reload per
 * 5-minute window) so a genuinely missing chunk can never loop the page.
 * The guard is also why the Download PDF flow can suppress the reload
 * while it loads its libs: a failed PDF import falls back to Print (the
 * bill is already on screen) instead of reloading and losing it.
 *
 * Two listeners, both installed by installChunkReloadHandler() and
 * mirrored by the inline boot script in index.html (which runs before
 * the bundle, so it also covers a stale main entry chunk):
 * - `vite:preloadError` — fired by Vite's chunk preloader when a
 *   dynamic import fails.
 * - capture-phase `error` on <script> elements whose src is under
 *   /assets/ — the entry chunk failing does not fire vite:preloadError.
 */

/** sessionStorage key holding the last guarded-reload timestamp. */
export const CHUNK_RELOAD_KEY = "mbp-chunk-reload-at";

/** Minimum gap between guarded reloads (prevents reload loops). */
export const CHUNK_RELOAD_WINDOW_MS = 5 * 60 * 1000;

declare global {
  interface Window {
    /** Set while the PDF flow loads its libs: skip the reload, fall back to Print. */
    __mbpSuppressChunkReload?: boolean;
  }
}

export interface ChunkReloadDeps {
  storage?: Pick<Storage, "getItem" | "setItem"> | null;
  reload?: () => void;
  now?: () => number;
  /** Overrides the window suppression flag when provided (tests). */
  suppressed?: boolean;
}

function isSuppressed(deps: ChunkReloadDeps): boolean {
  if (typeof deps.suppressed === "boolean") return deps.suppressed;
  try {
    return (
      typeof window !== "undefined" &&
      window.__mbpSuppressChunkReload === true
    );
  } catch {
    return false;
  }
}

/**
 * Reload the page once, unless suppressed or a reload already happened
 * inside the guard window. Returns true when a reload was triggered.
 * Never throws (storage can be unavailable in private mode).
 */
export function tryChunkReload(deps: ChunkReloadDeps = {}): boolean {
  try {
    if (isSuppressed(deps)) return false;
    const storage =
      deps.storage ??
      (typeof sessionStorage !== "undefined" ? sessionStorage : null);
    const now = (deps.now ?? Date.now)();
    const last = Number(storage?.getItem(CHUNK_RELOAD_KEY) || 0);
    if (last && now - last < CHUNK_RELOAD_WINDOW_MS) return false;
    storage?.setItem(CHUNK_RELOAD_KEY, String(now));
    (deps.reload ?? (() => window.location.reload()))();
    return true;
  } catch {
    return false;
  }
}

/** Set (or clear) the suppression flag the PDF flow uses around its import. */
export function setChunkReloadSuppressed(suppressed: boolean): void {
  try {
    window.__mbpSuppressChunkReload = suppressed;
  } catch {
    /* storage/window unavailable — the guard still applies */
  }
}

/** Install the global stale-chunk listeners. Safe to call once at boot. */
export function installChunkReloadHandler(): void {
  if (typeof window === "undefined") return;
  window.addEventListener("vite:preloadError", () => {
    tryChunkReload();
  });
  window.addEventListener(
    "error",
    (event) => {
      const target = (event as ErrorEvent).target as unknown;
      if (
        target &&
        (target as HTMLElement).tagName === "SCRIPT" &&
        ((target as HTMLScriptElement).src || "").includes("/assets/")
      ) {
        tryChunkReload();
      }
    },
    true,
  );
}
