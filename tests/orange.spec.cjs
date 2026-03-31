const{ test, expect } = require ('@playwright/test');
const loginData = require('../test-data/orange.json');

for(const data of loginData){ 

    test(`Login The with username : ${data.username}`, async({page}) => {

        
        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

        await page.fill('//input[@name="username"]',data.username);
        await page.fill('//input[@name="password"]',data.password);

        await page.click('button[type="submit"]');

        if(data.username==='Admin' && data.password ==='admin123'){  
            const dashboard = await page.locator('h6:has-text("Dashboard")');
           await expect(dashboard).toBeHidden({timeout:3000});
        }
        else{
            page.on('dialog',async(dialog)=>{
                console.log(`dialog message: ${dialog.message()}`);
                await page.waitForTimeout(5000);
                await dialog.dismiss();
            });
    }
       
    })

        



}




