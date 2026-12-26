import { test, expect } from '@playwright/test'

test('Assertions Demo', async ({ page }) => {

    //ASSERTIONS
    //Check element to be present - toBeVisible()
    //expect() checks whether something is correct; $() searches for an element and stores the reference.

    await page.goto('https://www.saucedemo.com/');

    // Exercise 1: Login page
    // 1. Verify that the page title is Swag Labs.
    // 2. Verify that the username textbox is visible.
    // 3. Verify that the password textbox is visible.
    // 4. Verify that the Login button is enabled.
    await expect(page).toHaveTitle('Swag Labs')
    await expect(page.locator('id=user-name')).toBeVisible()
    await expect(page.locator('id=password')).toBeVisible()
    await expect(page.locator('[data-test="login-button"]')).toBeEnabled()


    //Login using credentials
    await page.locator('[data-test="username"]').click();
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').click();
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // Exercise 2: Aftre Successful login
    // 1. Login using the credentials provided above.
    // 2. Verify that the URL contains inventory.html.
    // 3. Verify that the heading Products is visible.
    // 4. Verify that exactly 6 products are displayed.
    await expect(page).toHaveURL(/inventory.html/)
    await expect(page.locator('text=Products')).toBeVisible()
    await expect(page.locator('xpath=//div[@class="inventory_item"]')).toHaveCount(6);

 //await page.pause()

//     Exercise 3: Product validation
// 1. Verify that the product Sauce Labs Backpack is visible.
// 2. Verify that its price is $29.99.
// 3. Verify that the Add to cart button is enabled.
// 1. Verify product visibility
 await expect(page.getByText('Sauce Labs Backpack', {exact: true})).toBeVisible()

// 2. Verify product price
const backPack = await page.getByText('streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.').locator('xpath=../..')
const price = await backPack.locator('xpath=.//div[@class="inventory_item_price"]').textContent()
console.log(price)
await expect(price).toBe('$29.99')

// 3. Verify Add to Cart button is enabled
await expect(page.locator('xpath = //button[@id="add-to-cart-sauce-labs-backpack"]')).toBeEnabled()


await page.close()













    // await page.goto('https://kitchen.applitools.com/')
    // await page.pause()
    // await expect(page.getByRole('heading', { name: 'The Kitchen' })).toHaveCount(1);

    // if( await page.$('text=The Kitchen')){
    // await page.getByRole('heading', { name: 'The Kitchen' }).click()
    // }

})