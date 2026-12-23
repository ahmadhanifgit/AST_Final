// CLEANED-UP version of a real Playwright Codegen recording.
// The original, unchanged recording is in evidence/codegen/original-codegen-output.js
//
// Changes made by hand:
// - removed: the advert click, repeated clicks, the checkout click and the second visit to Products
// - added: typing in the search box and searching, waiting for pages, and the expect() checks
const { test, expect } = require('@playwright/test');
const { blockAds } = require('../../utils/blockAds');

test('CODEGEN-001: search a product and add it to the cart', { tag: ['@codegen', '@regression'] }, async ({ page }) => {
  await blockAds(page);

  // Recorded: open the homepage and the products page
  await page.goto('https://automationexercise.com/', { waitUntil: 'domcontentloaded' });
  await page.getByRole('link', { name: 'Products' }).click();
  await page.waitForURL('/products', { waitUntil: 'domcontentloaded' });

  // Added by hand: the recording only clicked the search box. Type and search here.
  await page.getByPlaceholder('Search Product').fill('Men Tshirt');
  await page.locator('#submit_search').click();
  await expect(page.getByRole('heading', { name: 'Searched Products' })).toBeVisible();

  // Recorded: view the product and add it to the cart
  await page.getByRole('link', { name: 'View Product' }).first().click();
  await page.waitForURL('/product_details/2', { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await page.getByRole('button', { name: 'Continue Shopping' }).click();
  await page.getByRole('link', { name: 'Cart' }).click();

  // Added by hand: check the cart
  await expect(page).toHaveURL('/view_cart');
  await expect(page.getByRole('link', { name: 'Men Tshirt' })).toBeVisible();
});
