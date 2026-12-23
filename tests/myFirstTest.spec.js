 const{test,expect, chromium} = require('@playwright/test')
 














/* Code for basic test */
// const{test,expect, chromium} = require('@playwright/test') 
// test('My first test', async ({page})=>{
//     await page.goto('https://google.com')
//     await expect(page).toHaveTitle("Google")


/* Code for 'Browser,Context,Page' Creation code */
// const{test,expect, chromium} = require('@playwright/test') 
// test('Browser,Context,Page', async ()=>{

// const browser = await chromium.launch();

// const context = await browser.newContext();
// const context2 = await browser.newContext();


// const page = await context.newPage();
// await page.waitForTimeout(3000);

// await page.goto('https://www.apple.com')
// await expect(page).toHaveTitle('Apple')
// await page.waitForTimeout(5000);

// const page2 = await context.newPage();
// await page2.waitForTimeout(3000);

// await page2.goto('https://www.google.com')
// await expect(page2).toHaveTitle('Google')
// await page2.waitForTimeout(5000);

// const page3 = await context2.newPage();
// //await page3.waitForTimeout(3000);

// await page3.goto('https://www.youtube.com')
// await expect(page3).toHaveTitle('YouTube')
// //await page3.waitForTimeout(5000);
//})

 /* Code for Functions in JS code */
//  //const {test, expect} = require('@playwright/test')
//  //const {helloSan,helloMan} = require('./demo/hello')

//  import {helloSan,helloMan} from './demo/hello.js'

//  console.log(helloSan());
//  console.log(helloMan());