import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(({isSsrBuild}) => {
  return {
    // Relative asset paths so the built site works from a domain root
    // (custom domain mybillpak.com) as well as any subpath.
    base: './',
    // SSR build (vite build --ssr) MUST emit a deterministic entry file:
    // scripts/prerender.mjs imports dist-server/entry-server.js. Newer
    // Vite/Rolldown versions hash the entry into dist-server/assets/
    // (entry-server-<hash>.js) instead, which broke the Cloudflare build
    // with ERR_MODULE_NOT_FOUND while local builds (older Vite) passed.
    // Pinning entryFileNames keeps the path stable across Vite versions.
    ...(isSsrBuild
      ? {
          build: {
            rolldownOptions: {
              output: {entryFileNames: 'entry-server.js'},
            },
          },
        }
      : {}),
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
