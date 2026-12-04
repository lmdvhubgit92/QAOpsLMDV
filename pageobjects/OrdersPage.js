const { expect } = require('@playwright/test');
const { text } = require('node:stream/consumers');
class OrdersPage 
{
    constructor(page)
    {
        this.page = page;
        this.ordersRows = this.page.locator("tbody tr");
        this.cleanOrderId = null;
    }
    async validateOrder(orderID)
    {
        await this.page.waitForURL('**/myorders*');  
        this.cleanOrderId = await orderID.replace(/\|/g, '').replace(/\s+/g, ' ').trim();
        await expect(this.ordersRows.filter({ hasText: this.cleanOrderId })).toBeVisible();
        return this.cleanOrderId;
    }
    async gotoOrderDetails()
    {
        await this.ordersRows.filter({ hasText: this.cleanOrderId }).getByRole('button', { name: 'View' }).click();
    
        
    }

}

module.exports = { OrdersPage }