const { test, expect } = require('@playwright/test');

test('Test 1smoke', async ({ page }) => {


    console.log("This is Tag Concept 1...");
});

test('Test 2@flip', async ({ page }) => {


    console.log("This is Tag Concept 2...");
});

test('Test 3smoke', async ({ page }) => {


    console.log("This is Tag Concept 3...");
});

test('Test 4@flip', async ({ page }) => {


    console.log("This is Tag Concept 4...");
});

test('Test 5@smoke@flip', async ({ page }) => {

    
    console.log("This is Tag Concept 5...");
});