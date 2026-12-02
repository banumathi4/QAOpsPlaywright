const { Given, When, Then } = require('@cucumber/cucumber')
const { POManager } = require('../../PageObjects/POManager');
const { expect } = require('@playwright/test');


Given('login to Ecommerce application with {string} and {string}', { timeout: 100 * 1000 }, async function (username, password) {
    const loginPage = this.poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(username, password);
});

When('Add {string} to Cart', async function (productName) {
    this.dashboardpage = this.poManager.getDashboardPage();
    await this.dashboardpage.searchProduct(productName);
    await this.dashboardpage.navigateToCart();
});

Then('Verify {string} is displayed in the Cart', async function (productName) {
    const cartPage = this.poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(productName);
    await cartPage.Checkout();
});

When('Enter valid details and Place the Order', async function () {
    const ordersReviewPage = this.poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind", "India");
    this.orderId = await ordersReviewPage.SubmitAndGetOrderId();
    console.log(this.orderId);
});

Then('Verify order in present in the OrderHistory', async function () {
    await this.dashboardpage.navigateToOrders();
    const ordersHistoryPage = this.poManager.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrderAndSelect(this.orderId);
    expect(this.orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
});


Given('login to Ecommerce2 application with {string} and {string}', async function (username, password) {
    const userName = this.page.locator("#username");
    const pwd = this.page.locator("[type='password']");
    const signIN = this.page.locator("input#signInBtn");

    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await this.page.title());
    //CSS
    await userName.fill(username);
    await pwd.fill(password);
    await signIN.click();
});

Then('Verify Error Message is displayed', async function () {
    console.log(await this.page.locator("[style*='block']").textContent());    // Gets the title
    await expect(this.page.locator("[style*='block']")).toContainText("Incorrect");

});
