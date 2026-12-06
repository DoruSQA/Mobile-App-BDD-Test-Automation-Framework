
const BaseScreen = require('./Base.screen');

class InventoryScreen extends BaseScreen {

    // Screen Locators
    get inventoryContainer() {
        return $('//android.widget.TextView[@text="PRODUCTS"]');
    }

    // Screen Actions
    async isInventoryDisplayed() {
        await this.inventoryContainer.waitForDisplayed();
        return await this.inventoryContainer.isDisplayed();
    }
}

module.exports = new InventoryScreen();
