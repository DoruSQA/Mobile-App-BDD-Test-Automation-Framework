const BaseScreen = require('./Base.screen');

class LoginScreen extends BaseScreen {

    // Screen Locators
    LOCATORS = {
        USERNAME_INPUT: '~test-Username',
        PASSWORD_INPUT: '~test-Password',
        LOGIN_BTN: '//android.widget.TextView[@text="LOGIN"]',
        ERROR_MSG: '//android.view.ViewGroup[@content-desc="test-Error message"]/android.widget.TextView'
    };

    // Screen Actions
    async enterUsername(username) {
        const usernameInput = await $(this.LOCATORS.USERNAME_INPUT);

        await usernameInput.waitForDisplayed();
        await usernameInput.setValue(username);
    }

    async enterPassword(password) {
        const passwordInput = await $(this.LOCATORS.PASSWORD_INPUT);

        await passwordInput.waitForDisplayed();
        await passwordInput.setValue(password);
    }

    async clickLogin() {
        const loginButton = await $(this.LOCATORS.LOGIN_BTN);

        await loginButton.waitForDisplayed();
        await loginButton.click();
    }

    async isLoginButtonDisplayed() {
        const loginButton = await $(this.LOCATORS.LOGIN_BTN);

        await loginButton.waitForDisplayed();
        return await loginButton.isDisplayed();
    }

    async getErrorMessage() {
        const errorMessage = await $(this.LOCATORS.ERROR_MSG);

        await errorMessage.waitForDisplayed();
        return await errorMessage.getText();
    }

    // Screen Behavior
    async authentication(username, password) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }
}

module.exports = new LoginScreen();
