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


test('Test for Google @smoke', async ({page})=>{
    await page.goto('https://www.google.com/')
    await expect(page).toHaveTitle('Google');

});

test('Test for Youtube @smoke', async ({page})=>{
    await page.goto('https://www.youtube.com/')
    await expect(page).toHaveTitle('YouTube');

});

test('Test for Apple @smoke', async ({page})=>{
    await page.goto('https://www.apple.com/')
    await expect(page).toHaveTitle('Apple');

});

test('Test for Amazon @sanity', async ({page})=>{
    await page.goto('https://www.amazon.com/')
    await expect(page).toHaveTitle('Amazon.com');

});

// test('Test for Nike @sanity', async ({page})=>{
//     await page.goto('https://www.nike.com/')
//     await expect(page).toHaveTitle('Nike. Just Do It. Nike IN');

// });

//Multiple tags
test('Test for Oracle @sanity @smoke', async ({page})=>{
    await page.goto('https://www.oracle.com')
    await expect(page).toHaveTitle('Oracle');

});

//Alternate way to set tags
test('Test for Intel', {tag: '@smoke'}, async ({page})=>{
    await page.goto('https://www.intel.com')
    await expect(page).toHaveTitle('Intel Inside - Built for AI');

});

test('Test for adidas', {tags: ['@smoke', '@sanity']}, async({page})=>{
 await page.goto('https://www.adidas.com')
    await expect(page).toHaveTitle('adidas');
})

//Runs both sanity and smoke
//npx playwright test ./tests/annotationsAndTags_demo.spec.js --project="chromium" --grep "@smoke|@sanity" --headed



