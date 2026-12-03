import { test, expect } from '@playwright/test';

test('Date Picker', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    // DATE PICKER

    const year = "2027";
    const month = "May";
    const date = "15";

    await page.click('input#datepicker'); // open the calendar

    while (true) {

        const currentYear = await page.locator('.ui-datepicker-year').textContent();
        const currentMonth = await page.locator('.ui-datepicker-month').textContent();

        if (currentYear == year && currentMonth == month) {
            break;
        }

        await page.locator('.ui-datepicker-next').click();
    }

    const dates = await page.locator('td[class="ui-datepicker-days-cell-over"]')
        .textContent();

    // Date selection using loop

for (const dt of dates) {
    if (await dt.textContent() == date) {
        await dt.click();
        break;
    }
}


// Date selection - without loop

//await page.locator(`//a[@class="ui-state-default"][text()="${date}"]`).click();

await page.waitForTimeout(2000);

});