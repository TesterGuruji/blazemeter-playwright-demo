# BlazeMeter + Playwright demo

This sample project demonstrates a browser journey against the public BlazeDemo sample application.

## Project contents

- `package.json` — Playwright dependency
- `playwright.config.ts` — Playwright Test configuration
- `tests/flight-booking.spec.ts` — one end-to-end flight-search and flight-selection journey
- `blazemeter.yml` — Taurus Playwright executor configuration

## Run locally

Requires Node.js and npm.

```bash
npm install
npx playwright install chromium
BASE_URL=https://blazedemo.com/ npx playwright test
```

To see the browser locally:

```bash
BASE_URL=https://blazedemo.com/ npx playwright test --headed
```

## Upload to BlazeMeter

For the BlazeMeter 4.5 Browser-Based Performance Testing workflow:

1. Open **Performance** → **Create Test** → select a project → **Performance Test**.
2. Upload `blazemeter.yml`, `playwright.config.ts`, `package.json`, and `tests/flight-booking.spec.ts`.
3. Confirm the test is detected as a Playwright browser-based test.
4. Start with a low concurrency/iteration count. This sample is configured for 2 concurrent workers and 3 iterations per worker (6 planned journey executions).
5. Use **Debug Test** first, then run the test.
6. If your plan exposes video recording, enable it in the test configuration and inspect the report's **Video** tab.

## Important notes

- BlazeMeter's documented Playwright Browser-Based Performance Testing feature is for Enterprise (Unleashed) customers. Other plans can run Playwright through the existing Taurus path with limited performance and reporting.
- For Playwright Browser-Based Performance tests, configure load by users/concurrency and iterations; duration-based load is not supported in this mode.
- BlazeMeter documentation states that the UI's browser selection overrides the browser in Playwright configuration. The Taurus Playwright executor documentation also supports a `browser` field in the scenario. This sample sets Chromium in both places for clarity.
- Browser workers are not equivalent in resource consumption to lightweight JMeter protocol virtual users. Start small and increase only within your test-engine capacity and the target application's acceptable test limits.
- BlazeDemo is a public demonstration site, not a production load-test target. Keep the load low and obtain permission before running load tests against any third-party system.
- The project uses a single test journey to keep the sample easy to understand. Review the assertions and selectors before adapting it to another application.
