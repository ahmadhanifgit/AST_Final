# API Testing, Network Interception and Mocking

Official API list: https://automationexercise.com/api_list (all 14 scenarios were checked on 2026-12-23)

## 1. Basics

| Question | Answer |
| --- | --- |
| What is an API? | A way for two programs to talk to each other |
| What is REST API testing? | Sending HTTP requests to an API and checking the replies, without using the web page |
| What is an HTTP request? | A message to the server: method, address and sometimes data |
| What is an HTTP response? | The reply from the server: status code, headers and body |

### HTTP methods

| Method | Purpose | Example |
| --- | --- | --- |
| GET | Read data | API-001 |
| POST | Send or create data | API-011 |
| PUT | Update by sending all fields | API-013 |
| PATCH | Update by sending only the changed fields | API-015 |
| DELETE | Remove data | API-012 |

### Difference between PUT and PATCH

- **PUT** sends the complete object, even the fields that stay the same. API-013 sends all account fields.
- **PATCH** sends only the change. API-015 sends only `{ price: 750 }`.

### HTTP status codes

| Code | Meaning |
| --- | --- |
| 200 | OK |
| 201 | Created |
| 400 | Bad request |
| 404 | Not found |
| 405 | Method not allowed |
| 500 | Server error |

### Application-level response codes

This website sends **HTTP status 200 for all 14 documented scenarios, even for errors**.
The real result is `responseCode` inside the JSON body. Our tests check both:

```js
expect(response.status()).toBe(200);     // HTTP status
const body = await response.json();
expect(body.responseCode).toBe(405);     // real result from the application
```

### Positive and negative testing

- **Positive:** correct input should work. Example: API-007, valid login.
- **Negative:** wrong input should give the correct error. Example: API-010, invalid login.

## 2. Playwright API tools

- **`request` fixture:** a built-in fixture that sends API requests. No page is needed.
- **`APIRequestContext`:** the type of the `request` object. It has the methods `get()`, `post()`, `put()`, `patch()` and `delete()`.

```js
const response = await request.post('/api/searchProduct', {
  form: { search_product: 'jeans' },
});
```

The short address works because `baseURL` is set in `playwright.config.js`.

## 3. Real API tests

Files: `tests/api/products-api.spec.js` and `tests/api/account-api.spec.js`

| ID | Method | Endpoint | Expected responseCode | Expected message or data | Result |
| --- | --- | --- | --- | --- | --- |
| API-001 | GET | `/api/productsList` | 200 | List of products | Passed |
| API-002 | POST | `/api/productsList` | 405 | This request method is not supported. | Passed |
| API-003 | GET | `/api/brandsList` | 200 | List of brands | Passed |
| API-004 | PUT | `/api/brandsList` | 405 | This request method is not supported. | Passed |
| API-005 | POST | `/api/searchProduct` | 200 | Only jeans products | Passed |
| API-006 | POST | `/api/searchProduct` | 400 | Bad request, search_product parameter is missing in POST request. | Passed |
| API-007 | POST | `/api/verifyLogin` | 200 | User exists! | Passed |
| API-008 | POST | `/api/verifyLogin` | 400 | Bad request, email or password parameter is missing in POST request. | Passed |
| API-009 | DELETE | `/api/verifyLogin` | 405 | This request method is not supported. | Passed |
| API-010 | POST | `/api/verifyLogin` | 404 | User not found! | Passed |
| API-011 | POST | `/api/createAccount` | 201 | User created! | Passed |
| API-012 | DELETE | `/api/deleteAccount` | 200 | Account deleted! Then the account is not found (404) | Passed |
| API-013 | PUT | `/api/updateAccount` | 200 | User updated! Then the new name and city are read back | Passed |
| API-014 | GET | `/api/getUserDetailByEmail` | 200 | Details of the test user | Passed |

**Accounts:** each test creates its own fake user with a unique email, and the account is deleted afterwards.

## 4. PATCH tests with a local mock API

**The website has no PATCH endpoint.** The official list does not contain one.
We also sent a PATCH request to `/api/productsList` and the reply was HTTP 405, `Method "PATCH" not allowed.`

So we made a very small API with Node.js in `utils/mockApiServer.js`. It runs only on this computer.
**These tests do not test the real website.**

`beforeEach` starts the server and `afterEach` stops it. File: `tests/api/patch.spec.js`

| ID | Test | Expected HTTP status | Result |
| --- | --- | --- | --- |
| API-015 | Update the price | 200, new price is 750 | Passed |
| API-016 | Other fields do not change | 200, same id, name and category | Passed |
| API-017 | Product does not exist | 404, Product not found | Passed |

## 5. Network interception

Network interception means the test catches a request from the page before it reaches the server.

| Tool | What it does |
| --- | --- |
| `page.route()` | Catches requests that match an address |
| `route.continue()` | Sends the request to the real server |
| `route.fulfill()` | Sends our own reply. The server gets nothing |
| `route.abort()` | Stops the request |
| `page.waitForResponse()` | Waits until a reply arrives |

The website pages do not call the public `/api/...` addresses in the parts we test.
The real request when adding a product is `GET /add_to_cart/1`, so we intercept that one.

File: `tests/ui/network.spec.js`

| ID | Test | Tool | Real or mock | Result |
| --- | --- | --- | --- | --- |
| NET-001 | Real request continues | `route.continue()` | Real | Passed |
| NET-002 | Successful reply | `route.fulfill()` status 200 | Mock | Passed |
| NET-003 | Error reply | `route.fulfill()` status 500 | Mock | Passed |
| NET-004 | Product images are blocked | `route.abort()` | Blocked | Passed |
| NET-005 | Wait for a real reply | `page.waitForResponse()` | Real | Passed |

## 6. API mocking

Mocking means using a fake reply in place of the real one.
It lets us test situations that are hard to create, such as a server error.

```js
await page.route('**/add_to_cart/1', async (route) => {
  await route.fulfill({
    status: 500,
    contentType: 'application/json',
    body: JSON.stringify({ message: 'Mock: server error' }),
  });
});
```

NET-002 proves that the reply is a mock: the page says the product was added, but the real cart is empty.

### Difference between real and mocked APIs

| Real API | Mocked API |
| --- | --- |
| Reply comes from the website | Reply comes from our own code |
| Shows that the server works | Shows how the page reacts |
| Can be slow or offline | Fast and always the same |

## 7. Requirements and test cases

| Requirement | Test cases |
| --- | --- |
| GET | API-001, API-003, API-014 |
| POST | API-002, API-005 to API-008, API-010, API-011 |
| PUT | API-004, API-013 |
| PATCH (local mock) | API-015, API-016, API-017 |
| DELETE | API-009, API-012 |
| Network interception | NET-001 to NET-005 |
| API mocking, custom status and JSON body | NET-002, NET-003 |

## 8. Commands and tags

| Command | What it runs |
| --- | --- |
| `npm run test:api` | All tests with `@api` |
| `npm run test:network` | Network interception tests |
| `npm run test:mock` | All tests with `@mock` (PATCH, NET-002, NET-003) |
| `npm run report` | Opens the HTML report |

## 9. Actual execution results

Date: 2026-12-23, browser: Chromium, command: `npm test`

| Group | Total | Passed | Failed | Skipped |
| --- | --- | --- | --- | --- |
| Real API tests | 14 | 14 | 0 | 0 |
| PATCH tests (local mock API) | 3 | 3 | 0 | 0 |
| Network tests | 5 | 5 | 0 | 0 |
| All project tests | 61 | 61 | 0 | 0 |
