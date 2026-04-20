const {test,expect}=require('@playwright/test')

test('Calender test', async ({page})=>{
    const year="2024";
    const month="March";
    const date="20";
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/offers/')
    await page.locator('.react-date-picker__inputGroup').click();
    await page.locator('.react-calendar__navigation .react-calendar__navigation__label').click();
    await page.locator('.react-calendar__navigation .react-calendar__navigation__label').click();
    await page.getByRole('button',{name:year}).click();
    await page.locator('.react-calendar__year-view__months button').filter({hasText:month}).click();
    await page.locator('.react-calendar__month-view__days button').filter ({hasText:date}).click();
    await page.pause();

})

test.only('test', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/angularpractice/');
  await page.getByRole('link', { name: 'Home' }).click();
  await page.getByRole('link', { name: 'Shop' }).click();
  await page.locator('app-card').filter({ hasText: 'iphone X $24.99 Lorem ipsum' }).getByRole('button').click();
  await page.locator('app-card').filter({ hasText: 'Samsung Note 8 $24.99 Lorem' }).getByRole('button').click();
  await page.locator('app-card').filter({ hasText: 'Nokia Edge $24.99 Lorem ipsum' }).getByRole('button').click();
});