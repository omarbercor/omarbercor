// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://omarbercor.com',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/homev2') && !page.includes('/404'),
    }),
  ],
  vite: {
    optimizeDeps: {
      include: ['gsap', 'gsap/ScrollTrigger', 'three'],
    },
  },
});
