// Tests for login and logout.
const { test, expect } = require('../../fixtures/testFixtures');
const { blockAds } = require('../../utils/blockAds');
const { createAccount, deleteAccount } = require('../../utils/accountApi');
const { createTestUser } = require('../../test-data/testUser');
const loginData = require('../../test-data/loginData.json');

test.describe('Login', () => {
  let user;

  // Runs once before the tests in this group: create a new account
  test.beforeAll(async ({ request }) => {
    user = createTestUser();
    const reply = await createAccount(request, user);
    expect(reply.responseCode).toBe(201);
  });

  // Runs before every test: stop adverts and open the login page
  test.beforeEach(async ({ page, loginPage }) => {
    await blockAds(page);
    await loginPage.open();
  });

  // Runs after every test: print the result
  test.afterEach(async ({}, testInfo) => {
    console.log(`${testInfo.title} -> ${testInfo.status}`);
  });

  // Runs once after the tests in this group: delete the account
  test.afterAll(async ({ request }) => {
    const reply = await deleteAccount(request, user);
    expect(reply.responseCode).toBe(200);
  });

  test.describe('Invalid login', () => {
    // Data-driven: the loop creates one test for each item in loginData.json
    for (const data of loginData) {
      test(`${data.id}: ${data.title}`, { tag: '@regression' }, async ({ page, loginPage }) => {
        // Arrange: some tests need the email of the account made in beforeAll
        let email = data.email;
        if (data.useRegisteredEmail) {
          email = user.email;
        }
        await expect(loginPage.errorMessage).toBeHidden();

        // Act
        await loginPage.login(email, data.password);

        // Assert: "none" means the website replies with an error.
        // "email" or "password" means the browser stops the form and selects the wrong box.
        if (data.invalidField === 'none') {
          await expect(loginPage.errorMessage).toBeVisible();
        }
        if (data.invalidField === 'email') {
          await expect(loginPage.invalidEmailInput).toBeFocused();
          await expect(loginPage.errorMessage).toBeHidden();
        }
        if (data.invalidField === 'password') {
          await expect(loginPage.invalidPasswordInput).toBeFocused();
          await expect(loginPage.errorMessage).toBeHidden();
        }
        await expect(page).toHaveURL('/login');
      });
    }
  });

  test.describe('Valid login', () => {
    // Runs after the outer beforeEach: log in
    test.beforeEach(async ({ page, loginPage }) => {
      await loginPage.login(user.email, user.password);
      // Wait until the website moves from /login to the homepage
      await page.waitForURL('/', { waitUntil: 'domcontentloaded' });
    });

    test('UI-015 / AUTH-002 / CB-002: valid login', { tag: ['@smoke', '@regression', '@crossbrowser'] }, async ({ homePage, loginPage }) => {
      // Assert: beforeEach has already submitted the login form
      await expect(loginPage.loggedInText).toHaveText(`Logged in as ${user.name}`);
      await expect(loginPage.logoutLink).toBeVisible();
      await expect(homePage.loginLink).toBeHidden();
    });

    test('AUTH-004: user stays visible on other pages and after reload', { tag: '@regression' }, async ({ page, homePage, loginPage }) => {
      // Act and Assert: the user name is shown on another page
      await homePage.goToProducts();
      await expect(loginPage.loggedInText).toHaveText(`Logged in as ${user.name}`);
      await expect(loginPage.deleteAccountLink).toBeVisible();

      // Act and Assert: the session is still active after a reload
      await page.reload({ waitUntil: 'domcontentloaded' });
      await expect(loginPage.loggedInText).toHaveText(`Logged in as ${user.name}`);
    });

    test('UI-016 / AUTH-005: logout', { tag: '@regression' }, async ({ page, homePage, loginPage }) => {
      // Act
      await loginPage.logout();
      await page.waitForURL('/login', { waitUntil: 'domcontentloaded' });

      // Assert
      await expect(homePage.loginLink).toBeVisible();
      await expect(loginPage.logoutLink).toBeHidden();
      await expect(loginPage.loggedInText).toBeHidden();

      // Assert: the session has really ended, so the homepage is logged out too
      await homePage.open();
      await expect(homePage.loginLink).toBeVisible();
      await expect(loginPage.loggedInText).toBeHidden();
    });
  });
});
