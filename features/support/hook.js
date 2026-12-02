const { Before, After, BeforeStep, AfterStep, Status } = require("@cucumber/cucumber");
const playwright = require('@playwright/test');
const { POManager } = require('../../PageObjects/POManager');
const path = require("node:path");

Before(async function () {

    const browser = await playwright.chromium.launch({ headless: false });
    const context = await browser.newContext();
    this.page = await context.newPage();
    this.poManager = new POManager(this.page);

});

BeforeStep(function()
{
    //thos hook will be executed before all the steps in the one scenarios
});

AfterStep(async function({result}){
    if(result.status === Status.FAILED){
        await this.page.screenshot({path: 'screenshot1.png'})
    }

});


After(function () {
    console.log("Execution done");
})