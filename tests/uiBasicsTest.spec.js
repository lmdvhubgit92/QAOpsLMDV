import {test, expect} from '@playwright/test';

test(`@Web Test using Browser`, async ({browser})=>
    {
    const context = await browser.newContext();
    const page = await context.newPage();
    const username = page.locator("#username");
    const password = page.locator("#password");
    const lginBtn = page.locator("#signInBtn");
    const allCards =  page.locator(".card-body a");   
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await username.fill("rahulshetty");
    await password.fill("learning");
    await lginBtn.click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    //login successfully
    await username.fill("");
    await username.fill("rahulshettyacademy");
    await password.fill("");
    await password.fill("Learning@830$3mK2");
    await lginBtn.click();
    console.log(await page.locator(".card-body a").nth(0).textContent());
    await expect(page.locator(".card-body a").nth(0)).toContainText('iphone X');
   
    const prdNames = await allCards.allTextContents();
    console.log(prdNames);

    });

    test('Dropdown and Radio buttons handling', async ({page})=>
    {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
    const dropdown = page.locator('select.form-control');
    await dropdown.selectOption('Consultant');
    await page.locator("#terms").click();

    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    await expect(page.locator("#terms")).toBeChecked();
    
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy();

    const upperLink = page.locator("[href*='documents-request']");
    const bottomLink = page.locator("[href*='qa-career']");

    await expect(upperLink).toHaveAttribute('class','blinkingText');
     await expect(bottomLink).toHaveAttribute('class','blinkingText');
    await page.pause();

    });

    test('New page handling', async ({browser})=>
    {
    
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const upperLink = page.locator("[href*='documents-request']");
    
    const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    upperLink.click(),
    ])

    const text = await newPage.locator('.im-para').nth(1).textContent();
    const array = text.split("@");
    const dom = array[1].split(" ")[0];
    
    await page.locator("#username").fill(dom);
    console.log(await page.locator("#username").inputValue());
    await page.pause()

    });

