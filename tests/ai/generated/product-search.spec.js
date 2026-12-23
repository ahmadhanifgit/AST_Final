// spec: specs/automation-exercise-test-plan.md
// seed: tests/seed.spec.js

const { test, expect } = require('@playwright/test');
const { blockAds } = require('../../../utils/blockAds');

test.describe('Product search', () => {
  test('AI-GEN-003: Search for a product', { tag: ['@ai', '@generated', '@comparison'] }, async ({ page }) => {
    await blockAds(page);
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    // 1. Click "Products" in the header
    await page.getByRole('link', { name: 'Products' }).click();
    await expect(page).toHaveURL(/\/products$/);
    await expect(page.getByRole('heading', { name: 'All Products' })).toBeVisible();

    // 2. Type "Blue Top" in the search box and click the search button
    await page.locator('#search_product').fill('Blue Top');
    await page.locator('#submit_search').click();

    // 3. Check the search results
    await expect(page).toHaveURL(/\?search=Blue%20Top$/);
    await expect(page.getByRole('heading', { name: 'Searched Products' })).toBeVisible();
    await expect(page.locator('.features_items .productinfo p')).toHaveText(['Blue Top']);
  });
});
