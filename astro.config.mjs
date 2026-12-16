import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://agilacessibilidade.com.br',
  trailingSlash: 'always',
  output: 'static',
  integrations: [sitemap()],
});
