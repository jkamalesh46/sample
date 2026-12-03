const {test,expect}=require('@playwright/test')
const {demologinpage}= require('../pages/demologinpage')
const{demohomepage}= require('../pages/demohomepage')
//const {cartpage}= require('../pages/democartpage')


test ('opencart',async({page})=>{
    //loginpage

    const login=new demologinpage(page)
    await login.gotourl()
    await login.login('kamaleshj0460@gmail.com','KAMALEsh@46')

    await page.waitForTimeout(60000)


    //Homepage

    const home=new demohomepage(page)
    await home.addproducts('Tshirt')
    await page.waitForTimeout(3000)
    await home.gotocart();




})