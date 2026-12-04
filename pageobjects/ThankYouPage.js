const { expect } = require('@playwright/test');

class ThankYouPage 
{
    constructor(page)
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

module.exports = { ThankYouPage }