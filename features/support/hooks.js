const playwright = require('@playwright/test');
const { POManager } = require('../../pageobjects/POManager');
const { Before, After } = require('@cucumber/cucumber');


Before(async function () {

    const browser = await playwright.chromium.launch();
    const context = await browser.newContext();
    this.page = await context.newPage();
    this.poManager = new POManager(this.page);
});

After(async function () {
    console.log("Last to Execute");
});
