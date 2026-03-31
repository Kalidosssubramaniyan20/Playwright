const { test, expect } = require('@playwright/test');

// FAIL
test('Test 5', async ({ page }) => {
    test.fail(); // expected
    console.log('This is Test 5');
    // expect(1).toBe(1); // actual
    expect(2).toBe(1); // actual
});

// Conditional Fail
test('Test 6', async ({ page, browserName }) => {
    console.log('This is Test 6...');
    if (browserName === 'firefox') {
        test.fail(); // expected
    }
});

// SLOW
test('Test 7', async ({ page }) => {
    // test.slow();
    await page.goto('https://www.amazon.in/');
    console.log('This is Test 7..');
});