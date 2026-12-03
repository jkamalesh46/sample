import{test,expect}from'@playwright/test'
test('CheckBox',async({page})=>{
    await page.goto('https://www.letskodeit.com/practice')

//single checkbox

await page.locator('#benzcheck').check()

expect(await page.locator('#benzcheck')).toBeChecked()
expect(await page.locator('#benzcheck').isChecked()).toBeTruthy()

await page.waitForTimeout(3000)

await page.locator('#benzcheck').uncheck()
await expect(page.locator('#benzcheck')).not.toBeChecked()

expect(await page.locator('#benzcheck').isChecked()).toBeFalsy()

await page.waitForTimeout(3000)

//multiple checkbox

const checkBoxLoc = [
    '#bmwcheck',
    '#benzcheck',
    '#hondacheck'
];

for (const result of checkBoxLoc){
    await page.locator(result).check()

}
await page.waitForTimeout(2000)

for(const result of checkBoxLoc){
    if(await page.locator(result).isChecked()){
        await page.locator(result).uncheck()
    }
}

await page.waitForTimeout(3000)




})
