import { test, expect } from '@playwright/test';

test('Single Frame', async ({ page }) => {

    await page.goto('https://demo.automationtesting.in/frames.html');

    // Total frames
    const allFrames = page.frames();
    console.log("No of frames:", allFrames.length);

    // Approach - 1

    // const frame = page.frame({ name: 'SingleFrame' });

    // const frame = page.frame({
    //     url: 'https://demo.automationtesting.in/SingleFrame.html'
    // });

    // await frame.locator('input[type="text"]').fill('Hello all');

    // Approach - 2

    const inputBox = page
        .frameLocator('#singleframe')
        .locator('input[type="text"]');

    await inputBox.fill('Hello Good evening !!');

    await page.waitForTimeout(2000);
});