import { test, expect, request } from '@playwright/test';
const { APiUtils } = require('../utils/APiUtils'); 
const loginPayload = { userEmail: "udemytest92@test.com", userPassword: "Test12345*" };
let token;
let fakeURL = 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6';

test.beforeAll(async () => {
    const context = await request.newContext();
    const ApiUtils = new APiUtils(context, loginPayload);
    token = await ApiUtils.getToken();
});

test('Intercept and Inyect security test', async ({ page }) => {

    await page.addInitScript(value => {
        window.localStorage.setItem('token', value)
    }, token);
    await page.goto("https://rahulshettyacademy.com/client/#/dashboard/dash");

    // await page.goto("https://rahulshettyacademy.com/client");
    // await page.locator("#userEmail").fill("udemytest92@test.com");
    // await page.locator("#userPassword").fill("Test12345*");
    // await page.locator("[value='Login']").click();

    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    await page.getByRole("listitem").getByRole("button", { name: "ORDERS" }).click();
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
    route => route.continue({ url:fakeURL }))
    await page.getByRole('button', { name: 'View' }).first().click();
    await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order");
    console.log(await page.locator("p").last().textContent());

});
