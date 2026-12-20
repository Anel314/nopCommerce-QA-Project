# Authentication Test Cases

**Environment:** nopCommerce 5.00.1 + 25 commits (`aeb6862820`), `<OS>`, `<browser + version>`
**Precondition for all:** store is running with demo data; user is logged out.

---

## TC-001: Register a new customer

**Type:** Positive | **Priority:** High

| Step | Action                                                                        | Expected result                                                           |
| ---- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| 1    | Open `https://localhost:80` and click **Register**                            | Registration form opens with fields for name, email, and password         |
| 2    | Fill in first name, last name, a unique email, password, and confirm password | No validation errors are shown                                            |
| 3    | Click **Register**                                                            | Page shows "Your registration completed"                                  |
| 4    | Click **Continue**                                                            | Home page opens, header shows the new user's email and a **Log out** link |

**Test data:** email `qa.user01@example.com`, password `Test@12345`

| Result | Date         | Bug ID |
| ------ | ------------ | ------ |
| `Pass` | `2026-12-20` | `N/A`  |

---

## TC-002: Register with an existing email

**Type:** Negative | **Priority:** High

| Step | Action                                         | Expected result                                                         |
| ---- | ---------------------------------------------- | ----------------------------------------------------------------------- |
| 1    | Open the **Register** page                     | Registration form opens                                                 |
| 2    | Fill in valid data using the email from TC-001 | No client-side errors yet                                               |
| 3    | Click **Register**                             | Registration is rejected with a message that the email already exists   |
| 4    | Check the header                               | User is not logged in as a new account, no duplicate account is created |

**Test data:** email `qa.user01@example.com`

| Result | Date         | Bug ID |
| ------ | ------------ | ------ |
| `Pass` | `2026-12-20` | `N/A`  |

Related defect: BUG-001 (found during exploratory testing)

---

## TC-003: Log in with valid credentials

**Type:** Positive | **Priority:** High

| Step | Action                                           | Expected result                               |
| ---- | ------------------------------------------------ | --------------------------------------------- |
| 1    | Open `https://localhost:80` and click **Log in** | Login form opens                              |
| 2    | Enter the email and password from TC-001         | Fields accept the input                       |
| 3    | Click **Log in**                                 | Home page opens                               |
| 4    | Check the header                                 | User's email and **Log out** link are visible |

| Result | Date           | Bug ID |
| ------ | -------------- | ------ |
| `Pass` | `<2026-12-20>` | `N/A`  |

---

## TC-004: Log in with wrong password

**Type:** Negative | **Priority:** High

| Step | Action                                                           | Expected result                                                                                    |
| ---- | ---------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 1    | Open the **Log in** page                                         | Login form opens                                                                                   |
| 2    | Enter the valid email from TC-001 and the password `WrongPass!1` | Fields accept the input                                                                            |
| 3    | Click **Log in**                                                 | Login fails with a "Login was unsuccessful" error and a message that the credentials are incorrect |
| 4    | Check the header                                                 | **Log in** and **Register** links are still shown; user is not logged in                           |

| Result | Date          | Bug ID |
| ------ | ------------- | ------ |
| `Pass` | `2026-12-20>` | `N/A`  |
