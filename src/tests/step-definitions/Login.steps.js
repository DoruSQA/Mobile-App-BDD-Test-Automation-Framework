
const { Given, When, Then } = require('@wdio/cucumber-framework');

const loginScreen = require('../../screens/Login.screen');
const inventoryScreen = require('../../screens/Inventory.screen');
const menuScreen = require('../../screens/Menu.screen');

// Background
Given('the user is on the login page', async () => {
    await expect(await loginScreen.isLoginButtonDisplayed()).toBe(true);
});

// Scenario 1: Login successfully with valid credentials
When('the user logs in with username {string} and password {string}', async (username, password) => {
    await loginScreen.authentication(username, password);
});

Then('the user should be redirected to the inventory page', async () => {
    await expect(await inventoryScreen.isInventoryPageLoaded()).toBe(true);
});

Then('the menu icon should be visible', async () => {
    await expect(await inventoryScreen.isMenuButtonDisplayed()).toBe(true);
});

Then('the shopping cart icon should be visible', async () => {
    await expect(await inventoryScreen.isShoppingCartButtonDisplayed()).toBe(true);

    // Reset app state
    await inventoryScreen.clickMenuButton();
    await menuScreen.clickLogout();
});

// Scenarios 2–6: Login validation
Then('the login error message should indicate invalid credentials {string}', async (expectedMessage) => {
    const actualMessage = await loginScreen.getErrorMessage();

    expect(actualMessage).toBe(expectedMessage);
});

Then('the login error message should indicate that the username is required {string}', async (expectedMessage) => {
    const actualMessage = await loginScreen.getErrorMessage();

    expect(actualMessage).toBe(expectedMessage);
});

Then('the login error message should indicate that the password is required {string}', async (expectedMessage) => {
    const actualMessage = await loginScreen.getErrorMessage();

    expect(actualMessage).toBe(expectedMessage);
});

Then('the login error message should indicate that the user is locked out {string}', async (expectedMessage) => {
    const actualMessage = await loginScreen.getErrorMessage();

    expect(actualMessage).toBe(expectedMessage);
});

Then('the user should remain on the login page', async () => {
    await expect(await loginScreen.isLoginButtonDisplayed()).toBe(true);
});

// Scenario 7: Logout successfully
Given('the user is on the inventory page', async () => {
    await expect(await inventoryScreen.isInventoryPageLoaded()).toBe(true);
});

When('the user opens the navigation menu', async () => {
    await inventoryScreen.clickMenuButton();
});

When('the user selects logout', async () => {
    await menuScreen.clickLogout();
});

Then('the user should be redirected to the login page', async () => {
    await expect(await loginScreen.isLoginButtonDisplayed()).toBe(true);
});

Then('the login button should be visible', async () => {
    await expect(await loginScreen.isLoginButtonDisplayed()).toBe(true);
});
