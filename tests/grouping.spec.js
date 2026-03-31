const { test, expect } = require('@playwright/test');

test.describe('Grouping Tests', () => {

  test('Open Demoblaze', async ({ page }) => {
    await page.goto('https://www.demoblaze.com/index.html');
    await expect(page).toHaveTitle(/STORE/);
  });



  test('Open Amazon', async ({ page }) => {
    await page.goto('https://www.amazon.in/');
    await expect(page).toHaveTitle(/Amazon/);
  });

});