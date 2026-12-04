import {test, expect} from '@playwright/test';

test('Special Locators Test', async ({page}) =>
{
    
    const slowExpect = expect.configure({timeout: 10000});
    await page.goto("https://rahulshettyacademy.com/angularpractice/")
    await page.getByLabel("Check me out if you Love IceCreams!").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByLabel("Employed").check();
    await page.getByPlaceholder("Password").fill("12345")
    await page.getByRole("button", {name:"Submit"}).click();
    slowExpect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible();

    await page.getByRole("Link", {name:"Shop"}).click();
    await page.locator("app-card").filter({hasText:"Samsung Note 8"}).getByRole("button").click();


});