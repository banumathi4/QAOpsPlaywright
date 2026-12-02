const{test , expect} = require('@playwright/test');


// below test annotaion comes from above @playwright/test package
// await will activately only if we write async function as below
// fixers are global variables which can be used across the projects. eg: {browser}

test("@Web Browser context playwright test Invalid Login", async ({browser})=>
{
   // BroswerInitalization
   const context = await browser.newContext();
   const page = await context.newPage();
   const userName = page.locator("#username");
   const pwd =  page.locator("[type='password']");
   const signIN = page.locator("input#signInBtn");
   
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   console.log(await page.title());
   //CSS
   await userName.fill("aaarahulshettyacademy");
   await pwd.fill("Learning@830$3mK2");
   await signIN.click();
   console.log(await page.locator("[style*='block']").textContent());    // Gets the title
   await expect(page.locator("[style*='block']")).toContainText("Incorrect");
}
);

test("Valid Login Browser contect playwright test", async ({browser})=>
{
   // BroswerInitalization
   const context = await browser.newContext();
   const page = await context.newPage();
   
   const userName = page.locator("#username");
   const pwd =  page.locator("[type='password']");
   const signIN = page.locator("input#signInBtn");
   const cardTitles = page.locator(".card-body  a");
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   console.log(await page.title());
   //CSS
   await userName.fill("rahulshettyacademy");
   await pwd.fill("Learning@830$3mK2");
   await signIN.click();
   console.log(await cardTitles.first().textContent());    
   console.log(await cardTitles.nth(1).textContent());  
   const allTitles = await cardTitles.allTextContents();
   console.log(allTitles); 
}
);

test("Page playwright test", async ({page})=>
{
   await page.goto("https://www.google.com/");
   // get title assertions
   console.log(await page.title());
   await expect(page).toHaveTitle("Google");
}
);

test("@Web UI Controls", async ({page})=>
{
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   console.log(await page.title());
   const userName = page.locator("#username");
   const pwd =  page.locator("[type='password']");
   const signIN = page.locator("input#signInBtn");
   const cardTitles = page.locator(".card-body  a");
   const dropDown = page.locator("select[class='form-control']");
   const userRadioBtn = page.locator("//input[@value='user']/following-sibling::span");
   const docLink = page.locator("[href*='documents-request']");
   //CSS
   await userName.fill("rahulshettyacademy");
   await pwd.fill("Learning@830$3mK2");
  // await page.pause();
   await userRadioBtn.click();
   expect(userRadioBtn).toBeChecked();
   const isChecked = await userRadioBtn.isChecked();
   console.log(isChecked);
   await page.locator("#okayBtn").click();
   await dropDown.selectOption("consult");
   await page.locator("//input[@id='terms']").click();
   await expect(page.locator("//input[@id='terms']")).toBeChecked();
   await page.locator("//input[@id='terms']").uncheck();
   expect(await page.locator("//input[@id='terms']").isChecked()).toBeFalsy();
   await expect(docLink).toHaveAttribute('class','blinkingText')

  }
);

test.only("Child Window Handling", async({browser})=>
{
   const context = await browser.newContext();
   const page = await context.newPage();
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   const docLink = page.locator("[href*='documents-request']");

   const [newPage] = await Promise.all([
   context.waitForEvent('page'),   //listen for any new page pending,rejected,fulfilled
   docLink.click()
   ])  //new page is opened

   const redText = await newPage.locator(".red").textContent();
   const arrayText = redText.split("@");
   console.log("The array test is: ", arrayText);
   const domain = arrayText[1].split(" ")[0]
   await page.locator("#username").type(domain);
   console.log(await page.locator("#username").inputValue());
  
}
);