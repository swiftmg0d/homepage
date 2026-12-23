import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'homepage',
    compatibilityDate: '2026-01-01',
    observability: {
      logs: {
        enabled: true,
        invocationLogs: true,
        persist: true,
      },
    },
    assets: {
      notFoundHandling: 'single-page-application',
    },
  },
});
