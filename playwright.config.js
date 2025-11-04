import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',  // tells Playwright where your test files are
  reporter: [['html', { outputFolder: 'playwright-report' }]], // generates HTML report
});


