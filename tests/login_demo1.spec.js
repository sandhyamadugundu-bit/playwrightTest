import { test, expect } from '@playwright/test'
import { TIMEOUT } from 'node:dns';

test('Login Script 1', async ({ page }) => {

    //Launch App
    await page.goto('https://demo.applitools.com/')
    await page.waitForTimeout(2000)

    //Enter Debug mode
    //await page.pause()

    //Enter your Username
    await page.locator('id=username').fill('Sandhya');


    // await page.locator('id=password') this would internally wait for the locator with specific timut but if you want to provide an explicit timeout then we need to use below statement
    await page.waitForSelector('id=password', { timeout: 4000 })
    //Enter your password
    await page.locator('id=password').fill('User123')

    //Assert to count the element matches
    await expect(page.locator('a:has-text("Sign in")')).toHaveCount(1)

    //Click sign in button
    await page.locator('a:has-text("Sign in")').click()
    await page.waitForTimeout(2000)
})


<<<<<<< HEAD
test('Login Script 2', async ({ page }) => {
=======
test.only('Login Script 2', async ({ page }) => {
>>>>>>> 075e2b0 (Fixing locator)

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    //await page.pause()

    await page.getByRole('textbox', { name: 'Username' }).click();
    await page.getByRole('textbox', { name: 'Username' }).press('CapsLock');
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).press('CapsLock');
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
<<<<<<< HEAD
    await page.getByRole('listitem').filter({ hasText: 'Nur Nisamiza' }).locator('i').click();
=======
    await page.locator('i.oxd-userdropdown-icon').click();
>>>>>>> 075e2b0 (Fixing locator)
    await page.getByRole('menuitem', { name: 'Logout' }).click();
    await page.getByRole('button', { name: 'Login' }).click();

})

