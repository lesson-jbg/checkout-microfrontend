import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Standard dev/build config for running the Cart & Checkout module
// as a standalone app (used for local development and demoing to the team).
export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
});
