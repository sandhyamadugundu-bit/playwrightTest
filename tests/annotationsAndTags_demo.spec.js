import {test,expect} from '@playwright/test'

// This function will be skipped
// Alternate method: add "test.skip()" in function body
test('Test to be skipped', async({page}) => {
console.log('This will be skipped');

})

test.fail('Test to be failed', async({page}) => {
console.log('This will be failed');

})

test.fixme('Test to be fixed', async({page}) => {
console.log('This will be skipped as marked as fix me');

})

test('Test to be slowed', async({page}) => {
    test.slow()
    await page.goto('https://www.google.com/')
    await expect(page).toHaveTitle('Google');
    
console.log('This function will be slowed down and the timeout is tripled');

})