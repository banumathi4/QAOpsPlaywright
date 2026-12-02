const { test, expect } = require('@playwright/test');
const BASE_URL = "https://eventhub.rahulshettyacademy.com";
const API_URL = "https://api.eventhub.rahulshettyacademy.com/api";

const YAHOO_USER = { email: "testing@yahoo.com", password: "02@Kavin07" };
const GMAIL_USER = { email: "testb@gmail.com", password: "02@Kavin07" };

// ---------------- HELPER: login through the browser ----------------
async function loginAs(page, user) {
    await page.goto(BASE_URL);
    await page.locator("#email").fill(user.email);
    await page.locator("#password").fill(user.password);
    await page.locator("#login-btn").click();
    await page.locator("#event-card").first().waitFor();
}

test('Gmail user cannot view Yahoo user booking', async ({ page, request }) => {
    // Step 1: login as the Yahoo user via API
    const loginRes = await request.post(`${API_URL}/auth/login`, {
        data: { email: YAHOO_USER.email, password: YAHOO_USER.password },
    });
    console.log("Login status:", loginRes.status(), await loginRes.text());   // ← add

    expect(loginRes.ok()).toBeTruthy();
    const loginJson = await loginRes.json();
    const token = loginJson.token;
    console.log("Yahoo token:", token);

    // Step 2: fetch events via API to get a valid event ID
    const eventsRes = await request.get(`${API_URL}/events`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    expect(eventsRes.ok()).toBeTruthy();
    const eventsJson = await eventsRes.json();
    const eventId = eventsJson.data[0].id;
    console.log("Event ID:", eventId);

       // Step 3: create a booking via API as the Yahoo user
    const bookingRes = await request.post(`${API_URL}/bookings`, {
        headers: { Authorization: `Bearer ${token}` },
        data: {
            eventId: eventId,
            customerName: "Yahoo User",
            customerEmail: YAHOO_USER.email,
            customerPhone: "9876543210",
            quantity: 1,
        },
    });
    expect(bookingRes.ok()).toBeTruthy();
    const bookingJson = await bookingRes.json();
    const yahooBookingId = bookingJson.data.id;
    console.log("Yahoo booking ID:", yahooBookingId);

    // Step 4: login as the Gmail user through the browser UI
    await loginAs(page, GMAIL_USER);

    // Step 5: open Yahoo's booking URL as the Gmail user
    await page.goto(`${BASE_URL}/bookings/${yahooBookingId}`, { waitUntil: 'networkidle' });
   // await page.pause();
    // Step 6: validate Access Denied
    await expect(page.getByText("Access Denied")).toBeVisible();
    await expect(page.getByText("You are not authorized to view this booking")).toBeVisible();
    
});