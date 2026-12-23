// Tests for moving between pages.
const { test, expect } = require('../../fixtures/testFixtures');
const { blockAds } = require('../../utils/blockAds');

test.describe('Navigation', () => {
  // Runs before every test in this group
  test.beforeEach(async ({ page, homePage }) => {
    await blockAds(page);
    await homePage.open();
  });

  test('UI-002: navigate to products page', { tag: ['@smoke', '@regression'] }, async ({ page, homePage, productsPage }) => {
    // Arrange: the page objects come from the custom fixtures

    // Act: use a website link
    await homePage.goToProducts();

    // Assert
    await expect(page).toHaveURL('/products');
    await expect(page).toHaveTitle('Automation Exercise - All Products');
    await expect(productsPage.heading).toHaveText('All Products');

    // Act and Assert: reload keeps the same page open
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(productsPage.heading).toHaveText('All Products');

    // Act and Assert: go back returns to the homepage
    await page.goBack({ waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL('/');
    await expect(homePage.featuresItemsHeading).toBeVisible();
  });

  test('UI-003: navigate to login page', { tag: ['@smoke', '@regression'] }, async ({ page, homePage, loginPage }) => {
    // Arrange: the page objects come from the custom fixtures

    // Act
    await homePage.goToLogin();

    // Assert
    await expect(page).toHaveURL('/login');
    await expect(loginPage.loginHeading).toBeVisible();
    await expect(loginPage.signupHeading).toBeVisible();
    await expect(loginPage.loginButton).toBeEnabled();
  });
});
