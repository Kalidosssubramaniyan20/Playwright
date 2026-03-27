const { test, expect } = require('@playwright/test');

test('Amazon', async ({page})=>

{
    test.setTimeout(600000);
    await page.goto('https://www.amazon.in/');
    await page.waitForLoadState('load');

    await page.locator('//input[@id="twotabsearchtextbox"]').fill('moto edge 40 neo 5g');
    await page.locator('//input[@id="nav-search-submit-button"]').click();
    await page.waitForTimeout(2000);

    
const [newPage] = await Promise.all([
    page.waitForEvent('popup'),
    page.getByRole('link', { name: /Edge 40 Neo/i }).first().click()
]);

await newPage.getByRole('button', { name: 'Add to Cart' }).click();
    await page.pause();
});

