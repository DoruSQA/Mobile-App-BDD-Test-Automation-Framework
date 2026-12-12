class BaseScreen {

    // Screen Locators
    BASE_LOCATORS = {
        PAGE_HEADING: '//android.widget.TextView[@text="PRODUCTS"]',
        SHOPPING_CART_BUTTON: '~test-Cart',
        SHOPPING_CART_BADGE: '//android.view.ViewGroup[@content-desc="test-Cart"]//android.widget.TextView',
        MENU_BUTTON: '~test-Menu'
    };

    // Screen Actions
    async scrollToProduct(parentScrollContainer, mobileElement) {
        const startTime = Date.now();

        while (Date.now() - startTime < 9000) {

            if (await mobileElement.isDisplayed()) {
                return;
            }

            const canScrollMore = await driver.execute(
                'mobile: scrollGesture',
                {
                    elementId: parentScrollContainer.elementId,
                    direction: 'down',
                    percent: 0.7
                }
            );

            if (!canScrollMore) {
                break;
            }
        }

        throw new Error('Element not found in viewport');
    }

    async clickMenuButton() {
        const menuButton = await $(this.BASE_LOCATORS.MENU_BUTTON);

        await menuButton.waitForDisplayed();
        await menuButton.click();
    }

    // Screen Behavior
    async getPageHeading() {
        const heading = await $(this.BASE_LOCATORS.PAGE_HEADING);

        await heading.waitForDisplayed();

        return await heading.getText();
    }

    async getShoppingCartBadgeCount() {
        const shoppingCartBadge = await $(this.BASE_LOCATORS.SHOPPING_CART_BADGE);

        await shoppingCartBadge.waitForDisplayed({
            timeout: 10000
        });

        return await shoppingCartBadge.getText();
    }

    async isMenuButtonDisplayed() {
        const menuButton = await $(this.BASE_LOCATORS.MENU_BUTTON);

        await menuButton.waitForDisplayed();

        return await menuButton.isDisplayed();
    }

    async isShoppingCartButtonDisplayed() {
        const shoppingCartButton = await $(this.BASE_LOCATORS.SHOPPING_CART_BUTTON);

        await shoppingCartButton.waitForDisplayed();

        return await shoppingCartButton.isDisplayed();
    }
}

module.exports = BaseScreen;
