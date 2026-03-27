const{test, expect} = require ('@playwright/test');
const { PassThrough } = require('node:stream');

test('Home Page', async({page})=>
{
    test.setTimeout(1000000);
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    const pageURL = page.url();
    console.log('page URL is:',pageURL);

    await page.waitForLoadState('load');

    await page.locator('//input[@name="username"]').fill('Admin');
    await page.locator('//input[@name="password"]').fill('admin123');
    await page.waitForLoadState('load' );
    await page.locator('//*[@id="app"]/div[1]/div/div[1]/div/div[2]/div[2]/form/div[3]/button').click();
    await page.waitForTimeout(3000);
    await page.locator('//*[@id="app"]/div[1]/div[1]/aside/nav/div[2]/ul/li[1]/a').click();
    await page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div[1]/div[2]/form/div[1]/div/div[1]/div/div[2]/input').fill('Nandi');
    await page.waitForTimeout(5000);

    page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div[1]/div[2]/form/div[1]/div/div[1]/div/div[2]/input').click();
    await page.waitForLoadState('domcontentloaded');
    await page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div[1]/div[2]/form/div[1]/div/div[2]/div/div[2]/div/div/div[2]/i').click();
    page.waitForLoadState('load');
    await page.getByRole('option', { name: 'Admin' }).click();
    await page.getByRole('textbox', { name: 'Type for hints...' }).fill('Ravi M B ');
    await page.locator('div').filter({ hasText: /^-- Select --$/ }).nth(2).click();
    await page.getByRole('option', { name: 'Enabled' }).click();
    await page.waitForTimeout(1000);
    await page.locator('//button[@class="oxd-button oxd-button--medium oxd-button--secondary"]').click();

    await page.locator('.oxd-icon.bi-caret-down-fill.oxd-select-text--arrow').first().click();
    await page.getByRole('option', { name: 'Admin' }).click();

    await page.locator('div:nth-child(3) > .oxd-input-group > div:nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text--after > .oxd-icon').click();

    await page.getByRole('option', { name: 'Enabled' }).click();
    await page.getByRole('textbox', { name: 'Type for hints...' }).click();
    await page.getByRole('textbox', { name: 'Type for hints...' }).fill('Ravi M B');
    await page.getByRole('option', { name: 'Ravi M B' }).click();
    await page.getByRole('textbox').nth(2).click();
    await page.getByRole('textbox').nth(2).fill('Dass S');
    await page.getByRole('textbox').nth(3).click();
    await page.getByRole('textbox').nth(3).click();
    await page.getByRole('textbox').nth(3).fill('Das9597');
    await page.getByRole('textbox').nth(4).click();
    await page.getByRole('textbox').nth(4).fill('Das9597');
    await page.getByRole('button', { name: 'Save' }).click();


    await page.pause();

});