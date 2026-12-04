const {test, expect, request} = require('@playwright/test');

const apiPayload = {userEmail: "udemytest92@test.com", userPassword: "Test12345*"};
let token;

test.beforeAll( async()=>
{
    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login", 
        {
            data: apiPayload
        })
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJSON = await loginResponse.json();
    token = loginResponseJSON.token;
    console.log(token);

});

test("test", async ({page}) =>
{    
    const wantedProduct = "ADIDAS ORIGINAL"
    
    //Using API to log in
    await page.addInitScript(value =>
    {
        window.localStorage.setItem('token',value);
    }, token);

    await page.goto("https://rahulshettyacademy.com/client/");

    await expect(page.locator('.card-body').first()).toBeVisible();
    await page.locator(".card-body").filter({hasText: wantedProduct}).getByRole("button",{name:"Add To Cart"}).click();
    await page.pause();
    await page.getByRole("listitem").getByRole("button", {name: "Cart"}).click();
    await page.locator("li div").first().waitFor();
    
    await expect(page.getByText(wantedProduct)).toBeVisible();
    await page.getByRole("button", {name: "Checkout"}).click();

    await page.locator(".input.ddl").last().selectOption("25");
    await page.locator("input.input").nth(1).fill("123");
    await page.locator("input.input").nth(2).fill("Luis Manuel");

    await page.getByPlaceholder("Select Country").pressSequentially("ven", {delay: 150});
    await page.getByText("Venezuela").click();
    await page.getByText("Place Order ").click();

    await expect(page.getByText(" Thankyou for the order. ")).toBeVisible();
    const orderID = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    const fixOrder = orderID.replace(/[^a-zA-Z0-9]/g, '');
    
    await page.getByRole("listitem").getByRole("button", {name: "ORDERS"}).click();

    await page.locator("tbody tr").filter({hasText: fixOrder}).getByRole("button", {name: "View"}).click();

    await expect (page.getByText(fixOrder)).toBeVisible();
    console.log(fixOrder);
});