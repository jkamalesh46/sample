import{test,expect,chromium}from '@playwright/test'
test('Handle windows',async()=>{
    const browser= await chromium.launch()
    const context=await browser.newContext()


    const page1= await context.newPage()
    const page2=await context.newPage()

    const allpages=await context.pages()
    console.log(allpages.length)

    await page1.goto('https://www.amazon.in/ref=nav_logo')
    await expect(page1).toHaveTitle('"Amazon.in"')

    await page2.goto('https://www.amazon.in/gp/bestsellers/?ref_=nav_em_cs_bestsellers_0_1_1_2')
    await expect(page2).toHaveTitle('Amazon Bestsellers')
    

})

test.only('Handles multi tab',async()=>{
    const browser=await chromium.launch()
    const context= await browser.newContext()

    const page1=await context.newPage()
    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await expect(page1).toHaveTitle('OrangeHRM')

    const pagepromise=context.waitForEvent('page')
    await page1.locator('//a[text()="OrangeHRM, Inc"]').click()
   
    const newPage = await pagePromise;
    await expect(newPage).toHaveTitle('OrangeHRM: All in One HR Software for Businesses | OrangeHRM');

    await page1.waitForTimeout(3000);
    await newPage.waitForTimeout(3000);

    await browser.close();
});
