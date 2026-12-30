import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Com um domínio próprio: mude "site" para esse domínio e apague a linha "base".
export default defineConfig({
  site: 'https://scressoni.github.io',
  base: '/IBA-Lisboa',
  integrations: [sitemap({ filter: (p) => !p.includes('/404') && p.endsWith('/') })],
  build: { inlineStylesheets: 'auto' },
});
