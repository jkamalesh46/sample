// import {test,expect} from'@playwright/test'

// let page;
// test.beforeEach(async({browser})=>{
//     page=await browser.newPage()
//     await page.goto('https://demoblaze.com/')
// //login
//    await page.locator('#login2').click();
//     await page.locator('#loginusername').fill('irshath');
//     await page.locator('#loginpassword').fill('test"23');
//     await page.locator('//button[text()="Log in"]').click();

// })
// test .afterEach(async()=>{
//     await page.locator('#logout2').click()

// })
// test ('home page test',async()=>{
//     const products=await page.locator('.card-title')
//     await expect(products).toHaveCount(9)
// })
// test ('add product to cart',async()=>{
//     await page.locator('//a[text()="Sony xperia z5"]').click()
//     await page.locator('//a[text()="Add to cart"]').click()

//     page.on('dailog',async dailog =>{
//         expect(dailog.message()).toContain('Product added')
//         await dailog.accept()
//     })
// })


//beforall afterall

import {test,expect} from'@playwright/test'

let page;
test.beforeAll(async({browser})=>{
    page=await browser.newPage()
    await page.goto('https://demoblaze.com/')
//login
   await page.locator('#login2').click();
    await page.locator('#loginusername').fill('irshath');
    await page.locator('#loginpassword').fill('test"23');
    await page.locator('//button[text()="Log in"]').click();

})
test .afterAll(async()=>{
    await page.locator('#logout2').click()

})
test ('home page test',async()=>{
    const products=await page.locator('.card-title')
    await expect(products).toHaveCount(9)
})
test ('add product to cart',async()=>{
    await page.locator('//a[text()="Sony xperia z5"]').click()
    await page.locator('//a[text()="Add to cart"]').click()

    page.on('dailog',async dailog =>{
        expect(dailog.message()).toContain('Product added')
        await dailog.accept()
    })
})