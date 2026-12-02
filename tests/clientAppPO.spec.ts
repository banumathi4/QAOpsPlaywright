//const { test, expect } = require('@playwright/test');
//const { POManager } = require('../PageObjects/POManager');
//const { customeTest } = require('../utils/test-base');
import {test,expect,Locator,Page} from '@playwright/test'; 
import { customTest } from '../utils_TS/test-base';
import { POManager } from '../PageObjects_TS/POManager';
// JSON object to String to JS object
const dataSet = JSON.parse(JSON.stringify(require('../utils/placeOrderTestData.json')));

for (const data of dataSet) {
    test(`@Web Client App Login for ${data.productName}  `, async ({ page }) => {
        const poManager = new POManager(page);
        const loginPage = poManager.getLoginPage();
        await loginPage.goTo();
        await loginPage.validLogin(data.username, data.password);

        const dashboardpage = poManager.getDashboardPage();
        await dashboardpage.searchProduct(data.productName);
        await dashboardpage.navigateToCart();
       // await page.pause();

        const cartPage = poManager.getCartPage();
        await cartPage.VerifyProductIsDisplayed(data.productName);
        await cartPage.Checkout();

        const ordersReviewPage = poManager.getOrdersReviewPage();
        await ordersReviewPage.searchCountryAndSelect("ind", "India");
        let orderId:any;
        orderId = await ordersReviewPage.SubmitAndGetOrderId();
        console.log(orderId);

        await dashboardpage.navigateToOrders();

        const ordersHistoryPage = poManager.getOrdersHistoryPage();
        await ordersHistoryPage.searchOrderAndSelect(orderId);
        expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();

    });
}

 customTest(" Client App Login - passing test data in fixture", async ({ page , testDataForOrder}) => {
        const poManager = new POManager(page);
        const loginPage = poManager.getLoginPage();
        await loginPage.goTo();
        await loginPage.validLogin(testDataForOrder.username, testDataForOrder.password);

        const dashboardpage = poManager.getDashboardPage();
        await dashboardpage.searchProduct(testDataForOrder.productName);
        await dashboardpage.navigateToCart();

        const cartPage = poManager.getCartPage();
        await cartPage.VerifyProductIsDisplayed(testDataForOrder.productName);
        await cartPage.Checkout();
                
        });
