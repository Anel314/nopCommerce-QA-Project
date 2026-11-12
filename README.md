# nopCommerce QA Project

Software Quality Assurance project: test strategy, manual tests, E2E and API automation, unit tests, and defect reports for a nopCommerce store.

## 1. System Under Test (SUT)

| Item               | Details                                                                    |
| ------------------ | -------------------------------------------------------------------------- |
| **Application**    | nopCommerce (open-source e-commerce platform)                              |
| **Source**         | https://github.com/nopSolutions/nopCommerce (original upstream repository) |
| **Version**        | 5.00.1 + 25 commits (`release-5.00.1-25-gaeb6862820`)                      |
| **Commit**         | `aeb6862820`                                                               |
| **Technology**     | ASP.NET Core (C#), Razor views                                             |
| **Database**       | `PostgreSQL`                                                               |
| **Storefront URL** | `<https://localhost:80>`                                                   |
| **Admin URL**      | `<storefront URL>/admin`                                                   |
| **Test data**      | Default demo data (installed during setup)                                 |
| **Admin account**  | `<anel@QAstore.com>`                                                       |
| **Admin password** | `<qualityassurance>`                                                       |

| **OS** | `<Windows 11>` |
| **Browsers** | Chromium `<version>`, Firefox `<version>` |

## 2. Repository structure

| Path                       | Content                                                    |
| -------------------------- | ---------------------------------------------------------- |
| `docs/test-strategy.md`    | Test strategy                                              |
| `docs/regression-suite.md` | The 15 regression cases with justifications                |
| `docs/manual-test-cases/`  | Manual test cases with execution results                   |
| `e2e/`                     | Playwright + TypeScript UI tests (`@smoke`, `@regression`) |
| `api/`                     | Playwright API tests                                       |
| `bugs/`                    | Defect reports (`BUG-001.md`, ...)                         |
| `.env.example`             | Template for environment variables                         |

Unit tests (Part 4b) live in a separate repository: **`<link to your project repo>`**

## 3. Setup

### 3.1 Prerequisites

- Node.js 18+ and npm
- Git
- .NET SDK and a database (to run the SUT)

### 3.2 Run the SUT (nopCommerce)

1. Clone the source: `git clone https://github.com/Anel314/nopCommerce.git`
2. Check out the tested commit: `git checkout aeb6862820`
3. Start it: `<describe how: Visual Studio / dotnet run in src/Presentation/Nop.Web / docker compose up>`
4. On first run, complete the installation wizard: create the admin account and tick **Create sample data**.
5. Confirm the store opens at `<storefront URL>` and the admin at `<admin URL>`.

### 3.3 Environment configuration

Copy the example file and fill in your values (the real `.env` is gitignored and must never be committed):

```
cp .env.example .env
```

| Variable         | Purpose              |
| ---------------- | -------------------- |
| `BASE_URL`       | Storefront URL       |
| `ADMIN_EMAIL`    | Admin login email    |
| `ADMIN_PASSWORD` | Admin login password |

### 3.4 E2E tests (`/e2e/`)

```
npm install
npx playwright install
npx playwright test --project=chromium     # one browser
npx playwright test                        # both browsers
npx playwright test --grep @smoke          # smoke tests only
npx playwright test --grep @regression     # regression tests only
npx playwright show-report                 # open the HTML report
```

Traces and screenshots are saved on failure in `test-results/`.

### 3.5 API tests (`/api/`)

Uses the same `.env` file. `<add any extra variables, e.g. API token>`

```
npx playwright test --project=api
```

### 3.6 Unit tests

Located in `<link to repository>`. See that README for run and coverage commands:

```
<e.g. npm test -- --coverage>
```

## 4. Test documentation

- [Test strategy](docs/test-strategy.md)
- [Regression suite](docs/regression-suite.md)
- [Manual test cases](docs/manual-test-cases/)
- [Bug reports](bugs/)
