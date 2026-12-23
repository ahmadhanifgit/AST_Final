// Simple examples of the four main built-in Playwright fixtures.
const { test, expect } = require('../../fixtures/testFixtures');
const ProductsPage = require('../../pages/ProductsPage');
const CartPage = require('../../pages/CartPage');
const { blockAds } = require('../../utils/blockAds');

test.describe('Built-in fixtures', () => {
  // page: one browser tab. Playwright opens a new one for every test.
  test('FIX-001: page opens the official test case list', { tag: '@regression' }, async ({ page }) => {
    // Act
    await page.goto('/test_cases', { waitUntil: 'domcontentloaded' });

    // Assert: the website lists 26 test cases
    await expect(page).toHaveTitle('Automation Practice Website for UI Testing - Test Cases');
    await expect(page.getByRole('link', { name: /^Test Case \d+/ })).toHaveCount(26);
  });

  // context: one browser session. All tabs in it share the same cookies.
  test('FIX-002: two tabs in one context share the cart', { tag: '@regression' }, async ({ context }) => {
    // Arrange: open two tabs in the same session
    const firstTab = await context.newPage();
    const secondTab = await context.newPage();
    const productsPage = new ProductsPage(firstTab);
    const cartPage = new CartPage(secondTab);
    await blockAds(firstTab);
    await blockAds(secondTab);

    // Act: add a product in the first tab
    await productsPage.open();
    await productsPage.addFirstProductToCart();
    await expect(productsPage.cartMessage).toBeVisible();

    // Assert: the second tab shows the same cart
    await cartPage.open();
    await expect(cartPage.productName).toHaveText('Blue Top');
  });

  // browser: the whole browser. It can create many separate sessions.
  test('FIX-003: two contexts have separate carts', { tag: '@regression' }, async ({ browser }) => {
    // Arrange: two sessions, like two different visitors
    const firstContext = await browser.newContext();
    const secondContext = await browser.newContext();
    const firstPage = await firstContext.newPage();
    const secondPage = await secondContext.newPage();
    const productsPage = new ProductsPage(firstPage);
    const firstCart = new CartPage(firstPage);
    const secondCart = new CartPage(secondPage);
    await blockAds(firstPage);
    await blockAds(secondPage);

    // Act: only the first visitor adds a product
    await productsPage.open();
    await productsPage.addFirstProductToCart();
    await expect(productsPage.cartMessage).toBeVisible();

    // Assert: the second visitor still has an empty cart
    await firstCart.open();
    await secondCart.open();
    await expect(firstCart.cartRows).toHaveCount(1);
    await expect(secondCart.cartRows).toHaveCount(0);
    await expect(secondCart.emptyCartMessage).toBeVisible();

    await firstContext.close();
    await secondContext.close();
  });

  // request: sends API requests without opening a page.
  test('FIX-004: request reads the product list', { tag: '@regression' }, async ({ request }) => {
    // Act
    const response = await request.get('/api/productsList');
    const body = await response.json();

    // Assert
    expect(response.status()).toBe(200);
    expect(body.responseCode).toBe(200);
    expect(body.products[0].name).toBe('Blue Top');
  });
});
