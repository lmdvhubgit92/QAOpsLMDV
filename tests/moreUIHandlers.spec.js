import {test, expect} from '@playwright/test';

test("Ui element handler", async ({page})=>
{
//Hidden Assertion
await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
await expect(page.getByPlaceholder("Hide/Show Example")).toBeVisible();
await page.getByRole("button", {name: "Hide"}).click();
await expect(page.getByPlaceholder("Hide/Show Example")).toBeHidden();

//Java Alert handler
// await page.pause();
page.on("dialog", dialog => dialog.accept());
await page.getByRole("button", {name: "Confirm"}).click();
expect(await page.screenshot()).toMatchSnapshot("testpage.png");

//Hover action
await page.getByRole("button", {name: "Mouse Hover"}).hover();
await page.locator(".mouse-hover-content a").first().click();

//Frames in page
const frame = page.frameLocator("#courses-iframe");
await frame.locator("li a[href*='lifetime-access']:visible").click();
const box = frame.locator(".text h2");
await expect(box).toBeVisible();
const text = await box.textContent();
console.log(text.split(" ")[1]);

});