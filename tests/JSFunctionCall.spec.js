 /* Code for Functions in JS code */
 const {test, expect} = require('@playwright/test')
 const {helloSan,helloMan} = require('./demo/hello')

 import {helloSan,helloMan} from './demo/hello.js'

 console.log(helloSan());
 console.log(helloMan());