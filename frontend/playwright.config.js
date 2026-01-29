const { defineConfig } = require('@playwright/test');

const isCI = !!process.env.CI;

module.exports = defineConfig({
  testDir: './tests/playwright',
  timeout: 60 * 1000,
  expect: {
    timeout: 10 * 1000,
  },
  retries: isCI ? 1 : 0,
  reporter: isCI
    ? [
        ['line'],
        ['html', { outputFolder: 'playwright-report', open: 'never' }],
      ]
    : [['list']],
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:3000',
    colorScheme: isCI ? 'light' : 'no-preference',
    launchOptions: {
      args: isCI
        ? ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
        : [],
    },
    trace: isCI ? 'on' : 'retain-on-failure',
    screenshot: isCI ? 'on' : 'only-on-failure',
    video: isCI ? 'on' : 'retain-on-failure',
  },
  webServer: {
    command: 'npm run serve',
    url: 'http://localhost:3000',
    reuseExistingServer: !isCI,
    timeout: 120 * 1000,
  },
});
