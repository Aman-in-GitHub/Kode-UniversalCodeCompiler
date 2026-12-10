import { bindings, defineConfig } from 'cf/config';
import * as entrypoint from './worker/index.ts' with { type: 'cf-worker' };

export default defineConfig({
  worker: {
    name: 'kode',
    domains: ['kode.amanchand.com.np'],
    compatibilityDate: '2026-12-01',
    entrypoint,
    assets: {
      notFoundHandling: 'single-page-application',
      runWorkerFirst: ['/api/*']
    },
    env: {
      JDOODLE_CLIENT_ID: bindings.secret(),
      JDOODLE_CLIENT_SECRET: bindings.secret()
    },
    observability: {
      enabled: true
    }
  }
});
