const { test, expect } = require('@playwright/test');

test('Print product price and description', async ({ page }) => {

  await page.goto('https://www.demoblaze.com/');

  await page.waitForSelector('#tbodyid');

  const products = await page.$$('#tbodyid .card');

  for (const product of products) {

    const name = await product.$eval('h4 a', el => el.textContent);
    const price = await product.$eval('h5', el => el.textContent);
    const description = await product.$eval('.card-text', el => el.textContent);

    console.log("Product Name:", name);
    console.log("Price:", price);
    console.log("Description:", description);
    console.log("----------------------");
  }

});