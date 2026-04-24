const {test}=require('@playwright/test')

test.only("Screenshot",async({page})=>{
    await page.goto('https://rahulshettyacademy.com/client/#/dashboard/dash')
    await page.screenshot({path:'screenshot.png',fullPage:true})
}
)