const{test , expect} = require('@playwright/test');

test('Client App Login', async ({page})=>
 {
    const emailID = "banumathisekar7@gmail.com";
    const productName = "ZARA COAT 3";
    const products = page.locator(".card-body");
    await page.goto("https://rahulshettyacademy.com/client");
    await page.getByPlaceholder("email@example.com").fill(emailID);
    await page.getByPlaceholder("enter your passsword").fill("02@Banumathi");
    await page.getByRole('button',{name:"Login"}).click();
    await page.waitForLoadState('networkidle');
   
    await page.locator(".card-body").filter({hasText:productName})
    .getByRole('button', {name:'Add to Cart'}).click();


    await page.getByRole("listitem").getByRole('button',{name:'Cart'}).click();
   
    await page.locator("div li").first().waitFor();
    await expect(page.getByText(productName)).toBeVisible();

    await page.getByRole('button',{name:"Checkout"}).click();

    await page.getByPlaceholder('Select Country').pressSequentially("ind",{delay:150});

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

    await expect(page.getByText(" Thankyou for the order. ")).toBeVisible();
    
  
});