import { test, expect } from '@playwright/test';

test('User can enter login details', async ({ page }) => {
    await page.goto('https://www.demoblaze.com/');

    await page.getByRole('link', { name: 'Log in' }).click();
    await page.locator('#loginusername').fill('kamalesh');
    await page.locator('#loginpassword').fill('testPassword');

    await expect(page.locator('#loginusername')).toHaveValue('kamalesh');
    await expect(page.locator('#loginpassword')).toHaveValue('testPassword');
});