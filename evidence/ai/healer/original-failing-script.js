// CONTROLLED HEALING DEMONSTRATION. This is not a website defect.
// The locator '#incorrect-email-locator' is wrong on purpose.
const { test, expect } = require('@playwright/test');
const { blockAds } = require('../../../utils/blockAds');

test('AI-HEAL-001: Login locator healing', { tag: ['@ai', '@healer'] }, async ({ page }) => {
  await blockAds(page);
  await page.goto('/login', { waitUntil: 'domcontentloaded' });

  await page.locator('#incorrect-email-locator').fill('student@example.com', { timeout: 10000 });

  await expect(page.locator('#incorrect-email-locator')).toHaveValue('student@example.com');
});
