# AhmadHanifASTFinal

[![Playwright Tests](https://github.com/ahmadhanifgit/AST_Final/actions/workflows/playwright.yml/badge.svg)](https://github.com/ahmadhanifgit/AST_Final/actions/workflows/playwright.yml)

Automated tests for a practice online shop. This is a university project for Software Engineering.

- **Website tested:** https://automationexercise.com/
- **Repository:** https://github.com/ahmadhanifgit/AST_Final

## Objectives

- Test the important features of a real website.
- Practise the main features of Playwright.
- Keep the code short and easy to explain.

## Tools and technologies

Playwright, JavaScript, Node.js, Git, GitHub Actions, Playwright MCP and the official Playwright agents.

## Architecture

```
Test file -> Fixture -> Page Object -> Website
```

1. A **test** describes what to check.
2. A **fixture** gives the test a ready Page Object.
3. A **Page Object** keeps the locators and actions of one page.

## Testing techniques

- UI tests, forms, login and checkout
- Page Object Model, fixtures and data-driven tests
- API tests, a mock server and network interception
- Visual, cross-browser and responsive tests
- Codegen, screenshots, videos, traces and HTML report
- AI testing with Playwright MCP and the Planner, Generator and Healer agents

## Installation

Install Node.js 20 or newer and Git first.

```
git clone https://github.com/ahmadhanifgit/AST_Final.git
cd AST_Final
npm ci
npx playwright install
npm test
```

`npm run setup` also installs the packages and the browsers in one step.

## Commands

| Command | What it does |
| --- | --- |
| `npm test` | Runs all tests |
| `npm run test:ui` | Opens Playwright UI mode, where tests are run by clicking |
| `npm run test:ui-tests` | Runs all UI tests (this was `test:ui` before Chunk 07) |
| `npm run test:codegen` | Opens the Codegen recording tool |
| `npm run test:video` | Records videos of four important tests |
| `npm run test:trace` | Runs one test and saves its trace |
| `npm run test:smoke` | Runs only tests tagged @smoke |
| `npm run test:regression` | Runs only tests tagged @regression |
| `npm run test:auth` | Runs only the authentication tests |
| `npm run test:api` | Runs only the API tests |
| `npm run test:network` | Runs only the network interception tests |
| `npm run test:mock` | Runs only the tests that use mocked replies |
| `npm run test:visual` | Compares pages with the saved screenshots |
| `npm run test:visual:update` | Saves new baseline screenshots |
| `npm run test:crossbrowser` | Runs the cross-browser tests in 3 browsers |
| `npm run test:responsive` | Runs the responsive tests on 4 screen sizes |
| `npm run test:chromium` | Runs all tests in Chromium |
| `npm run test:firefox` | Runs the cross-browser tests in Firefox |
| `npm run test:webkit` | Runs the cross-browser tests in WebKit |
| `npm run test:headed` | Runs all tests with the browser window visible |
| `npm run test:debug` | Runs tests step by step in the Playwright Inspector |
| `npm run report` | Opens the last HTML report |
| `npm run test:ai` | Runs all AI related tests |
| `npm run test:ai:generated` | Runs the tests written by the Generator Agent |
| `npm run test:ai:healer` | Runs the test repaired by the Healer Agent |
| `npm run test:ai:comparison` | Runs the manual and AI tests that are compared |

## HTML report

A report is created after every run. Open it with:

```
npx playwright show-report
```

## Folders

| Folder | Purpose |
| --- | --- |
| `pages/` | Page Objects: locators and actions for each page |
| `tests/ui/` | Browser tests |
| `tests/api/` | API tests |
| `tests/visual/` | Screenshot comparison tests |
| `tests/responsive/` | Mobile and tablet tests |
| `tests/codegen/` | Test made from a Codegen recording |
| `tests/ai/` | AI-generated, healed and comparison tests |
| `fixtures/` | Shared test setup |
| `test-data/` | Data used by the tests |
| `utils/` | Small helper functions |
| `docs/` | Project documents and progress |
| `evidence/` | Proof of real test runs |
| `specs/` | Written test plans |
| `.claude/agents/` | Official Playwright agents |
| `.github/workflows/` | GitHub Actions files |

## GitHub Actions

`.github/workflows/playwright.yml` runs the tests on every push and pull request to `main`. It can also be started by hand.
The report is saved as an artifact for 14 days. More details: `docs/GITHUB-AND-CICD.md`.

## Known limitations

- **RES-006 Tablet fails on purpose.** The cart page of the website is wider than a tablet screen. This is a real website defect, so `npm test` ends with an error.
- The website is public and sometimes replies `503`. A failed test is tried one more time.
- The visual baselines were made on Windows with Chromium. They work only there.
- The AI agents need Claude Code. The tests they created do not.

## How the smoke test works

1. `tests/ui/smoke.spec.js` gets a `HomePage` object from `fixtures/testFixtures.js`.
2. `pages/HomePage.js` opens the website and stores the locators.
3. The test uses `expect()` to check the title, logo, Home link and "Features Items" heading.

Progress is tracked in `docs/PROGRESS.md`.
