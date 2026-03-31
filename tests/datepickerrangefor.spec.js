const { test } = require('@playwright/test');

test('Click date in calendar', async ({ page }) => {

  await page.goto('https://testautomationpractice.blogspot.com/');

  // Open calendar
  await page.locator('#txtDateFrom').click();
    // Click on date        
    await page.click('//a[@class="ui-state-default"][text()="27"]');

    await page.waitForTimeout(3000);    

}); 
