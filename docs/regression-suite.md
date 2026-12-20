# Regression Suite

15 test cases selected to protect the core purchase path (find, cart, pay), the account features that gate it, and the admin-to-storefront link. Negative cases are marked.

| #   | ID     | Test case                                                | Type     | Justification                                                    |
| --- | ------ | -------------------------------------------------------- | -------- | ---------------------------------------------------------------- |
| 1   | TC-001 | Register a new customer                                  | Positive | Gateway to account features; breaks often when auth code changes |
| 2   | TC-002 | Register with an existing email                          | Negative | Verifies duplicate protection                                    |
| 3   | TC-003 | Log in with valid credentials                            | Positive | Precondition for most other flows                                |
| 4   | TC-004 | Log in with wrong password                               | Negative | Core security behavior                                           |
| 5   | TC-005 | Search for a product by keyword                          | Positive | Main product discovery path                                      |
| 6   | TC-006 | Browse a category and sort by price                      | Positive | Catalog listing logic is commonly affected by changes            |
| 7   | TC-007 | Add a product to the cart                                | Positive | Start of the purchase funnel                                     |
| 8   | TC-008 | Update quantity and remove item in cart                  | Positive | Totals recalculation is high-risk                                |
| 9   | TC-009 | Apply an invalid discount code                           | Negative | Checks pricing and promotion validation                          |
| 10  | TC-010 | Checkout as a registered user                            | Positive | The most critical business flow                                  |
| 11  | TC-011 | Checkout as a guest                                      | Positive | Different code path from registered checkout                     |
| 12  | TC-012 | Checkout with missing required billing fields            | Negative | Form validation on the critical path                             |
| 13  | TC-013 | View order in order history after purchase               | Positive | Confirms the order was actually persisted                        |
| 14  | TC-014 | Add a product to the wishlist                            | Positive | Secondary feature, but common regression victim                  |
| 15  | TC-015 | Admin creates a product and it appears in the storefront | Positive | Covers the admin-to-storefront integration                       |
