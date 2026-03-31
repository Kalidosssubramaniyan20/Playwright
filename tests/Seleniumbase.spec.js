const { test, expect } = require('@playwright/test');

test('Seleniumbase test', async ({ page }) => {

    await page.goto('https://seleniumbase.io/demo_page');

    //await page.locator('#myDropdown').click();
    await page.waitForTimeout(2000);
    //await page.locator('button').waitFor({ state: 'enabled' });
   // await expect(page.locator('button')).toBeEnabled('Link One');

    //const btn = await page.locator('//button[text()="Link One"]');
    //await btn.click({ button: 'left' });
   // await page.locator('//a[text()="Link Two"]').waitFor({ state: 'visible' });

   // await page.locator('//*[@id="tbodyId"]/tr[1]/td[3]/div/div[2]').click();

    //await page.waitForTimeout(2000);
    //await page.locator('//div[contains(@style,"cursor: pointer")]/a[@id="dropOption1"]').click();
    //await page.waitForTimeout(2000);



    await page.locator('#myTextInput').fill('Hello, World!');
    await page.locator('#myTextInput2').fill('Playwright is awesome!');
    await page.locator('#placeholderText').fill('Playwright Testing');
    await page.locator('#svgRect').click();
    await page.locator('//input[@onclick="sliderFunction1()"]').fill('70');

    await page.locator('#mySelect').selectOption({ value: '75%' });
    await page.locator('#radioButton2').check();
    await page.waitForTimeout(2000);

    await page.locator('#checkBox1').check();
   
    await page.waitForTimeout(2000);
    await page.locator('#checkBox5').uncheck();

   await page.frameLocator('#myFrame3').locator('input[name="checkBoxName6"]').check();
   await page.waitForTimeout(2000);
   await page.locator('#myLink1').click();
  



    


    

});