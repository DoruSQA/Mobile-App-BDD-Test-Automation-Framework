
class BaseScreen {

    // Screen Locators
    get pageHeading() {
        return $('//android.widget.TextView[@text="PRODUCTS"]');
    }

    get shoppingCartButton() {
        return $('~test-Cart');
    }

    get menuButton() {
        return $('~test-Menu');
    }

    // Screen Actions
    async getPageHeading() {
        await this.pageHeading.waitForDisplayed();
        return await this.pageHeading.getText();
    }

    async isMenuButtonDisplayed() {
        await this.menuButton.waitForDisplayed();
        return await this.menuButton.isDisplayed();
    }

    async isShoppingCartButtonDisplayed() {
        await this.shoppingCartButton.waitForDisplayed();
        return await this.shoppingCartButton.isDisplayed();
    }

    async clickMenuButton() {
        await this.menuButton.waitForDisplayed();
        await this.menuButton.click();
    }
}

module.exports = BaseScreen;
