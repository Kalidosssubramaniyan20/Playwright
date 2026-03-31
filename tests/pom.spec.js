const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../Pages/LoginPage');
const { HomePage } = require('../Pages/HomePage');
const { CartPage } = require('../Pages/CartPage');
const { PlaceOrderPage } = require('../Pages/PlaceOrderPage');  



test('Pom E2E', async({page})=>{

    //Login page

const loginPage = new LoginPage(page);
    await loginPage.launchUrl();
    await loginPage.login('pavanol', 'test@123');    
    await page.waitForTimeout(2000);

     // Home Page
const homepage = new HomePage(page);
    await homepage.addProducts('Iphone 6 32gb');
    await page.waitForTimeout(2000);
    await homepage.gotoCart();


    

    // Cart Page
    const cart = new CartPage(page);
    await page.waitForTimeout(2000);
    const status = await cart.checkProduct('Iphone 6 32gb');
    await expect(status).toBe(true);

    // Place Order Page
    const placeOrder = new PlaceOrderPage(page);
    await page.waitForTimeout(2000);
    await placeOrder.placeOrder('Riyaz', 'India', 'Chennai', 'FHDKHDK', '12', '2026');

    const orderStatus = await placeOrder.verifyOrderPlaced();
    await expect(orderStatus).toBe(true);

});