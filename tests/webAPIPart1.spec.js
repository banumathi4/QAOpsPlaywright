const {test,expect,request} = require('@playwright/test');
const {APIUtils } = require('../utils/APIUtils');

const loginPayload = {userEmail:"banumathisekar7@gmail.com",userPassword:"02@Banumathi"};
const orderPayload = {orders:[{country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3"}]};
let response;

test.beforeAll( async()=>
{
    //Login API
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext,loginPayload);
    response = await apiUtils.createOrder(orderPayload);
   
}
);

test('@API Place the order', async ({page})=>
 {
    await page.addInitScript(value => {
        window.localStorage.setItem('token',value);
    },response.token); 

    
    await page.goto("https://rahulshettyacademy.com/client");
    
    // ORDERS PAGE 
    await page.locator("button[routerlink*='/dashboard/myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");

    for (let i = 0; i <await rows.count(); ++i) {
     //   await page.pause();
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (response.orderId.includes(rowOrderId)) {
        await rows.nth(i).locator("button").first().click();  
        break;
        }
    }
    
    const orderIdDetails = await page.locator(".col-text").textContent();
    //await page.pause();
    expect(response.orderId.includes(orderIdDetails)).toBeTruthy();
});