# Project Progress

Project: AhmadHanifASTFinal
Website under test: https://automationexercise.com/

Status words: **Not started**, **In progress**, **Done**.
A chunk is marked **Done** only after its tests have really been run.

| Chunk | Description | Status |
| --- | --- | --- |
| 01 | Project setup, configuration and homepage smoke test | Done |
| 02 | Fundamental Playwright testing (UI-001 to UI-016) | Done |
| 03 | Page Object Model with six page classes, plus checkout tests (UI-017 to UI-019) | Done |
| 04 | Fixtures, data-driven testing, authentication and sessions | Done |
| 05 | API testing, network interception and API mocking | Done |
| 06 | Visual, cross-browser and responsive testing | Done (1 website defect found) |
| 07 | Codegen, screenshots, videos, traces and HTML report | Done |
| 08 | To be added when the chunk is given | Not started |
| 09 | To be added when the chunk is given | Not started |
| 10 | To be added when the chunk is given | Not started |

## Chunk 01 checklist

- [x] Project folder and folder structure created
- [x] Node.js project initialized (`package.json`, `package-lock.json`)
- [x] `playwright.config.js` created with the baseURL
- [x] Homepage locators checked on the real website in a browser
- [x] `HomePage` page object and smoke test written
- [x] npm commands added
- [x] Node.js, npm and Git versions checked on Windows
- [x] Packages and Chromium browser installed on Windows (`npm run setup`)
- [x] Smoke test run against the real website (`npm run test:smoke`)

## Test results

| Date | Command | Browser | Result |
| --- | --- | --- | --- |
| 2026-12-23 | `npm run test:smoke` | Chromium | 1 passed (7.8s) |
| 2026-12-23 | `npm run test:ui` (run 1, 4 workers) | Chromium | 13 passed, 3 failed, 0 skipped |
| 2026-12-23 | `npm run test:ui` (run 2, 2 workers) | Chromium | 15 passed, 1 failed, 0 skipped |
| 2026-12-23 | `npm run test:ui` (run 3, 2 workers, 1 retry allowed) | Chromium | 16 passed, 0 failed, 0 skipped, 0 flaky (56.3s) |
| 2026-12-23 | `npm run test:ui` (Chunk 02 recheck before Chunk 03) | Chromium | 14 passed, 2 flaky, 0 failed, 0 skipped |
| 2026-12-23 | `npm run test:ui` (Chunk 03, run 1) | Chromium | 16 passed, 1 flaky, 2 failed, 0 skipped |
| 2026-12-23 | `npm run test:ui` (Chunk 03, run 2) | Chromium | 16 passed, 3 flaky, 0 failed, 0 skipped |
| 2026-12-23 | `npm run test:ui` (Chunk 03, run 3, final) | Chromium | 17 passed, 2 flaky, 0 failed, 0 skipped (3.5m) |
| 2026-12-23 | `npm run test:ui` (Chunk 03 recheck before Chunk 04) | Chromium | 19 passed, 0 failed, 0 skipped, 0 flaky |
| 2026-12-23 | `npm run test:ui` (Chunk 04) | Chromium | 39 passed, 0 failed, 0 skipped, 0 flaky (4.8m) |
| 2026-12-23 | API and network tests only (Chunk 05) | Chromium | 22 passed, 0 failed, 0 skipped, 0 flaky (52.3s) |
| 2026-12-23 | `npm test` (all tests, Chunk 05 final) | Chromium | 61 passed, 0 failed, 0 skipped, 0 flaky (5.5m) |
| 2026-12-23 | `npm run test:visual:update` (Chunk 06, new baselines) | Chromium | 6 passed |
| 2026-12-23 | `npm run test:visual` (Chunk 06, comparison) | Chromium | 6 passed |
| 2026-12-23 | `npm test` (all tests, Chunk 06 final) | Chromium, Firefox, WebKit | 97 passed, 3 flaky, 1 failed, 0 skipped (10.3m) |
| 2026-12-23 | `npm run test:video` (Chunk 07) | Chromium | 4 passed |
| 2026-12-23 | `npm run test:trace` (Chunk 07) | Chromium | 1 passed |
| 2026-12-23 | `npm test` (all tests, Chunk 07 final) | Chromium, Firefox, WebKit | 102 passed, 1 flaky, 1 failed, 0 skipped (13.0m) |
| 2026-12-23 | CODEGEN-001 (run separately) | Chromium | 1 passed |

Versions used: Node.js v26.13.1, npm 11.20.0, Git 2.56.1, Playwright 1.66.1.

### Why runs 1 and 2 had failures

The website replied with "503: heavy load (queue full)". The saved traces show this for all 4 failures
(run 1: UI-006, UI-009, UI-014; run 2: UI-008). No assertion was changed.
`playwright.config.js` now uses 2 workers and allows 1 retry. Run 3 passed without using the retry.

## Chunk 02 checklist

- [x] Chunk 01 smoke test checked again before starting
- [x] Locators checked on the real website in a browser
- [x] Page objects, test data and helper functions written
- [x] 16 UI test cases written and run
- [x] Hooks, groups and tags added
- [x] HTML report created (`npm run report` opens it)
- [x] Requirements listed in `docs/CHUNK-02-COVERAGE.md`

## Chunk 03 checklist

- [x] Chunk 01 and Chunk 02 tests checked again before starting
- [x] Checkout and payment pages checked on the real website in a browser
- [x] Six Page Object classes: HomePage, LoginPage, ProductsPage, CartPage, CheckoutPage, ContactPage
- [x] UI-001 to UI-016 use the Page Objects (same IDs, checks, hooks and tags)
- [x] UI-017, UI-018 and UI-019 added for checkout
- [x] All 19 UI tests run and HTML report created
- [x] `docs/POM-EXPLANATION.md` written

### Notes about the Chunk 03 runs

"Flaky" means the first try failed and the second try passed.

- **Script error found and fixed:** in run 1, UI-012 and UI-017 failed because the test clicked a button before
  the new page's JavaScript was ready. The menu methods in `HomePage.js` now use `waitForURL()`.
- **Website problems:** every flaky result was caused by the website (503 "heavy load" replies, and one dropped
  connection in the final run). In the final run these were UI-004 and UI-019.
- UI-018 and UI-019 use `test.slow()` because they have many steps and the website can be slow.
- `SignupPage.js` and `ProductDetailsPage.js` from Chunk 02 were merged into `LoginPage.js` and `ProductsPage.js`.

## Chunk 04 checklist

- [x] Chunks 01 to 03 checked again before starting
- [x] Built-in fixtures: FIX-001 to FIX-004
- [x] Six custom fixtures in `fixtures/testFixtures.js`, used by the UI tests
- [x] Data-driven tests: invalid login (5), search (4), quantity (4)
- [x] AUTH-001 to AUTH-010, including saved and reused sessions
- [x] Test accounts and the saved session file are deleted after the tests
- [x] `docs/FIXTURES-AND-AUTHENTICATION.md` written, with requirement mapping

## Chunk 05 checklist

- [x] Chunks 01 to 04 tests passed before and after this chunk
- [x] Official API list and real replies checked before writing tests
- [x] API-001 to API-014: real API tests
- [x] API-015 to API-017: PATCH tests with a local mock API, because the website has no PATCH endpoint
- [x] NET-001 to NET-005: network interception and mocking
- [x] Test accounts deleted after the tests
- [x] New commands: `test:api`, `test:network`, `test:mock`
- [x] `docs/API-TESTING.md` written, with requirement mapping

## Chunk 06 checklist

- [x] Chunks 01 to 05 passed before this chunk (61 passed)
- [x] VIS-001 to VIS-006: five baselines created and compared
- [x] CB-001 to CB-005 in Chromium, Firefox and WebKit (15 runs)
- [x] RES-001 to RES-006 on four screen sizes (24 runs)
- [x] Screenshots saved in `evidence/responsive/` and `evidence/visual/`
- [x] `docs/VISUAL-AND-BROWSER-TESTING.md` written, with requirement mapping

### Notes about the Chunk 06 run

- 91 test cases, 101 runs in 3 browsers. 100 of 101 runs passed in the end (99.0%).
- **The failure is a website defect:** RES-006 Tablet. The cart page is 774px wide on a 768px screen. The check was not weakened.
- **The 3 flaky tests were website or connection problems:** RES-003 Laptop (520), UI-005-4 (503), CB-005 in Firefox (connection reset).

## Chunk 07 checklist

- [x] Codegen recorded by hand. Original script kept in `evidence/codegen/`
- [x] CODEGEN-001: cleaned-up test. The search and cart check were written by hand
- [x] SHOT-001 to SHOT-003: 9 screenshots in `evidence/screenshots/`
- [x] 4 videos in `evidence/videos/`, all played to the end
- [x] 1 trace in `evidence/traces/`, opened in Trace Viewer
- [x] Videos of failed tests are kept automatically (`video: 'retain-on-failure'`)
- [x] HTML report created
- [x] `docs/PLAYWRIGHT-TOOLS.md`, `docs/TEST-EVIDENCE.md` and `evidence/README.md` written

### Notes about the Chunk 07 run

- **Failed:** RES-006 Tablet, the same website defect as in Chunk 06 (cart page 774px wide on a 768px screen).
- **Flaky:** RES-003 Tablet, because the website replied 503.
- CODEGEN-001 was added while the full run was going, so it is not in that HTML report. The next `npm test` includes it.
- `npm run test:ui` now opens UI mode. The old command is `npm run test:ui-tests`.

Next: Chunk 08 (not started).
