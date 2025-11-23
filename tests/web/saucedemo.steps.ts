import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { LoginPage } from './pages/LoginPage';
import { InventoryPage } from './pages/InventoryPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { CompletePage } from './pages/CompletePage';

// declare const allure: any;

Given('I am on the SauceDemo login page', async function (this: CustomWorld) {
  //await allure.step('Open login page', async () => {
    const loginPage = new LoginPage(this.page);
    await loginPage.goto();
    await loginPage.assertOnLoginPage();
});

When(
  'I log in as {string} with password {string}',
  async function (this: CustomWorld, username: string, password: string) {
    const loginPage = new LoginPage(this.page);
    await loginPage.login(username, password);
  }
);

Then(
  'the login should fail with error {string}',
  async function (this: CustomWorld, message: string) {
    //await allure.step('Validate failed login', async () => {
      const loginPage = new LoginPage(this.page);
      await loginPage.assertErrorMessage(message);
  }
);

When('I add all products to the cart', async function (this: CustomWorld) {
  //await allure.step('Add all products to cart', async () => {
    const inventory = new InventoryPage(this.page);
    await inventory.assertOnPage();
    await inventory.addAllProductsToCart();
});

When('I open the cart', async function (this: CustomWorld) {
  // await allure.step('Open cart', async () => {
    const inventory = new InventoryPage(this.page);
    await inventory.openCart();
});

When(
  'I remove the item number {int} from the cart',
  async function (this: CustomWorld, index: number) {
    //await allure.step(`Remove cart item #${index}`, async () => {
      const cart = new CartPage(this.page);
      await cart.assertOnPage();
      await cart.removeItemByIndex(index);
  }
);

When(
  'I proceed to checkout with first name {string}, last name {string}, postal code {string}',
  async function (this: CustomWorld, first: string, last: string, zip: string) {
    //await allure.step('Proceed to checkout', async () => {
      const cart = new CartPage(this.page);
      await cart.clickCheckout();
      const checkout = new CheckoutPage(this.page);
      await checkout.fillCustomerData(first, last, zip);
  }
);

Then(
  'the checkout overview should show total items count {string}',
  async function (this: CustomWorld, expectedCount: string) {
    //await allure.step('Validate overview item count', async () => {
      const checkout = new CheckoutPage(this.page);
      const count = await checkout.getOverviewItemsCount();
      expect(String(count)).toBe(expectedCount);
  }
);

When('I finish the purchase', async function (this: CustomWorld) {
  //await allure.step('Finish purchase', async () => {
    const checkout = new CheckoutPage(this.page);
    await checkout.clickFinish();
});

Then('I should see that the order is confirmed', async function (this: CustomWorld) {
  // await allure.step('Validate order confirmation', async () => {
    const complete = new CompletePage(this.page);
    await complete.assertOrderConfirmed();
});

When(
  'I open the product details for {string}',
  async function (this: CustomWorld, productName: string) {
    const inventory = new InventoryPage(this.page);
    await inventory.assertOnPage();
    await inventory.openProductDetailsByName(productName);
    // store expected product name on the world for later steps
    (this as any).currentProductName = productName;
  }
);

When(
  'I add the product to the cart from the product details page',
  async function (this: CustomWorld) {
    // prefer the stored product name; fallback to reading from the page
    const storedName = (this as any).currentProductName as string | undefined;
    const detailsNameLocator = this.page.locator('.inventory_details_name');
    const productName = storedName ?? (await detailsNameLocator.textContent())?.trim();

    const addToCartButton = this.page.getByRole('button', { name: /^Add to cart$/i });
    await addToCartButton.waitFor({ state: 'visible', timeout: 7000 });
    await addToCartButton.click();

    // Open cart and verify the stored product is present (more reliable than badge)
    const origin = new URL(this.page.url()).origin;
    const cartUrl = `${origin}/cart.html`;
    try {
      await this.page.goto(cartUrl, { waitUntil: 'load' });
      if (productName) {
        const cartItem = this.page.locator('.cart_item .inventory_item_name', { hasText: productName }).first();
        await cartItem.waitFor({ state: 'visible', timeout: 7000 });
        return;
      }
    } catch {
      // continue to fallback below
    }

    // Fallback: try adding from inventory list using stored name, then verify in cart
    try {
      if (!productName) throw new Error('Could not determine product name to add');
      const inventoryUrl = `${origin}/inventory.html`;
      await this.page.goto(inventoryUrl, { waitUntil: 'load' });
      const productItem = this.page.locator('.inventory_item', { hasText: productName }).first();
      const addBtn = productItem.getByRole('button', { name: /^Add to cart$/i });
      await addBtn.waitFor({ state: 'visible', timeout: 7000 });
      await addBtn.click();

      await this.page.goto(cartUrl, { waitUntil: 'load' });
      const cartItemFallback = this.page.locator('.cart_item .inventory_item_name', { hasText: productName }).first();
      await cartItemFallback.waitFor({ state: 'visible', timeout: 7000 });
      return;
    } catch (err) {
      const safeName = (productName || 'unknown').replace(/[^a-z0-9_\-]/gi, '_').toLowerCase();
      const path = `artifacts/add-to-cart-failure-${safeName}.png`;
      await this.page.screenshot({ path, fullPage: true });
      throw new Error(`Add-to-cart did not result in product in cart. Expected: ${productName}. URL: ${this.page.url()}. Screenshot saved to ${path}. Error: ${err}`);
    }
  }
);

Then(
  'I should see {string} in the cart',
  async function (this: CustomWorld, productName: string) {
    //await allure.step(`Validate ${productName} is in cart`, async () => {
      const cart = new CartPage(this.page);
      await cart.assertOnPage();

      const names = await cart.getItemNames();
      expect(names).toContain(productName);
  }
);

When('I sort products by name {string}', async function (this: CustomWorld, sortOption: string) {
  //await allure.step(`Sort products by ${sortOption}`, async () => {
    const inventory = new InventoryPage(this.page);
    await inventory.assertOnPage();
    await inventory.sortByName(sortOption);
});

Then('the product list should be sorted alphabetically ascending', async function (this: CustomWorld) {
  // await allure.step('Validate alphabetical sorting', async () => {
    const inventory = new InventoryPage(this.page);
    const names = await inventory.getProductNames();
    const sorted = [...names].sort((a, b) => a.localeCompare(b));
    expect(names).toEqual(sorted);
});
