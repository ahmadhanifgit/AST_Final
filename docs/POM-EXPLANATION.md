# Page Object Model (POM)

## What is Page Object Model?

POM is a way to organise test code. Each page of the website gets its own class.
The class stores the locators of that page and the actions a user can do there.

## Why is POM used?

Without POM, the same locator is written in many tests. If the website changes, every test must be fixed.
With POM, the locator is in one file, so it is fixed once.

## Advantages of POM

- **Easy to maintain:** change a locator in one place.
- **Reusable:** many tests call the same method, such as `login()`.
- **Easy to read:** `cartPage.removeProduct()` explains itself.
- **Clear separation:** pages know *how* to do something, tests know *what* to check.

## The six Page Object classes

| Class | What it does | Main methods |
| --- | --- | --- |
| `HomePage` | Homepage, top menu links, subscription | `open()`, `goToProducts()`, `goToLogin()`, `goToCart()`, `goToContact()`, `subscribe()` |
| `LoginPage` | Login, registration, logout | `open()`, `login()`, `loginWithEnterKey()`, `registerAccount()`, `logout()`, `deleteAccount()` |
| `ProductsPage` | Search, product details, add to cart, categories, brands | `open()`, `searchProduct()`, `openFirstProduct()`, `openProductDetails()`, `addFirstProductToCart()`, `addQuantityToCart()`, `continueShopping()`, `openWomenDresses()`, `openPoloBrand()` |
| `CartPage` | Cart items, remove, start checkout | `open()`, `removeProduct()`, `proceedToCheckout()` |
| `CheckoutPage` | Delivery details, order summary, comment, payment, confirmation | `enterComment()`, `placeOrder()`, `pay()` |
| `ContactPage` | Contact form and file upload | `open()`, `fillForm()`, `uploadFile()`, `submitForm()` |

## What is constructor(page)?

```js
class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.locator('[data-qa="login-email"]');
  }
}
```

- The constructor runs automatically when we write `new LoginPage(page)`.
- `page` is the browser tab that Playwright gives to the test.
- `this.page = page` saves the tab so the methods can use it later.
- The locators are created here too. Playwright only searches for the element when it is used.

## Reusable locators and methods

- **Locator:** describes where an element is. Example: `this.loginButton`.
- **Method:** a group of steps with a name. Example: `login()` fills the email, fills the password and clicks the button.

`login()` is used for valid login (UI-015), logout (UI-016) and checkout (UI-018, UI-019), but it is written only once.

CSS and XPath locators are both used. The XPath examples are `detailsAvailability` and `detailsBrand` in `ProductsPage.js`.

## How test scripts use Page Objects

1. **Import** the class: `const LoginPage = require('../../pages/LoginPage');`
2. **Create** an object: `const loginPage = new LoginPage(page);`
3. **Act** with its methods: `await loginPage.login(email, password);`
4. **Assert** with its locators: `await expect(loginPage.errorMessage).toBeVisible();`

Since Chunk 04, steps 1 and 2 are done by custom fixtures in `fixtures/testFixtures.js`.
A test only writes `async ({ loginPage }) => { ... }`.

The `expect()` checks stay in the test files. This makes it easy to see what each test checks.

## Before and after

Before POM, the locators are inside the test:

```js
await page.goto('/login');
await page.locator('[data-qa="login-email"]').fill(email);
await page.locator('[data-qa="login-password"]').fill(password);
await page.locator('[data-qa="login-button"]').click();
await expect(page.getByText('Logged in as')).toBeVisible();
```

After POM, the test is shorter and easier to read:

```js
const loginPage = new LoginPage(page);
await loginPage.open();
await loginPage.login(email, password);
await expect(loginPage.loggedInText).toBeVisible();
```

## Test cases and their Page Objects

| Test case | Page Object classes |
| --- | --- |
| UI-001 Homepage visibility | HomePage |
| UI-002 Navigate to products | HomePage, ProductsPage |
| UI-003 Navigate to login | HomePage, LoginPage |
| UI-004 Invalid login | LoginPage |
| UI-005 Search for a product | ProductsPage |
| UI-006 Product details | ProductsPage |
| UI-007 Add product to cart | ProductsPage, CartPage |
| UI-008 Remove product from cart | ProductsPage, CartPage |
| UI-009 Product quantity | ProductsPage, CartPage |
| UI-010 Category navigation | HomePage, ProductsPage |
| UI-011 Brand navigation | HomePage, ProductsPage |
| UI-012 Contact form | HomePage, ContactPage |
| UI-013 Subscription | HomePage |
| UI-014 Registration | LoginPage |
| UI-015 Valid login | HomePage, LoginPage |
| UI-016 Logout | HomePage, LoginPage |
| UI-017 Checkout asks for login | HomePage, ProductsPage, CartPage |
| UI-018 Delivery details and order summary | LoginPage, ProductsPage, CartPage, CheckoutPage |
| UI-019 Complete a simulated order | LoginPage, ProductsPage, CartPage, CheckoutPage |
