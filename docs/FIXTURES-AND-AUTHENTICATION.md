# Fixtures, Data-Driven Testing and Authentication

## 1. Fixtures

### What are Playwright fixtures?

A fixture is something a test needs, prepared by Playwright before the test starts.
We ask for it by writing its name in the brackets:

```js
test('example', async ({ page }) => { ... });
```

### What are built-in fixtures?

These come with Playwright. We do not create them.

| Fixture | What it is | Example in this project |
| --- | --- | --- |
| `page` | One browser tab | FIX-001 |
| `context` | One browser session. Its tabs share cookies | FIX-002 |
| `browser` | The whole browser. It can create many contexts | FIX-003 |
| `request` | Sends API requests without a page | FIX-004 |

File: `tests/ui/builtin-fixtures.spec.js`

### What are custom fixtures?

These are fixtures we write ourselves. This project has six, one for each Page Object:
`homePage`, `loginPage`, `productsPage`, `cartPage`, `checkoutPage` and `contactPage`.

File: `fixtures/testFixtures.js`

### Difference between built-in and custom fixtures

| Built-in | Custom |
| --- | --- |
| Made by Playwright | Made by us |
| General: `page`, `browser` | For our project: `loginPage`, `cartPage` |
| Imported from `@playwright/test` | Imported from `fixtures/testFixtures.js` |

### What is test.extend()?

`test.extend()` takes the normal Playwright `test` and adds our own fixtures to it.

```js
const test = base.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
});
```

- `page` is the built-in fixture that our fixture needs.
- `use()` hands the new object to the test.

Before: `const loginPage = new LoginPage(page);` in every test.
After: write `loginPage` in the brackets.

When a test makes its own context (for example AUTH-008), it still uses `new LoginPage(page)`,
because the custom fixtures always belong to the normal `page`.

## 2. Data-driven testing

### What is data-driven testing?

The test steps are written once and run many times with different data.

```js
for (const data of productData.quantities) {
  test(`${data.id}: cart shows quantity ${data.quantity}`, async ({ productsPage }) => { ... });
}
```

The loop creates one separate test for each item, so each has its own ID and result.

### Why are JSON files used for test data?

- The data is separate from the code.
- A new test is added by adding one item to the file.
- JSON is easy to read and works in JavaScript with `require()`.

| File | Used for |
| --- | --- |
| `test-data/loginData.json` | Invalid login tests |
| `test-data/productData.json` | Search and quantity tests |
| `test-data/userData.json` | Fixed details of the fake user. `testUser.js` adds a unique email and password |

### What the website really does with invalid logins

| ID | Input | Result |
| --- | --- | --- |
| AUTH-003-1 | Valid email, wrong password | Website shows an error |
| AUTH-003-2 | Unregistered email | Website shows the same error |
| AUTH-003-3 | Invalid email format | Browser stops the form at the email box |
| AUTH-003-4 | Empty email | Browser stops the form at the email box |
| AUTH-003-5 | Empty password | Browser stops the form at the password box |

For the last three, no login request is sent. The test uses the CSS selector `:invalid` to find the rejected box.

### Search results

The website also searches in categories, so some results do not contain the search word.
The tests check the number of results and the first product.

## 3. Authentication and sessions

### What is authentication?

Checking who the user is. On this website it means logging in with an email and password.

### What is session management?

After login, the website gives the browser a cookie named `sessionid`.
The browser sends it with every page, so the user stays logged in. Logout ends the session.

### What is storageState?

A Playwright feature that saves the cookies and local storage of a context, for example to a file.

### Difference between browser, context and page

| Name | Meaning | Real life example |
| --- | --- | --- |
| `browser` | The browser program | Chrome |
| `context` | One separate session | One incognito window |
| `page` | One tab | A tab in that window |

### How authentication state is reused

1. Log in once and save the session:

```js
await context.storageState({ path: 'playwright/.auth/user.json' });
```

2. Start a new context with the saved session. No login is needed:

```js
const context = await browser.newContext({ storageState: 'playwright/.auth/user.json' });
const page = await context.newPage();
```

### How it works in this project

File: `tests/ui/session.spec.js`

- **Setup (`beforeAll`):** creates an account, logs in and saves the session.
- **Tests:** AUTH-007 checks the file, AUTH-008 reuses it, AUTH-009 compares a user with a guest.
- **Cleanup (`afterAll`):** deletes the saved file and the account.

**Important:** logout ends the session on the server. After logout the saved file does not work, so these tests never log out.

**Security:** `playwright/.auth/` is in `.gitignore`, because cookies are private.
No environment variables are needed, because every run creates and deletes its own accounts.

## 4. Test cases and requirements

| Requirement | Test cases | File in `tests/ui/` |
| --- | --- | --- |
| Built-in fixtures | FIX-001 to FIX-004 | `builtin-fixtures.spec.js` |
| Custom fixtures | All UI tests and AUTH-001 to AUTH-006, AUTH-010 | All files except the examples above |
| Data-driven: invalid login | AUTH-003-1 to AUTH-003-5 | `login.spec.js` |
| Data-driven: search | UI-005-1 to UI-005-4 | `products.spec.js` |
| Data-driven: quantity | UI-009-1 to UI-009-4 | `cart.spec.js` |
| `browser.newContext()` | FIX-003, AUTH-008, AUTH-009 | `builtin-fixtures.spec.js`, `session.spec.js` |
| `context.newPage()` | FIX-002, FIX-003, AUTH-008, AUTH-009 | `builtin-fixtures.spec.js`, `session.spec.js` |
| `context.storageState()` | AUTH-007 | `session.spec.js` |
| Reuse storageState | AUTH-008, AUTH-009 | `session.spec.js` |
| Separate user and guest contexts | AUTH-009 | `session.spec.js` |
| Session after reload | AUTH-004, AUTH-008 | `login.spec.js`, `session.spec.js` |
| Session after logout | AUTH-005 | `login.spec.js` |

### Authentication test IDs

| New ID | Old ID | Test |
| --- | --- | --- |
| AUTH-001 | UI-014 | Register a new account |
| AUTH-002 | UI-015 | Login with valid credentials |
| AUTH-003 | UI-004 | Login with invalid credentials (5 tests, UI-004 is AUTH-003-2) |
| AUTH-004 | - | Logged-in user is visible |
| AUTH-005 | UI-016 | Logout |
| AUTH-006 | - | New visitor is not logged in |
| AUTH-007 | - | Save the session |
| AUTH-008 | - | Reuse the session |
| AUTH-009 | - | Separate sessions |
| AUTH-010 | - | Delete the account |

UI-005 and UI-009 were changed into data-driven tests. The old search word ("Blue Top") and old quantity (4)
were replaced by the new lists.
