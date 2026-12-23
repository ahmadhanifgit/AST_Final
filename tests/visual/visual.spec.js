// Visual tests: compare the page with a saved (baseline) screenshot.
// Baselines are in the folder "visual.spec.js-snapshots" next to this file.
const { test, expect } = require('../../fixtures/testFixtures');
const { blockAds } = require('../../utils/blockAds');

test.describe('Visual regression', { tag: ['@visual', '@regression'] }, () => {
  // Always use the same screen size, and stop adverts because they change every time
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await blockAds(page);
  });

  test('VIS-001: homepage appearance', async ({ page, homePage }) => {
    // Arrange: wait until the images are loaded
    await homePage.open();
    await page.waitForLoadState('load');
    await expect(homePage.logo).toBeVisible();
    await expect(homePage.featuresItemsHeading).toBeVisible();

    // Assert: cover the slider, because its picture changes every few seconds
    await expect(page).toHaveScreenshot('homepage.png', { mask: [homePage.slider] });
  });

  test('VIS-002: login form appearance', async ({ page, loginPage }) => {
    // Arrange
    await loginPage.open();
    await page.waitForLoadState('load');
    await expect(loginPage.loginForm).toBeVisible();

    // Assert
    await expect(loginPage.loginForm).toHaveScreenshot('login-form.png');
  });

  test('VIS-003: products page appearance', async ({ page, productsPage }) => {
    // Arrange
    await productsPage.open();
    await page.waitForLoadState('load');
    await expect(productsPage.productCards.first()).toBeVisible();

    // Assert
    await expect(page).toHaveScreenshot('products-page.png');
  });

  test('VIS-004: product details appearance', async ({ page, productsPage }) => {
    // Arrange
    await productsPage.openProductDetails(1);
    await page.waitForLoadState('load');
    await expect(productsPage.detailsName).toBeVisible();

    // Assert
    await expect(productsPage.detailsBox).toHaveScreenshot('product-details.png');
  });

  test('VIS-005: shopping cart appearance', async ({ page, productsPage, cartPage }) => {
    // Arrange: put one product in the cart
    await productsPage.openProductDetails(1);
    await productsPage.addQuantityToCart('1');
    await expect(productsPage.cartMessage).toBeVisible();
    await cartPage.open();
    await page.waitForLoadState('load');
    await expect(cartPage.cartRows).toHaveCount(1);

    // Assert
    await expect(cartPage.cartTable).toHaveScreenshot('shopping-cart.png');
  });

  test('VIS-006: a visual change is detected', async ({ page, loginPage }) => {
    // Arrange
    await loginPage.open();
    await page.waitForLoadState('load');
    await expect(loginPage.loginForm).toBeVisible();

    // Act: change the button colour in our browser only
    await loginPage.loginButton.evaluate((button) => {
      button.style.backgroundColor = 'red';
    });

    // Assert: the page must NOT match the baseline of VIS-002 any more
    await expect(loginPage.loginForm).not.toHaveScreenshot('login-form.png');
  });
});
