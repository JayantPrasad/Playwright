const {test,expect}=require ('@playwright/test')
test('practice locators',async({page})=>{
    await page.goto('https://rahulshettyacademy.com/angularpractice/');
    await page.getByLabel('Check me out if you Love IceCreams!').click();
    await page.getByLabel('Employed').click();
    await page.getByLabel('Gender').selectOption('Female');
    await page.getByPlaceholder('Password').type('12345678');
    await page.getByRole('button',{name:'Submit'}).click();
    await page.getByRole('banner').locator('.alert-dismissible').isVisible();
    
    await page.pause();
})