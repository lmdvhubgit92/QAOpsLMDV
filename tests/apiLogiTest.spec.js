/* lmdvtest@test.com 
   Test12345 */

let eventhub_token;

const {test, request, expect} = require('@playwright/test');

test.beforeAll( async()=>
{
    const context = await request.newContext();
    const loginRequest = await context.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login",
        {
            data: {
            email: "lmdvtest@test.com",
            password: "Test12345*"
            }
        })
    expect(loginRequest.ok()).toBeTruthy();
    const loginResponseJson = await loginRequest.json();
    eventhub_token = loginResponseJson.token;
    console.log(eventhub_token);
})

test(`@API Login Practise with API token`, async ({page})=>
{
    await page.addInitScript(value =>
    {
        window.localStorage.setItem('eventhub_token', value);

    }, eventhub_token);

    await page.goto("https://eventhub.rahulshettyacademy.com/");
    console.log(await page.title());
})
