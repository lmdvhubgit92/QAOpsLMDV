const base = require('@playwright/test');
const {request, expect} = require('@playwright/test');
const {APiUtils} = require('./APiUtils.js');

const loginPayload = {userEmail:"udemytest92@test.com", userPassword: "Test12345*"}
const orderPayload = {orders:[{country: "", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
const base_url = "https://eventhub.rahulshettyacademy.com";
const USER_EMAIL = "gmailtest@gmail.com";
const USER_PASSWORD = "Test12345*";
exports.customtest = base.test.extend(
    {

        authenticatedPage: async ({ page }, use) => {
            await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
            await page.locator("#userEmail").fill("udemytest92@test.com");
            await page.locator("#userPassword").fill("Test12345*");
            await page.locator("#login").click();
            await page.waitForLoadState('networkidle');
            await use(page);
        },

        createOrder: async ({}, use) => { 
            const context = await request.newContext();
            const ApiUtils =  new APiUtils(context, loginPayload);
            const response = await ApiUtils.createOrder(orderPayload);
            await use(response);
        }, 
        
        eventhubLogin: async ({ page }, use) => {
            await page.goto(`${base_url}/login`);
            await page.getByLabel('Email').fill(USER_EMAIL);
            await page.getByLabel('Password').fill(USER_PASSWORD);
            await page.locator('#login-btn').click();
            await page.waitForLoadState('networkidle');
            await use(page);
        },

        createEvent: async ({eventhubLogin}, use) => {
            const page = eventhubLogin; 
            const token = await page.evaluate(() => localStorage.getItem('eventhub_token'));
            const createEvents = await page.request.post("https://api.eventhub.rahulshettyacademy.com/api/events", 
            {
                headers: { Authorization: `Bearer ${token}` },
                data: 
                    {
                          title: "Tech Summit 2026",
                    description: "A premier technology conference.",
                       category: "Conference",
                          venue: "Bangalore International Centre",
                           city: "Bangalore",
                      eventDate: "2027-06-15T09:00:00.000Z",
                          price: 1500,
                     totalSeats: 500,
                       imageUrl: "https://example.com/banner.jpg"
                    }
            });

            let response = {};
            expect(createEvents.ok()).toBeTruthy();
            const createResponseJSON = await createEvents.json();
            response.id = createResponseJSON.data.id;
            response.eventName = createResponseJSON.data.title;
            await use(response);
            },

    }
    
)

