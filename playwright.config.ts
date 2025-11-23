import { defineConfig } from '@playwright/test';

export default defineConfig({
  timeout: 60_000,
  expect: {
    timeout: 10_000
  },
  use: {
    headless: true,
    viewport: { width: 1280, height: 720 },
    baseURL: 'https://www.saucedemo.com',
    actionTimeout: 10_000,
    navigationTimeout: 20_000
  }
});
