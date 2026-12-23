// CONTROLLED HEALING DEMONSTRATION. This is not a website defect.
// The test originally used '#incorrect-email-locator', which was wrong on purpose.
// Healed: it now uses the login form's data-qa="login-email" attribute. The
// placeholder "Email Address" alone would also match the signup email field.
const { test, expect } = require('@playwright/test');
const { blockAds } = require('../../../utils/blockAds');

test('AI-HEAL-001: Login locator healing', { tag: ['@ai', '@healer'] }, async ({ page }) => {
  await blockAds(page);
  await page.goto('/login', { waitUntil: 'domcontentloaded' });

  const loginEmail = page.locator('[data-qa="login-email"]');
  await loginEmail.fill('student@example.com', { timeout: 10000 });

  await expect(loginEmail).toHaveValue('student@example.com');
});
