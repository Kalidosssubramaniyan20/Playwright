const { test, expect } = require('@playwright/test');
const { SauceLoginPage } = require('../SaucePages/SauceLoginPage');
const { SauceHomePage } = require('../SaucePages/SauceHomePage');
const { SauceMinicart } = require('../SaucePages/Sauceminicart');
const { SaucePlaceOrder } = require('../SaucePages/SaucePlaceOrder');


test('saucepom E2E', async ({ page }) => {
   test.setTimeout(600000);
   //Login Page

  const loginPage = new SauceLoginPage(page);
  await loginPage.launchUrl();
  await loginPage.login('standard_user', 'secret_sauce');
  await page.waitForTimeout(2000);

  //Home page

  const homepage = new SauceHomePage(page);
  await homepage.addProducts('Sauce Labs Backpack');
  await page.waitForTimeout(2000);
  await homepage.gotoCart();

//Cart Page
 const cartpage = new SauceMinicart(page);
 await page.waitForTimeout(2000);
 const status = await cartpage.checkProduct('Sauce Labs Backpack');
 await expect(status).toBe(true);

//   await cartpage.checkout();
  const PlaceOrderPage = new SaucePlaceOrder(page);
  await page.waitForTimeout(2000);
  await PlaceOrderPage.placeOrder('Kali', 'Dass', '510203');
  const orderStatus = await PlaceOrderPage.verifyOrderPlaced();
  await expect(orderStatus).toBe(true);

  await page.screenshot({ path: 'tests/Screenshot/saucepomtest.png' });


});

    
