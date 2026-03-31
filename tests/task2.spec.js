const{test, expect} = require('@playwright/test');

test('Datepicker', async ({page})=>{

    await page.goto( 'https://testautomationpractice.blogspot.com/');

    await page.waitForLoadState('load');

    const timestamp = new Date().toISOString().replace(/[:.]/g,'-');

    await page.locator('//input[@id="txtDate"]').click();

    await page.locator('//select[@class="ui-datepicker-month"]').selectOption('5');

    await page.waitForTimeout(3000);


    await page.locator('//select[@class="ui-datepicker-year"]').selectOption('2026');

    

    await page.locator('//a[text()="20"]').click();

    await page.pause();

    await page.screenshot({path:`tests/Screenshot/task${timestamp}.png`}); 

});