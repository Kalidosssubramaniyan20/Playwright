const{test,expect} =require('@playwright/test');

test('KeyAction', async({page}) => {


      await page.goto('https://gotranscript.com/text-compare');

      await page.fill('textarea[name="text1"]', 'Good Afternoon');
      await page.waitForTimeout(2000);
//Backspace → Delete the text
    //   await page.keyboard.press('Control+A');
    //   await page.keyboard.press('Backspace');
    //   await page.waitForTimeout(2000);

//Space → Type the text
    //   await page.keyboard.press('Space');
    //   await page.waitForTimeout(2000); 

//Shift + Enter → Add a new line
      await page.keyboard.down('Shift');
      await page.keyboard.press('Enter');
      await page.keyboard.up('Shift');
      await page.waitForTimeout(2000);
});