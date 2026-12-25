import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL ?? 'http://localhost:4321',
  build: { inlineStylesheets: 'never' },
  image: { service: { entrypoint: 'astro/assets/services/sharp' } },
});
