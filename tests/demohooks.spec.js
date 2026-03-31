const { test, expect } = require('@playwright/test');

let page;

test.beforeAll(async ({ browser }) => {
  page = await browser.newPage();


    await page.goto('https://www.demoblaze.com/index.html');
    
    await page.locator('#login2').click();
    await page.locator('#loginusername').fill('Dass');
    await page.locator('#loginpassword').fill('Dass@9597');


    await page.locator('button[onclick="logIn()"]').click();

    

});

test.afterAll(async () => {
  await page.locator('#logout2').click();
  await page.close();

});


test('Home Page Test', async () => {

  await page.waitForTimeout(3000);

  const title = page.locator('#nameofuser');
  await expect(title).toHaveText('Welcome Dass');

  await page.screenshot({ path: 'tests/Screenshot/demohook.png' });
});



