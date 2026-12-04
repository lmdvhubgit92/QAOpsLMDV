// test data
/* email = udemytest92@test.com
password = Test12345*
Phone Number = 1234567890
first name = test
last name = test
gender = male
ocupation = doctor 
https://rahulshettyacademy.com/client/#/dashboard/dash 
https://rahulshettyacademy.com/api/ecom/auth/login*/

import {test, expect, request} from '@playwright/test';
const {APiUtils} = require('../utils/APiUtils');
const loginPayload = {userEmail:"udemytest92@test.com", userPassword: "Test12345*"}
const orderPayload = {orders:[{country: "", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
let response; 

    test.beforeAll( async() =>
    {
        const context = await request.newContext();
        const ApiUtils =  new APiUtils(context, loginPayload);
        response = await ApiUtils.createOrder(orderPayload);
    })

    test.only('E2E flow, add item to cart - review order Id', async ({page})=>
    {
        
    // Set the token in the localStorage to login
        await page.addInitScript(value =>
        {
         window.localStorage.setItem('token', value)
        }, response.token);

    // Go to dashboard page already logged
        await page.goto("https://rahulshettyacademy.com/client/#/dashboard/dash");

    // Checkout flow
        await page.getByRole("listitem").getByRole("button", {name: "ORDERS"}).click();

        await page.locator("tbody tr").filter({hasText: response.orderId}).getByRole("button", {name: "View"}).click();

        await expect (page.getByText(response.orderId)).toBeVisible();
        console.log(response.orderId);
    });
