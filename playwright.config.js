// @ts-check
const { devices } = require('@playwright/test');

const config = {
  testDir: './tests',   // give the project folder name here
  retries :0,
  
  /* Maximum time one test can run for. */
  timeout: 30 * 1000, // when you want to overwrite the existing default timeout
  expect: {    // expect timeout is for validations
  
    timeout: 5000 
  },
  
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {

    browserName : 'chromium',
    headless : false,
    screenshot : 'on',
    trace : 'on',   //off,on , retain-on-failure
     },


};

module.exports = config;
