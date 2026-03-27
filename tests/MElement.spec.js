const { test, expect } = require('@playwright/test');

test('MultiElement', async ({ page }) => {

    test.setTimeout(1000000);

    await page.goto('https://www.demoblaze.com/');

    await page.waitForLoadState('load');

    await page.waitForSelector('//div[@id="tbodyid"]');

    const products = await page.$$('//div[@id="tbodyid"]//p[@class="card-text"]');
    const prices = await page.$$('//div[@id="tbodyid"]//h5');

    for (let i=0; i<products.length; i++) {
        const productName = await products[i].textContent();
        const price = await prices[i].textContent();
        console.log(productName);
        
        console.log(price);

          reporter: [
    ['list'],
    ['playwright-extent-reporter', {
        outputFile: 'test-report.html'
    }]]
    }

});