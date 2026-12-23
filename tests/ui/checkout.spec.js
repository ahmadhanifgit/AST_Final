// Tests for checkout. Only fake users and fake card data are used.
const { test, expect } = require('../../fixtures/testFixtures');
const { blockAds } = require('../../utils/blockAds');
const { createAccount, deleteAccount } = require('../../utils/accountApi');
const { createTestUser } = require('../../test-data/testUser');
const { testCard } = require('../../test-data/testCard');

test.describe('Checkout without login', () => {
  test('UI-017: checkout asks the user to log in', { tag: '@regression' }, async ({ page, homePage, productsPage, cartPage }) => {
    // Arrange: add one product as a guest
    await blockAds(page);
    await productsPage.open();
    await productsPage.addFirstProductToCart();
    await expect(productsPage.cartMessage).toBeVisible();
    await productsPage.continueShopping();
    await homePage.goToCart();
    await expect(cartPage.cartRows).toHaveCount(1);

    // Act
    await cartPage.proceedToCheckout();

    // Assert: the user stays on the cart page and sees a login link
    await expect(cartPage.loginRequiredMessage).toBeVisible();
    await expect(cartPage.registerLoginLink).toBeVisible();
    await expect(page).toHaveURL('/view_cart');
  });
});

test.describe('Checkout after login', () => {
  let user;

  // Every test gets its own account with one product in the cart
  test.beforeEach(async ({ page, request, loginPage, productsPage, cartPage }) => {
    // These tests have many steps, so give them more time when the website is slow
    test.slow();

    user = createTestUser();
    const reply = await createAccount(request, user);
    expect(reply.responseCode).toBe(201);

    await blockAds(page);
    await loginPage.open();
    await loginPage.login(user.email, user.password);
    await page.waitForURL('/', { waitUntil: 'domcontentloaded' });

    await productsPage.open();
    await productsPage.addFirstProductToCart();
    await expect(productsPage.cartMessage).toBeVisible();

    await cartPage.open();
    await cartPage.proceedToCheckout();
    await page.waitForURL('/checkout', { waitUntil: 'domcontentloaded' });
  });

  // Delete the account after every test
  test.afterEach(async ({ request }) => {
    const reply = await deleteAccount(request, user);
    expect(reply.responseCode).toBe(200);
  });

  test('UI-018: delivery details and order summary are correct', { tag: '@regression' }, async ({ checkoutPage }) => {
    // Arrange: beforeEach has already opened the checkout page

    // Assert: delivery details match the test user
    await expect(checkoutPage.deliveryName).toHaveText(`Mr. ${user.firstName} ${user.lastName}`);
    await expect(checkoutPage.deliveryAddress).toContainText(user.address);
    await expect(checkoutPage.deliveryCity).toHaveText(`${user.city} ${user.state} ${user.zipcode}`);
    await expect(checkoutPage.deliveryCountry).toHaveText(user.country);
    await expect(checkoutPage.deliveryPhone).toHaveText(user.mobileNumber);

    // Assert: order summary matches the cart
    await expect(checkoutPage.productName).toHaveText('Blue Top');
    await expect(checkoutPage.quantity).toHaveText('1');
    await expect(checkoutPage.totalAmount).toHaveText('Rs. 500');
  });

  test('UI-019: complete a simulated order', { tag: '@regression' }, async ({ page, checkoutPage }) => {
    // Arrange
    const comment = 'This is an automated test order.';

    // Act: add a comment and place the order
    await checkoutPage.enterComment(comment);
    await expect(checkoutPage.commentBox).toHaveValue(comment);
    await checkoutPage.placeOrder();
    await page.waitForURL('/payment', { waitUntil: 'domcontentloaded' });

    // Act: pay with fake card data
    await checkoutPage.pay(testCard);

    // Assert
    await expect(page).toHaveURL(/payment_done/);
    await expect(checkoutPage.orderPlacedHeading).toBeVisible();
    await expect(checkoutPage.confirmationMessage).toBeVisible();
  });
});
