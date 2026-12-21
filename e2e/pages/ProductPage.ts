import { Page, Locator, expect } from "@playwright/test";

export class ProductPage {
  readonly page: Page;
  readonly addToCartButton: Locator;
  readonly notification: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToCartButton = page.locator('button[id^="add-to-cart-button"]');
    this.notification = page.locator("#bar-notification");
    this.cartLink = page.locator("a.ico-cart");
  }

  async gotoByUrl(path: string) {
    await this.page.goto(path);
  }

  async addToCart() {
    await this.addToCartButton.click();
    await expect(this.notification).toContainText("added to your");
  }
}
