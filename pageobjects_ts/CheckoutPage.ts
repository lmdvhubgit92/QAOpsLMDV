import { expect, Page, Locator } from '@playwright/test';

export class CheckoutPage
{
    page: Page;
    expiryMonth: Locator;
    expiryDay: Locator;
    creditCardNumber: Locator;
    cvvCode: Locator;
    nameOnCard: Locator;
    couponText: Locator;
    userShown: Locator;
    countryDropdown: Locator;
    applyCouponBtn: Locator;
    placeOrderBtn: Locator;
    countriesOptions: Locator;

    constructor (page: Page)
    {
        this.page = page;
        this.expiryMonth = this.page.locator(".input.ddl").first();
        this.expiryDay = page.locator(".input.ddl").last();
        this.creditCardNumber = page.locator("input.input").first();
        this.cvvCode = page.locator("input.input").nth(1);
        this.nameOnCard = page.locator("input.input").nth(2);
        this.couponText = page.locator("input.input").nth(3);
        this.userShown = page.locator("input.input").nth(4);
        this.countryDropdown = page.getByRole('textbox', { name: 'Select Country' });
        this.applyCouponBtn = page.getByRole('button', { name: 'Apply Coupon' });
        this.placeOrderBtn = page.locator('a:has-text("PLACE ORDER")');
        this.countriesOptions = page.locator(".ta-item");
    }

    async fillForm(userCVV: string, userExpiryMonth: string, userExpiryDay: string, countryInitials: string, userEmail: string, checkoutCountry: string)
    {
        expect(this.page.locator(".user__name [type='text']").first()).toHaveText(userEmail);
        await this.expiryMonth.selectOption(userExpiryMonth);
        await this.expiryDay.selectOption(userExpiryDay);
        await this.cvvCode.fill(userCVV);
        await this.countryDropdown.pressSequentially(countryInitials, { delay: 150 });
        await this.countriesOptions.first().waitFor();
        const optionsCount = await this.countriesOptions.count();
        for (let i = 0; i < optionsCount; i++) 
        {
            const text = await this.countriesOptions.nth(i).textContent();
            const cleanText = text?.replace(/\s+/g, ' ').trim();
            if (cleanText === checkoutCountry) 
            {
                await this.countriesOptions.nth(i).click();
                break;
            }
        }
    }
    async placeOrder()
    {
        this.placeOrderBtn.click();
    }
}


