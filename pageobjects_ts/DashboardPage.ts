import { expect, Page, Locator } from '@playwright/test';

export class DashboardPage {

    page: Page;
    products: Locator;
    productsText: Locator;
    cartButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.products = this.page.locator('.card-body');
        this.productsText = this.page.locator('.card-body b');
        this.cartButton = this.page.locator("[routerlink*='cart']");
    }

    async SearchAndSelect(wantedProduct: string) {
        await this.products.first().waitFor();
        const totalPrd = await this.products.count();
        for (let i = 0; i < totalPrd; i++) {
            if (await this.products.nth(i).locator("b").textContent() === wantedProduct) {
                await this.products.nth(i).locator("text= Add To Cart").click();
                break;
            }

        }
    }
    async gotocartSection()
    {
        await this.cartButton.click();
    }
    

}