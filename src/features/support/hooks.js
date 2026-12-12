const { After } = require('@cucumber/cucumber');

const menuScreen = require('../../screens/Menu.screen');

After({ tags: 'not @Login' }, async function () {
    await menuScreen.clickMenuButton();
    await menuScreen.clickLogout();
});