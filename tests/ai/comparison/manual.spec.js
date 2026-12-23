// MANUAL tests for the comparison. They reuse the project's Page Objects.
// The AI-generated tests for the same features are in tests/ai/generated/.
const { test, expect } = require('../../../fixtures/testFixtures');
const { blockAds } = require('../../../utils/blockAds');

test.describe('Manual tests for comparison', { tag: ['@ai', '@comparison'] }, () => {
  test.beforeEach(async ({ page }) => {
    await blockAds(page);
  });

  test('COMP-001: invalid login', async ({ page, loginPage }) => {
    await loginPage.open();
    await loginPage.login('student@example.com', 'wrong-password');
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(page).toHaveURL('/login');
  });

  test('COMP-002: product search', async ({ productsPage }) => {
    await productsPage.open();
    await productsPage.searchProduct('Blue Top');
    await expect(productsPage.heading).toHaveText('Searched Products');
    await expect(productsPage.productNames).toHaveText(['Blue Top']);
  });

  test('COMP-003: add product to cart', async ({ productsPage, cartPage }) => {
    await productsPage.openProductDetails(1);
    await productsPage.addToCartButton.click();
    await expect(productsPage.cartMessage).toBeVisible();
    await cartPage.open();
    await expect(cartPage.productName).toHaveText('Blue Top');
    await expect(cartPage.quantity).toHaveText('1');
  });
});
