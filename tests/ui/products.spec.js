// Tests for searching and viewing products.
const { test, expect } = require('../../fixtures/testFixtures');
const { blockAds } = require('../../utils/blockAds');
const productData = require('../../test-data/productData.json');

test.describe('Products', () => {
  test.beforeEach(async ({ page }) => {
    await blockAds(page);
  });

  // Data-driven: the loop creates one test for each search in productData.json
  for (const search of productData.searches) {
    test(`${search.id}: search for "${search.keyword}"`, { tag: search.tags }, async ({ productsPage }) => {
      // Arrange
      await productsPage.open();

      // Act
      await productsPage.searchProduct(search.keyword);

      // Assert
      await expect(productsPage.heading).toHaveText('Searched Products');
      await expect(productsPage.productNames).toHaveCount(search.expectedCount);
      if (search.expectedCount > 0) {
        await expect(productsPage.productNames.first()).toHaveText(search.firstProduct);
      }
    });
  }

  test('UI-006 / CB-004: product details are shown', { tag: ['@regression', '@crossbrowser'] }, async ({ page, productsPage }) => {
    // Arrange
    await productsPage.open();

    // Act
    await productsPage.openFirstProduct();

    // Assert
    await expect(page).toHaveURL('/product_details/1');
    await expect(productsPage.detailsName).toHaveText('Blue Top');
    await expect(productsPage.detailsPrice).toHaveText('Rs. 500');
    await expect(productsPage.detailsAvailability).toHaveText('Availability: In Stock');
    await expect(productsPage.detailsBrand).toHaveText('Brand: Polo');
    await expect(productsPage.addToCartButton).toBeEnabled();
  });

  test('UI-010: category navigation', { tag: '@regression' }, async ({ page, homePage, productsPage }) => {
    // Arrange
    await homePage.open();
    await expect(productsPage.womenDressLink).toBeHidden();

    // Act
    await productsPage.openWomenDresses();

    // Assert
    await expect(page).toHaveURL('/category_products/1');
    await expect(productsPage.heading).toHaveText('Women - Dress Products');
    await expect(productsPage.productCards.first()).toBeVisible();
  });

  test('UI-011: brand navigation', { tag: '@regression' }, async ({ page, homePage, productsPage }) => {
    // Arrange
    await homePage.open();

    // Act
    await productsPage.openPoloBrand();

    // Assert: the sidebar says Polo has 6 products
    await expect(page).toHaveURL('/brand_products/Polo');
    await expect(productsPage.heading).toHaveText('Brand - Polo Products');
    await expect(productsPage.productCards).toHaveCount(6);
  });
});
