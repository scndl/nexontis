import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly overviewItems: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.overviewItems = page.locator('.cart_item');
  }

  async fillCustomerData(first: string, last: string, zip: string) {
    await expect(this.page).toHaveURL(/checkout-step-one\.html/);

    await this.firstNameInput.fill(first);
    await this.lastNameInput.fill(last);
    await this.postalCodeInput.fill(zip);

    await this.continueButton.click();

    await expect(this.page).toHaveURL(/checkout-step-two\.html/);
    await expect(this.overviewItems.first()).toBeVisible();
  }

  async getOverviewItemsCount(): Promise<number> {
    return this.overviewItems.count();
  }

  async clickFinish() {
    await this.finishButton.click();
  }
}
