
const BaseScreen = require('./Base.screen');

class CheckoutInformationScreen extends BaseScreen {

    // Screen Locators
    LOCATORS = {
        CHECKOUT_INFORMATION_HEADING: '//android.widget.TextView[@text="CHECKOUT: INFORMATION"]',
        FIRST_NAME_INPUT: '~test-First Name',
        LAST_NAME_INPUT: '~test-Last Name',
        ZIP_CODE_INPUT: '~test-Zip/Postal Code',
        CHECKOUT_ERROR_MESSAGE: '~test-Error message',
        CONTINUE_BUTTON: '~test-CONTINUE',
        CANCEL_BUTTON: '~test-CANCEL'
    };

    // Screen Actions
    async enterFirstName(firstName) {
        const firstNameInput = await $(this.LOCATORS.FIRST_NAME_INPUT);
        await firstNameInput.setValue(firstName);
    }

    async enterLastName(lastName) {
        const lastNameInput = await $(this.LOCATORS.LAST_NAME_INPUT);
        await lastNameInput.setValue(lastName);
    }

    async enterZipCode(zipCode) {
        const zipCodeInput = await $(this.LOCATORS.ZIP_CODE_INPUT);
        await zipCodeInput.setValue(zipCode);
    }

    async clickContinue() {
        const continueButton = await $(this.LOCATORS.CONTINUE_BUTTON);
        await continueButton.waitForDisplayed({ timeout: 10000 });
        await continueButton.click();
    }

    async clickCancel() {
        const cancelButton = await $(this.LOCATORS.CANCEL_BUTTON);
        await cancelButton.waitForDisplayed({ timeout: 10000 });
        await cancelButton.click();
    }

    async getCheckoutErrorMessage() {
        const errorMessage = await $(this.LOCATORS.CHECKOUT_ERROR_MESSAGE);
        await errorMessage.waitForDisplayed({ timeout: 10000 });

        const errorText = await errorMessage.$('android.widget.TextView');
        return await errorText.getText();
    }

    // Screen Behavior
    async completeCheckoutInformation(firstName, lastName, zipCode) {
        await this.enterFirstName(firstName);
        await this.enterLastName(lastName);
        await this.enterZipCode(zipCode);
        await this.clickContinue();
    }

    async isCheckoutInformationPageLoaded() {
        const heading = await $(this.LOCATORS.CHECKOUT_INFORMATION_HEADING);

        await heading.waitForDisplayed({ timeout: 10000 });

        return await heading.isDisplayed();
    }
}

module.exports = new CheckoutInformationScreen();
