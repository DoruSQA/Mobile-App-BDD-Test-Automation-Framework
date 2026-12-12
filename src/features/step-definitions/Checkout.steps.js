
const { When, Then } = require('@cucumber/cucumber');
const assert = require('node:assert/strict');

const checkoutInformationScreen = require('../../screens/Checkout-Information.screen');

// Submit Checkout Information
When('the user submits checkout information with first name {string} last name {string} and ZIP code {string}',
    async (firstName, lastName, zipCode) => {
        await checkoutInformationScreen.completeCheckoutInformation(
            firstName,
            lastName,
            zipCode
        );
    }
);

// Checkout Information Page
Then('the checkout information page should remain displayed', async () => {
    const isLoaded = await checkoutInformationScreen.isCheckoutInformationPageLoaded();

    assert.equal(isLoaded, true);
});

Then('the checkout information page heading should be displayed', async () => {
    const isLoaded = await checkoutInformationScreen.isCheckoutInformationPageLoaded();

    assert.equal(isLoaded, true);
});

// Checkout Error Messages
Then('the checkout error message should indicate invalid details {string}', async (expectedMessage) => {
    const actualMessage = await checkoutInformationScreen.getCheckoutErrorMessage();

    assert.equal(actualMessage, expectedMessage);
});

Then('the checkout error message should indicate that the last name is required {string}', async (expectedMessage) => {
    const actualMessage = await checkoutInformationScreen.getCheckoutErrorMessage();

    assert.equal(actualMessage, expectedMessage);
});

Then('the checkout error message should indicate that the ZIP code is required {string}', async (expectedMessage) => {
    const actualMessage = await checkoutInformationScreen.getCheckoutErrorMessage();

    assert.equal(actualMessage, expectedMessage);
});

Then('the checkout error message should indicate that the first name is too long {string}', async (expectedMessage) => {
    const actualMessage = await checkoutInformationScreen.getCheckoutErrorMessage();

    assert.equal(actualMessage, expectedMessage);
});

Then('the checkout error message should indicate that the last name is too long {string}', async (expectedMessage) => {
    const actualMessage = await checkoutInformationScreen.getCheckoutErrorMessage();

    assert.equal(actualMessage, expectedMessage);
});

Then('the checkout error message should indicate that the ZIP code is too long {string}', async (expectedMessage) => {
    const actualMessage = await checkoutInformationScreen.getCheckoutErrorMessage();

    assert.equal(actualMessage, expectedMessage);
});
