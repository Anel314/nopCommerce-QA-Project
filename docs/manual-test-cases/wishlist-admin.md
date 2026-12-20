# Wishlist and Admin Test Cases

**Environment:** nopCommerce 5.00.1 + 25 commits (`aeb6862820`), `OS: Windows 11`, `chrome 159.0.8154.110`
**Precondition for all:** store is running with demo data.

---

## TC-014: Add a product to the wishlist

**Type:** Positive | **Priority:** Medium
**Precondition:** logged in as `qa.user01@example.com`; wishlist is empty.

| Step | Action                                      | Expected result                                                      |
| ---- | ------------------------------------------- | -------------------------------------------------------------------- |
| 1    | Open any product page (e.g. from **Books**) | Product details page opens with an **Add to wishlist** button        |
| 2    | Click **Add to wishlist**                   | A green notification says the product has been added to the wishlist |
| 3    | Check the **Wishlist** link in the header   | The counter shows 1                                                  |
| 4    | Click **Wishlist**                          | The product is listed with the correct name, price, and quantity 1   |

| Result | Date          | Bug ID |
| ------ | ------------- | ------ |
| `Pass` | `2026-12-20>` | `N/A`  |

---

## TC-015: Admin creates a product and it appears in the storefront

**Type:** Positive | **Priority:** High
**Precondition:** logged in to `/admin` as administrator.

| Step | Action                                                                                               | Expected result                                 |
| ---- | ---------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| 1    | Go to **Catalog, Products** and click **Add new**                                                    | Product creation form opens                     |
| 2    | Enter name `QA Test Product`, short description, SKU `QA-001`, price `19.99`, and tick **Published** | Fields accept the input                         |
| 3    | Under **Categories** select **Books**, then click **Save**                                           | Success message: the new product has been added |
| 4    | Open the storefront (new tab), go to **Books**                                                       | `QA Test Product` is listed with price 19.99    |
| 5    | Search for `QA Test Product`                                                                         | The product appears in the results              |
| 6    | Open the product page and click **Add to cart**                                                      | Product is added to the cart at price 19.99     |

**Test data:** name `QA Test Product`, SKU `QA-001`, price `19.99`

| Result | Date         | Bug ID |
| ------ | ------------ | ------ |
| `Pass` | `2026-12-20` | `N/A`  |
