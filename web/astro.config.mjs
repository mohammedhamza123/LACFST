import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

const site = process.env.SITE || 'https://www.libya-sustainability.org';
const base = process.env.BASE || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  integrations: [
    tailwind({ applyBaseStyles: false }),
    react(),
    sitemap({
      i18n: {
        defaultLocale: 'ar',
        locales: { ar: 'ar-LY' },
      },
    }),
  ],
  i18n: {
    defaultLocale: 'ar',
    locales: ['ar'],
  },
  vite: {
    build: {
      cssMinify: true,
    },
  },
});
