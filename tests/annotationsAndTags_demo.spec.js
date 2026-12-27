import { test, expect } from '@playwright/test'

// This function will be skipped
// Alternate method: add "test.skip()" in function body
test.skip('Test to be skipped', async ({ page }) => {
    console.log('This will be skipped');

})

// // This function will be failed
// // Alternate method: add "test.fail()" in function body
// test.fail('Test to be failed', async ({ page }) => {
//     console.log('This will be failed');

// })

// This function will be fix me
// Alternate method: add "test.()" in function body
test.fixme('Test to be fixed', async ({ page }) => {
    console.log('This will be skipped as marked as fix me');

})

// This function will be slow the function
// Cannot be added inside function body
test('Test to be slowed', async ({ page }) => {
    test.slow()
    await page.goto('https://www.google.com/')
    await expect(page).toHaveTitle('Google');

    console.log('This function will be slowed down and the timeout is tripled');

})

// This function will only selected function
// Cannot be added inside function body
// test.only('Test with only', async({page}) => {
// console.log('Only this function will be executed');

// })

//Conditional Skip
test('Conditional skip test', async ({ page, browserName }) => {

    console.log('Browser:', browserName);
    test.skip(browserName == 'chromium', "Still working on it");
    console.log('This function skips if consition is true');

});
