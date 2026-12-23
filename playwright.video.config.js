// Demonstration mode: record a video of four important tests, even when they pass.
// Normal runs use playwright.config.js, which keeps videos only for failed tests.
const { defineConfig } = require('@playwright/test');
const mainConfig = require('./playwright.config.js');

module.exports = defineConfig({
  // Copy all normal settings
  ...mainConfig,

  // Login, product search, add to cart and checkout
  grep: /AUTH-002|UI-005-1|UI-007|UI-019/,

  // Keep these files apart from the normal results
  outputDir: './test-results/video-demo',

  use: {
    ...mainConfig.use,
    video: 'on',
  },
});
