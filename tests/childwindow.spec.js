const { test, expect } = require('@playwright/test')
test('Child window', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://www.rahulshettyacademy.com/AutomationPractice/');
    const blinkloc = await page.locator('.blinkingText');
    await expect(blinkloc).toHaveAttribute('target', '_blank');
    await page.pause();
    const [newpage] = await Promise.all([
        context.waitForEvent('page'),
        blinkloc.click()])
    //await newpage.locator("[href='/authentication']").isVisible();
    await page.pause();
    await newpage.locator("[href='/authentication']").isVisible();
    const link = await page.locator(blinkloc);
    await page.pause();
    expect(link).toHaveText('Get Shortlisted by Recruiters - Take QA Skill Assessments on TechSmartHire');
    await expect(blinkloc).toHaveAttribute('target', '_blank');

})