import { Page, Locator, expect } from "@playwright/test";

export class SearchPage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly searchButton: Locator;
  readonly results: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBox = page.locator("#small-searchterms");
    this.searchButton = page
      .locator('form[action="/search"] button[type="submit"]')
      .first();
    this.results = page.locator(".product-item");
  }

  async search(term: string) {
    await this.searchBox.fill(term);
    await this.searchButton.click();
  }

  async expectResultsContain(text: string) {
    await expect(this.results.first()).toBeVisible();
    await expect(
      this.page
        .locator(".product-item .product-title")
        .filter({ hasText: text })
        .first(),
    ).toBeVisible();
  }
}
