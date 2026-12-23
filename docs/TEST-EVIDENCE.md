# Test Evidence

Every file in this table exists and comes from a real run on 2026-12-23.

| Evidence ID | Test case | Type | File | Description | Status |
| --- | --- | --- | --- | --- | --- |
| EV-01 | SHOT-001 | Screenshot | `evidence/screenshots/homepage.png` | Homepage, full page | Passed |
| EV-02 | SHOT-001 | Screenshot | `evidence/screenshots/products-page.png` | Products page, full page | Passed |
| EV-03 | SHOT-001 | Screenshot | `evidence/screenshots/product-details.png` | Product details | Passed |
| EV-04 | SHOT-002 | Screenshot | `evidence/screenshots/login-page.png` | Login page | Passed |
| EV-05 | SHOT-002 | Screenshot | `evidence/screenshots/invalid-login-error.png` | Invalid login error | Passed |
| EV-06 | SHOT-002 | Screenshot | `evidence/screenshots/registration-page.png` | Registration page | Passed |
| EV-07 | SHOT-003 | Screenshot | `evidence/screenshots/successful-login.png` | Successful login | Passed |
| EV-08 | SHOT-003 | Screenshot | `evidence/screenshots/shopping-cart.png` | Shopping cart | Passed |
| EV-09 | SHOT-003 | Screenshot | `evidence/screenshots/checkout-page.png` | Checkout page | Passed |
| EV-10 | RES-001 Desktop | Screenshot | `evidence/responsive/homepage-desktop.png` | Desktop layout | Passed |
| EV-11 | RES-001 Mobile | Screenshot | `evidence/responsive/homepage-mobile.png` | Mobile layout | Passed |
| EV-12 | AUTH-002 | Video | `evidence/videos/login-AUTH-002.webm` | Valid login | Passed |
| EV-13 | UI-005-1 | Video | `evidence/videos/product-search-UI-005-1.webm` | Search for "Dress" | Passed |
| EV-14 | UI-007 | Video | `evidence/videos/add-to-cart-UI-007.webm` | Add product to cart | Passed |
| EV-15 | UI-019 | Video | `evidence/videos/checkout-UI-019.webm` | Complete a simulated order | Passed |
| EV-16 | UI-007 | Trace | `evidence/traces/add-to-cart-UI-007.zip` | Trace of add to cart | Passed |
| EV-17 | UI-007 | Screenshot | `evidence/traces/trace-viewer.png` | The trace opened in Trace Viewer | Passed |
| EV-18 | CODEGEN-001 | Codegen | `evidence/codegen/original-codegen-output.js` | Original recording, not changed | Recorded, not run |
| EV-19 | CODEGEN-001 | Codegen | `tests/codegen/generated.spec.js` | Cleaned-up test made from the recording | Passed |

## About the Codegen recording

The recording was made by hand with the real Codegen tool. It also contains an advert click and repeated clicks.
It has the click on the search box, but not the search itself or a check of the cart.
These two parts were **written by hand** in `tests/codegen/generated.spec.js` and are marked there.
No screenshot of the Codegen window was saved.
