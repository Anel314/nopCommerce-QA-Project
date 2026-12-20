# Catalog and Cart Test Cases

**Environment:** nopCommerce 5.00.1 + 25 commits (`aeb6862820`), `OS: Windows 11`, `chrome 159.0.8154.110`
**Precondition for all:** store is running with demo data; user is logged out unless stated otherwise.

---

## TC-005: Search for a product by keyword

**Type:** Positive | **Priority:** High

| Step | Action                                               | Expected result                                                                                                                   |
| ---- | ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| 1    | Open the home page                                   | Search box is visible in the header                                                                                               |
| 2    | Type `laptop` in the search box and click **Search** | Search results page opens                                                                                                         |
| 3    | Review the results                                   | At least one laptop product is listed (e.g. a "Laptop" or "Apple MacBook Pro"), each with name, price, and **Add to cart** button |
| 4    | Click the first product                              | The product details page opens and the product name matches the one clicked                                                       |

**Test data:** keyword `laptop`

| Result        | Date           | Bug ID             |
| ------------- | -------------- | ------------------ |
| `<Pass/Fail>` | `<YYYY-MM-DD>` | `<BUG-00X or N/A>` |

---

## TC-006: Browse a category and sort by price

**Type:** Positive | **Priority:** Medium

| Step | Action                                                    | Expected result                                                               |
| ---- | --------------------------------------------------------- | ----------------------------------------------------------------------------- |
| 1    | From the top menu, open **Computers**, then **Notebooks** | Notebooks page opens with a list of products                                  |
| 2    | In the **Sort by** dropdown select **Price: Low to High** | Page reloads and products are listed with the cheapest first                  |
| 3    | Compare the prices from top to bottom                     | Prices are in ascending order                                                 |
| 4    | Select **Price: High to Low**                             | Products are listed with the most expensive first, prices in descending order |

| Result        | Date           | Bug ID             |
| ------------- | -------------- | ------------------ |
| `<Pass/Fail>` | `<YYYY-MM-DD>` | `<BUG-00X or N/A>` |

---

## TC-007: Add a product to the cart

**Type:** Positive | **Priority:** High

| Step | Action                                                        | Expected result                                                                  |
| ---- | ------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 1    | Search for `book` or open **Books** and open any product page | Product details page opens with price and **Add to cart** button                 |
| 2    | Leave the quantity at 1 and click **Add to cart**             | A green notification says the product has been added to the shopping cart        |
| 3    | Check the **Shopping cart** link in the header                | The cart counter shows 1                                                         |
| 4    | Click **Shopping cart**                                       | Cart page lists the product with quantity 1, unit price, and a matching subtotal |

**Test data:** any product from **Books** (simple product, no required options)

| Result        | Date           | Bug ID             |
| ------------- | -------------- | ------------------ |
| `<Pass/Fail>` | `<YYYY-MM-DD>` | `<BUG-00X or N/A>` |

---

## TC-008: Update quantity and remove item in cart

**Type:** Positive | **Priority:** High
**Precondition:** the cart contains one product from TC-007 (quantity 1).

| Step | Action                                                                          | Expected result                                                         |
| ---- | ------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 1    | Open the **Shopping cart** page                                                 | The product is listed with quantity 1                                   |
| 2    | Change the quantity to `3` and click **Update shopping cart**                   | Quantity shows 3 and the subtotal equals 3 x the unit price             |
| 3    | Tick the **Remove** checkbox for the product and click **Update shopping cart** | The product is removed                                                  |
| 4    | Check the page and the header                                                   | The page says the shopping cart is empty and the header counter shows 0 |

| Result        | Date           | Bug ID             |
| ------------- | -------------- | ------------------ |
| `<Pass/Fail>` | `<YYYY-MM-DD>` | `<BUG-00X or N/A>` |

---

## TC-009: Apply an invalid discount code

**Type:** Negative | **Priority:** Medium
**Precondition:** the cart contains at least one product.

| Step | Action                                                                 | Expected result                                                          |
| ---- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 1    | Open the **Shopping cart** page                                        | Cart is listed, a **Discount code** box is visible                       |
| 2    | Enter `INVALID123` in the discount code box and click **Apply coupon** | An error message says the coupon code could not be found or is not valid |
| 3    | Check the totals                                                       | Total is unchanged, no discount is applied                               |

**Test data:** code `INVALID123`

| Result        | Date           | Bug ID             |
| ------------- | -------------- | ------------------ |
| `<Pass/Fail>` | `<YYYY-MM-DD>` | `<BUG-00X or N/A>` |
