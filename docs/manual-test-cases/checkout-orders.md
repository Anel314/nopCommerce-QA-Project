# Checkout and Orders Test Cases

**Environment:** nopCommerce 5.00.1 + 25 commits (`aeb6862820`), `OS: Windows 11`, `chrome 159.0.8154.110`
**Precondition for all:** store is running with demo data; at least one payment method and one shipping method are enabled.

---

## TC-010: Checkout as a registered user

**Type:** Positive | **Priority:** High
**Precondition:** logged in as `qa.user01@example.com`; cart is empty.

| Step | Action                                                                              | Expected result                                                                   |
| ---- | ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| 1    | Add any simple product (e.g. from **Books**) to the cart and open **Shopping cart** | Product is listed with quantity 1                                                 |
| 2    | Tick **I agree with the terms of service** and click **Checkout**                   | Checkout opens at the billing address step                                        |
| 3    | Fill in the billing address (see test data) and click **Continue**                  | Shipping method step opens                                                        |
| 4    | Select a shipping method and click **Continue**                                     | Payment method step opens                                                         |
| 5    | Select **Check / Money Order** and click **Continue**                               | Payment information step opens                                                    |
| 6    | Click **Continue** on the payment information step                                  | Confirm order step shows the address, methods, and correct totals                 |
| 7    | Click **Confirm**                                                                   | Page says "Your order has been successfully processed!" and shows an order number |

**Test data:** First name `QA`, last name `User`, email `qa.user01@example.com`, country `United States`, state `New York`, city `New York`, address `123 Test Street`, zip `10001`, phone `5551234567`

| Result | Date         | Bug ID |
| ------ | ------------ | ------ |
| `Pass` | `2026-12-20` | `N/A`  |

---

## TC-011: Checkout as a guest

**Type:** Positive | **Priority:** High
**Precondition:** logged out; cart is empty (use a private window).

| Step | Action                                                                                             | Expected result                                                             |
| ---- | -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| 1    | Add any simple product to the cart and open **Shopping cart**                                      | Product is listed                                                           |
| 2    | Tick the terms checkbox and click **Checkout**                                                     | A page offers **Checkout as Guest** or **Register**                         |
| 3    | Click **Checkout as Guest**                                                                        | Billing address step opens                                                  |
| 4    | Fill in the billing address with a guest email, e.g. `guest01@example.com`, and click **Continue** | Shipping method step opens                                                  |
| 5    | Choose shipping and payment (**Check / Money Order**) and continue through the steps               | Confirm order step shows correct totals                                     |
| 6    | Click **Confirm**                                                                                  | "Your order has been successfully processed!" and an order number are shown |

| Result | Date         | Bug ID |
| ------ | ------------ | ------ |
| `Pass` | `2026-12-20` | `N/A`  |

---

## TC-012: Checkout with missing required billing fields

**Type:** Negative | **Priority:** High
**Precondition:** logged in; cart contains one product.

| Step | Action                                                                                                       | Expected result                                                             |
| ---- | ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------- |
| 1    | Open the cart, tick the terms checkbox, and click **Checkout**                                               | Billing address step opens                                                  |
| 2    | If a saved address is offered, choose **New address**. Leave first name, email, city, address, and zip empty | Fields are empty                                                            |
| 3    | Click **Continue**                                                                                           | Checkout does not proceed; validation messages appear                       |
| 4    | Fill in only some fields (e.g. first name) and click **Continue** again                                      | Remaining required fields still show errors and the next step does not open |

| Result | Date         | Bug ID |
| ------ | ------------ | ------ |
| `Pass` | `2026-12-20` | `N/A`  |

---

## TC-013: View order in order history after purchase

**Type:** Positive | **Priority:** High
**Precondition:** logged in as `qa.user01@example.com`; TC-010 completed (order number noted).

| Step | Action                                                | Expected result                                                                                    |
| ---- | ----------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 1    | Click your email in the header to open **My account** | Account page opens                                                                                 |
| 2    | Click **Orders**                                      | Orders list opens                                                                                  |
| 3    | Find the order number from TC-010                     | The order is listed with the correct date, status **Pending**, and total                           |
| 4    | Click **Details**                                     | Order details show the right product, quantity, addresses, shipping and payment method, and totals |

| Result | Date         | Bug ID |
| ------ | ------------ | ------ |
| `Pass` | `2026-12-20` | `N/A`  |
