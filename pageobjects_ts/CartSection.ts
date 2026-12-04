import { expect, Page, Locator } from '@playwright/test';

export class CartSection
{
    page: Page;
    checkoutBtn: Locator;
    productsInCart: Locator;
    constructor(page: Page)
    {
        this.page = page;
        this.checkoutBtn = page.locator("text=Checkout");
        this.productsInCart = page.locator(".cartWrap");
    }
    async validateProduct(wantedProduct:string)
    {
        await expect(this.productsInCart.filter({hasText:wantedProduct})).toBeVisible();
    }
    async gotoCheckout()
    {
        await this.checkoutBtn.click();
    }
}