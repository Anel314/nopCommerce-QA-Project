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
});
