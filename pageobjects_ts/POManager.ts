import { LoginPage } from '../pageobjects_ts/LoginPage';
import { DashboardPage } from '../pageobjects_ts/DashboardPage';
import { CartSection } from '../pageobjects_ts/CartSection';
import { CheckoutPage } from '../pageobjects_ts/CheckoutPage';
import { ThankYouPage } from '../pageobjects_ts/ThankYouPage'; 
import { OrdersPage } from '../pageobjects_ts/OrdersPage';
import { OrderDetailsPage } from '../pageobjects_ts/OrderDetailsPage';
import { Page } from '@playwright/test';

export class POManager
{
    page: Page;
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    cartSection: CartSection;
    checkoutPage: CheckoutPage;
    thankyouPage: ThankYouPage;
    ordersPage: OrdersPage;
    orderDetailsPage: OrderDetailsPage;

    constructor(page:any)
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
