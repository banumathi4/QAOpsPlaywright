//const { expect } = require("@playwright/test");
import {test,expect,Locator,Page} from '@playwright/test';
export class OrdersReviewPage {
    page:Page;
    country:Locator;
    countryDD:Locator;
    emailID:Locator;
    cvv:Locator;
    nameoncard:Locator;
    submit:Locator;
    orderConfirmationText:Locator;
    orderId:Locator;
    
    constructor(page:Page) {
        this.page = page;
        this.country = page.locator("//input[@placeholder='Select Country']");
        this.countryDD = page.locator(".ta-results");
        this.emailID = page.locator(".user__name [type='text']").first();
        this.cvv = page.locator("//*[text()='CVV Code ']/following-sibling::input");
        this.nameoncard = page.locator("//*[text()='Name on Card ']/following-sibling::input");
        this.submit = page.locator(".action__submit");
        this.orderConfirmationText = page.locator(".hero-primary");
        this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");
    }

    async searchCountryAndSelect(countryCode:string, countryName:string) {
        await this.country.type(countryCode, { delay: 100 });
        await this.countryDD.waitFor();
        const optionsCount = await this.countryDD.locator("button").count();
        for (let i = 0; i < optionsCount; ++i) {
            let text:any;
            text = await this.countryDD.locator("button").nth(i).textContent();
            if (text.trim() === countryName) {
                await this.countryDD.locator("button").nth(i).click();
                break;
            }
        }
        await this.cvv.fill("781");
        await this.nameoncard.fill("Banumathi S");
        }

    async verifyEmailId(username:string) {
        await expect(this.emailID).toHaveText(username);
        }

    async SubmitAndGetOrderId() {
        await this.submit.click();
        await expect(this.orderConfirmationText).toHaveText(" Thankyou for the order. ");
        return await this.orderId.textContent();
    }
}
module.exports = {OrdersReviewPage};