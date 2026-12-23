// Saves screenshots of the important pages with page.screenshot().
// Files are saved in evidence/screenshots/. Only fake users are used.
const { test, expect } = require('../../fixtures/testFixtures');
const { blockAds } = require('../../utils/blockAds');
const { createAccount, deleteAccount } = require('../../utils/accountApi');
const { createTestUser } = require('../../test-data/testUser');

const folder = 'evidence/screenshots';

test.describe('Screenshots', { tag: ['@evidence', '@regression'] }, () => {
  test.beforeEach(async ({ page }) => {
    // Several pages are opened in each test, so give it more time
    test.slow();
    await blockAds(page);
  });

  test('SHOT-001: homepage, products and product details', async ({ page, homePage, productsPage }) => {
    // Homepage. fullPage saves the whole page, not only the visible part.
    await homePage.open();
    await page.waitForLoadState('load');
    await expect(homePage.featuresItemsHeading).toBeVisible();
    await page.screenshot({ path: `${folder}/homepage.png`, fullPage: true });

    // Products page
    await productsPage.open();
    await page.waitForLoadState('load');
    await expect(productsPage.heading).toHaveText('All Products');
    await page.screenshot({ path: `${folder}/products-page.png`, fullPage: true });

    // Product details page
    await productsPage.openProductDetails(1);
    await page.waitForLoadState('load');
    await expect(productsPage.detailsName).toHaveText('Blue Top');
    await page.screenshot({ path: `${folder}/product-details.png`, fullPage: true });
  });

  test('SHOT-002: login page, login error and registration page', async ({ page, loginPage }) => {
    const user = createTestUser();

    // Login page
    await loginPage.open();
    await page.waitForLoadState('load');
    await expect(loginPage.loginHeading).toBeVisible();
    await page.screenshot({ path: `${folder}/login-page.png`, fullPage: true });

    // Invalid login error. The browser hides the password with dots.
    await loginPage.login(user.email, user.password);
    await expect(loginPage.errorMessage).toBeVisible();
    await page.screenshot({ path: `${folder}/invalid-login-error.png`, fullPage: true });

    // Registration page. The form is not submitted, so no account is created.
    await loginPage.open();
    await loginPage.signupNameInput.fill(user.name);
    await loginPage.signupEmailInput.fill(user.email);
    await loginPage.signupButton.click();
    await expect(loginPage.createAccountButton).toBeVisible();
    await page.waitForLoadState('load');
    await page.screenshot({ path: `${folder}/registration-page.png`, fullPage: true });
  });

  test.describe('With an account', () => {
    let user;

    test.beforeEach(async ({ request }) => {
      user = createTestUser();
      const reply = await createAccount(request, user);
      expect(reply.responseCode).toBe(201);
    });

    test.afterEach(async ({ request }) => {
      const reply = await deleteAccount(request, user);
      expect(reply.responseCode).toBe(200);
    });

    test('SHOT-003: successful login, cart and checkout', async ({ page, loginPage, productsPage, cartPage, checkoutPage }) => {
      // Successful login
      await loginPage.open();
      await loginPage.login(user.email, user.password);
      await page.waitForURL('/');
      await expect(loginPage.loggedInText).toBeVisible();
      await page.screenshot({ path: `${folder}/successful-login.png` });

      // Shopping cart
      await productsPage.openProductDetails(1);
      await productsPage.addQuantityToCart('1');
      await expect(productsPage.cartMessage).toBeVisible();
      await cartPage.open();
      await page.waitForLoadState('load');
      await expect(cartPage.productName).toHaveText('Blue Top');
      await page.screenshot({ path: `${folder}/shopping-cart.png`, fullPage: true });

      // Checkout page
      await cartPage.proceedToCheckout();
      await page.waitForURL('/checkout');
      await expect(checkoutPage.deliveryAddress).toBeVisible();
      await page.screenshot({ path: `${folder}/checkout-page.png`, fullPage: true });
    });
  });
});
