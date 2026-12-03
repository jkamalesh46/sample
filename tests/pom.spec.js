
const {test, expect} = require('@playwright/test')
const {loginPage} = require('../pages/loginPage')
const {homePage} = require('../pages/homePage')
const {cartPage} = require('../pages/cartPage')

test('POM',async({page})=>{

//login page

const login = new loginPage(page)
await login.goToUrl()
await login.login('irshath','test"23')

await page.waitForTimeout(3000)


//Homepage
const home = new homePage(page)
await home.addProducts('Samsung galaxy s6')
await page.waitForTimeout(3000)
await home.goToCart();




//Cart page


const cart = new cartPage(page)
await page.waitForTimeout(2000)
const status = await cart.checkProduct('Samsung galaxy s6')
await expect(status).toBe(true)
})