import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  //testDir: './tests',
  testDir: '.',
  testMatch: '**/*.spec.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: 'json',
  use: {
    baseURL: process.env.BASE_URL || 'https://blazedemo.com/',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
