import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="login-credentials"]').click();
  await page.locator('body').press('ControlOrMeta+c');
  await page.waitForTimeout(1000);
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="login-password"]').click();
  await page.waitForTimeout(1000);
  await page.locator('body').press('ControlOrMeta+c');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce123');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.waitForTimeout(3000);
});

//import { test, expect, devices } from '@playwright/test';

// test.use({
//   ...devices['iPhone 11'],
// });

// test('test', async ({ page }) => {
//   await page.goto('https://www.saucedemo.com/');
//   await page.waitForTimeout(3000);
//   await page.locator('[data-test="username"]').click();
//   await page.locator('[data-test="username"]').fill('standard_user');
//   await page.locator('[data-test="password"]').click();
//   await page.locator('[data-test="password"]').fill('secret_sauce');
//   await page.locator('[data-test="login-button"]').click();
//   await page.waitForTimeout(3000);
//   await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
//   await page.getByRole('button', { name: 'Open Menu' }).click();
//   await page.waitForTimeout(3000);
//   await page.locator('[data-test="logout-sidebar-link"]').click();
//});