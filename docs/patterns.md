# Patterns & conventions

The conventions every suite in this repo follows, and why.

## 1. Page / component objects
UI structure lives in objects (`pages/`), specs describe behaviour. A selector
change touches one file, not twenty tests.

## 2. Locator strategy (in order of preference)
1. Accessible role + name (`getByRole`, `By.css('[aria-label=…]')`)
2. Test ids (`data-test`, `data-testid`)
3. Stable text
4. CSS — last resort; **never** brittle nth-child chains or absolute XPath

Resilient locators are the single biggest factor in flake reduction.

## 3. Waiting
Always wait on a *condition* (element visible, response received, URL changed).
No `sleep(3000)`. Playwright/Cypress auto-wait; Selenium uses explicit
`until.*` conditions.

## 4. Isolation & data
- Each spec sets up the state it needs and cleans up after itself.
- Test data comes from builders/fixtures, not hard-coded magic values scattered
  through assertions.
- Destructive/mutating operations are gated behind an env flag where they hit
  shared systems.

## 5. The test pyramid
UI e2e is the slow, expensive tip. The `api/` suite demonstrates pushing
contract coverage *down* the pyramid where it's faster and less flaky, leaving
the UI suites to cover genuinely user-visible journeys.

## 6. CI
Each area exposes a single `npm test` entry point, runs headless, retries
flaky specs in CI mode only, and emits an artifact (HTML report / coverage).
Workflows are intentionally per-area so a red target app fails only its slice.
