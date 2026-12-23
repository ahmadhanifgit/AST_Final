// spec: specs/automation-exercise-test-plan.md
// seed: tests/seed.spec.js

const { test, expect } = require('@playwright/test');
const { blockAds } = require('../../../utils/blockAds');

test.describe('Product details', () => {
  test('AI-GEN-004: Verify product details', { tag: ['@ai', '@generated'] }, async ({ page }) => {
    await blockAds(page);

    // 1. Open /products and click "View Product" under "Blue Top"
    await page.goto('/products', { waitUntil: 'domcontentloaded' });
    await page.locator('a[href="/product_details/1"]').click();
    await expect(page).toHaveURL(/\/product_details\/1$/);
    await expect(page).toHaveTitle('Automation Exercise - Product Details');

    // 2. Check the product information
    const details = page.locator('.product-information');
    await expect(details.getByRole('heading', { name: 'Blue Top' })).toBeVisible();
    await expect(details.getByText('Category: Women > Tops')).toBeVisible();
    await expect(details.getByText('Rs. 500')).toBeVisible();
    await expect(details).toContainText('Availability: In Stock');
    await expect(details).toContainText('Condition: New');
    await expect(details).toContainText('Brand: Polo');
    await expect(details.getByRole('spinbutton')).toHaveValue('1');
    await expect(details.getByRole('button', { name: 'Add to cart' })).toBeVisible();
  });
});
