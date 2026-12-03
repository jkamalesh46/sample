import { test, expect } from '@playwright/test';

test('Home page', async ({ page }) => {

    await page.goto('https://demoblaze.com/');

    // LOGIN
    await page.locator('#login2').click();
    await page.locator('#loginusername').fill('irshath');
    await page.locator('#loginpassword').fill('test"23');
    await page.locator('//button[text()="Log in"]').click();

    // Home Page
   const products = await page.locator('.card-title');
     await expect(products).toHaveCount(9);

    // Logout
   await page.locator('#logout2').click();
});


