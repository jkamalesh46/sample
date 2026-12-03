import { test, expect } from '@playwright/test';

test('Double click', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com')

    const copybutton=await page.locator('//button[text()="Copy Text"]')

    await copybutton.dblclick()
    const field2=await page.locator('#field2')
    await expect(field2).toHaveValue('Hello World!')
    await page.waitForTimeout(2000)
})
