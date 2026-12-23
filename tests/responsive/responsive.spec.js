// Responsive tests: open the website in four screen sizes.
// This only changes the size of the page. It does not replace testing on real phones and tablets.
const { test, expect } = require('../../fixtures/testFixtures');
const { blockAds } = require('../../utils/blockAds');

// sideBySide: should the first two products be next to each other?
const devices = [
  { name: 'Desktop', width: 1920, height: 1080, sideBySide: true },
  { name: 'Laptop', width: 1366, height: 768, sideBySide: true },
  { name: 'Tablet', width: 768, height: 1024, sideBySide: true },
  { name: 'Mobile', width: 390, height: 844, sideBySide: false },
];

// The loop creates the same six tests for every device
for (const device of devices) {
  test.describe(`${device.name} ${device.width}x${device.height}`, { tag: ['@responsive', '@regression'] }, () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize({ width: device.width, height: device.height });
      await blockAds(page);
    });

    test(`RES-001 ${device.name}: homepage layout`, async ({ page, homePage, productsPage }) => {
      // Act
      await homePage.open();
      await page.waitForLoadState('load');

      // Assert: important content is visible
      await expect(homePage.logo).toBeInViewport();
      await expect(homePage.featuresItemsHeading).toBeVisible();
      await expect(productsPage.productCards.first()).toBeVisible();

      // Assert: products are side by side on wide screens and stacked on mobile
      const firstCard = await productsPage.productCards.nth(0).boundingBox();
      const secondCard = await productsPage.productCards.nth(1).boundingBox();
      if (device.sideBySide) {
        expect(secondCard.x).toBeGreaterThan(firstCard.x);
        expect(secondCard.y).toBe(firstCard.y);
      } else {
        expect(secondCard.x).toBe(firstCard.x);
        expect(secondCard.y).toBeGreaterThan(firstCard.y);
      }

      // Save proof
      await page.screenshot({ path: `evidence/responsive/homepage-${device.name.toLowerCase()}.png` });
    });

    test(`RES-002 ${device.name}: navigation`, async ({ page, homePage }) => {
      // Arrange
      await homePage.open();

      // Assert: the whole link is on the screen (ratio 1 = 100%)
      await expect(homePage.productsLink).toBeInViewport({ ratio: 1 });
      await expect(homePage.cartLink).toBeInViewport({ ratio: 1 });
      await expect(homePage.loginLink).toBeInViewport({ ratio: 1 });
      await expect(homePage.contactLink).toBeInViewport({ ratio: 1 });

      // Act and Assert: the menu works
      await homePage.goToProducts();
      await expect(page).toHaveURL('/products');
    });

    test(`RES-003 ${device.name}: login form`, async ({ loginPage }) => {
      // Arrange: this user is not registered
      await loginPage.open();
      await expect(loginPage.emailInput).toBeInViewport({ ratio: 1 });
      await expect(loginPage.passwordInput).toBeInViewport({ ratio: 1 });
      await expect(loginPage.loginButton).toBeInViewport({ ratio: 1 });

      // Act
      await loginPage.login('not.registered.ast.student.7391@example.com', 'any-password');

      // Assert: the form was sent and the website replied
      await expect(loginPage.errorMessage).toBeVisible();
    });

    test(`RES-004 ${device.name}: product cards and details`, async ({ page, productsPage }) => {
      // Arrange
      await productsPage.open();
      await expect(productsPage.productCards.first()).toBeVisible();

      // Act
      await productsPage.openFirstProduct();
      await page.waitForURL('/product_details/1', { waitUntil: 'domcontentloaded' });

      // Assert
      await expect(productsPage.detailsName).toHaveText('Blue Top');
      await expect(productsPage.detailsPrice).toBeVisible();
      await productsPage.addToCartButton.scrollIntoViewIfNeeded();
      await expect(productsPage.addToCartButton).toBeInViewport({ ratio: 1 });
    });

    test(`RES-005 ${device.name}: shopping cart`, async ({ page, productsPage, cartPage }) => {
      // Arrange
      await productsPage.openProductDetails(1);

      // Act: add two pieces
      await productsPage.addQuantityToCart('2');
      await expect(productsPage.cartMessage).toBeVisible();
      await cartPage.open();
      await page.waitForLoadState('load');

      // Assert
      await expect(cartPage.productName).toHaveText('Blue Top');
      await expect(cartPage.quantity).toHaveText('2');
      await expect(cartPage.totalPrice).toHaveText('Rs. 1000');
      await page.screenshot({ path: `evidence/responsive/cart-${device.name.toLowerCase()}.png` });

      // Act and Assert: the product can be removed
      await cartPage.removeProduct();
      await expect(cartPage.emptyCartMessage).toBeVisible();
    });

    test(`RES-006 ${device.name}: no horizontal overflow`, async ({ page, productsPage }) => {
      // Five pages are opened, so give the test more time
      test.slow();

      // Arrange: put a product in the cart, so the cart page is not empty
      await productsPage.openProductDetails(1);
      await productsPage.addQuantityToCart('1');
      await expect(productsPage.cartMessage).toBeVisible();

      const addresses = ['/', '/login', '/products', '/product_details/1', '/view_cart'];
      for (const address of addresses) {
        // Act
        await page.goto(address);
        const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth);

        // Assert: soft means the test also checks the remaining pages after a failure
        expect.soft(pageWidth, `Page width of ${address}`).toBeLessThanOrEqual(device.width);
      }
    });
  });
}
