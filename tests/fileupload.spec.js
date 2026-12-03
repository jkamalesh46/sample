import { test, expect } from '@playwright/test';

test('Single file', async ({ page }) => {
    await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php');

    await page.locator('#filesToUpload').click();

    await page.locator('#filesToUpload').setInputFiles(
        'C:/Users/hs/Downloads/Consolidated certificate pdf.pdf')

    await page.waitForTimeout(3000);
});

test.only('Multiple files', async ({ page }) => {
    await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php');

   // await page.locator('#filesToUpload').setInputFiles([  'C:/Users/hs/Downloads/pci.pdf','C:/Users/hs/Downloads/hpr registration report.pdf']);


    await page.waitForTimeout(3000);

    expect( await page.locator('#fileList li:nth-child(1)')).toHaveText('hpr registration report.pdf');

    expect( await page.locator('#fileList li:nth-child(2)')).toHaveText('pci.pdf');

    await page.waitForTimeout(3000);

   // Removing files
    await page.locator('#filesToUpload').setInputFiles([]);

    expect(
        await page.locator('#fileList') ).toHaveText('No Files Selected');
});