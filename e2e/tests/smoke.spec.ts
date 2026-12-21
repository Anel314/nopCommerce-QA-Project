import { test, expect, env } from "../fixtures";

test.describe("Smoke", () => {
  test(
    "home page loads with logo and main menu",
    { tag: "@smoke" },
    async ({ homePage }) => {
      await homePage.goto();
      await homePage.expectLoaded();
    },
  );

  test(
    "registered customer can log in and log out",
    { tag: "@smoke" },
    async ({ homePage, loginPage }) => {
      await loginPage.goto();
      await loginPage.login(env("CUSTOMER_EMAIL"), env("CUSTOMER_PASSWORD"));

      await expect(homePage.accountLink).toHaveText("My account");
      await expect(homePage.logoutLink).toBeVisible();

      await homePage.logoutLink.click();
      await expect(homePage.loginLink).toBeVisible();
    },
  );

  test(
    "search returns matching products",
    { tag: "@smoke" },
    async ({ homePage, searchPage }) => {
      await homePage.goto();
      await searchPage.search("laptop");
      await searchPage.expectResultsContain("Laptop");
    },
  );

  test(
    "product can be added to the cart",
    { tag: "@smoke" },
    async ({ page, productPage }) => {
      await productPage.gotoByUrl("/fahrenheit-451-by-ray-bradbury");
      await productPage.addToCart();
      await productPage.cartLink.click();
      await expect(
        page.locator(".cart-item-row, .cart tbody tr").first(),
      ).toBeVisible();
    },
  );

  test(
    "admin can log in and see the dashboard",
    { tag: "@smoke" },
    async ({ adminPage }) => {
      await adminPage.goto();
      await adminPage.login(env("ADMIN_EMAIL"), env("ADMIN_PASSWORD"));
      await adminPage.expectDashboard();
    },
  );
});
