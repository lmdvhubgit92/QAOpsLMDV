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
  projects: [
    {
      name: 'Chrome',
      use:
          {
            browserName : 'chromium',
            headless : false,
            screenshot: 'only-on-failure',
          }
      
    },
    {
      name: 'Safari',
      use:
          {
            browserName : 'webkit',
            headless : true,
            screenshot: 'off',
          }
      
    },

  ],  
});
module.exports = config

