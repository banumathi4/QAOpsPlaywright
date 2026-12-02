//const { LoginPage } = require('../PageObjects/LoginPage');
import { LoginPage } from "./LoginPage";
// const { DashboardPage } = require('../PageObjects/DashboardPage');
import { DashboardPage } from "./DashboardPage";
//const { CartPage } = require('./CartPage');
import { CartPage } from "./CartPage";
//const { OrdersReviewPage } = require('../PageObjects/OrdersReviewPage');
import { OrdersReviewPage } from "./OrdersReviewPage";
//const { OrdersHistoryPage } = require('../PageObjects/OrdersHistoryPage');
import { OrdersHistoryPage } from "./OrdersHistoryPage";
import { Page } from "@playwright/test";

export class POManager {
    loginPage:LoginPage;
    dashboardpage:DashboardPage;
    cartPage:CartPage;
    ordersReviewPage:OrdersReviewPage;
    ordersHistoryPage:OrdersHistoryPage;
    page: Page;

    constructor(page:any) {
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardpage = new DashboardPage(this.page);
        this.cartPage = new CartPage(this.page);
        this.ordersReviewPage = new OrdersReviewPage(this.page);
        this.ordersHistoryPage = new OrdersHistoryPage(this.page);
    }

    getLoginPage() {
        return this.loginPage;
    }
    getDashboardPage() {
        return this.dashboardpage;
    }

    getCartPage() {
        return this.cartPage;
    }

    getOrdersReviewPage() {
        return this.ordersReviewPage;
    }

    getOrdersHistoryPage() {
        return this.ordersHistoryPage;
    }
}

module.exports = { POManager };