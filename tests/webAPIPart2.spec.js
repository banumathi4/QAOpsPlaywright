const{test , expect} = require('@playwright/test');
let webContext;

test.beforeAll(async ({browser})=>
{
    const emailID = "banumathisekar7@gmail.com";
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill(emailID);
    await page.locator("#userPassword").fill("02@Banumathi");
    await page.locator("#login").click();
    await page.waitForLoadState('networkidle');
    await context.storageState({path:'state.json'});
    webContext = await browser.newContext({storageState:'state.json'});
   }
)

test('Client App Login', async ({})=>
 {
    const emailID = "banumathisekar7@gmail.com";
    const productName = "ZARA COAT 3";
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    const products = page.locator(".card-body");    
    await page.locator(".card-body b").first().waitFor();
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);

    const count = await products.count();
    for(let i=0; i<count ; ++i)
    {
        if(await products.nth(i).locator("b").textContent() === productName)
        {
            //add to cart
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const boolVisible = page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(boolVisible).toBeTruthy();
    await page.locator("text=Checkout").click();
    await page.locator("//input[@placeholder='Select Country']").pressSequentially("ind",{delay:150});

    const selectCountryDD = page.locator(".ta-results");
    await selectCountryDD.waitFor();
    const countDD = await selectCountryDD.locator("button").count();    
    for (let i = 0; i < countDD; ++i) {
        const text = await selectCountryDD.locator("button").nth(i).textContent();
        if (text===" India") {
            await selectCountryDD.locator("button").nth(i).click();
            break;
        }
    }    
    await expect(page.locator(".user__name [type='text']").first()).toHaveText(emailID);
    await page.locator("//*[text()='CVV Code ']/following-sibling::input").fill("781");
    await page.locator("//*[text()='Name on Card ']/following-sibling::input").fill("Banumathi S");
    await page.locator(".action__submit").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
  //  await page.pause();
    const oderIDs = await page.locator("//*[text()=' Orders History Page ']/ancestor::tr[1]/following-sibling::tr[1]//label");
    const orders = await oderIDs.allTextContents();
    console.log('Raw order ID text:', orders);
    const cleanedId = orders.map(text => text.replace(/\|/g, '').trim());
    console.log('Cleaned order IDs:', cleanedId);  
   
    // ORDERS PAGE 
    await page.locator("button[routerlink*='/dashboard/myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");

    for (let i = 0; i <await rows.count(); ++i) {
        await page.pause();
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if (cleanedId.includes(rowOrderId)) {
        await rows.nth(i).locator("button").first().click();  
        break;
        }
    }
    
    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(cleanedId.includes(orderIdDetails)).toBeTruthy();
});

test('@API TestCase2 print titles', async ({})=>
 {
    const emailID = "banumathisekar7@gmail.com";
    const productName = "ZARA COAT 3";
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    const products = page.locator(".card-body");    
    await page.locator(".card-body b").first().waitFor();
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);
});