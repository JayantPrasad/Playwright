const {test,expect}=require('@playwright/test')

test('popup validation', async ({page})=>{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/')
    await page.on('dialog',dialog=>dialog.accept())
    await page.getByRole('button', { name: 'Confirm' }).click()
    
    
})