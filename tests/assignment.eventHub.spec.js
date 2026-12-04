import { test, expect } from '@playwright/test';
/* lmdvtest@test.com
Test12345* */
  
  function futureDateInputValue(minDays = 1, maxDays = 365) {
  const d = new Date();
  d.setDate(d.getDate() + Math.floor(Math.random() * (maxDays - minDays + 1)) + minDays);
  d.setHours(Math.floor(Math.random() * 24), Math.floor(Math.random() * 60));

  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
};

test('test', async ({ page }) => {
  //step 1 Login
  await page.goto('https://eventhub.rahulshettyacademy.com/');
  await page.goto('https://eventhub.rahulshettyacademy.com/login');
  await page.getByRole('textbox', { name: 'Email' }).fill('lmdvtest@test.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('Test12345*');
  await page.getByRole('button', { name: 'Sign In' }).click();

  // step 2 Create New Event
  const eventTitle = "Test Event "+Date.now();
  const ePrice = String(Math.floor(Math.random() * 100) + 1);
  await page.getByRole('button', { name: 'Admin' }).click();
  await page.getByRole('navigation').getByRole('link', { name: 'Manage Events' }).click();
  await page.getByTestId('event-title-input').fill(eventTitle);
  await page.locator("#admin-event-form textarea").fill("Test Description");
  await page.getByLabel("City").fill('Bangalore');
  await page.getByLabel("Venue").fill('Ave Test ');
  await page.getByLabel("Event Date & Time").fill(futureDateInputValue());
  await page.getByLabel("Price ($)").fill(ePrice);
  await page.getByLabel("Total Seats").fill("50");
  await page.getByTestId('add-event-btn').click();

  // step 3 Find the event card and capture seats
  await page.getByTestId('nav-events').click();
  expect(await page.getByTestId("event-card").first()).toBeVisible();
  expect(await page.getByTestId("event-card").filter({hasText: eventTitle})).toBeVisible({timeout: 5000});
  const seatsLocator = page
  .getByTestId('event-card')
  .filter({ hasText: eventTitle })
  .getByText(/seats available/);
  await expect(seatsLocator).toBeVisible();
  const seatsBeforeBooking = parseInt(await seatsLocator.innerText(), 10);

  // step 4 Start booking
  await page.getByRole('article').filter({ hasText: eventTitle }).getByTestId('book-now-btn').click();

  // step 5 Fill booking form
  await expect (page.locator("#ticket-count")).toHaveText("1");
  await page.getByLabel("Full Name").fill("Luis Test");
  await page.locator("#customer-email").fill("testemail@email.com");
  await page.getByPlaceholder("+91 98765 43210").fill("1234567890");
  await page.locator(".confirm-booking-btn").click();

  // step 6 Verify booking confirmation
  expect(await page.locator(".booking-ref").first()).toBeVisible();
  const rawbookingId = await page.locator(".booking-ref").first().innerText();
  const bookingRef = rawbookingId.trim();

  // step 7 Verify in My Bookings
  await page.getByRole("button", {name: "View My Bookings"}).click();
  await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/bookings");
  await expect(await page.getByTestId("booking-card").first()).toBeVisible();
  await expect(page.getByTestId("booking-card").filter({hasText: bookingRef})).toBeVisible();
  await expect(page.getByTestId("booking-card").filter({hasText: bookingRef}).locator("h3")).toHaveText(eventTitle);

  //step 8 Verify seat reduction
  await page.getByTestId('nav-events').click();
  await expect(seatsLocator).toBeVisible();
  await expect(seatsLocator).toHaveText(`${seatsBeforeBooking - 1} seats available`);
  const seatsAfterBooking = parseInt(await seatsLocator.innerText(), 10);
  expect(seatsAfterBooking).toBe(seatsBeforeBooking - 1);

  //console.log(seatsAfterBooking);
  //console.log(seatsBeforeBooking);

});

