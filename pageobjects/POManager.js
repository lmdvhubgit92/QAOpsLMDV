const { LoginPage } = require('../pageobjects/LoginPage');
const { DashboardPage } = require('../pageobjects/DashboardPage');
const { CartSection } = require('../pageobjects/CartSection');
const { CheckoutPage } = require('../pageobjects/CheckoutPage');
const { ThankYouPage } = require('../pageobjects/ThankYouPage');
const { OrdersPage } = require('./OrdersPage');
const { OrderDetailsPage } = require('./OrderDetailsPage');


class POManager
{
    constructor(page)
    {
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.cartSection = new CartSection(this.page);
        this.checkoutPage = new CheckoutPage(this.page);
        this.thankyouPage = new ThankYouPage(this.page);
        this.ordersPage = new OrdersPage(this.page);
        this.orderDetailsPage = new OrderDetailsPage(this.page);
    }

    getLoginPage()
    {
        return this.loginPage;
    }
    getDashboardPage()
    {
        return this.dashboardPage;
    }
    getCartSection()
    {
        return this.cartSection;
    }
    getCheckoutPage()
    {
        return this.checkoutPage;
    }
    getThankYouPage()
    {
        return this.thankyouPage;
    }
    getOrdersPage()
    {
        return this.ordersPage;
    }
    getOrderDetailsPage()
    {
        return this.orderDetailsPage;
    }
}

module.exports = { POManager }