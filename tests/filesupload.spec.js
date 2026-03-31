const { test, expect } = require('@playwright/test');

test('Single File', async ({ page }) => {

    await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php');

    await page.locator('#filesToUpload').click();
    await page.locator('#filesToUpload').setInputFiles('tests/uploadFiles/test3.pdf');

    await page.waitForTimeout(2000);
});

test.only('Multiple files', async ({ page }) => {

    await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php');

    await page.locator('#filesToUpload').setInputFiles(['tests/uploadFiles/test3.pdf','tests/uploadFiles/test4.pdf']);

    await page.waitForTimeout(3000);

    await expect(page.locator('#fileList li:nth-child(1)')).toHaveText('test3.pdf');
    await expect(page.locator('#fileList li:nth-child(2)')).toHaveText('test4.pdf');

    // Removing Files
    await page.locator('#filesToUpload').setInputFiles([]);

    await expect(page.locator('#fileList li:nth-child(1)')).toHaveText('No Files Selected');

    await page.waitForTimeout(2000);
});