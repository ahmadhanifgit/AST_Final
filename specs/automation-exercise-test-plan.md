# Automation Exercise Test Plan

## Application Overview

Automation Exercise (https://automationexercise.com/) is a practice online shop with a home page, login and signup, a product list with search, product detail pages, a cart, checkout with a payment form, and account logout and deletion. All behaviour and texts below were observed on the live site with Chromium on 2026-12-23.

Scenarios: PLAN-001 to PLAN-014. They cover homepage, invalid login, valid login, product search, product details, add to cart, remove from cart, quantity, checkout and logout.

How to read each scenario: the first item, "Scenario information", gives the Scenario ID, classification, objective, preconditions and test data. It is not a test action. The items after it are the test steps, with expected results.

General rules for every scenario:
- Start with a fresh browser (no cookies, logged out, empty cart) at https://automationexercise.com/. Scenarios can run in any order.
- Use synthetic data only. Never use real personal data or real card numbers.
- The site can reply with HTTP 503 under heavy load. If it does, reload the page. (No 503 was seen during this exploration.)
- Some headings appear in capital letters on screen (for example "SEARCHED PRODUCTS"). Match text without regard to case in Playwright.

Account setup (used when a precondition says "a registered test account"):
1. Open /login. Under "New User Signup!", enter Name "Test Student" and a unique email such as test.student.<timestamp>@example.com, then click "Signup".
2. On "Enter Account Information", fill the required fields: Password (generate one when the test runs; do not store it in this plan), First name "Test", Last name "Student", Address "1 Example Street", Country "Canada", State "Test State", City "Test City", Zipcode "00000", Mobile Number "0000000000".
3. Click "Create Account". "ACCOUNT CREATED!" is shown. Click "Continue". The header shows "Logged in as Test Student".

Account cleanup (after any scenario that created an account): while logged in, click "Delete Account" in the header. "ACCOUNT DELETED!" and "Your account has been permanently deleted!" are shown. If the scenario ended logged out, log in first.

## Test Scenarios

### 1. 1. Homepage verification

**Seed:** `tests/seed.spec.js`

#### 1.1. PLAN-001 Homepage loads with main sections

**File:** `tests/homepage/homepage-verification.spec.js`

**Steps:**
  1. Scenario information -- ID: PLAN-001. Classification: Positive. Objective: confirm the home page loads with its navigation and main sections. Preconditions: fresh browser, logged out. Test data: none.
  2. Open https://automationexercise.com/.
    - expect: The page title is "Automation Exercise".
  3. Check the header navigation.
    - expect: These links are shown: Home, Products, Cart, Signup / Login, Test Cases, API Testing, Video Tutorials, Contact us.
    - expect: "Logout" and "Delete Account" are not shown.
  4. Check the main banner.
    - expect: The heading "Full-Fledged practice website for Automation Engineers" is shown.
  5. Check the page sections, scrolling down to the footer.
    - expect: The headings "Category", "Brands", "Features Items", "recommended items" and "Subscription" are shown.
    - expect: The Category list contains Women, Men and Kids.
    - expect: The footer has a "Your email address" textbox.

### 2. 2. Invalid login

**Seed:** `tests/seed.spec.js`

#### 2.1. PLAN-002 Login with an unregistered email and wrong password

**File:** `tests/login/invalid-login.spec.js`

**Steps:**
  1. Scenario information -- ID: PLAN-002. Classification: Negative. Objective: confirm wrong credentials are rejected. Preconditions: fresh browser, logged out. Test data: email nobody.student.991@example.com (not registered), password WrongPass123.
  2. Click "Signup / Login" in the header.
    - expect: The URL ends with /login.
    - expect: The heading "Login to your account" is shown.
  3. Enter the test email and password in the login form and click "Login".
    - expect: The message "Your email or password is incorrect!" is shown.
    - expect: The URL still ends with /login.
    - expect: The header does not show "Logged in as".

#### 2.2. PLAN-003 Login with empty and badly formatted email

**File:** `tests/login/login-field-validation.spec.js`

**Steps:**
  1. Scenario information -- ID: PLAN-003. Classification: Negative. Objective: confirm the browser blocks an incomplete login form. Preconditions: fresh browser, logged out. Test data: empty fields; then email "abc" with password WrongPass123.
  2. Open /login and click "Login" with both login fields empty.
    - expect: The form is not submitted; the URL still ends with /login.
    - expect: The email field validation message is "Please fill out this field." (Chromium browser message).
  3. Enter "abc" as the email and WrongPass123 as the password, then click "Login".
    - expect: The form is not submitted.
    - expect: The email field validation message is "Please include an '@' in the email address. 'abc' is missing an '@'." (Chromium browser message).

### 3. 3. Valid login

**Seed:** `tests/seed.spec.js`

#### 3.1. PLAN-004 Login with a registered account

**File:** `tests/login/valid-login.spec.js`

**Steps:**
  1. Scenario information -- ID: PLAN-004. Classification: Positive. Objective: confirm a registered user can log in. Preconditions: a registered test account (see Account setup), then logged out. Test data: the email and run-time password of that account.
  2. Open /login.
    - expect: The heading "Login to your account" is shown.
  3. Enter the account email and password and click "Login".
    - expect: The home page opens.
    - expect: The header shows "Logged in as Test Student", "Logout" and "Delete Account".
    - expect: "Signup / Login" is no longer shown.
  4. Cleanup: click "Delete Account".
    - expect: "ACCOUNT DELETED!" is shown.

### 4. 4. Product search

**Seed:** `tests/seed.spec.js`

#### 4.1. PLAN-005 Search for an existing product

**File:** `tests/products/search-existing-product.spec.js`

**Steps:**
  1. Scenario information -- ID: PLAN-005. Classification: Positive. Objective: confirm search shows the matching product. Preconditions: fresh browser. Test data: search term "Winter Top".
  2. Click "Products" in the header.
    - expect: The URL ends with /products.
    - expect: The page title is "Automation Exercise - All Products".
    - expect: The heading "ALL PRODUCTS" is shown with a list of products.
  3. Type "Winter Top" in the search box and click the search button.
    - expect: The URL contains ?search=Winter%20Top.
    - expect: The heading "SEARCHED PRODUCTS" is shown.
    - expect: Exactly one product is listed: "Winter Top".

#### 4.2. PLAN-006 Search for a product that does not exist

**File:** `tests/products/search-no-results.spec.js`

**Steps:**
  1. Scenario information -- ID: PLAN-006. Classification: Negative. Objective: confirm an unknown term returns no products. Preconditions: fresh browser. Test data: search term "zzzznotaproduct".
  2. Open /products.
    - expect: The heading "ALL PRODUCTS" is shown.
  3. Type "zzzznotaproduct" in the search box and click the search button.
    - expect: The heading "SEARCHED PRODUCTS" is shown.
    - expect: No products are listed. No "no results" message was seen.

### 5. 5. Product details

**Seed:** `tests/seed.spec.js`

#### 5.1. PLAN-007 View product details

**File:** `tests/products/product-details.spec.js`

**Steps:**
  1. Scenario information -- ID: PLAN-007. Classification: Positive. Objective: confirm the details page shows the product information. Preconditions: fresh browser. Test data: product "Blue Top" (product ID 1).
  2. Open /products and click "View Product" under "Blue Top".
    - expect: The URL ends with /product_details/1.
    - expect: The page title is "Automation Exercise - Product Details".
  3. Check the product information.
    - expect: Shown: "Blue Top", "Category: Women > Tops", "Rs. 500", "Availability: In Stock", "Condition: New", "Brand: Polo".
    - expect: The Quantity field has the value 1.
    - expect: An "Add to cart" button is shown.

### 6. 6. Add product to cart

**Seed:** `tests/seed.spec.js`

#### 6.1. PLAN-008 Add two products to the cart

**File:** `tests/cart/add-to-cart.spec.js`

**Steps:**
  1. Scenario information -- ID: PLAN-008. Classification: Positive. Objective: confirm products can be added to the cart from the product list. Preconditions: fresh browser, empty cart. Test data: "Blue Top" (Rs. 500) and "Men Tshirt" (Rs. 400).
  2. Open /products and click "Add to cart" on "Blue Top".
    - expect: A popup shows "Added!" and "Your product has been added to cart." with "View Cart" and "Continue Shopping".
  3. Click "Continue Shopping", then click "Add to cart" on "Men Tshirt".
    - expect: The same "Added!" popup is shown.
  4. Click "View Cart" in the popup.
    - expect: The URL ends with /view_cart.
    - expect: Blue Top: price Rs. 500, quantity 1, total Rs. 500.
    - expect: Men Tshirt: price Rs. 400, quantity 1, total Rs. 400.

### 7. 7. Remove product from cart

**Seed:** `tests/seed.spec.js`

#### 7.1. PLAN-009 Remove products from the cart

**File:** `tests/cart/remove-from-cart.spec.js`

**Steps:**
  1. Scenario information -- ID: PLAN-009. Classification: Positive. Objective: confirm products can be removed and the empty cart message appears. Preconditions: fresh browser. Test data: "Blue Top" and "Men Tshirt".
  2. Add "Blue Top" and "Men Tshirt" from /products, then open /view_cart.
    - expect: Both products are listed.
  3. Click the X button on the "Blue Top" row.
    - expect: The Blue Top row disappears.
    - expect: The Men Tshirt row remains.
  4. Click the X button on the "Men Tshirt" row.
    - expect: The message "Cart is empty! Click here to buy products." is shown.

### 8. 8. Product quantity verification

**Seed:** `tests/seed.spec.js`

#### 8.1. PLAN-010 Cart shows the chosen quantity and total

**File:** `tests/cart/product-quantity.spec.js`

**Steps:**
  1. Scenario information -- ID: PLAN-010. Classification: Positive. Objective: confirm the cart quantity and total are correct, including when the same product is added again. Preconditions: fresh browser, empty cart. Test data: "Blue Top" (Rs. 500), quantity 4, then 1 more.
  2. Open /product_details/1, set Quantity to 4 and click "Add to cart".
    - expect: The "Added!" popup is shown.
  3. Click "View Cart".
    - expect: Blue Top: price Rs. 500, quantity 4, total Rs. 2000.
  4. Open /product_details/1 again, keep Quantity 1, click "Add to cart", then "View Cart".
    - expect: There is still one Blue Top row.
    - expect: Quantity is 5 and total is Rs. 2500.

#### 8.2. PLAN-011 Quantity of zero or a negative number (suspected defect)

**File:** `tests/cart/invalid-quantity.spec.js`

**Steps:**
  1. Scenario information -- ID: PLAN-011. Classification: Negative. Objective: check how the site handles an invalid quantity. Preconditions: fresh browser, empty cart. Test data: "Blue Top", quantity 0, then -1. Note: the Quantity field declares a minimum of 1. The site should reject these values (proposed requirement, to be confirmed by the team), but it was observed to accept them. An automated test asserting rejection is expected to fail until this is fixed.
  2. Open /product_details/1, set Quantity to 0 and click "Add to cart".
    - expect: Proposed: the product is not added.
    - expect: Observed: the "Added!" popup appears.
  3. Open /view_cart.
    - expect: Proposed: the cart is empty.
    - expect: Observed: a Blue Top row with quantity 0 and total Rs. 0.
  4. Remove the row with the X button, then repeat the two steps above with quantity -1.
    - expect: Proposed: the product is not added.
    - expect: Observed: a Blue Top row with quantity -1 and total Rs. -500.

### 9. 9. Checkout functionality

**Seed:** `tests/seed.spec.js`

#### 9.1. PLAN-012 Logged-in user places an order

**File:** `tests/checkout/place-order.spec.js`

**Steps:**
  1. Scenario information -- ID: PLAN-012. Classification: Positive. Objective: confirm the full checkout flow with fake payment data. Preconditions: a registered test account (see Account setup), logged in, empty cart. Test data: 4 x "Blue Top" and 1 x "Men Tshirt" (total Rs. 2400); comment "Test order, please ignore."; Name on Card "Test Student", Card Number 0000000000000000, CVC 000, Expiration 12 / 2030 (all fake).
  2. Add 4 x Blue Top from /product_details/1 and 1 x Men Tshirt from /products. Open /view_cart and click "Proceed To Checkout".
    - expect: The URL ends with /checkout.
    - expect: "Address Details" shows the delivery and billing addresses of the test account.
    - expect: "Review Your Order" lists both products and "Total Amount" Rs. 2400.
  3. Type the comment in the text area and click "Place Order".
    - expect: The URL ends with /payment.
    - expect: The "Payment" form shows Name on Card, Card Number, CVC, Expiration and a "Pay and Confirm Order" button.
  4. Click "Pay and Confirm Order" with all fields empty.
    - expect: The form is not submitted.
    - expect: The Name on Card validation message is "Please fill out this field.".
  5. Fill in the fake payment data and click "Pay and Confirm Order".
    - expect: The URL contains /payment_done/2400.
    - expect: "ORDER PLACED!" and "Congratulations! Your order has been confirmed!" are shown.
    - expect: "Download Invoice" and "Continue" are shown.
  6. Open /view_cart.
    - expect: "Cart is empty!" is shown.
  7. Cleanup: click "Delete Account".
    - expect: "ACCOUNT DELETED!" is shown.

#### 9.2. PLAN-013 Guest cannot check out

**File:** `tests/checkout/guest-checkout-blocked.spec.js`

**Steps:**
  1. Scenario information -- ID: PLAN-013. Classification: Negative. Objective: confirm a logged-out visitor is asked to register or log in. Preconditions: fresh browser, logged out. Test data: "Blue Top".
  2. Add "Blue Top" from /products and open /view_cart.
    - expect: Blue Top is listed.
  3. Click "Proceed To Checkout".
    - expect: A popup titled "Checkout" shows "Register / Login account to proceed on checkout."
    - expect: The popup offers "Register / Login" and "Continue On Cart".
    - expect: The URL still ends with /view_cart.

### 10. 10. Logout

**Seed:** `tests/seed.spec.js`

#### 10.1. PLAN-014 Logout ends the session

**File:** `tests/login/logout.spec.js`

**Steps:**
  1. Scenario information -- ID: PLAN-014. Classification: Positive. Objective: confirm logout ends the session. Preconditions: a registered test account (see Account setup), logged in. Test data: that account.
  2. Confirm the header, then click "Logout".
    - expect: Before the click the header shows "Logged in as Test Student".
    - expect: After the click the URL ends with /login.
    - expect: The header shows "Signup / Login"; "Logout", "Delete Account" and "Logged in as" are gone.
  3. Press the browser Back button and reload the page.
    - expect: The user is still logged out: the header shows "Signup / Login".
  4. Cleanup: log in again and click "Delete Account".
    - expect: "ACCOUNT DELETED!" is shown.
