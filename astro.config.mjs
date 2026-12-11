// @ts-check

import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://dushanperic.github.io',
  base: '/dubravka-vukovic',
  i18n: {
    locales: ['sr-Cyrl-RS', 'sr-Latn', 'en'],
    defaultLocale: 'sr-Cyrl-RS',
    routing: {
      prefixDefaultLocale: true,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
