import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

export default defineConfig({
  integrations: [tailwind(), sitemap({
    // Redirect-only pages
    filter: (page) => !['/blog/invisalign-vs-braces', '/services/sedation-dentistry', '/patient-education/before-after'].some((p) => page.replace(/\/$/, '').endsWith(p)),
  }), react()],
  site: 'https://revitaldentaltempletx.com',
  output: 'static',
  server: {
    host: '0.0.0.0'
  },
  // 1. Force CSS to be inside the HTML (Fixes Render Blocking)
  build: {
    inlineStylesheets: 'always',
  },
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
    // 2. Ensure images are compressed
    compress: true, 
  }
});
