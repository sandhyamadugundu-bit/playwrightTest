import { test, expect, browser, chromium } from '@playwright/test'

test('Slow Motion and Video Recording Demo', async () => {

    const newBrowser = await chromium.launch({
        headless: true,
        slowMo: 1000
    });

    const context1 = await newBrowser.newContext({
        recordVideo: {
            dir: 'videos/',
            size: { width: 800, height: 600 }
        }


    });

    const page1 = await context1.newPage();

    //Launch App
    await page1.goto('https://demo.applitools.com/')
    await page1.waitForTimeout(2000)

    //Enter your Username
    await page1.locator('id=username').fill('Sandhya');

    //Enter your password
    await page1.waitForSelector('id=password', { timeout: 4000 })
    await page1.locator('id=password').fill('User123')

    //Assert to count the element matches
    await expect(page1.locator('a:has-text("Sign in")')).toHaveCount(1)

    //Click sign in button
    await page1.locator('a:has-text("Sign in")').click()

    await context1.close();
    await newBrowser.close();

})