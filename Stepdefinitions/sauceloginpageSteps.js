const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

Given('user is on the SauceDemo login page', async function () {
  await this.page.goto('https://www.saucedemo.com/');
});

When('user enters username and password', async function () {
  await this.page.locator('#user-name').fill('standard_user');
  await this.page.locator('#password').fill('secret_sauce');
});

When('user clicks on login button', async function () {
  await this.page.locator('#login-button').click();
});

Then('user should be logged in successfully', async function () {
  await expect(this.page).toHaveURL(/inventory/);
});
