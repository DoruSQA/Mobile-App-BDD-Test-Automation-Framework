
const { Given, When, Then } = require('@wdio/cucumber-framework');

const loginScreen = require('../../screens/Login.screen');
const inventoryScreen = require('../../screens/Inventory.screen');
const menuScreen = require('../../screens/Menu.screen');

// Background
Given('the user is on the login page', async () => {
    await expect(loginScreen.loginButton).toBeDisplayed();
});

// Scenario 1: Login successfully with valid credentials
When('the user logs in with username {string} and password {string}', async (username, password) => {
    await loginScreen.authentication(username, password);
});

Then('the user should be redirected to the inventory page', async () => {
    await expect(inventoryScreen.inventoryContainer).toBeDisplayed();
});

Then('the menu icon should be visible', async () => {
    await expect(inventoryScreen.menuButton).toBeDisplayed();
});

Then('the shopping cart icon should be visible', async () => {
    await expect(inventoryScreen.shoppingCartButton).toBeDisplayed();
    //Reset app state
    await inventoryScreen.clickMenuButton();
    await menuScreen.clickLogout();

});

// Scenarios 2–7: Login validation
Then('the login error message should indicate invalid credentials', async () => {
    //console.log(await driver.getPageSource());
    const actualMessage = await loginScreen.getErrorMessage();

    console.log('ACTUAL ERROR MESSAGE:', JSON.stringify(actualMessage));

    expect(actualMessage).toBe(
        'Username and password do not match any user in this service.'
    );
});

Then('the login error message should indicate that the username is required', async () => {
    await expect(loginScreen.errorMessage).toHaveText(
        'Username is required'
    );
});

Then('the login error message should indicate that the password is required', async () => {
    await expect(loginScreen.errorMessage).toHaveText(
        'Password is required'
    );
});

Then('the login error message should indicate that the user is locked out', async () => {
    await expect(loginScreen.errorMessage).toHaveText(
        'Sorry, this user has been locked out.'
    );
});

Then('the user should remain on the login page', async () => {
    await loginScreen.loginButton.waitForDisplayed({
    timeout: 10000,
    timeoutMsg: 'Login page was not displayed within 10 seconds.'
});
});

// Scenario: Logout successfully
Given('the user is on the inventory page', async () => {
    await expect(inventoryScreen.inventoryContainer).toBeDisplayed();
});

When('the user opens the navigation menu', async () => {
    await inventoryScreen.clickMenuButton();
});

When('the user selects logout', async () => {
    await menuScreen.clickLogout();
});

Then('the user should be redirected to the login page', async () => {
    await expect(loginScreen.loginButton).toBeDisplayed();
});

Then('the login button should be visible', async () => {
    await expect(loginScreen.loginButton).toBeDisplayed();
});
