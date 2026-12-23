# Visual, Cross-Browser and Responsive Testing

## 1. Visual testing

| Question | Answer |
| --- | --- |
| What is visual regression testing? | Checking that the look of a page has not changed by accident |
| What is screenshot comparison? | Comparing two pictures pixel by pixel |
| What is a baseline screenshot? | The saved picture of the correct page. Also called the expected screenshot |
| What is an actual screenshot? | The new picture taken during the test |
| What is a difference screenshot? | A picture that shows the changed pixels in red |
| What is `toHaveScreenshot()`? | The Playwright check that takes a picture and compares it with the baseline |

```js
await expect(loginPage.loginForm).toHaveScreenshot('login-form.png');
```

### Difference between functional and visual testing

- **Functional:** does it work? Example: the Login button logs the user in.
- **Visual:** does it look right? Example: the Login button is still orange.

### Test cases

File: `tests/visual/visual.spec.js`

| ID | What is compared | Baseline file |
| --- | --- | --- |
| VIS-001 | Homepage. The slider is covered because its picture changes | `homepage-chromium-win32.png` |
| VIS-002 | Login form | `login-form-chromium-win32.png` |
| VIS-003 | Products page | `products-page-chromium-win32.png` |
| VIS-004 | Product details box | `product-details-chromium-win32.png` |
| VIS-005 | Cart table | `shopping-cart-chromium-win32.png` |
| VIS-006 | A red button must NOT match the login baseline | Uses the VIS-002 baseline |

- Baselines are in `tests/visual/visual.spec.js-snapshots/`. They are not in `.gitignore`, so Git will track them.
- The size is always 1280 x 720, in Chromium on Windows. The file name shows the browser and system.
- Adverts are blocked and Playwright stops CSS animations. The default (strict) comparison settings are used.
- Another system, such as Linux, draws text differently and needs its own baselines.

### How are baselines generated and updated?

```powershell
npm run test:visual:update
```

This saves new baselines. Use it the first time, or when the website was changed **on purpose**.
Never use it only to make a failed test pass. Look at the difference screenshot first.

To compare with the saved baselines:

```powershell
npm run test:visual
```

### Example of a real mismatch

We made the Login button red in our own browser. Playwright found 2483 different pixels.

| Expected | Actual | Difference |
| --- | --- | --- |
| ![Expected](../evidence/visual/mismatch-expected.png) | ![Actual](../evidence/visual/mismatch-actual.png) | ![Difference](../evidence/visual/mismatch-diff.png) |

After a real failure, these three pictures are in `test-results/` and in the HTML report.

## 2. Cross-browser testing

**What is it?** Running the same tests in different browsers.

**Why is it important?** Users have different browsers, and each engine can show or run a page differently.

| Project name | Engine used by |
| --- | --- |
| `chromium` | Chrome and Edge |
| `firefox` | Firefox |
| `webkit` | Safari |

The browsers are set in `projects` in `playwright.config.js`:

```js
{
  name: 'firefox',
  grep: /@crossbrowser/,
  use: { ...devices['Desktop Firefox'] },
},
```

`grep` means Firefox and WebKit run only tests with the `@crossbrowser` tag. Chromium runs all tests.

We reused existing tests and added a second ID:

| ID | Existing test | File in `tests/ui/` | Chromium | Firefox | WebKit |
| --- | --- | --- | --- | --- | --- |
| CB-001 Homepage | UI-001 | `smoke.spec.js` | Passed | Passed | Passed |
| CB-002 Login | UI-015 | `login.spec.js` | Passed | Passed | Passed |
| CB-003 Search | UI-005-3 | `products.spec.js` | Passed | Passed | Passed |
| CB-004 Product details | UI-006 | `products.spec.js` | Passed | Passed | Passed |
| CB-005 Add to cart | UI-007 | `cart.spec.js` | Passed | Passed on retry | Passed |

## 3. Responsive testing

**What is it?** Checking that a page works on different screen sizes.

**What is a viewport?** The visible part of a web page, measured as width x height.

**What is `page.setViewportSize()`?** The Playwright command that changes this size:

```js
await page.setViewportSize({ width: 390, height: 844 });
```

**Limit:** this only simulates the screen size. It does not test real touch, speed or mobile browsers, so real devices are still needed.

### Difference between cross-browser and responsive testing

- **Cross-browser:** same size, different browsers.
- **Responsive:** same browser, different sizes.

### Results

File: `tests/responsive/responsive.spec.js`. A `for...of` loop makes six tests for each device.

| ID | Check | Desktop 1920x1080 | Laptop 1366x768 | Tablet 768x1024 | Mobile 390x844 |
| --- | --- | --- | --- | --- | --- |
| RES-001 | Homepage layout | Passed | Passed | Passed | Passed |
| RES-002 | Navigation | Passed | Passed | Passed | Passed |
| RES-003 | Login form | Passed | Passed on retry | Passed | Passed |
| RES-004 | Product cards and details | Passed | Passed | Passed | Passed |
| RES-005 | Shopping cart | Passed | Passed | Passed | Passed |
| RES-006 | No horizontal overflow | Passed | Passed | **Failed** | Passed |

### Screenshots

Every run saves new pictures in `evidence/responsive/`: `homepage-` and `cart-` for each device.

| Homepage on mobile | Cart on tablet | Cart on mobile |
| --- | --- | --- |
| ![Homepage on mobile](../evidence/responsive/homepage-mobile.png) | ![Cart on tablet](../evidence/responsive/cart-tablet.png) | ![Cart on mobile](../evidence/responsive/cart-mobile.png) |

## 4. Website defects found

| No. | Defect | Found by |
| --- | --- | --- |
| 1 | **Tablet cart is too wide.** With a product in the cart, the page is 774px wide on a 768px screen, so it scrolls sideways | RES-006 Tablet |
| 2 | **Mobile cart hides information.** The total price is cut off and the delete button is outside the visible area. The user must scroll sideways inside the table | Looking at `cart-mobile.png` |

Defect 1 makes RES-006 Tablet **fail**. This is correct: the test found a real problem in the website.
We did not weaken the check. The test will pass when the website is fixed.
Defect 2 does not fail a test, because only the table scrolls and not the whole page.

## 5. Commands for the viva

| Command | What it runs |
| --- | --- |
| `npm run test:visual` | Compare with the baselines |
| `npm run test:visual:update` | Save new baselines |
| `npm run test:crossbrowser` | 5 tests in 3 browsers (15 runs) |
| `npm run test:responsive` | 6 tests on 4 sizes (24 runs) |
| `npm run test:chromium` | All tests in Chromium |
| `npm run test:firefox` | Cross-browser tests in Firefox |
| `npm run test:webkit` | Cross-browser tests in WebKit |
| `npm run report` | Opens the HTML report |

## 6. Requirements and test cases

| Requirement | Test cases |
| --- | --- |
| Visual regression and baselines | VIS-001 to VIS-005 |
| Unexpected changes are detected | VIS-006 and `evidence/visual/` |
| Cross-browser testing | CB-001 to CB-005 |
| Responsive testing | RES-001 to RES-006 on four sizes |
