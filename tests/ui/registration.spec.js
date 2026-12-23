// Tests for creating and deleting an account.
const { test, expect } = require('../../fixtures/testFixtures');
const { blockAds } = require('../../utils/blockAds');
const { createAccount, deleteAccount } = require('../../utils/accountApi');
const { createTestUser } = require('../../test-data/testUser');

test.describe('Account', () => {
  let user;

  test.beforeEach(async ({ page }) => {
    user = createTestUser();
    await blockAds(page);
  });

  // Safety net: if the test stops early, the account is still deleted.
  // If the test already deleted it, the website just replies "not found".
  test.afterEach(async ({ request }) => {
    await deleteAccount(request, user);
  });

  test('UI-014 / AUTH-001: account registration', { tag: '@regression' }, async ({ page, loginPage }) => {
    // Arrange
    await loginPage.open();

    // Act: fill in both registration steps
    await loginPage.registerAccount(user);

    // Assert: the account exists and the user is logged in
    await expect(page).toHaveURL('/account_created');
    await expect(loginPage.accountCreatedHeading).toBeVisible();
    await loginPage.continueButton.click();
    await expect(loginPage.loggedInText).toHaveText(`Logged in as ${user.name}`);

    // Clean up: delete the account through the website
    await loginPage.deleteAccount();
    await expect(loginPage.accountDeletedHeading).toBeVisible();
  });

  test('AUTH-010: a deleted account cannot log in', { tag: '@regression' }, async ({ page, request, loginPage }) => {
    // Arrange: create an account and log in
    const reply = await createAccount(request, user);
    expect(reply.responseCode).toBe(201);
    await loginPage.open();
    await loginPage.login(user.email, user.password);
    await page.waitForURL('/', { waitUntil: 'domcontentloaded' });

    // Act: delete the account
    await loginPage.deleteAccount();
    await expect(loginPage.accountDeletedHeading).toBeVisible();

    // Assert: the same email and password do not work any more
    await loginPage.open();
    await loginPage.loginWithEnterKey(user.email, user.password);
    await expect(loginPage.errorMessage).toBeVisible();
  });
});
