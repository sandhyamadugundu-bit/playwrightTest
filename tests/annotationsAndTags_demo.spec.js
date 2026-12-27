import {test,expect} from '@playwright/test'

//This function will be skipped
//Alternate method: add "test.skip()" in function body
test('Annotations and Tags Demo', async({page}) => {

console.log('This will be skipped');

})