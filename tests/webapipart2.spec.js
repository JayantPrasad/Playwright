const {test,expect,request}=require('@playwright/test')

test.beforeAll(async({browser})=>{
  const context=await browser.newContext();
  const page = await context.newPage()
  await page.goto('https://rahulshettyacademy.com/client/#/auth/login')
  await page.getByPlaceholder('email@example.com').fill('jayant.prasad.9920@gmail.com')
  await page.locator('#userPassword').fill('Hanumanji@1990')
  await page.locator('.login-btn').click()
  await page.waitForLoadState('networkidle');
  await context.storageState({path:'state.json'})
  await page.pause();

})
test.only("WebApiPart2",async({browser})=>{
    const context=await browser.newContext({storageState:'state.json'})
    const page=await context.newPage()
    await page.goto('https://rahulshettyacademy.com/client/#/dashboard')   
})