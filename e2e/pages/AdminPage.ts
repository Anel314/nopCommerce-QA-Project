import { Page, Locator, expect } from "@playwright/test";

export class AdminPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.locator("#Email");
    this.passwordInput = page.locator("#Password");
    this.loginButton = page.getByRole("button", { name: "Log in" });
  }

  async goto() {
    await this.page.goto("/admin");
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async expectDashboard() {
    await expect(this.page).toHaveURL(/\/admin/);
    await expect(this.page.locator(".content-header")).toContainText(
      "Dashboard",
    );
  }
}
