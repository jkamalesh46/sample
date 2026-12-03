import{test,expect}from'@playwright/test'
test('Dropdown',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')

   // Multiple ways to select the option from the dropdown

      //await page.locator('#country').selectOption({label:'Canada'})
     //await page.locator('#country').selectOption('India')
     // await page.locator('#country').selectOption({value:'usa'})
     //await page.locator('#country').selectOption({index:8})
    //await page.selectOption('#country','France')

    // Assertions

//1.check no. of options in the dropdown-method 1


//const options = await page.locator('#country option')
//await expect(options).toHaveCount(10)




//2.check no. of options in the dropdown-method 2

// const options = await page.$$('#country option')
// console.log(options.length)
// await expect(options.length).toBe(10)




//3.check the presence of options available in dropdown
const content = await page.locator('#country').textContent()
await expect(content.includes('Nepal')).toBeFalsy()

await page.waitForTimeout(2000)






})
   
