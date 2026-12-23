// Tests for the shopping cart.
// Every test gets a new browser session, so the cart always starts empty.
const { test, expect } = require('../../fixtures/testFixtures');
const { blockAds } = require('../../utils/blockAds');
const productData = require('../../test-data/productData.json');

test.describe('Shopping cart', () => {
  test.beforeEach(async ({ page }) => {
    await blockAds(page);
  });

  test('UI-007 / CB-005: add product to cart', { tag: ['@smoke', '@regression', '@crossbrowser'] }, async ({ page, productsPage, cartPage }) => {
    // Arrange
    await productsPage.open();

    // Act: start waiting for the request BEFORE the click that sends it
    const responsePromise = page.waitForResponse('**/add_to_cart/1');
    await productsPage.addFirstProductToCart();
    const response = await responsePromise;

    // Assert: the server accepted the product and the message opens and closes
    expect(response.status()).toBe(200);
    await expect(productsPage.cartMessage).toBeVisible();
    await productsPage.continueShopping();
    await expect(productsPage.cartMessage).toBeHidden();

    // Assert: the product is in the cart
    await cartPage.open();
    await expect(cartPage.cartRows).toHaveCount(1);
    await expect(cartPage.productName).toHaveText('Blue Top');
  });

  test('UI-008: remove product from cart', { tag: '@regression' }, async ({ page, productsPage, cartPage }) => {
    // Arrange: put one product in the cart
    await productsPage.open();
    await productsPage.addFirstProductToCart();
    await expect(productsPage.cartMessage).toBeVisible();
    await cartPage.open();
    await expect(cartPage.cartRows).toHaveCount(1);

    // Act
    const responsePromise = page.waitForResponse('**/delete_cart/1');
    await cartPage.removeProduct();
    const response = await responsePromise;

    // Assert
    expect(response.status()).toBe(200);
    await expect(cartPage.cartRows).toHaveCount(0);
    await expect(cartPage.emptyCartMessage).toBeVisible();
  });

  // Data-driven: the loop creates one test for each quantity in productData.json
  for (const data of productData.quantities) {
    test(`${data.id}: cart shows quantity ${data.quantity}`, { tag: '@regression' }, async ({ productsPage, cartPage }) => {
      // Arrange
      await productsPage.openProductDetails(1);

      // Act
      await productsPage.addQuantityToCart(data.quantity);
      await expect(productsPage.cartMessage).toBeVisible();
      await cartPage.open();

      // Assert: total = quantity x Rs. 500
      await expect(cartPage.cartRows).toHaveCount(1);
      await expect(cartPage.price).toHaveText('Rs. 500');
      await expect(cartPage.quantity).toHaveText(data.quantity);
      await expect(cartPage.totalPrice).toHaveText(data.expectedTotal);
    });
  }
});
