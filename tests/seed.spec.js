// Seed test: the official Playwright agents start from this page.
const { test, expect } = require('@playwright/test');
const { blockAds } = require('../utils/blockAds');

test.describe('Seed', () => {
  test('seed', { tag: '@ai' }, async ({ page }) => {
    await blockAds(page);
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveTitle('Automation Exercise');
  });
});
