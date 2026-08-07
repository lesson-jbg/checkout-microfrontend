import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Builds src/webcomponent.jsx into a single, dependency-bundled JS file
// (leafora-checkout.js) that any other team's shell app can drop in with
// a plain <script type="module"> tag, then use as <leafora-checkout>.
// This is the integration seam for the course's component-based
// architecture: each teammate's component (Catalog & Discovery, Cart &
// Checkout, etc.) ships the same way, regardless of what they built it with.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist-webcomponent',
    lib: {
      entry: 'src/webcomponent.jsx',
      name: 'LeaforaCheckout',
      formats: ['es'],
      fileName: () => 'leafora-checkout.js',
    },
  },
});
