
const path = require('node:path');
const fs = require('node:fs/promises');

// Report Directories
const jsonReportDir = path.resolve(
    __dirname,
    '../../reports/cucumber-json'
);

const htmlReportDir = path.resolve(
    __dirname,
    '../../reports/cucumber-html'
);

module.exports = ({ deviceName, platformName, platformVersion }) => ({

    // WebDriver Configuration
    runner: 'local',

    specs: [
        path.resolve(__dirname, '../features/**/*.feature')
    ],

    exclude: [],

    maxInstances: 1,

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

        await fs.mkdir(jsonReportDir, {
            recursive: true
        });

        await fs.mkdir(htmlReportDir, {
            recursive: true
        });
    },

    onComplete: async () => {
        const { generate } = await import(
            'multiple-cucumber-html-reporter'
        );

        const timestamp = new Date()
            .toISOString()
            .replace(/T/, '_')
            .replace(/:/g, '-')
            .replace(/\..+/, '');

        await generate({
            jsonDir: jsonReportDir,
            reportPath: path.join(
                htmlReportDir,
                `${timestamp}_Mobile-App-BDD-Report`
            ),
            reportName: 'Mobile App BDD Test Report',
            pageTitle: 'Mobile App BDD Automation Results',
            displayDuration: true,

            metadata: {
                device: deviceName,
                platform: {
                    name: platformName,
                    version: platformVersion
                }
            }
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
                '../features/support/**/*.js'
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
        timeout: 600000,
        ignoreUndefinedDefinitions: false
    }
});
