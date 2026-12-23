# Chunk 02: Fundamental Playwright Testing

This page shows where each requirement is used.
Page objects are in `pages/`. Tests are in `tests/ui/`.
File names were updated in Chunk 03. UI-005 and UI-009 became data-driven in Chunk 04 (see `docs/FIXTURES-AND-AUTHENTICATION.md`). The checkout tests (UI-017 to UI-019) are listed in `docs/POM-EXPLANATION.md`.

## Test cases

The last column is the matching scenario on https://automationexercise.com/test_cases

| ID | Test case | File | Tags | Official scenario |
| --- | --- | --- | --- | --- |
| UI-001 | Homepage visibility | `smoke.spec.js` | @smoke @regression | First steps of every case |
| UI-002 | Navigate to products page | `navigation.spec.js` | @smoke @regression | Test Case 8 |
| UI-003 | Navigate to login page | `navigation.spec.js` | @smoke @regression | Test Cases 1 and 2 |
| UI-004 | Invalid login | `login.spec.js` | @regression | Test Case 3 |
| UI-005 | Search for a product | `products.spec.js` | @regression | Test Case 9 |
| UI-006 | Product details | `products.spec.js` | @regression | Test Case 8 |
| UI-007 | Add product to cart | `cart.spec.js` | @smoke @regression | Test Case 12 |
| UI-008 | Remove product from cart | `cart.spec.js` | @regression | Test Case 17 |
| UI-009 | Product quantity | `cart.spec.js` | @regression | Test Case 13 |
| UI-010 | Category navigation | `products.spec.js` | @regression | Test Case 18 |
| UI-011 | Brand navigation | `products.spec.js` | @regression | Test Case 19 |
| UI-012 | Contact form submission | `forms.spec.js` | @regression | Test Case 6 |
| UI-013 | Subscription | `forms.spec.js` | @regression | Test Case 10 |
| UI-014 | Account registration | `registration.spec.js` | @regression | Test Case 1 |
| UI-015 | Valid login | `login.spec.js` | @smoke @regression | Test Case 2 |
| UI-016 | Logout | `login.spec.js` | @regression | Test Case 4 |

## Requirements

### 1. Locators

| Requirement | Example | Used by |
| --- | --- | --- |
| CSS selector | `#submit_search` in `ProductsPage.js` | UI-005 |
| XPath selector | `detailsAvailability` and `detailsBrand` in `ProductsPage.js` | UI-006 |
| `getByRole()` | `loginHeading` in `LoginPage.js` | UI-003 |
| `getByText()` | `errorMessage` in `LoginPage.js` | UI-004 |
| `getByPlaceholder()` | `searchBox` in `ProductsPage.js` | UI-005 |
| `locator()` | `cartRows` in `CartPage.js` | UI-007, UI-008, UI-009 |

### 2. Actions

| Requirement | Where | Used by |
| --- | --- | --- |
| `click()` | Most page objects | UI-002 and others |
| `fill()` | `LoginPage.js`, `ContactPage.js` | UI-004, UI-012 |
| `check()` | `registerAccount()` in `LoginPage.js` | UI-014 |
| `selectOption()` | `registerAccount()` in `LoginPage.js` | UI-014 |
| `hover()` | `addFirstProductToCart()` in `ProductsPage.js` | UI-007, UI-008 |
| `press()` | `loginWithEnterKey()` in `LoginPage.js` | AUTH-010 |
| `setInputFiles()` | `ContactPage.js` | UI-012 |

### 3. Assertions

| Requirement | Used by |
| --- | --- |
| `toBeVisible()` | UI-001 and others |
| `toBeHidden()` | UI-004, UI-007, UI-016 |
| `toHaveText()` | UI-005, UI-006, UI-009 |
| `toHaveURL()` | UI-002, UI-003, UI-010 |
| `toHaveTitle()` | UI-001, UI-002 |
| `toHaveCount()` | UI-005, UI-007, UI-008, UI-011 |
| `toBeEnabled()` | UI-003, UI-006 |

### 4. Auto-waiting and synchronization

| Requirement | Where | Used by |
| --- | --- | --- |
| Automatic waiting | `openWomenDresses()` in `ProductsPage.js`: `click()` waits for the menu to open | UI-010 |
| `waitForURL()` | `login.spec.js`, `registerAccount()` in `LoginPage.js` | UI-014, UI-015, UI-016 |
| `waitForResponse()` | Real requests `/add_to_cart/1` and `/delete_cart/1` in `cart.spec.js` | UI-007, UI-008 |
| No fixed delays | `waitForTimeout()` is never used | All tests |

### 5. Navigation

| Requirement | Used by |
| --- | --- |
| `page.goto()` | `open()` method of the page objects |
| `page.goBack()` | UI-002 |
| `page.reload()` | UI-002 |
| Website links | UI-002, UI-003, UI-010, UI-011 |

### 6. Test hooks (`login.spec.js`)

| Hook | What it does |
| --- | --- |
| `test.beforeAll()` | Creates one new test account |
| `test.beforeEach()` | Opens the login page before each test. The "Valid login" group also logs in |
| `test.afterEach()` | Prints the test result |
| `test.afterAll()` | Deletes the test account |

### 7. Groups and tags

- `test.describe()` groups the tests in every file except `smoke.spec.js`, which has one test.
- `@smoke`: a few quick, important tests. Run with `npm run test:smoke`.
- `@regression`: all tests. Run with `npm run test:regression`.
- `@api`: the API tests added in Chunk 05 (see `docs/API-TESTING.md`).

## Good to know

- **Test data:** `test-data/testUser.js` makes a new fake user each time. No real details are used.
- **Clean up:** UI-014 deletes its account on the website. The login tests delete theirs in `afterAll`.
- **Account helpers:** `utils/accountApi.js` only prepares and deletes accounts. It is not an API test.
- **Adverts:** `utils/blockAds.js` stops adverts because they can cover buttons.
- **Contact form:** the website shows the success message in the browser only. It does not send the form or the file to the server, so UI-012 checks the page, not the server.
- **Subscription:** this also works only in the browser, so UI-013 checks the message, not the server.
