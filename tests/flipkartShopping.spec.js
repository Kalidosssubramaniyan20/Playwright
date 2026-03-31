const{test, expect} = require ('@playwright/test');
const { PassThrough } = require('node:stream');

test('Home Page', async({page})=>
{
    test.setTimeout(6000000);
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    const pageURL = page.url();
    console.log('page URL is:',pageURL);

    await page.waitForLoadState('load');

    await page.locator('//input[@name="username"]').fill('Admin');
    await page.locator('//input[@name="password"]').fill('admin123');
    await page.waitForLoadState('load' );
    await page.locator('//button[@type="submit"]').click();
    await page.waitForTimeout(3000);
    await page.locator('//*[@id="app"]/div[1]/div[1]/aside/nav/div[2]/ul/li[1]/a').click();
    await page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div[1]/div[2]/form/div[1]/div/div[1]/div/div[2]/input').fill('Nandi');
    await page.waitForTimeout(5000);

    page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div[1]/div[2]/form/div[1]/div/div[1]/div/div[2]/input').click();
    await page.waitForLoadState('domcontentloaded');
    await page.locator('//*[@id="app"]/div[1]/div[2]/div[2]/div/div[1]/div[2]/form/div[1]/div/div[2]/div/div[2]/div/div/div[2]/i').click();
    page.waitForLoadState('load');
    await page.getByRole('option', { name: 'Admin' }).click();
    await page.getByRole('textbox', { name: 'Type for hints...' }).fill('Sunil Thakur');
    await page.locator('div').filter({ hasText: /^-- Select --$/ }).nth(2).click();
    await page.getByRole('option', { name: 'Enabled' }).click();
    await page.waitForTimeout(1000);
    await page.locator('//button[@class="oxd-button oxd-button--medium oxd-button--secondary"]').click();

    await page.locator('.oxd-icon.bi-caret-down-fill.oxd-select-text--arrow').first().click();
    await page.getByRole('option', { name: 'Admin' }).click();

    await page.locator('div:nth-child(3) > .oxd-input-group > div:nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text--after > .oxd-icon').click();

    await page.getByRole('option', { name: 'Enabled' }).click();
    await page.getByRole('textbox', { name: 'Type for hints...' }).click();
    await page.getByRole('textbox', { name: 'Type for hints...' }).fill('Sunil Thakur');
    await page.getByRole('option', { name: 'Sunil Thakur' }).click();
    await page.getByRole('textbox').nth(2).click();
    await page.getByRole('textbox').nth(2).fill('Dass s');
    await page.getByRole('textbox').nth(3).click();
    await page.getByRole('textbox').nth(3).click();
    await page.getByRole('textbox').nth(3).fill('Dass@9597');
    await page.getByRole('textbox').nth(4).click();
    await page.getByRole('textbox').nth(4).fill('Dass@9597');
    await page.getByRole('button', { name: 'Save' }).click();
    await page.waitForTimeout(3000);
    await page.getByRole('listitem').filter({ hasText: 'Job' }).locator('i').click();
    await page.waitForLoadState('load');
    await page.locator('//a[text()="Job Titles"]').click();
    await page.waitForTimeout(3000);
    //await page.locator('//button[@fdprocessedid="bpi2q4"]').click();
    await page.getByRole('button', { name: ' Add' }).click();
    await page.waitForTimeout(3000);


  await page.getByRole('textbox').nth(1).click();
  await page.getByRole('textbox').nth(1).fill('Softwear Tester');

  await page.getByRole('textbox', { name: 'Type description here' }).click();
  await page.getByRole('textbox', { name: 'Type description here' }).fill('Playwright and selenium Automation Testing ');

  await page.getByText('Browse').click();
  await page.waitForTimeout(3000);

  //await page.getByRole('button', { name: 'Choose File' }).setInputFiles('Interview QA.docx');

  //await page.locator('input[type="file"]').setInputFiles('C:/Users/kutty/OneDrive/Desktop/playwrigth3/Interview QA.docx');

await page.locator('input[type="file"]').setInputFiles('path/file.docx');

 





    await page.pause();

});