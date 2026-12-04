import { expect, Page, Locator, test } from '@playwright/test';
import  { POManager } from '../pageobjects_ts/POManager';
import dataSet from '../TestData/clientAppPOMTestData.json';
// const dataSet = JSON.parse(JSON.stringify(require('../TestData/clientAppPOMTestData.json')));

for (const data of dataSet)
{
test(`@Web Add item to cart, Checkout and review order Id for the product: ${data.wantedProduct}`, async ({ page }) => {
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    await loginPage.landOnPage();
    await loginPage.validLogin(data.userEmail, data.userPsw);
    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.SearchAndSelect(data.wantedProduct);
    await dashboardPage.gotocartSection();
    const cartSection = poManager.getCartSection();
    await cartSection.validateProduct(data.wantedProduct);
    await cartSection.gotoCheckout();
    const checkoutPage = poManager.getCheckoutPage();
    await checkoutPage.fillForm(data.userCVV, data.userExpiryMonth, data.userExpiryDay, data.countryInitials, data.userEmail, data.checkoutCountry);
    await checkoutPage.placeOrder();
    const thankyouPage = poManager.getThankYouPage();
    await thankyouPage.validateThankYouText();
    const orderID = await thankyouPage.getOrderId();
    await thankyouPage.gotoOrdersPage();
    const ordersPage = poManager.getOrdersPage();
    const cleanOrderId = await ordersPage.validateOrder(orderID);
    await ordersPage.gotoOrderDetails();
    const orderDetailsPage = poManager.getOrderDetailsPage();
    await orderDetailsPage.validateOrderId(cleanOrderId);
    // const reviewOrderId = await page.locator(".col-text.-main").textContent();
    // expect(orderID.includes(reviewOrderId)).toBeTruthy();
    // console.log(reviewOrderId);
});

}
