# Playwright UI + API tests

The Playwright version of `Selenium-Projects-nodeJs-CucumberJs`, written in TypeScript and run with the Playwright Test runner. It uses no Cucumber.js, selenium-webdriver or browser drivers: the only dependencies are `@playwright/test`, `typescript` and `@types/node`.

The test runs against the **Memory Makers** site in this workspace (`../design-system/style-guide.html`). The original Gherkin steps are kept as named `test.step`s, so the report still reads like the feature file:

| Step | What it does |
|---|---|
| Given User visits app | Opens the site and checks the title and main heading |
| Then User calls API | POSTs an event enquiry to a REST API and checks the `201` response and echoed fields |
| Then User switches to GUI to perform action on UI | Opens the "Get a free quote" pop-up and fills it with the data the API returned |
| Then User finishes the scenarios | Checks the thank-you message (name, phone, reference number) and closes the pop-up |

## Installation

1. Install Node.js 18 or later: https://nodejs.org/en/download/
2. In this folder:

   ```
   npm install
   npm run install:browsers
   ```

## Running the tests

| Command | What it does |
|---|---|
| `npm test` | Runs every project in `playwright.config.ts`: Chromium, Firefox, WebKit and a mobile viewport, headless |
| `npm run test:headed` | Same, with the browser windows visible |
| `npm run test:chromium` | Chromium only |
| `npm run test:tag -- @test` | Only tests with a given tag |
| `npm run test:ui` | Playwright's interactive UI mode: pick tests, watch them run, time-travel through steps |
| `npm run report` | Opens the last HTML report |
| `npm run typecheck` | Checks the TypeScript types without running tests |

Reports are written to `generate-reports/`:
- `html/`: the HTML report, with each step, the API response and, for failures, a screenshot and a trace
- `results.json` and `junit.xml`: for CI tools

### Options (environment variables)

| Variable | Default | Purpose |
|---|---|---|
| `BASE_URL` | local `style-guide.html` | Site under test, e.g. a deployed URL |
| `API_URL` | `https://jsonplaceholder.typicode.com` | API under test |
| `HEADLESS` | `true` | `false` shows the browser window |
| `CI` | not set | When set: one retry per failed test, and `test.only` is not allowed |

PowerShell example:

```
$env:BASE_URL='https://example.com'; npm test
```

## Project structure

```
playwright.config.ts                 Browsers, reporters, screenshots/traces, timeouts
tsconfig.json                        TypeScript settings (used by `npm run typecheck`)
tests/
  specs/enquiry.spec.ts              The test, with Given/Then steps
  pages/MemoryMakersPage.ts          Page object: locators and UI actions
  support/fixtures.ts                Adds `app` (page object) and `api` (API client) to every test
  support/config.ts                  BASE_URL / API_URL settings and the Enquiry type
```

## Selenium + Cucumber → Playwright

| Selenium project | This project |
|---|---|
| `selenium-webdriver` + `chromedriver`/`geckodriver` | `@playwright/test`; browsers come from `npx playwright install`, so there are no driver versions to match |
| `cucumber-js` runner, `.feature` file, step definitions | Playwright Test runner; the Gherkin steps become `test.step(...)` blocks |
| Cucumber hooks for browser setup/teardown | Built-in fixtures: every test gets its own fresh browser context |
| Explicit waits (`wdio-wait-for`) | Playwright auto-waits; `expect(...)` assertions retry until they pass |
| `superagent` / `node-rest-assured` for API calls | Playwright's built-in `request` API client |
| `chai` | `expect` from `@playwright/test` |
| `cucumber-html-reporter`, `junit-report-builder` | Built-in HTML, JSON and JUnit reporters |
| `--tags "@test"` | `{ tag: '@test' }` on the test and `--grep @test` |

The API step uses the public demo API JSONPlaceholder. It accepts the POST and echoes the data back, but stores nothing. Point `API_URL` at your own backend once the enquiry form sends data for real.
