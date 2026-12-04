import {test, expect} from '@playwright/test';

const base_url = "https://eventhub.rahulshettyacademy.com";
const userEmail = 'lmdvtest@test.com';
const userPsw = 'Test12345*';

async function loginToPortal (page)
{
  await page.goto(base_url);
  await page.getByRole('textbox', { name: 'Email' }).fill(userEmail);
  await page.getByRole('textbox', { name: 'Password' }).fill(userPsw);
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page.getByRole("link", {name:'Browse Events →'})).toBeVisible();
};

test('Test 1 - Single ticket booking is eligible for refund', async ({page}) =>
{
    //step 1 - Call your login helper (loginToPortal function)
    await loginToPortal(page);

    //step 2 - Book first event with 1 ticket (default)
    await page.getByTestId('nav-events').click();
    const cards = page.getByTestId("event-card");
    await expect(cards.first()).toBeVisible();
    await cards.first().getByTestId("book-now-btn").click();
    await expect(await page.getByLabel('Full Name*')).toBeVisible();
    await page.getByLabel("Full Name").fill("Luis Test");
    await page.locator("#customer-email").fill("testemail@email.com");
    await page.getByPlaceholder("+91 98765 43210").fill("1234567890");
    await page.locator(".confirm-booking-btn").click();

    //step 3 - Navigate to booking detail
    await expect(page.getByRole('heading', { name: 'Booking Confirmed! 🎉' })).toBeVisible();
    await page.getByRole('button', { name: 'View My Bookings' }).click();
    await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/bookings");
    const bookingCard = await page.getByTestId('booking-card');
    await expect(bookingCard.first()).toBeVisible();
    await bookingCard.first().getByRole('button', { name: 'View Details' }).click();
    await expect(page.locator(".space-y-4 h2").filter({hasText:"Booking Information"})).toBeVisible();

    //step 4 - Validate booking ref
    const BookingId = await page.locator(".flex.mb-2 .font-mono").innerText();
    const firstLetterBookingId = BookingId[0];
    const eventTitleRef = await page.locator("h1").innerText();
    const firstLetterTitleRef = eventTitleRef[0];
    expect(firstLetterTitleRef === firstLetterBookingId);

    //step 5 - Check refund eligibility
    await page.getByTestId("check-refund-btn").click();
    await expect(page.getByRole('status', { name: 'Loading' })).toBeVisible();
    await expect(page.getByRole('status', { name: 'Loading' })).toBeVisible({timeout: 7000});

    //Step 6 - Validate result
    const eligibilityResult = page.getByTestId("refund-result");
    await expect(eligibilityResult).toBeVisible();
    await expect(eligibilityResult).toContainText("Eligible for refund");
    await expect(eligibilityResult).toContainText("Single-ticket bookings qualify for a full refund");

});

test.only('Test 2 - Group ticket booking is NOT eligible for refund', async ({page}) =>
{
        //step 1 - Call your login helper (loginToPortal function)
    await loginToPortal(page);

    //step 2 - Book first event with 3 tickets
    await page.getByTestId('nav-events').click();
    const cards = page.getByTestId("event-card");
    await expect(cards.first()).toBeVisible();
    await cards.first().getByTestId("book-now-btn").click();
    await expect(await page.getByLabel('Full Name*')).toBeVisible();
    await page.getByRole('button', { name: '+' }).click({delay: 150});
    await page.getByRole('button', { name: '+' }).click({delay: 150});
    const ticketCount = await page.locator("#ticket-count").innerText();
    const ticketSelected = parseInt(ticketCount, 10);
    expect(ticketSelected).toBe(3);
    await page.getByLabel("Full Name").fill("Luis Test");
    await page.locator("#customer-email").fill("testemail@email.com");
    await page.getByPlaceholder("+91 98765 43210").fill("1234567890");
    await page.locator(".confirm-booking-btn").click();
    
    //step 3 - Navigate to booking detail
    await expect(page.getByRole('heading', { name: 'Booking Confirmed! 🎉' })).toBeVisible();
    await page.getByRole('button', { name: 'View My Bookings' }).click();
    await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/bookings");
    const bookingCard = await page.getByTestId('booking-card');
    await expect(bookingCard.first()).toBeVisible();
    await bookingCard.first().getByRole('button', { name: 'View Details' }).click();
    await expect(page.locator(".space-y-4 h2").filter({hasText:"Booking Information"})).toBeVisible();

    //step 4 - Validate booking ref
    const BookingId = await page.locator(".flex.mb-2 .font-mono").innerText();
    const firstLetterBookingId = BookingId[0];
    const eventTitleRef = await page.locator("h1").innerText();
    const firstLetterTitleRef = eventTitleRef[0];
    expect(firstLetterTitleRef === firstLetterBookingId);

    //step 5 - Check refund eligibility
    await page.getByTestId("check-refund-btn").click();
    await expect(page.getByRole('status', { name: 'Loading' })).toBeVisible();
    await expect(page.getByRole('status', { name: 'Loading' })).toBeVisible({timeout: 7000});

    //Step 6 - Validate result (different assertions)
    const eligibilityResult = page.getByTestId("refund-result");
    await expect(eligibilityResult).toBeVisible();
    await expect(eligibilityResult).toContainText("Not eligible for refund");
    await expect(eligibilityResult).toContainText("Group bookings (3 tickets) are non-refundable");
    
});
