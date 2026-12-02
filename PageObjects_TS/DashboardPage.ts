import {test,expect,Locator,Page} from '@playwright/test'; 
export class DashboardPage {
    page:Page;
    products:Locator;
    productTexts:Locator;
    cart:Locator;
    orders:Locator;

    constructor(page:Page) {
        this.page = page;
        this.products = page.locator(".card-body");
        this.productTexts = page.locator(".card-body b");
        this.cart = page.locator("[routerlink*='cart']");
        this.orders = page.locator("button[routerlink*='myorders']");
    }

    async searchProduct(productName:string) {
        await this.productTexts.first().waitFor();
        const titles = await this.productTexts.allTextContents();
        console.log(titles);

        const count = await this.products.count();
        for (let i = 0; i < count; ++i) {
            if (await this.products.nth(i).locator("b").textContent() === productName) {
                //add to cart
                await this.products.nth(i).locator("text= Add To Cart").click();
                await expect(this.page.getByText("Product Added To Cart")).toBeVisible();
                break;
            }
        }

    }

    async navigateToCart() {
        await this.cart.click();
    }


    async navigateToOrders() {
        await this.orders.click();
    }

}

module.exports = { DashboardPage };