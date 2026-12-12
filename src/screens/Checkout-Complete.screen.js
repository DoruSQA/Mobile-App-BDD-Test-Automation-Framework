
const BaseScreen = require('./Base.screen');

class CheckoutCompleteScreen extends BaseScreen {

    // Screen Locators
    LOCATORS = {
        CHECKOUT_COMPLETE_HEADING: '//android.widget.TextView[@text="CHECKOUT: COMPLETE!"]',
        CHECKOUT_COMPLETE_CONTAINER: '~test-CHECKOUT: COMPLETE!',
        CONFIRMATION_TITLE: './/android.widget.TextView[@text="THANK YOU FOR YOU ORDER"]',
        CONFIRMATION_MESSAGE: './/android.widget.TextView[@text="Your order has been dispatched, and will arrive just as fast as the pony can get there!"]',
        CONFIRMATION_ICON: './/android.widget.ImageView',
        BACK_HOME_BUTTON: '~test-BACK HOME'
    };

    // Screen Actions
    async clickBackHome() {
        const backHomeButton = await $(this.LOCATORS.BACK_HOME_BUTTON);

        await backHomeButton.waitForDisplayed({ timeout: 10000 });
        await backHomeButton.click();
    }

    // Screen Behavior
    async isCheckoutCompletePageLoaded() {
        const heading = await $(this.LOCATORS.CHECKOUT_COMPLETE_HEADING);

        await heading.waitForDisplayed({ timeout: 10000 });

        return await heading.isDisplayed();
    }

    async isConfirmationIconDisplayed() {
        const container = await $(this.LOCATORS.CHECKOUT_COMPLETE_CONTAINER);
        const confirmationIcon = await container.$(this.LOCATORS.CONFIRMATION_ICON);

        await confirmationIcon.waitForDisplayed({ timeout: 10000 });

        return await confirmationIcon.isDisplayed();
    }

    async isConfirmationTitleDisplayed() {
        const container = await $(this.LOCATORS.CHECKOUT_COMPLETE_CONTAINER);
        const confirmationTitle = await container.$(this.LOCATORS.CONFIRMATION_TITLE);

        await confirmationTitle.waitForDisplayed({ timeout: 10000 });

        return await confirmationTitle.isDisplayed();
    }

    async getConfirmationTitle() {
        const container = await $(this.LOCATORS.CHECKOUT_COMPLETE_CONTAINER);
        const confirmationTitle = await container.$(this.LOCATORS.CONFIRMATION_TITLE);

        await confirmationTitle.waitForDisplayed({ timeout: 10000 });

        return await confirmationTitle.getText();
    }

    async isConfirmationMessageDisplayed() {
        const container = await $(this.LOCATORS.CHECKOUT_COMPLETE_CONTAINER);
        const confirmationMessage = await container.$(this.LOCATORS.CONFIRMATION_MESSAGE);

        await confirmationMessage.waitForDisplayed({ timeout: 10000 });

        return await confirmationMessage.isDisplayed();
    }

    async getConfirmationMessage() {
        const container = await $(this.LOCATORS.CHECKOUT_COMPLETE_CONTAINER);
        const confirmationMessage = await container.$(this.LOCATORS.CONFIRMATION_MESSAGE);

        await confirmationMessage.waitForDisplayed({ timeout: 10000 });

        return await confirmationMessage.getText();
    }
}

module.exports = new CheckoutCompleteScreen();
