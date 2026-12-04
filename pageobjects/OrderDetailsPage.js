const { expect } = require('@playwright/test');

class OrderDetailsPage
{
    constructor(page)
    {
        this.page = page;
    }
    async validateOrderId(cleanOrderId)
    {
        const orderIdShown = await this.page.locator(".col-text.-main").textContent();
        expect(cleanOrderId.includes(orderIdShown)).toBeTruthy();
        console.log(cleanOrderId);
        console.log(orderIdShown);
    }
}
module.exports = { OrderDetailsPage }