
const { test, expect, chromium } = require('@playwright/test')

/* Basic test */
test('My first test', async ({ page }) => {
    await page.goto('https://google.com')
    await expect(page).toHaveTitle("Google")
})

/* Browser, Context, Page creation */
test('Browser,Context,Page', async () => {

    const browser = await chromium.launch()

    const context = await browser.newContext()
    const context2 = await browser.newContext()

    const page = await context.newPage()

    await page.goto('https://www.apple.com')
    await expect(page).toHaveTitle('Apple')

    const page2 = await context.newPage()

    await page2.goto('https://www.google.com')
    await expect(page2).toHaveTitle('Google')

    const page3 = await context2.newPage()

    await page3.goto('https://www.youtube.com')
    await expect(page3).toHaveTitle('YouTube')

    await context.close();
    await context2.close();
    await browser.close();
})
