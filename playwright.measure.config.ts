import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  testMatch: '**/interactions.benchmark.ts',
  timeout: 600_000,
  workers: 1,
  use: {
    ...devices['Desktop Chrome'],
    baseURL: process.env['BENCHMARK_URL'],
    launchOptions: { executablePath: process.env['CHROME_PATH'] },
  },
});
