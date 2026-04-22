const { test, expect, request } = require('@playwright/test')
const { ApiUtils } = require('./APIUtils');
const payload = {
    userEmail: "Jayant.prasad.9920@gmail.com", userPassword: "Jayant1234"
}
let token;
test.beforeAll(async () => {
    const request1 = await request.newContext();
    const apiUtils = new ApiUtils(request1);
    token = await apiUtils.getToken(payload);
})


test.only("ApiTestUI", async ({ page }) => {
    page.addInitScript(value => {
        window.localStorage.setItem('token', value)
    }, token);
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login')
    await expect(page.locator("[placeholder='search']").last()).toBeVisible();

});