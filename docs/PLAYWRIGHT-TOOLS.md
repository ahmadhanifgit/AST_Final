# Playwright Tools

Run all commands inside the project folder.

## 1. Codegen

- **What is it?** A Playwright tool that records your clicks and typing and writes test code.
- **Why is it used?** To make a first version of a test quickly and to find good locators.
- **How does it work?** It opens a browser. For every action it chooses a locator, such as `getByRole()`, and writes one line of code.
- **Command:** `npm run test:codegen`
- **Files:** `evidence/codegen/`

| Codegen script | Script written by hand |
| --- | --- |
| Made quickly by recording | Takes more time |
| Locators are repeated in the test | Locators are in Page Objects |
| Few or no checks | Meaningful checks |
| Good starting point | Easier to maintain |

## 2. Screenshots

- **What is `page.screenshot()`?** A command that saves a picture of the page.
- **Purpose:** proof of how the page looked.
- **Full-page screenshot:** `fullPage: true` saves the whole page, also the part you must scroll to.

```js
await page.screenshot({ path: 'evidence/screenshots/homepage.png', fullPage: true });
```

| Automatic | Manual |
| --- | --- |
| Set in `playwright.config.js` | Written in the test |
| `screenshot: 'only-on-failure'` | `page.screenshot()` |
| Saved only when a test fails | Saved every time the line runs |

- **File:** `tests/ui/screenshots.spec.js`
- **Command:** `npx playwright test tests/ui/screenshots.spec.js --project=chromium`
- **Evidence:** `evidence/screenshots/`

## 3. Video recording

- **What is it?** Playwright films the browser during a test.
- **Why is it useful?** We can see what happened before a failure, without running the test again.

```js
use: { video: 'retain-on-failure' }
```

| Setting | Meaning |
| --- | --- |
| `'off'` | Never record |
| `'on'` | Record every test and keep every video |
| `'retain-on-failure'` | Record every test, but keep only the videos of failed tests |
| `'on-first-retry'` | Record only when a failed test runs again for the first time |

- **Normal setting:** `playwright.config.js` uses `'retain-on-failure'`.
- **Demonstration mode:** `playwright.video.config.js` uses `'on'` for four tests.
- **Command:** `npm run test:video` (new videos go to `test-results/video-demo/`)
- **Evidence:** `evidence/videos/`

## 4. Trace Viewer

- **What is it?** A tool that opens a recorded test and shows it step by step.
- **Purpose:** to find out why a test failed.
- **It shows:** actions, locators, page snapshots, network requests, console messages, time and errors.

```js
use: { trace: 'retain-on-failure' }
```

- **Record a trace:** `npm run test:trace` (saved in `test-results/trace-demo/`)
- **Open the saved trace:** `npx playwright show-trace evidence/traces/add-to-cart-UI-007.zip`
- **Evidence:** `evidence/traces/`

A trace can contain typed text and cookies. The saved trace is from a test without login, so it has no password.

### Difference between screenshots, videos and traces

| Tool | Shows | Best for |
| --- | --- | --- |
| Screenshot | One moment | How a page looks |
| Video | The whole test as a film | What happened |
| Trace | Every step with details | Why it happened |

## 5. HTML report

- **What is it?** A web page with the results of the last test run.
- **Purpose:** to see passed, failed, flaky and skipped tests, with time, browser, steps, errors and files.

```js
reporter: [['list'], ['html', { open: 'never' }]]
```

- **File:** `playwright.config.js`
- **Command:** `npm run report`
- **Report:** `playwright-report/index.html`

Every new run replaces the old report.

## 6. Running and debugging

| Mode | Meaning | Command |
| --- | --- | --- |
| Headless | The browser is hidden. This is the normal mode and it is faster | `npm test` |
| Headed | The browser window is visible | `npm run test:headed` |
| UI mode | A window where you choose tests, run them and see each step | `npm run test:ui` |
| Debug | The test stops at each step | `npm run test:debug` |

Run one test by its ID:

```
npx playwright test --grep UI-007 --project=chromium
```

**How to debug a failed test:** read the error in the report, look at the screenshot, then open the trace.
