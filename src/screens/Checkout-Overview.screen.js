const BaseScreen = require('./Base.screen');
const Utils = require('../utils/utils');

class CheckoutOverviewScreen extends BaseScreen {

    // Screen Locators
    LOCATORS = {
        CHECKOUT_OVERVIEW_HEADING: '//android.widget.TextView[@text="CHECKOUT: OVERVIEW"]',
        CHECKOUT_OVERVIEW_CONTAINER: '~test-CHECKOUT: OVERVIEW',
        CHECKOUT_ITEMS: '~test-Item',
        PAYMENT_INFORMATION_LABEL: '//android.widget.TextView[@text="Payment Information:"]',
        PAYMENT_METHOD_LABEL: '//android.widget.TextView[starts-with(@text, "SauceCard")]',
        ITEM_TOTAL_LABEL: '//android.widget.TextView[starts-with(@text, "Item total:")]',
        TAX_LABEL: '//android.widget.TextView[starts-with(@text, "Tax:")]',
        TOTAL_LABEL: '//android.widget.TextView[starts-with(@text, "Total:")]',
        CANCEL_BUTTON: '~test-CANCEL',
        FINISH_BUTTON: '~test-FINISH',
        CHECKOUT_SCROLL_CONTAINER: '//android.widget.ScrollView[@content-desc="test-CHECKOUT: OVERVIEW"]'
    };

    getCheckoutItemContainer(productName) {
        return $(
            `//android.view.ViewGroup[@content-desc="test-Item"][.//android.view.ViewGroup[@content-desc="test-Description"]/android.widget.TextView[@text="${productName}"]]`
        );
    }

    // Screen Actions
    async clickFinishButton() {

        const finishButton = await $(this.LOCATORS.FINISH_BUTTON);

        await finishButton.waitForDisplayed({ timeout: 10000 });
        await finishButton.click();
    }

    async clickCancelButton() {
        const cancelButton = await $(this.LOCATORS.CANCEL_BUTTON);

        await cancelButton.waitForDisplayed({ timeout: 10000 });
        await cancelButton.click();
    }

    async isCheckoutOverviewPageLoaded() {

        const heading = await $(this.LOCATORS.CHECKOUT_OVERVIEW_HEADING);
        await heading.waitForDisplayed({ timeout: 10000 });
        return await heading.isDisplayed();
    }

    async getCheckoutItemsCount() {

        const checkoutItems = await $$(this.LOCATORS.CHECKOUT_ITEMS);
        return checkoutItems.length;
    }

    async getCheckoutProductQuantity(productName) {

        const product = await this.getCheckoutItemContainer(productName);
        const quantity = await product.$('~test-Amount');
        return await quantity.$('.//android.widget.TextView').getText();
    }

    async getCheckoutProductName(productName) {

        const product = await this.getCheckoutItemContainer(productName);
        const description = await product.$('~test-Description');
        return await description.$('.//android.widget.TextView[1]').getText();
    }

    async getCheckoutProductDescription(productName) {

        const product = await this.getCheckoutItemContainer(productName);
        const description = await product.$('~test-Description');

        return await description.$('.//android.widget.TextView[2]').getText();
    }

    async getCheckoutProductPrice(productName) {

        const product = await this.getCheckoutItemContainer(productName);
        const price = await product.$('~test-Price');

        return await price.$('.//android.widget.TextView').getText();
    }

    async getPaymentMethod() {

        const paymentMethod = await $(this.LOCATORS.PAYMENT_METHOD_LABEL);
        await paymentMethod.waitForDisplayed({ timeout: 10000 });
        return await paymentMethod.getText();
    }

    async getItemTotal() {

        const itemTotal = await $(this.LOCATORS.ITEM_TOTAL_LABEL);
        await itemTotal.waitForDisplayed({ timeout: 10000 });
        return await itemTotal.getText();
    }

    async getTax() {

        const tax = await $(this.LOCATORS.TAX_LABEL);
        await tax.waitForDisplayed({ timeout: 10000 });
        return await tax.getText();
    }

    async getTotal() {

        const total = await $(this.LOCATORS.TOTAL_LABEL);
        await total.waitForDisplayed({ timeout: 10000 });
        return await total.getText();
    }

    // Screen Behavior
    async getCheckoutTotal() {

        const finishButton = await $(this.LOCATORS.FINISH_BUTTON);

        for (let i = 0; i < 5; i++) {
            await Utils.swipeDown();
            await driver.pause(500);
            if (await finishButton.isDisplayed())
                break;

        }

        const total = await $(this.LOCATORS.TOTAL_LABEL);
        await total.waitForDisplayed({ timeout: 10000 });
        const totalText = await total.getText();
        return `$${totalText.split('$').pop().trim()}`;
    }
}

module.exports = new CheckoutOverviewScreen();
