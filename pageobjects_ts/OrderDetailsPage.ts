import { expect, Page, Locator } from '@playwright/test';

export class OrderDetailsPage
{
    page: Page;

    constructor(page: Page)
    {
        this.page = page;
    }
    async validateOrderId(cleanOrderId: any)
    {
        let orderIdShown : any;
        orderIdShown = await this.page.locator(".col-text.-main").textContent();
        expect(cleanOrderId.includes(orderIdShown)).toBeTruthy();
        console.log(cleanOrderId);
        console.log(orderIdShown);
    }
}