const{test,expect}=require('@playwright/test');

test('file upload test',async({page})=>{

    await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php');

    await page.locator('#filesToUpload').setInputFiles('tests/Uploadfiles/test.pdf');

    await page.locator('#fileList').waitFor();


});
