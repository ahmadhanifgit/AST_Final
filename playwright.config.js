// This file holds the settings that Playwright uses for every test.
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  // Folder where Playwright looks for test files
  testDir: './tests',

  // Maximum time allowed for one complete test (60 seconds)
  timeout: 60000,

  // Maximum time an expect() check keeps retrying (10 seconds)
  expect: {
    timeout: 10000,
  },

  // Run 2 test files at a time. More than this can overload the public website.
  workers: 2,

  // The website sometimes replies "503 heavy load". Try a failed test one more time.
  // A test that passes on the second try is reported as "flaky", so it is not hidden.
  retries: 1,

  // "list" prints results in the terminal, "html" creates a report page
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],

  // Settings shared by all tests
  use: {
    // Lets tests write page.goto('/') instead of the full address
    baseURL: 'https://automationexercise.com/',

    // Save proof only when a test fails
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },

  // Browsers used to run the tests
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // Firefox and WebKit run only the tests with the @crossbrowser tag.
    // API and account tests do not need to run again in every browser.
    {
      name: 'firefox',
      grep: /@crossbrowser/,
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      grep: /@crossbrowser/,
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
