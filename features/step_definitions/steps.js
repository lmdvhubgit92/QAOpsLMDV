const { expect } = require('@playwright/test');
const { POManager } = require('../../pageobjects/POManager');
const  playwright  = require('@playwright/test');
const { Given, When, Then } = require('@cucumber/cucumber');

Given('a loggin to Ecommerce application with {string} and {string}', { timeout: 100 * 1000 }, async function (username, password) {

    this.username = username;
    this.loginPage = this.poManager.getLoginPage();
    await this.loginPage.landOnPage();
    await this.loginPage.validLogin(username, password);
});

When('add {string} to cart', async function (product) {
    this.dashboardPage = this.poManager.getDashboardPage();
    await this.dashboardPage.SearchAndSelect(product);
    await this.dashboardPage.gotocartSection();
});

Then('verify that {string} is added to the cart', { timeout: 100 * 1000 }, async function (product) {
    this.cartSection = this.poManager.getCartSection();
    await this.cartSection.validateProduct(product);
    await this.cartSection.gotoCheckout();
});

When('Enter valid details and Place the Order', { timeout: 100 * 1000 }, async function () {
    this.checkoutPage = this.poManager.getCheckoutPage();
    await this.checkoutPage.fillForm("123", "10", "20", "ven", this.username, "Venezuela");
    await this.checkoutPage.placeOrder();
});

Then('Validate the order is present in the Order History', { timeout: 100 * 1000 }, async function () {
    const thankyouPage = this.poManager.getThankYouPage();
    await thankyouPage.validateThankYouText();
    const orderID = await thankyouPage.getOrderId();
    await thankyouPage.gotoOrdersPage();
    const ordersPage = this.poManager.getOrdersPage();
    const cleanOrderId = await ordersPage.validateOrder(orderID);
    await ordersPage.gotoOrderDetails();
    const orderDetailsPage = this.poManager.getOrderDetailsPage();
    await orderDetailsPage.validateOrderId(cleanOrderId);
});
