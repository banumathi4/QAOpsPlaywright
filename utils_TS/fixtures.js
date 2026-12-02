const base = require('@playwright/test');
const {request} = require('@playwright/test');
const {APIUtils } = require('../utils/APIUtils');
const loginPayload = {userEmail:"banumathisekar7@gmail.com",userPassword:"02@Banumathi"};
const orderPayload = {orders:[{country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3"}]};


exports.customTest = base.test.extend(
    {
        // UI custom fixture
        authenticatedPage: async ({ browser }, use) => {
            const emailID = "banumathisekar7@gmail.com";
            const context = await browser.newContext();
            const page = await context.newPage();
            await page.goto("https://rahulshettyacademy.com/client");
            await page.locator("#userEmail").fill(emailID);
            await page.locator("#userPassword").fill("02@Banumathi");
            await page.locator("#login").click();
            await page.waitForLoadState('networkidle');
            await use(page);
            //Tear Down
            await context.close();

        },
        // API custom fixture
        createOrder: async ({ }, use) => {
            const apiContext = await request.newContext();
            const apiUtils = new APIUtils(apiContext, loginPayload);
            const response = await apiUtils.createOrder(orderPayload);
            await use(response);
            await apiContext.dispose();
        },
        // Data driven custom fixture
        testDataForOrder:{
            productName: "ADIDAS ORIGINAL"
        }
    }
);