const { test, expect } = require('@playwright/test');

test('KeyBoard Actions', async ({ page }) => {
  await page.goto('https://gotranscript.com/text-compare');
  await page.waitForTimeout(2000);

  await page.fill('textarea[name="text1"]', 'Good Afternoon');
  await page.waitForTimeout(2000);

  // CTRL + A → Select the text
  await page.keyboard.press('Control+A');
  await page.waitForTimeout(2000);

  // CTRL + C → Copy the text
  await page.keyboard.press('Control+C');
  await page.waitForTimeout(2000);

  // TAB → Move to next field
  await page.keyboard.down('Tab');
  await page.keyboard.up('Tab');
  await page.waitForTimeout(2000);

  // CTRL + V → Paste the text
  await page.keyboard.press('Control+V');
  await page.waitForTimeout(2000);
});
