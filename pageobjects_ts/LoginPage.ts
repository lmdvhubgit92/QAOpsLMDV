    import { expect, Page, Locator } from '@playwright/test';

    export class LoginPage {
    
    page: Page;
    signInButton: Locator;
    email: Locator;
    psw: Locator;

    constructor(page: Page)
    {
        this.page = page;
        this.signInButton = this.page.locator("#login");
        this.email = this.page.locator("#userEmail");
        this.psw = this.page.locator("#userPassword");
    }

    async landOnPage()
    {
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    }

    async validLogin(userEmail: string, userPsw: string)
    {
        await this.email.fill(userEmail);
        await this.psw.fill(userPsw);
        await this.signInButton.click();
        await this.page.waitForLoadState("networkidle");
    }
    }