import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async assertOnPage() {
    await expect(this.page).toHaveURL(/cart\.html/);
  }

  /**
   * 1-based index (as used in Gherkin).
   */
  async removeItemByIndex(index: number) {
    const count = await this.cartItems.count();
    expect(count).toBeGreaterThanOrEqual(index);

    const item = this.cartItems.nth(index - 1);
    await item.locator('button[data-test^="remove-"]').click();
  }

 async getItemNames(): Promise<string[]> {
    const namesLocator = this.cartItems.locator('.inventory_item_name');
    const count = await namesLocator.count();
    const names: string[] = [];

    for (let i = 0; i < count; i++) {
      names.push((await namesLocator.nth(i).innerText()).trim());
    }
    return names;
  }

  async clickCheckout() {
    await this.checkoutButton.click();
  }
}
