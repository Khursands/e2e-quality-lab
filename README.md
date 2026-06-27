# e2e-quality-lab

A hands-on **testbed for end-to-end and quality-engineering patterns**. It
implements the same kinds of user journeys three different ways — with
**Playwright**, **Cypress** and **Selenium WebDriver** — plus a layer of
**HTTP/API** tests, so the trade-offs between the tools are easy to compare
side by side.

Everything here runs against *public* demo applications, so the suites are
reproducible on any machine without standing up a backend.

## Why this exists
Picking a browser-automation stack is an architecture decision. This repo is my
reference implementation of the patterns I reach for regardless of tool:

- **Page Object Model** and component objects for maintainable selectors
- **Resilient locators** (roles / labels / `data-test`) over brittle CSS/XPath
- **Explicit waits** instead of fixed sleeps
- **Fixtures & test data builders** for isolation
- **Parallel, cross-browser** execution
- **API-first checks** that validate contracts beneath the UI

## What's inside
| Area | Tool | Language | Target app | Flow covered |
|---|---|---|---|---|
| `playwright/` | Playwright Test | TypeScript | [saucedemo.com](https://www.saucedemo.com) | login → inventory → cart → checkout |
| `cypress/` | Cypress | JavaScript | [example.cypress.io](https://example.cypress.io) | forms, navigation, network stubbing |
| `selenium/` | Selenium WebDriver | TypeScript | [the-internet.herokuapp.com](https://the-internet.herokuapp.com) | auth, dynamic loading, tables |
| `api/` | Jest + supertest/axios | TypeScript | [jsonplaceholder](https://jsonplaceholder.typicode.com) | CRUD contract & schema checks |

```
e2e-quality-lab/
├── playwright/     # TS · Page Objects · SauceDemo e-commerce journey
├── cypress/        # JS · custom commands · forms + network stubbing
├── selenium/       # TS · Mocha/Chai · POM · classic automation challenges
├── api/            # TS · Jest · REST contract tests
└── docs/           # patterns, locator strategy, CI notes
```

## Quick start
Each area is self-contained — `cd` in, install, run:

```bash
# Playwright (TypeScript)
cd playwright && npm install && npx playwright install --with-deps && npm test

# Cypress (JavaScript)
cd cypress && npm install && npm run cy:run

# Selenium (TypeScript)
cd selenium && npm install && npm test

# API (TypeScript / Jest)
cd api && npm install && npm test
```

## Notes
- Targets are public sandboxes maintained by their respective projects; if one
  is down, the corresponding suite is the only thing affected.
- See [`docs/patterns.md`](docs/patterns.md) for the conventions every suite
  follows and the rationale behind them.
