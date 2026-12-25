import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL ?? 'http://localhost:4321',
  // Subpasta do endereço, quando houver. No GitHub Pages vem de .github/workflows/publicar.yml.
  base: process.env.BASE_PATH ?? '/',
  build: { inlineStylesheets: 'never' },
  image: { service: { entrypoint: 'astro/assets/services/sharp' } },
});
