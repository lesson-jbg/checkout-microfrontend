import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Builds src/webcomponent.jsx into a single, dependency-bundled JS file
// (leafora-checkout.js) that any other team's shell app can drop in with
// a plain <script type="module"> tag, then use as <leafora-checkout>.
// This is the integration seam for the course's component-based
// architecture: each teammate's component (Catalog & Discovery, Cart &
// Checkout, etc.) ships the same way, regardless of what they built it with.
//
// outDir is intentionally the SAME "dist" folder the standalone demo app
// (vite.config.js) builds into, with emptyOutDir:false so it doesn't wipe
// the demo app's files. Run this AFTER `npm run build`, never before —
// the standard build clears dist/ on every run, which would delete this
// file if it ran second. `npm run build:all` does this in the right order.
// End result: one deployment serves both the demo page (/) and the
// embeddable bundle (/leafora-checkout.js) that the shell actually needs.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: false,
    lib: {
      entry: 'src/webcomponent.jsx',
      name: 'LeaforaCheckout',
      formats: ['es'],
      fileName: () => 'leafora-checkout.js',
    },
  },
});
