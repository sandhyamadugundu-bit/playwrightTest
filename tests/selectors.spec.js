import { test, expect } from '@playwright/test'

test('My First Selector Test', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/')

  //Using ID Locators
  await page.click('id=user-name')
  await page.locator('id=user-name').fill('Sandhya');
  await page.waitForTimeout(3000)
  await page.locator('id=user-name').fill('David');
  await page.waitForTimeout(3000)
  await page.locator('[id="user-name"]').fill('Michael');

  //Using CSS Selector - #login-button (Copy from website-. inspect element, select highlighted texta dn right click -> copy- > copy selector)
  await page.locator('#login-button').click();
  await page.waitForTimeout(3000)

  //Using Xpath
  await page.locator('xpath=//input[@id="password"]').fill('China')
  await page.waitForTimeout(3000)
  await page.locator('//input[@id="password"]').fill('London')

  //Using Text
  await page.locator('text=Login').click()
  await page.locator('id=user-name').clear()
  await page.locator('input:has-text("Login")').click()

  await page.close()

})