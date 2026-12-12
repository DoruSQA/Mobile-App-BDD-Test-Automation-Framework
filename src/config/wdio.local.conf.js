
const path = require('node:path');

// Shared Configuration
const sharedConfig = require('./wdio.shared.conf')({
    deviceName: 'Pixel_Android_15',
    platformName: 'Android',
    platformVersion: '15'
});

// Android Emulator Capabilities
const customCapabilities = {
    platformName: 'Android',

    'appium:app': path.resolve(
        __dirname,
        '../app/Android.SauceLabs.Mobile.Sample.app.2.3.0.apk'
    ),

    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': 'Pixel_Android_15',
    'appium:udid': 'emulator-5554',
    'appium:platformVersion': '15',
    'appium:appPackage': 'com.swaglabsmobileapp',
    'appium:appActivity': 'com.swaglabsmobileapp.MainActivity',
    'appium:disableWindowAnimation': true,
    'appium:noReset': false
};

exports.config = {

    // Shared Configuration
    ...sharedConfig,

    // Local Appium Configuration
    port: 4723,

    // Android Emulator Capabilities
    capabilities: [customCapabilities],

    // Appium Service
    services: [
        ['appium', {
            command: 'appium'
        }]
    ]
};
