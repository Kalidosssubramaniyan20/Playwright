const {test, expect} = require('@playwright/test');

test('Home page has title', async ({page}) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

      

  // Login Page
  await page.locator('[placeholder="Username"]').fill('Admin');
  await page.locator('[placeholder="Password"]').fill('admin123');
  await page.click('[type="submit"]');

  // Home Page
  const title = page.locator('//p[text()="Time at Work"]');
  await expect(title).toBeVisible();

  // Logout Page
  await page.click('//i[contains(@class,"oxd-icon bi-caret")]');
  await page.locator('//ul[@class="oxd-dropdown-menu"]//li//a[text()="Logout"]').click();

});
 

test('Another Validation', async ({ page }) => {

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // Login Page
  await page.locator('[placeholder="Username"]').fill('Admin');
  await page.locator('[placeholder="Password"]').fill('admin123');
  await page.click('//button[text()=" Login "]');

  // Home Page Validation
  const title1 = page.locator('//p[text()="My Actions"]');
  await expect(title1).toBeVisible();

  // Logout Page
  await page.click('//i[contains(@class,"oxd-icon bi-caret")]');
  await page.locator('//ul[@class="oxd-dropdown-menu"]//li//a[text()="Logout"]').click();

});