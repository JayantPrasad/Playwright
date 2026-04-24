// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 6000,
  expect: {
    timeout: 5000,
  },
  use: {
    trace: 'on-first-retry',
    browserName: 'chromium',
    headless: false,
    reporter: 'html',
    screenshot: 'on',
    video: 'retain-on-failure', 
  },

  },
);

