const { test } = require('@playwright/test');
let loginResponseJson;
test('discover storage', async ({ page }) => {
  await page.goto("https://eventhub.rahulshettyacademy.com/login");
  await page.pause(); // log in manually, then click Resume

  console.log(JSON.stringify({
    local: await page.evaluate(() => ({ ...localStorage })),
    session: await page.evaluate(() => ({ ...sessionStorage })),
    cookies: await page.context().cookies(),
  }, null, 2));
  console.log(JSON.stringify(loginResponseJson, null, 2));
});