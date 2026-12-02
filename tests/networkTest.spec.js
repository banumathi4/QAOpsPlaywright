const { test, expect, request } = require('@playwright/test');
const { APIUtils } = require('../utils/APIUtils');
const { JsonFormatter } = require('@cucumber/cucumber');

const loginPayload = { userEmail: "banumathisekar7@gmail.com", userPassword: "02@Banumathi" };
const orderPayload = { orders: [{ country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3" }] };
const fakePayLoadOrders = { data: [], message: "No Orders" };
let response;


test.beforeAll(async () => {
    //Login API
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayload);
    response = await apiUtils.createOrder(orderPayload);

}
);

test('Faking the response of the order', async ({ page }) => {
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token);


    await page.goto("https://rahulshettyacademy.com/client");

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
            //page.request means turning page mode to API mode
            const response = await page.request.fetch(route.request());
            //intercepting response - APi response step-31->{ playwright fakeresponse}->browser->render data on front end
            // sending response to broswer is done by fullfill method
            let body = JSON.stringify(fakePayLoadOrders);
            route.fulfill({
                response,
                body,
            });
        }
    )

    // ORDERS PAGE 
    await page.locator("button[routerlink*='/dashboard/myorders']").click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    console.log(await page.locator(".mt-4").textContent());
   // await page.pause();
});