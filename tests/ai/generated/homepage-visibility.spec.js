// spec: specs/automation-exercise-test-plan.md
// seed: tests/seed.spec.js

const { test, expect } = require('@playwright/test');
const { blockAds } = require('../../../utils/blockAds');

test.describe('Homepage verification', () => {
  test('AI-GEN-001: Verify homepage visibility', { tag: ['@ai', '@generated'] }, async ({ page }) => {
    await blockAds(page);

    // 1. Open the home page
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveTitle('Automation Exercise');

    // 2. Check the header navigation
    const header = page.getByRole('banner');
    const links = ['Home', 'Products', 'Cart', 'Signup / Login', 'Test Cases', 'API Testing', 'Video Tutorials', 'Contact us'];
    for (const name of links) {
      await expect(header.getByRole('link', { name })).toBeVisible();
    }
    await expect(header.getByRole('link', { name: 'Logout' })).toHaveCount(0);
    await expect(header.getByRole('link', { name: 'Delete Account' })).toHaveCount(0);

    // 3. Check the main banner
    await expect(page.getByRole('heading', { name: 'Full-Fledged practice website for Automation Engineers' }).first()).toBeVisible();

    // 4. Check the page sections, down to the footer
    await expect(page.getByRole('heading', { name: 'Category' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Brands' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Features Items' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'recommended items' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Subscription' })).toBeVisible();
    await expect(page.locator('a[href="#Women"]')).toBeVisible();
    await expect(page.locator('a[href="#Men"]')).toBeVisible();
    await expect(page.locator('a[href="#Kids"]')).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Your email address' })).toBeVisible();
  });
});
