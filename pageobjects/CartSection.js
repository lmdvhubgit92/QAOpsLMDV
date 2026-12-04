const {expect} = require('@playwright/test');
class CartSection
{
    constructor(page)
    {
        this.page = page;
        this.checkoutBtn = page.locator("text=Checkout");
        this.productsInCart = page.locator(".cartWrap");
    }
    async validateProduct(wantedProduct)
    {
        await expect(this.productsInCart.filter({hasText:wantedProduct})).toBeVisible();
    }
    async gotoCheckout()
    {
        await this.checkoutBtn.click();
    }
}
module.exports = { CartSection };