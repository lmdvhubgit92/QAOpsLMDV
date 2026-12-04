// @ts-check
import { defineConfig, devices } from '@playwright/test';



/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  timeout: 100 * 1000,

  expect : {
    timeout: 5000
  },
  reporter: 'html',
  
  use: {

    browserName : 'chromium',
    headless : true,
    // actionTimeout: 10 * 1000,
    // navigationTimeout: 30 * 1000,
    screenshot: 'on',
    trace: 'on-first-retry',




  },

});
module.exports = config

