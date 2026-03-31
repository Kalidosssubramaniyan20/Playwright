const { test, expect } = require('@playwright/test');

test('Date Pickers', async ({ page }) => {

  await page.goto('https://testautomationpractice.blogspot.com/');

  // await page.locator('input#datepicker').fill("03/21/2028");

  // Date Picker
  const year = "2024";
  const month = "July";
  const date = "9";

  await page.click('//input[@id="datepicker"]'); // Open Calendar

  while (true) {
    const currentYear = await page.locator('.ui-datepicker-year').textContent();
    const currentMonth = await page.locator('.ui-datepicker-month').textContent();

    if (currentYear == year && currentMonth == month) {
      break;
    }

    await page.click('[title="Next"]'); // Next
    //await page.click('[title="Prev"]'); // Past
  }

  const dates = await page.$$('//a[@class="ui-state-default"]');

  // Date Selection -> with loop
  for (const dt of dates) {
    if (await dt.textContent() == date) {
      await dt.click();
      break;
    }
  }

  // Date Selection -> without loop
  // await page.click(`//a[@class="ui-state-default"][text()="27"]`);

  //await page.click(`//a[@class="ui-state-default"][text()="${date}"]`);

  await page.waitForTimeout(3000);

});