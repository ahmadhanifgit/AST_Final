// Tests that watch, change or block network requests.
// The website sends GET /add_to_cart/1 when a product is added to the cart.
// It does not use its public /api/... addresses for this, so we intercept the real request.
const { test, expect } = require('../../fixtures/testFixtures');
const { blockAds } = require('../../utils/blockAds');

test.describe('Network interception', { tag: '@regression' }, () => {
  test.beforeEach(async ({ page }) => {
    await blockAds(page);
  });

  test('NET-001: intercept a real request and let it continue', async ({ page, productsPage, cartPage }) => {
    // Arrange: route.continue() sends the request to the real website
    let interceptedMethod = '';
    await page.route('**/add_to_cart/1', async (route) => {
      interceptedMethod = route.request().method();
      await route.continue();
    });
    await productsPage.open();

    // Act
    await productsPage.addFirstProductToCart();

    // Assert: we saw the request and the real cart was changed
    await expect(productsPage.cartMessage).toBeVisible();
    expect(interceptedMethod).toBe('GET');
    await cartPage.open();
    await expect(cartPage.productName).toHaveText('Blue Top');
  });

  test('NET-002: mock a successful response', { tag: '@mock' }, async ({ page, productsPage, cartPage }) => {
    // Arrange: route.fulfill() sends our own reply. The real server gets nothing.
    await page.route('**/add_to_cart/1', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Mock: product added' }),
      });
    });
    await productsPage.open();

    // Act
    const responsePromise = page.waitForResponse('**/add_to_cart/1');
    await productsPage.addFirstProductToCart();
    const response = await responsePromise;

    // Assert: the page received the mocked data and shows its success message
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.message).toBe('Mock: product added');
    await expect(productsPage.cartMessage).toBeVisible();

    // Assert: the real cart is empty, so the reply was really a mock
    await cartPage.open();
    await expect(cartPage.emptyCartMessage).toBeVisible();
    await expect(cartPage.cartRows).toHaveCount(0);
  });

  test('NET-003: mock an error response', { tag: '@mock' }, async ({ page, productsPage, cartPage }) => {
    // Arrange: reply with a custom error status
    await page.route('**/add_to_cart/1', async (route) => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Mock: server error' }),
      });
    });
    await productsPage.open();

    // Act
    const responsePromise = page.waitForResponse('**/add_to_cart/1');
    await productsPage.addFirstProductToCart();
    const response = await responsePromise;

    // Assert: the page received the error and shows no success message
    expect(response.status()).toBe(500);
    const body = await response.json();
    expect(body.message).toBe('Mock: server error');
    await expect(productsPage.cartMessage).toBeHidden();

    // Assert: nothing was added to the cart
    await cartPage.open();
    await expect(cartPage.emptyCartMessage).toBeVisible();
  });

  test('NET-004: block product images', async ({ page, productsPage }) => {
    // Arrange: route.abort() stops the request
    await page.route('**/get_product_picture/**', (route) => route.abort());
    const failedRequestPromise = page.waitForEvent('requestfailed', (request) =>
      request.url().includes('/get_product_picture/')
    );

    // Act
    await productsPage.open();
    const failedRequest = await failedRequestPromise;

    // Assert: an image was blocked, but the page still works
    expect(failedRequest.resourceType()).toBe('image');
    await expect(productsPage.heading).toHaveText('All Products');
    await expect(productsPage.productNames.first()).toHaveText('Blue Top');
  });

  test('NET-005: wait for a real response and check it', async ({ page, productsPage }) => {
    // Arrange
    await productsPage.openProductDetails(1);

    // Act: start waiting before the click
    const responsePromise = page.waitForResponse('**/add_to_cart/1?quantity=3');
    await productsPage.addQuantityToCart('3');
    const response = await responsePromise;

    // Assert
    expect(response.status()).toBe(200);
    expect(response.request().method()).toBe('GET');
    expect(response.request().resourceType()).toBe('xhr');
    await expect(productsPage.cartMessage).toBeVisible();
  });
});
