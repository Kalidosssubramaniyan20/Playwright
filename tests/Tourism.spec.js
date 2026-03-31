const { test, expect } = require('@playwright/test');

test('Tourism Tests', async ({ page }) => {

    await page.goto('https://nichethyself.com/tourism/');

  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Customized tours' }).click();
  const page1 = await page1Promise;
  await page1.locator('#days').selectOption('Home Stay');
  await page1.getByRole('checkbox', { name: 'England' }).check();

  

    await page.screenshot({ path: 'tests/Screenshot/Tourism.png' });

    await page.waitForTimeout(3000);

});