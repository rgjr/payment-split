import { defineConfig } from '@playwright/test';

const url = 'http://localhost:4173/payment-split/';

export default defineConfig({
  testDir: 'e2e',
  use: { baseURL: url },
  webServer: {
    command: 'npm run build && npm run preview',
    url
  }
});
