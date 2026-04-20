const { test, expect } = require('@playwright/test')

/*test('Invoke browser locator', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://www.google.com/');
    const title = await page.title();
    await expect(page).toHaveTitle('Google');
})*/
test('EditBox Locator', async({page})=>{
     await page.goto('https://eventhub.rahulshettyacademy.com/');
     await page.locator('#email').fill('jayant.prasad.9920@gmail.com');
     await page.locator('#password').fill('Hanumanji@1990');
     const locator= page.locator('#login-btn');
     await expect(locator).toHaveText('Sign In');
     await locator.click();    
     await page.locator("[data-testid='nav-home']").isVisible();
     await page.locator("[data-testid='nav-events']").click();
     const headerofevents=  page.locator(".mb-8 h1");
     await expect(headerofevents).toContainText('Upcoming Events');
     await page.waitForLoadState('networkidle');
    });