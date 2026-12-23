// Tests for saving and reusing a login session.
const fs = require('fs');
const { test, expect } = require('../../fixtures/testFixtures');
const HomePage = require('../../pages/HomePage');
const LoginPage = require('../../pages/LoginPage');
const { blockAds } = require('../../utils/blockAds');
const { createAccount, deleteAccount } = require('../../utils/accountApi');
const { createTestUser } = require('../../test-data/testUser');

// The saved session. This file is private and is ignored by Git.
const authFile = 'playwright/.auth/user.json';

test('AUTH-006: a new visitor is not logged in', { tag: '@regression' }, async ({ page, homePage, loginPage }) => {
  // Arrange
  await blockAds(page);

  // Act
  await homePage.open();

  // Assert
  await expect(homePage.loginLink).toBeVisible();
  await expect(loginPage.loggedInText).toBeHidden();
  await expect(loginPage.logoutLink).toBeHidden();
  await expect(loginPage.deleteAccountLink).toBeHidden();
});

test.describe('Saved session', () => {
  let user;

  // Setup: create an account, log in once and save the session to a file
  test.beforeAll(async ({ browser, request }) => {
    user = createTestUser();
    const reply = await createAccount(request, user);
    expect(reply.responseCode).toBe(201);

    const context = await browser.newContext();
    const page = await context.newPage();
    const loginPage = new LoginPage(page);
    await blockAds(page);
    await loginPage.open();
    await loginPage.login(user.email, user.password);
    await page.waitForURL('/', { waitUntil: 'domcontentloaded' });

    await context.storageState({ path: authFile });
    await context.close();
  });

  // Cleanup: delete the account and the saved session file
  test.afterAll(async ({ request }) => {
    fs.rmSync(authFile, { force: true });
    const reply = await deleteAccount(request, user);
    expect(reply.responseCode).toBe(200);
  });

  // Do not log out in the tests below.
  // Logout ends the session on the server, so the saved file would stop working.

  test('AUTH-007: login session is saved to a file', { tag: '@regression' }, async () => {
    // Act: read the file that was saved in beforeAll
    const savedState = JSON.parse(fs.readFileSync(authFile, 'utf8'));
    const cookieNames = savedState.cookies.map((cookie) => cookie.name);

    // Assert: "sessionid" is the login cookie of this website
    expect(cookieNames).toContain('sessionid');
  });

  test('AUTH-008: saved session is reused without login', { tag: '@regression' }, async ({ browser }) => {
    // Arrange: a new context that starts with the saved session
    const context = await browser.newContext({ storageState: authFile });
    const page = await context.newPage();
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    await blockAds(page);

    // Act: open the homepage. The login form is never used.
    await homePage.open();

    // Assert: the user is logged in, also after a reload
    await expect(loginPage.loggedInText).toHaveText(`Logged in as ${user.name}`);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(loginPage.loggedInText).toHaveText(`Logged in as ${user.name}`);

    await context.close();
  });

  test('AUTH-009: logged-in and guest sessions are separate', { tag: '@regression' }, async ({ browser }) => {
    // Arrange: one context with the saved session and one empty context
    const userContext = await browser.newContext({ storageState: authFile });
    const guestContext = await browser.newContext();
    const userPage = await userContext.newPage();
    const guestPage = await guestContext.newPage();
    await blockAds(userPage);
    await blockAds(guestPage);

    // Act: open the same website in both
    await new HomePage(userPage).open();
    await new HomePage(guestPage).open();

    // Assert: only the first one is logged in
    await expect(new LoginPage(userPage).loggedInText).toBeVisible();
    await expect(new LoginPage(guestPage).loggedInText).toBeHidden();
    await expect(new HomePage(guestPage).loginLink).toBeVisible();

    await userContext.close();
    await guestContext.close();
  });
});
