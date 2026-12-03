import { test, expect } from '@playwright/test';

test('right click', async ({ page }) => {

    await page.goto('https://demoqa.com/buttons');

    const button = await page.locator('#rightClickBtn');

    // right click
    await button.click({ button: 'right' });

    await page.waitForTimeout(3000);

});