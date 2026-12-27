import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {

    //Login
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

})

test.afterEach(async ({ page }) => {
    //Logout 
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.locator('[data-test="logout-sidebar-link"]').click();

})

//Groups Test Suite

test.describe('Regression Suite', () => {

    test('Add to Cart Item 1', async ({ page }) => {
        //Add and remove Item 1 
        await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
    })


    test('Add to Cart Item 2', async ({ page }) => {

        //Add and remove Item 2
        await page.locator('[data-test="item-0-title-link"]').click();
        await page.locator('[data-test="add-to-cart"]').click();

    });

});

