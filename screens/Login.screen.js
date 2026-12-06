const BaseScreen = require('./Base.screen');

class LoginScreen extends BaseScreen {

    // Screen Locators
    get usernameInput() {
        return $('~test-Username');
    }

    get passwordInput() {
        return $('~test-Password');
    }

    get loginButton() {
        return $('//android.widget.TextView[@text="LOGIN"]');
    }

    get errorMessage() {
    return $('//android.view.ViewGroup[@content-desc="test-Error message"]/android.widget.TextView');
    }

    // Screen Actions
    async enterUsername(username) {
        await this.usernameInput.waitForDisplayed();
        await this.usernameInput.setValue(username);
    }

    async enterPassword(password) {
        await this.passwordInput.waitForDisplayed();
        await this.passwordInput.setValue(password);
    }

    async clickLogin() {
        await this.loginButton.waitForDisplayed();
        await this.loginButton.click();
    }

    async isLoginButtonDisplayed() {
        await this.loginButton.waitForDisplayed();
        return await this.loginButton.isDisplayed();
    }

    async getErrorMessage() {
        await this.errorMessage.waitForDisplayed();
        return await this.errorMessage.getText();
    }

    // Screen Behavior
    async authentication(username, password) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }
}

module.exports = new LoginScreen();