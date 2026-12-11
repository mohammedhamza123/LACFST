import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.libya-sustainability.org',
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
