// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

const siteUrl = ['https:', '', 'wellrun.in'].join('/');

// https://astro.build/config
export default defineConfig({
  site: siteUrl,
  integrations: [react()],
  server: {
    port: 5176,
  },
  vite: {
    plugins: [tailwindcss()],
    server: {
      port: 5176,
      strictPort: true,
    },
  },
});
