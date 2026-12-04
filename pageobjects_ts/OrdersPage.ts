import { expect, Page, Locator } from '@playwright/test';
export class OrdersPage 

{
    page: Page;
    ordersRows: Locator;
    cleanOrderId: any;

    constructor(page: Page)
    {
        this.page = page;
        this.ordersRows = this.page.locator("tbody tr");
        this.cleanOrderId = null;
    }
    async validateOrder(orderID: any)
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