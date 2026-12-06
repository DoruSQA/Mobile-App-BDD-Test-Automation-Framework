
const path = require('node:path');
const fs = require('node:fs/promises');

require('dotenv').config({
    path: path.resolve(__dirname, '../.env')
});

// BrowserStack credentials validation
const requiredEnvVariables = [
    'BROWSERSTACK_USERNAME',
    'BROWSERSTACK_ACCESS_KEY',
    'BROWSERSTACK_APP_ID'
];

const missingVariables = requiredEnvVariables.filter(
    variable => !process.env[variable]
);

if (missingVariables.length > 0) {
    throw new Error(
        `Missing environment variables: ${missingVariables.join(', ')}`
    );
}

// Report directories
const jsonReportDir = path.resolve(
    __dirname,
    '../reports/cucumber-json'
);

const htmlReportDir = path.resolve(
    __dirname,
    '../reports/cucumber-html'
);

exports.config = {

    // WebDriver Configuration
    runner: 'local',


services: [
    ['browserstack', {
        testObservability: true,
        testObservabilityOptions: {
            projectName: 'DoruSQA - Mobile Automation',
            buildName: 'SauceLabs Mobile BDD',
            buildTag: 'Mobile App BDD'
        }
    }]
],


    specs: [
        path.resolve(__dirname, '../features/**/*.feature')
    ],

    exclude: [],

    maxInstances: 1,

    // BrowserStack Authentication
    user: process.env.BROWSERSTACK_USERNAME,
    key: process.env.BROWSERSTACK_ACCESS_KEY,

    hostname: 'hub-cloud.browserstack.com',
    port: 443,
    protocol: 'https',

    // Android Device Capabilities
    capabilities: [{
        platformName: 'Android',

        'appium:automationName': 'UiAutomator2',
        'appium:app': process.env.BROWSERSTACK_APP_ID,

        'bstack:options': {
            deviceName: 'Google Pixel 8',
            platformVersion: '14.0',

            projectName: 'DoruSQA - Mobile Automation',
            buildName: 'SauceLabs Mobile BDD',
            sessionName: 'Android Mobile Tests',

            debug: true,
            networkLogs: true
        }
    }],

    // Execution Settings
    logLevel: 'info',

    bail: 0,

    waitforTimeout: 10000,

    connectionRetryTimeout: 120000,

    connectionRetryCount: 3,

    // Test Framework
    framework: 'cucumber',

    // Reporters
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

    // Report Management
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

    onComplete: async () => {
        const { generate } = await import(
            'multiple-cucumber-html-reporter'
        );

        await generate({
            jsonDir: jsonReportDir,
            reportPath: htmlReportDir,
            reportName: 'Mobile App BDD Test Report',
            pageTitle: 'Mobile App BDD Automation Results',
            displayDuration: true
        });
    },

    // Cucumber Configuration
    cucumberOpts: {
        require: [
            path.resolve(
                __dirname,
                '../features/step-definitions/**/*.js'
            ),
            path.resolve(
                __dirname,
                '../test/support/**/*.js'
            )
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
