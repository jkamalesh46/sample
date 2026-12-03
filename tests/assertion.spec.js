import { test, expect } from '@playwright/test'

test('Assertion', async ({ page }) => {

    await page.goto('https://www.demoblaze.com/')

    await expect(page).toHaveTitle('STORE')

  
    await expect(page).toHaveURL('https://www.demoblaze.com/')

     await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').click();
  await page.locator('#loginusername').fill('kamaleshj');
  await page.locator('#loginusername').press('Tab');
  await page.locator('#loginpassword').fill('123456');
  await page.getByRole('button', { name: 'Log in' }).click();

  const productitem=await page.locator('hrefch');
  await expect(productitem).toHaveCount() 

    await page.waitForTimeout(3000)
})