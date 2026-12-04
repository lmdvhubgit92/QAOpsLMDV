// test data
/* email = udemytest92@test.com
password = Test12345*
Phone Number = 1234567890
first name = test
last name = test
gender = male
ocupation = doctor */

import {test, expect} from '@playwright/test';

test('Login and validate products', async ({page}) =>
{
    const userEmail = "udemytest92@test.com";
    const userPassword = "Test12345*";
    const ID = await page.locator("#userEmail");
    const pswField = await page.locator("#userPassword");
    const loginbtn = await page.locator("#login");
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await ID.fill(userEmail);
    await pswField.fill(userPassword);
    loginbtn.click();

    const prdCards = await page.locator(".card-body b");
    await prdCards.first().waitFor();
    const allPrd = await prdCards.allTextContents();
    console.log(allPrd);
});

test('Select all Product names', async ({browser})=>
    {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    const userEmail = "udemytest92@test.com";
    const userPassword = "Test12345*";
    const ID = await page.locator("#userEmail");
    const pswField = await page.locator("#userPassword");
    const loginbtn = await page.locator("#login");
    
    await ID.fill(userEmail);
    await pswField.fill(userPassword);
    await loginbtn.click();
    await page.waitForLoadState('networkidle');
    const prdCardstext = await page.locator(".card-body b");
    const allPrdtext = await prdCardstext.allTextContents();
    console.log(allPrdtext);


    });

    test.only('E2E flow, add item to cart - review order Id', async ({browser})=>
    {
    const wantedProduct = "iphone 13 pro";
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    const userEmail = "udemytest92@test.com";
    const userPassword = "Test12345*";
    const ID = await page.locator("#userEmail");
    const pswField = await page.locator("#userPassword");
    const loginbtn = await page.locator("#login");
    
    await ID.fill(userEmail);
    await pswField.fill(userPassword);
    await loginbtn.click();
    
    await page.locator('.card-body').first().waitFor();
    const products = await page.locator('.card-body');
    const totalPrd = await products.count();

    for (let i = 0; i < totalPrd; i++)
    {
        if (await products.nth(i).locator("b").textContent() === wantedProduct)
        {
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }

    }
    await page.locator("[routerlink*='cart']").click();
    await page.locator("li div").first().waitFor();
    const bool = await page.locator("h3:has-text('iphone 13 pro')").isVisible();
    expect (bool).toBeTruthy();
    
    await page.locator("text=Checkout").click();

    const montDropdown = await page.locator(".input.ddl").last();
    await montDropdown.selectOption("31");
    await page.locator("input.input").nth(1).fill("123");
    await page.locator("input.input").nth(2).fill("Luis Manuel");

    await page.locator("[placeholder='Select Country']").pressSequentially("ven", {delay: 150});
    const dropdown = await page.locator(".ta-results");
    await dropdown.waitFor();
    const optionsCount = await dropdown.locator("button").count();
    for (let i = 0; i < optionsCount; i++)
    {
        const text = await dropdown.locator("button").nth(i).textContent();
        if (text === " Venezuela")
        {
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }

    expect(page.locator(".user__name [type='text']").first()).toHaveText(userEmail);

    await page.locator(".action__submit").click();

    expect(page.locator('.hero-primary')).toHaveText(" Thankyou for the order. ");

    const orderID = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();

    await page.locator(".btn-custom .fa-handshake-o").click();
    await page.waitForLoadState("networkidle");
    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");
    
    for (let i = 0; i < await rows.count(); i++)
    {
        const rowsOrder = await rows.nth(i).locator("th").textContent();
        if (orderID.includes(rowsOrder))
        {
            await rows.nth(i).locator("button").first().click();           
            break;
        }
    }
    const reviewOrderId = await page.locator(".col-text.-main").textContent();
    expect(orderID.includes(reviewOrderId)).toBeTruthy();
    // console.log(reviewOrderId);

    });
