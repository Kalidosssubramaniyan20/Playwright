const { test, expect } = require('@playwright/test');

test('Date Range', async ({ page }) => {

  await page.goto('https://testautomationpractice.blogspot.com/');
  await page.waitForLoadState('load');


  await page.getByPlaceholder('Start Date').fill('2026-02-10');
  await page.waitForTimeout(2000);
  await page.getByPlaceholder('End Date').fill('2026-04-17');
  await page.waitForTimeout(2000);
  await page.locator('#post-body-1307673142697428135').getByRole('button', { name: 'Submit' }).click();
  await page.getByText('You selected a range of 66').click();

  
});