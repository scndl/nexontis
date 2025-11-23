import { Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, request } from '@playwright/test';
import { CustomWorld } from './world';

setDefaultTimeout(60_000);

Before(async function (this: CustomWorld) {
  this.browser = await chromium.launch({ headless: true });
  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();
  this.apiContext = await request.newContext();
});

After(async function (this: CustomWorld) {
  await this.apiContext.dispose();
  await this.context.close();
  await this.browser.close();
});
