const { expect } = require('@playwright/test');
const {customtest} = require('../utils/fixture.js'); 

customtest("Build a Two-Fixture Test — Login Fixture + Event Creation Fixture", async ({eventhubLogin, createEvent}) =>
{
    await eventhubLogin.getByTestId('nav-events').click();
    await expect(eventhubLogin.getByText(createEvent.eventName)).toBeVisible();

})