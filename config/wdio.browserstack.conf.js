const path = require('node:path');

exports.config = {
    runner: 'local',

    specs: [
        path.resolve(__dirname, '../features/**/*.feature')
    ],

    exclude: [],

    maxInstances: 1,

    user: process.env.BROWSERSTACK_USERNAME,
    key: process.env.BROWSERSTACK_ACCESS_KEY,

    hostname: 'hub-cloud.browserstack.com',
    port: 443,
    protocol: 'https',

    capabilities: [{
        platformName: 'Android',
        'appium:automationName': 'UiAutomator2',
        'appium:deviceName': 'Google Pixel 8',
        'appium:platformVersion': '14.0',
        'appium:app': process.env.BROWSERSTACK_APP_ID,

        'bstack:options': {
            projectName: 'DoruSQA - Mobile Automation',
            buildName: 'SauceLabs Mobile BDD',
            sessionName: 'Android Mobile Tests',
            debug: true,
            networkLogs: true
        }
    }],

    logLevel: 'info',

    bail: 0,

    waitforTimeout: 10000,

    connectionRetryTimeout: 120000,

    connectionRetryCount: 3,

    framework: 'cucumber',

    reporters: [
        'spec'
    ],

    cucumberOpts: {
        require: [
            path.resolve(__dirname, '../features/step-definitions/**/*.js'),
            path.resolve(__dirname, '../test/support/**/*.js')
        ],

        backtrace: false,
        requireModule: [],
        dryRun: false,
        failFast: false,
        failAmbiguousDefinitions: true,
        name: [],
        snippets: true,
        source: true,
        strict: true,
        tags: '',
        timeout: 60000,
        ignoreUndefinedDefinitions: false
    }
};