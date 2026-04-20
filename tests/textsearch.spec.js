const {test,expect}=require('@playwright/test')
test('text search', async({page})=>{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    const textContent = await page.locator('.blinkingText').textContent();
    await page.pause();
    await expect(textContent).toContain('Get Shortlisted by Recruiters - Take QA Skill Assessments on TechSmartHire');
});