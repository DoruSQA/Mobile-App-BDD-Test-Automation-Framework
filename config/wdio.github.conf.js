
const path = require('node:path');
const fs = require('node:fs/promises');

const jsonReportDir = path.resolve(__dirname, '../reports/cucumber-json');
const htmlReportDir = path.resolve(__dirname, '../reports/cucumber-html');

exports.config = {
    runner: 'local',

    port: 4723,

    specs: [
        path.resolve(__dirname, '../features/**/*.feature')
    ],

    exclude: [],

    maxInstances: 1,

    capabilities: [{
        platformName: 'Android',
        'appium:app': path.resolve(
            __dirname,
            '../apps/Android.SauceLabs.Mobile.Sample.app.2.3.0.apk'
        ),
        'appium:automationName': 'UiAutomator2',
        'appium:deviceName': 'Android Emulator',
        'appium:udid': 'emulator-5554',
        'appium:platformVersion': '15',
        'appium:appPackage': 'com.swaglabsmobileapp',
        'appium:appActivity': 'com.swaglabsmobileapp.MainActivity',
        'appium:noReset': false
    }],

    logLevel: 'info',

    bail: 0,

    waitforTimeout: 10000,

    connectionRetryTimeout: 120000,

    connectionRetryCount: 3,

    services: [
        ['appium', {
            command: 'appium'
        }]
    ],

    framework: 'cucumber',

    reporters: [
        'spec',
        [
            'cucumberjs-json',
            {
                jsonFolder: jsonReportDir,
                language: 'en'
            }
        ]
    ],

    // Clean previous reports before execution
    onPrepare: async () => {
        await fs.rm(jsonReportDir, {
            recursive: true,
            force: true
        });

        await fs.rm(htmlReportDir, {
            recursive: true,
            force: true
        });

        await fs.mkdir(jsonReportDir, {
            recursive: true
        });
    },

    // Generate HTML report after execution
    onComplete: async () => {
        const { generate } = await import('multiple-cucumber-html-reporter');

        await generate({
            jsonDir: jsonReportDir,
            reportPath: htmlReportDir,
            reportName: 'Mobile App BDD Test Report',
            pageTitle: 'Mobile App BDD Automation Results',
            displayDuration: true
        });
    },

    cucumberOpts: {
        require: [
            path.resolve(__dirname, '../features/step-definitions/**/*.js')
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
