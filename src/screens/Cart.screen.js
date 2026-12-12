const BaseScreen = require('./Base.screen');
const Utils = require ('../utils/utils');

class CartScreen extends BaseScreen {

    // Screen Locators
    LOCATORS = {
        CART_HEADING: '//android.widget.TextView[@text="YOUR CART"]',
        CART_CONTENT: '~test-Cart Content',
        CART_ITEMS: '~test-Item',
        CONTINUE_SHOPPING_BUTTON: '~test-CONTINUE SHOPPING',
        CHECKOUT_BUTTON: '~test-CHECKOUT',
        CART_PRODUCT_NAMES: '//android.view.ViewGroup[@content-desc="test-Description"]/android.widget.TextView[1]',
        CART_SCROLL_CONTAINER: '//android.widget.ScrollView[@content-desc="test-Cart Content"]'
    };

    getCartItemContainer(productName) {
        return $(
            `//android.view.ViewGroup[@content-desc="test-Item"][.//android.widget.TextView[@text="${productName}"]]`
        );
    }

    getProductPriceElement(productName) {
        return $(`//android.widget.TextView[@text="${productName}"]/../..//*[@content-desc="test-Price"]/android.widget.TextView`);
    }

    getRemoveElement(productName) {
        return $(`//android.widget.TextView[@text="${productName}"]/../..//*[@content-desc="test-Price"]/android.view.ViewGroup`);
    }

    // Screen Actions
    async getCartProductName(productName) {
        const product = await this.getCartItemContainer(productName);
        const nameLabel = await product.$(
            './/android.view.ViewGroup[@content-desc="test-Description"]/android.widget.TextView[1]'
        );

        return await nameLabel.getText();
    }

    async getCartProductPrice(productName) {
        const priceElement = await this.getProductPriceElement(productName);

        return await priceElement.getText();
    }

    async getAllCartProductNames() {
        const nameElements = await $$(this.LOCATORS.CART_PRODUCT_NAMES);

        await browser.waitUntil(
            async () => (await $$(this.LOCATORS.CART_PRODUCT_NAMES)).length > 0,
            {
                timeout: 10000,
                timeoutMsg: 'Cart products were not displayed within 10 seconds'
            }
        );

        const productNames = [];

        for (const element of nameElements) {
            productNames.push(await element.getText());
        }

        return productNames;
    }

    async removeProductFromCart(productName) {
        const removeButton = await this.getRemoveElement(productName);

        await removeButton.waitForDisplayed({
            timeout: 10000
        });

        await removeButton.click();
    }

    async clickCheckoutButton() {
        //  const scrollContainer = await $(this.LOCATORS.CART_SCROLL_CONTAINER);
        const checkoutButton = await $(this.LOCATORS.CHECKOUT_BUTTON);

        // await this.scrollToProduct(scrollContainer, checkoutButton);

        for (let i = 0; i < 5; i++) {
            if (await checkoutButton.isDisplayed()) {
                await checkoutButton.click();
                break;
            }
            await Utils.swipeDown();
            await driver.pause(500);
        }
        // await checkoutButton.click();
    }

    // Screen Behavior
    async isCartPageLoaded() {
        const cartHeading = await $(this.LOCATORS.CART_HEADING);

        await cartHeading.waitForDisplayed({
            timeout: 20000
        });

        return await cartHeading.isDisplayed();
    }

    async containsProduct(productName) {
        const product = await this.getCartItemContainer(productName);
        return await product.isExisting();
    }

    async isProductRemoved(productName) {
        const product = await this.getCartItemContainer(productName);
        return !(await product.isExisting());
    }
}

module.exports = new CartScreen();