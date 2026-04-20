const { test, expect } = require('@playwright/test');
const { Assert } = require('node:assert');

test('launches browser ', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/practice');
});

test('launches direct page', async ({ page }) => {
    await page.goto('https://www.google.com/');
    const title=await page.title();
    expect(title).toBe('Google');
    await expect(page).toHaveTitle('Google');
});