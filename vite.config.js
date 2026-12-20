import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vercel is the single deployment target (custom domain attaches there).
// base '/' is correct for a root custom domain.
export default defineConfig({
  plugins: [react()],
  base: '/',
});
