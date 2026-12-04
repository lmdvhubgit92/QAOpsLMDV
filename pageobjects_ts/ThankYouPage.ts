import { expect, Page, Locator } from '@playwright/test';

export class ThankYouPage 
{
    page: Page;
    ordersId: Locator;
    ordersSectionBtn: Locator;

    constructor(page: Page)
    {
        this.page = page;
        this.ordersId = this.page.locator(".em-spacer-1 .ng-star-inserted");
        this.ordersSectionBtn = this.page.getByText('ORDERS', { exact: true })
    }
    async validateThankYouText()
    {
        await expect(this.page.locator('.hero-primary')).toHaveText(" Thankyou for the order. ");
    }
    async getOrderId()
    {
        const orderID = await this.ordersId.textContent();
        return orderID;
    }
    async gotoOrdersPage()
    {
        this.ordersSectionBtn.click();
        await this.page.waitForLoadState("networkidle");
    }
}