class DashboardPage {
    constructor(page) {
        this.products = page.locator('.card-body');
        this.productsText = page.locator('.card-body b');
        this.cartButton = page.locator("[routerlink*='cart']");
    }

    async SearchAndSelect(wantedProduct) {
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
module.exports = {DashboardPage};