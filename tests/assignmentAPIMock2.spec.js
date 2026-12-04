//yahootest@yahoo.com
//Test12345*
//gmailtest@gmail.com
//Test12345*

const {test, expect, request} = require("@playwright/test");

const userPayload1 = { email: "yahootest@yahoo.com", password: "Test12345*" };
const base_url = "https://eventhub.rahulshettyacademy.com";
const USER_EMAIL = "gmailtest@gmail.com";
const USER_PASSWORD = "Test12345*";
let token;

async function login(page) {
  await page.goto(`${base_url}/login`);
  await page.getByLabel('Email').fill(USER_EMAIL);
  await page.getByLabel('Password').fill(USER_PASSWORD);
  await page.locator('#login-btn').click();
  await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
}

test(`@API Get access denied through API interception`, async ({page}) =>
{
    //Step 1 — Login as Yahoo user via API
    const context = await request.newContext();
    const loginYahooPost = await context.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login", 
    {
        data: userPayload1
    })
    expect(loginYahooPost.ok()).toBeTruthy();
    const loginYahooJSON = await loginYahooPost.json();
    token = loginYahooJSON.token;

    //Step 2 — Fetch events via API to get a valid event ID
    const getEvents = await context.get("https://api.eventhub.rahulshettyacademy.com/api/events", 
    {
        headers: { Authorization: `Bearer ${token}` } 
    })
    expect(getEvents.ok()).toBeTruthy();
    const eventsResponseJSON = await getEvents.json();
    const eventId = eventsResponseJSON.data[0].id;

    //Step 3 — Create a booking via API as Yahoo user
    const createEvents = await context.post("https://api.eventhub.rahulshettyacademy.com/api/bookings", 
    {
        headers: { Authorization: `Bearer ${token}` },
        data: 
        {
                  eventId: eventId,
             customerName: "Bookin Yahoo",
            customerEmail: "yahootest@yahoo.com",
            customerPhone: "+91-9876543210",
                 quantity: 1
        }
    })
    expect(createEvents.ok()).toBeTruthy();
    const createResponseJSON = await createEvents.json();
    const yahooBookingId = createResponseJSON.data.id;

    //Step 4 — Login as Gmail user via browser UI
    await login(page);

    //Step 5 — Navigate to Yahoo's booking URL as Gmail user
    await page.goto(`https://eventhub.rahulshettyacademy.com/bookings/${yahooBookingId}`, { waitUntil: 'networkidle' });
    
    //Step 6 — Validate Access Denied
    await expect(page.getByRole('heading', { name: 'Access Denied' })).toBeVisible();
    await expect(page.getByText('You are not authorized to')).toBeVisible();

})
