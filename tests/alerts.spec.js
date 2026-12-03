import{test,expect}from '@playwright/test'
test.skip('Simple alert',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')

    //Enabling dialog simple alert
    page.on('dialog',async dialog=>{
        expect(dialog.type()).toContain('alert')
        expect(dialog.message()).toContain('I am an alert box!')
        await dialog.accept()
    });

    await page.locator('//button[text()="Simple Alert"]').click()
    await page.waitForTimeout(3000)
})




test.skip('Confirmation alert',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')

//Enabling confirmation alert

page.on('dialog',async dialog=>{
    expect(dialog.type()).toContain('confirm')
    expect(dialog.message()).toContain('Press a button!')
    //await dialog.accept()  close using ok button
    await dialog.dismiss()   //close using cancel button
});

await page.locator('//button[text()="Confirmation Alert"]').click()
await expect(page.locator('#demo')).toHaveText('You pressed Cancel!')
await page.waitForTimeout(3000)
})



