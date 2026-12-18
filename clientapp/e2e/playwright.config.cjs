const { defineConfig, devices } = require('@playwright/test');
const path = require('node:path');

module.exports = defineConfig({
  testDir: './specs',
  outputDir: './test-results',
  timeout: 45000,
  expect: { timeout: 12000 },
  retries: 0,
  workers: 1,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://127.0.0.1:4200',
    reducedMotion: 'reduce',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: 'npm run start -- --host 127.0.0.1 --port 4200 --configuration production',
    cwd: path.resolve(__dirname, '..'),
    url: 'http://127.0.0.1:4200',
    timeout: 180000,
    reuseExistingServer: false,
  },
});
