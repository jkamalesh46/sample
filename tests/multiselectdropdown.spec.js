import{test,expect}from'@playwright/test'
test('Dropdown',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')

// Select multiple options:


// await page.selectOption('#colors', ['Blue','Yellow','Red'])
// await page.waitForTimeout(2000)


//Assertions

//check the no of options in dropdown-method 1

// const option = await page.locator('#colors option')
// await expect(option).toHaveCount(7)




//check the no of options in dropdown-method 2


// const option = await page.$$('#colors option')
// console.log(option.length)
// await expect(option.length).toBe(7)



//check the presence of value in dropdown

const content = await page.locator('#colors').textContent()
await expect(content.includes('Blue')).toBeTruthy()

await page.waitForTimeout(2000)








})
