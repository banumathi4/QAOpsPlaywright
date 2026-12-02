const { expect } = require('@playwright/test');
const { customTest } = require('../utils/fixtures.js');

customTest("Fixtures Demo", async ({ authenticatedPage, createOrder ,testDataForOrder }) => {
    await authenticatedPage.goto("https://rahulshettyacademy.com/client");
    // ORDERS PAGE 
    await authenticatedPage.locator("button[routerlink*='/dashboard/myorders']").click();
    await authenticatedPage.locator("tbody").waitFor();
    await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();
    console.log(testDataForOrder.productName);
}
)