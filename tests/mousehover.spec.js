import{test,expect} from '@playwright/test'
test ('mouse Hover',async({page})=>{
    await page.goto('https://www.amazon.in/ref=nav_logo')

    const hello= await page.locator('#nav-link-accountList-nav-line-1')
    const account=await page.locator('//span[text()="Your Account"]')
    await hello.hover()

    await account.click()

    await page.waitForTimeout(2000)

})