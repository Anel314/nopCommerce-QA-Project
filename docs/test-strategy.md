# Test Strategy

## 1. Introduction and objective

This document describes how the nopCommerce store (see the SUT table in the [README](../README.md)) will be tested. The objective is to verify that the core shopping flows work correctly, find defects early, and keep a regression suite that can be re-run after every change.

## 2. Scope

### In scope

- **Customer accounts:** registration, login, logout, validation of invalid input
- **Catalog:** category browsing, sorting, product search
- **Cart:** add, update quantity, remove, discount codes, totals
- **Checkout:** registered and guest checkout, billing/shipping validation
- **Orders:** order confirmation and order history
- **Wishlist**
- **Admin:** product creation and its visibility in the storefront
- **API:** `<the API used in Part 4a, e.g. GitHub REST API (issues) or nopCommerce API>`

### Out of scope

- Third-party payment gateways and real payments
- Plugin marketplace and third-party plugins
- Performance, load, and security penetration testing
- Email delivery (SMTP) and external integrations
- Mobile devices (desktop browsers only)

## 3. Test levels and tools

| Level                           | Purpose                                                       | Tool                                                      |
| ------------------------------- | ------------------------------------------------------------- | --------------------------------------------------------- |
| Manual functional / exploratory | Execute the 15 regression cases, find unexpected defects      | Browser, Markdown test cases in `docs/manual-test-cases/` |
| E2E UI automation               | 5 smoke + 5 regression tests, tagged `@smoke` / `@regression` | Playwright + TypeScript, Page Object Model                |
| API testing                     | 8+ tests: status codes, body, negative cases, CRUD flow       | Playwright `request`                                      |
| Unit testing                    | 10+ tests of business logic in a previous project             | `<Jest / Vitest / pytest / ...>` with coverage report     |
| Defect tracking                 | Document every bug                                            | Markdown files in `bugs/`                                 |

**Browsers:** Chromium and Firefox. **Reports:** Playwright HTML report, with traces and screenshots on failure.

## 4. Test data and environment

- **Environment:** nopCommerce 5.00.1 + 25 commits (`aeb6862820`), running locally at `<localhost:80>`, database `<PostgreSQL>`, OS `<Windows 11>`.
- **Data:** default demo data (sample categories and products), created during installation.
- **Accounts:** one admin account, test customer accounts registered during testing, and guest checkout. Credentials are kept in `.env`, which is never committed.
- **Isolation:** automated tests use unique emails (e.g. timestamp-based) and do not depend on each other.
- **Version freeze:** the SUT is not updated during testing so results stay reproducible.

## 5. Entry and exit criteria

**Entry criteria**

- SUT is installed, running, and reachable at the base URL
- Demo data and admin account exist
- Test cases are written and the test environment is configured (`.env`, Playwright installed)

**Exit criteria**

- All 15 regression cases executed and results recorded
- 10 E2E tests and 8+ API tests implemented and passing, or failing only because of documented bugs
- Every failure has a bug report in `bugs/` linked to its test case
- No unresolved critical or high-severity bug without a documented decision
- Unit tests written and coverage reported

## 6. Risks and mitigations

| Risk                                                          | Impact                         | Mitigation                           |
| ------------------------------------------------------------- | ------------------------------ | ------------------------------------ |
| Shared database state between tests (carts, orders, accounts) | Flaky or order-dependent tests | Unique test data, independent tests, |
