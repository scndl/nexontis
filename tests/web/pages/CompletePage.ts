import { Page, Locator, expect } from '@playwright/test';

export class CompletePage {
  readonly page: Page;
  readonly header: Locator;
  readonly subHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = page.locator('.complete-header');
    this.subHeader = page.locator('.complete-text');
  }

  async assertOrderConfirmed() {
    await expect(this.page).toHaveURL(/checkout-complete\.html/);
    await expect(this.header).toHaveText('Thank you for your order!');
    await expect(this.subHeader).toContainText('dispatched');
  }
}
