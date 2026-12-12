
const BaseScreen = require('./Base.screen');

class MenuScreen extends BaseScreen {

    // Screen Locators
    LOCATORS = {
        LOGOUT_BTN: '~test-LOGOUT'
    };

    // Screen Actions
    async clickLogout() {
        const logoutButton = await $(this.LOCATORS.LOGOUT_BTN);

        await logoutButton.waitForDisplayed();
        await logoutButton.click();
    }
}

module.exports = new MenuScreen();
