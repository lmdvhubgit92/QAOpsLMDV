const { expect } = require('@playwright/test');
const {customtest} = require('../utils/fixture');

customtest("Test with Custom fixtures", async ({authenticatedPage, createOrder})=>
{
    await authenticatedPage.goto("https://rahulshettyacademy.com/client/");
    await authenticatedPage.getByRole("listitem").getByRole("button", {name: "ORDERS"}).click();
    await authenticatedPage.locator('tbody').waitFor();
    await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();
});