const { test, expect } = require("@playwright/test");

test('Security Test request Intercept', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("banumathisekar7@gmail.com");
    await page.locator("#userPassword").fill("02@Banumathi");
    await page.locator("#login").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({ url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6" }))
    await page.locator("button:has-text('View')").first().click();
   // await page.pause();
    await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order");
   // await page.pause();

})

test('Block The CSS', async ({ browser }) => {

    // BroswerInitalization
    const context = await browser.newContext();
    const page = await context.newPage();
    // Here its Blocks the CSS
    page.route('**/*.css', route => route.abort());
    const userName = page.locator("#username");
    const pwd = page.locator("[type='password']");
    const signIN = page.locator("input#signInBtn");
    const cardTitles = page.locator(".card-body  a");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    //CSS
    await userName.fill("rahulshettyacademy");
    await pwd.fill("Learning@830$3mK2");
    await signIN.click();
    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.nth(1).textContent());
    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);

})

test('Block The Images', async ({ page }) => {

    page.route('**/*.{jpg,png,jpeg}', route => route.abort());
    const userName = page.locator("#username");
    const pwd = page.locator("[type='password']");
    const signIN = page.locator("input#signInBtn");
    const cardTitles = page.locator(".card-body  a");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    //CSS
    await userName.fill("rahulshettyacademy");
    await pwd.fill("Learning@830$3mK2");
    await signIN.click();
    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.nth(1).textContent());
    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);
   // await page.pause();

})

test.only('Get all the Request URL and Response status codes', async ({ browser }) => {

    // BroswerInitalization
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator("#username");
    const pwd = page.locator("[type='password']");
    const signIN = page.locator("input#signInBtn");
    const cardTitles = page.locator(".card-body  a");
    //Get all the Request URL and Response status codes
    page.on('request',request=>console.log(request.url()));
    page.on('response',response=> console.log(response.url(),response.status()));
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await userName.fill("rahulshettyacademy");
    await pwd.fill("Learning@830$3mK2");
    await signIN.click();
    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.nth(1).textContent());
    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);

})
