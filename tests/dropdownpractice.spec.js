const { test, expect } = require ('@playwright/test')

test('DopdownPractice', async({ page })=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    const dropdown = await page.locator('#dropdown-class-example');
    await dropdown.selectOption('Option2');
    await page.locator('.radioButton').first().click();
    await page.locator('.radioButton').first().check();
    await page.locator('#autocomplete').fill("India");
    await page.locator('.ui-menu-item-wrapper').nth(1).click();
    const blinkloc=await page.locator('.blinkingText');
   await expect (blinkloc).toHaveAttribute('target','_blank');
    await page.pause();
    console.log("Test Passed")
});