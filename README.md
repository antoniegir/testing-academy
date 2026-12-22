# Playwright + TypeScript Test Automation Portfolio

[![CI](https://github.com/antoniegir/testing-academy/actions/workflows/ci.yml/badge.svg)](https://github.com/antoniegir/testing-academy/actions/workflows/ci.yml)

UI and API tests against public demo apps, using Page Objects and a typed API client with response validation, plus a Postman/Newman collection.

## What's covered

| Area               | What it shows                                                                                                                               | Where                                                            |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| UI tests           | Page Object Model, user-facing locators, data-driven cases, state after reload                                                              | [`tests/ui`](tests/ui), [`pages/TodoPage.ts`](pages/TodoPage.ts) |
| API tests          | CRUD requests, query filters and 404 cases through Playwright's request context                                                             | [`tests/api`](tests/api)                                         |
| Typed API client   | Generic `get`/`post` methods, with GET responses checked at runtime by [zod](https://zod.dev) schemas that also define the TypeScript types | [`api`](api)                                                     |
| Postman collection | Booking flow with authentication and request chaining, plus negative cases                                                                  | [`postman`](postman)                                             |
| AI in QA           | Reusable prompts for test design, bug reports and failure analysis                                                                          | [`ai-prompts`](ai-prompts)                                       |

## Run it

```bash
npm install
npx playwright install chromium
npm test
```

| Command             | What it does                      |
| ------------------- | --------------------------------- |
| `npm run test:ui`   | UI tests only                     |
| `npm run test:api`  | API tests only                    |
| `npm run report`    | Open the HTML report              |
| `npm run typecheck` | Check types without running tests |

Every pull request and every push to `main` runs the typecheck and all Playwright projects in [GitHub Actions](.github/workflows/ci.yml), and the HTML report is kept as a build artifact.

Run the Postman collection from the command line:

```bash
npx newman run postman/QA-Academy.postman_collection.json \
  --env-var baseUrl=https://jsonplaceholder.typicode.com \
  --env-var username=<username> \
  --env-var password=<password>
```

The username and password are the demo credentials from the [Restful Booker docs](https://restful-booker.herokuapp.com/apidoc/index.html).

## Defects found

### Empty booking request returns 500 instead of 400

- **API:** Restful Booker (public practice API)
- **Steps:** send `POST /booking` with an empty JSON body (`{}`)
- **Expected:** `400 Bad Request`
- **Actual:** `500 Internal Server Error`
- **Test:** "POST create booking NEGATIVE" in the [Postman collection](postman/QA-Academy.postman_collection.json). It asserts the expected 400 and is skipped until the bug is fixed.
- **Details:** [pull request #1](https://github.com/antoniegir/testing-academy/pull/1)

## Apps under test

- **UI:** [TodoMVC](https://demo.playwright.dev/todomvc)
- **API:** [JSONPlaceholder](https://jsonplaceholder.typicode.com)
- **API (Postman only):** [Restful Booker](https://restful-booker.herokuapp.com)

## Next

- ESLint
- Docker
