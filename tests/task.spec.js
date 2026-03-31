const { test, expect } = require('@playwright/test');

test('Web table', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    const table = page.locator('//table[@id="productTable"]');

    const timestamp = new Date().toISOString().replace(/[:.]/g,'-');

    await page.locator('//ul[@id="pagination"]//li/a[text()="3"]').click();
    await page.waitForTimeout(2000);

    const rows = table.locator('tbody tr');
    console.log("Number of Rows:", await rows.count());
    await expect(rows).toHaveCount(5);

    const checkBoxes = rows.locator('input');

    const count = await checkBoxes.count();

    for (let i = 0; i < count; i++) {
        await checkBoxes.nth(i).check();
    }

    await page.pause();
      await page.screenshot({path:`tests/Screenshot/task${timestamp}.png`}); 

});