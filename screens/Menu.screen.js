
const BaseScreen = require('./Base.screen');

class MenuScreen extends BaseScreen {

    // Screen Locators
    get logoutButton() {
        return $('~test-LOGOUT');
    }

    // Screen Actions
    async clickLogout() {
        await this.logoutButton.waitForDisplayed();
        await this.logoutButton.click();
    }
}

module.exports = new MenuScreen();
