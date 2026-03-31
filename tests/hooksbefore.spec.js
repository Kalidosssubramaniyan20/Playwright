const { test, expect } = require('@playwright/test');

let page;

test.beforeEach(async ({ browser }) => {
  page = await browser.newPage();

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  await page.locator('[placeholder="Username"]').fill('Admin');
  await page.locator('[placeholder="Password"]').fill('admin123');

  await page.click('[type="submit"]');
});

test.afterEach(async () => {

  await page.click('//i[contains(@class,"oxd-icon bi-caret")]');
  await page.locator('//ul[@class="oxd-dropdown-menu"]//li//a[text()="Logout"]').click();

});

test('Home Page Test', async () => {

  const title = page.locator('//p[text()="Time at Work"]');
  await expect(title).toBeVisible();

});

test('Another Validation', async () => {

  const title1 = page.locator('//p[text()="My Actions"]');
  await expect(title1).toBeVisible();

});

test('My Actions', async () => {
    const title2 = page.locator('//p[text()="(1) Pending Self Review"]');    
    await expect(title2).toBeVisible();
});