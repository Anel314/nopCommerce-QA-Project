import { Page, Locator, expect } from "@playwright/test";

export class HomePage {
  readonly page: Page;
  readonly loginLink: Locator;
  readonly logoutLink: Locator;
  readonly accountLink: Locator;
  readonly logo: Locator;
  readonly topMenu: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginLink = page.locator("a.ico-login");
    this.logoutLink = page.locator("a.ico-logout");
    this.accountLink = page.locator("a.ico-account");
    this.logo = page.locator(".header-logo img");
    this.topMenu = page.locator(".top-menu.notmobile");
  }

  async goto() {
    await this.page.goto("/");
  }

  async expectLoaded() {
    await expect(this.logo).toBeVisible();
    await expect(
      this.page.locator('a[href="/computers"]').first(),
    ).toBeVisible();
  }
}
