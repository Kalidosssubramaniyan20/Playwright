const { test, expect } = require('@playwright/test');

const loginData = [
  { username: 'pavano1', password: 'test@123' },
  { username: 'wronguser', password: 'wrongpass' }, // Invalid Cred
  { username: 'wrongpass', password: 'wronguser' }  // Invalid Cred
];

for (const data of loginData) {

  test(`Login Test with username : ${data.username}`, async ({ page }) => {

    await page.goto('https://www.demoblaze.com/');

    await page.click('#login2');

    await page.fill('#loginusername', data.username);
    await page.fill('#loginpassword', data.password);

    await page.click('//button[text()="Log in"]');

    // For Validation
    if (data.username === 'pavano1' && data.password === 'test@123') {

      const logoutLink = page.locator('//a[text()="Log out"]');
      await expect(logoutLink).toBeVisible({ timeout: 3000 });

    } else {

      // For invalid credentials
      page.on('dialog', async (dialog) => {
        console.log(`dialog message: ${dialog.message()}`);
        //await page.waitForTimeout(5000);
        await dialog.dismiss();
      });
    }
  });
}