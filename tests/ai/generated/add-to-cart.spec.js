// spec: specs/automation-exercise-test-plan.md
// seed: tests/seed.spec.js

const { test, expect } = require('@playwright/test');
const { blockAds } = require('../../../utils/blockAds');

test.describe('Add product to cart', () => {
  test('AI-GEN-005: Add a product to the cart', { tag: ['@ai', '@generated', '@comparison'] }, async ({ page }) => {
    await blockAds(page);

    // 1. Open /products and click "Add to cart" on "Blue Top"
    await page.goto('/products', { waitUntil: 'domcontentloaded' });
    await page.locator('.productinfo a[data-product-id="1"]').click();
    await expect(page.getByText('Your product has been added to cart.')).toBeVisible();

    // 2. Click "View Cart" in the popup
    await page.locator('#cartModal a[href="/view_cart"]').click();
    await expect(page).toHaveURL(/\/view_cart$/);

    // 3. Check the product in the cart
    const row = page.locator('#cart_info_table tbody tr');
    await expect(row).toHaveCount(1);
    await expect(row.getByRole('link', { name: 'Blue Top' })).toBeVisible();
    await expect(row.locator('.cart_price')).toHaveText('Rs. 500');
    await expect(row.locator('.cart_quantity')).toHaveText('1');
    await expect(row.locator('.cart_total')).toHaveText('Rs. 500');
  });
});
