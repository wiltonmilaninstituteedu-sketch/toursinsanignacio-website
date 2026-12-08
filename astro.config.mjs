import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.toursinsanignacio.com',
  integrations: [sitemap()],
  build: {
    format: 'directory',
  },
});
