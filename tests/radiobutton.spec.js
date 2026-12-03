import{test,expect} from '@playwright/test'
test  ('Radio Button',async({page})=>{
    await page.goto('https://www.letskodeit.com/practice')

    //Radio Button

    await page.locator('#bmwradio').check()
    //await page.check('[bmwradio]')

    await expect(page.locator('#bmwradio')).toBeChecked()
    await expect(page.locator('#bmwradio').isChecked()).toBeTruthy()
    await expect(await page.locator('#hondaradio').isChecked()).toBeFalsy()

    await page.waitForTimeout(3000)
})
