import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'puzzle',
    compatibilityDate: '2026-12-17',
    assets: {
      notFoundHandling: 'single-page-application',
    },
    domains: ['puzzle.nandanvarma.com'],
  },
});
