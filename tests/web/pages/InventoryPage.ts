import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly inventoryItems: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly sortSelect: Locator;
  readonly menuButton: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryItems = page.locator('.inventory_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    this.sortSelect = page.locator('select[data-test="product_sort_container"], select.product_sort_container');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
  }

  async assertOnPage() {
  await expect(this.page).toHaveURL(/inventory\.html/);
  await expect(this.inventoryItems.first()).toBeVisible();
  await expect(this.sortSelect).toBeVisible(); // 👈 add this
}

  async addAllProductsToCart() {
  await this.page.waitForSelector('button[data-test^="add-to-cart-"]');
  const addButtons = this.page.locator('button[data-test^="add-to-cart-"]');

  // take a snapshot of current buttons
  const buttons = await addButtons.elementHandles();
  const count = buttons.length;

  for (const button of buttons) {
    await button.click();
  }

  if (count > 0) {
    await expect(this.cartBadge).toHaveText(String(count));
  }
}

  async openProductDetailsByName(name: string) {
    const item = this.inventoryItems.filter({
      has: this.page.locator('.inventory_item_name', { hasText: name })
    });

    await expect(item).toHaveCount(1);
    await item.locator('.inventory_item_name').click();
    await expect(this.page).toHaveURL(/inventory-item\.html/);
  }

  async openCart() {
    await this.cartLink.click();
    await expect(this.page).toHaveURL(/cart\.html/);
  }

  async sortByName(label: string) {
  const selector =
    'select[data-test="product_sort_container"], select.product_sort_container';

  // Wait until the dropdown exists in DOM
  await this.page.waitForSelector(selector, { state: 'visible' });

  // Use page-level selectOption to avoid locator weirdness
  await this.page.selectOption(selector, { label });
}

  async getProductNames(): Promise<string[]> {
    const titles = this.page.locator('.inventory_item_name');
    const count = await titles.count();
    const names: string[] = [];

    for (let i = 0; i < count; i++) {
      names.push((await titles.nth(i).innerText()).trim());
    }
    return names;
  }

  async openMenu() {
    await this.menuButton.click();
  }

  async logout() {
    await this.logoutLink.click();
  }
}
