    class LoginPage {

    constructor(page)
    {
        this.page = page;
        this.signInButton = page.locator("#login");
        this.email = page.locator("#userEmail");
        this.psw = page.locator("#userPassword");
    }

    async landOnPage()
    {
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    }

    async validLogin(userEmail, userPsw)
    {
        await this.email.fill(userEmail);
        await this.psw.fill(userPsw);
        await this.signInButton.click();
        await this.page.waitForLoadState("networkidle");
    }
    }
    module.exports = {LoginPage};