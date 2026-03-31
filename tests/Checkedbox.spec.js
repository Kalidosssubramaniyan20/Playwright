const{ test, expect} = require('@playwright/test');

test('CheckBox', async({page})=>{

    test.setTimeout(600000);
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    await page.waitForLoadState('load');

      const checkboxes = await page.locator('input[type="checkbox"]');

  // Check all 3 checkboxes
  for (let i = 0; i < 3; i++) {
    await checkboxes.nth(i).check();
  }

  await page.waitForTimeout(5000);

  // Uncheck first 2 checkboxes
  for (let i = 0; i < 2; i++) {
    await checkboxes.nth(i).uncheck();

  }

  await page.waitForTimeout(3000);

  await page.locator('//select[@id="dropdown-class-example"]').selectOption('Option1');

  const timestamp = new Date().toISOString().replace(/[:.]/g,'-');


  await page.screenshot({path:`tests/Screenshot/checkbox-${timestamp}.png`}); 

  //const date = new Date().toISOString();
  //console.log(date);

  const dateTime = new Date().toISOString().replace(/[:.]/g, '-');

  console.log("Current time:", dateTime);

  
    await page.pause();

    //await page.screenshot({ path: 'debug.png' });

});
