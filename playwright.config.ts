
import { defineConfig, devices } from '@playwright/test';
import { config } from './config/configReader';

// Specs using the shared real account must run sequentially.
const ACCOUNT_TOUCHING_TESTS = [
  'authentication/positive/halo-login.spec.ts',
  'authentication/positive/halo-logout.spec.ts',
  'authentication/positive/halo-profile-search.spec.ts',
  'authentication/negative/halo-session-invalidated-after-logout.spec.ts',
  'business-flows/positive/halo-search-and-view-ad.spec.ts',
];

export default defineConfig({
  testDir: './tests',

  timeout: config.timeouts.test,

  expect: {
    timeout: config.timeouts.expect,
  },

  fullyParallel: true,
  retries: config.isCi ? 2 : 0,
  workers: config.isCi ? 1 : undefined,

  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],

  use: {
    baseURL: config.baseUrl,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    headless: true,
    actionTimeout: config.timeouts.action,
  },

  projects: [
    {
      name: 'Chromium',
      use: { ...devices['Desktop Chrome'] },
      testIgnore: ACCOUNT_TOUCHING_TESTS,
    },
    {
      name: 'Chromium-account',
      use: { ...devices['Desktop Chrome'] },
      testMatch: ACCOUNT_TOUCHING_TESTS,
      fullyParallel: false,
      workers: 1,
    },
  ],
});
