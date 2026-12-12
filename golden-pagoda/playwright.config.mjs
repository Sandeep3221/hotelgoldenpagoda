import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 2,
  use: {
    baseURL: 'http://localhost:3100',
    viewport: { width: 1440, height: 1000 },
    launchOptions: { channel: process.env.PLAYWRIGHT_CHANNEL || undefined },
  },
  webServer: {
    command: 'node node_modules/next/dist/bin/next start --port 3100',
    url: 'http://localhost:3100',
    reuseExistingServer: false,
  },
});
