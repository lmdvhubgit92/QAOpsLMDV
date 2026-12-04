import { test, expect, request } from '@playwright/test';
const { APiUtils } = require('../utils/APiUtils'); 
const loginPayload = { userEmail: "udemytest92@test.com", userPassword: "Test12345*" }
let token;
let fakeBody = { data: [], message: "No Orders" };




test.beforeAll(async () => {
    const context = await request.newContext();
    const ApiUtils = new APiUtils(context, loginPayload);
    token = await ApiUtils.getToken();
})
test.only('Iterceptin Response and Inyecting Fake Body', async ({ page }) => {
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value)
    }, token);
    await page.goto("https://rahulshettyacademy.com/client/#/dashboard/dash");
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
            const response = await page.request.fetch(route.request());
            let body = JSON.stringify(fakeBody);
            route.fulfill(
                {
                    response,
                    body,
                })
        });
    await page.getByRole("listitem").getByRole("button", { name: "ORDERS" }).click();
    // await page.pause();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    await expect(page.locator("div .mt-4")).toBeVisible();
    const noOrdersText = await page.locator("div .mt-4").textContent();
    console.log(noOrdersText);
});