
const path = require('node:path');

require('dotenv').config({
    path: path.resolve(__dirname, '../../.env')
});

// BrowserStack Build Name Configuration
const buildNameArg = process.argv.find(arg => arg.startsWith('--bsBuildName='));
const buildName = buildNameArg
    ? buildNameArg.split('=').slice(1).join('=')
    : 'SauceLabs Mobile BDD';

// BrowserStack Credentials Validation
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

// Shared Configuration
const sharedConfig = require('./wdio.shared.conf')({
    deviceName: 'Samsung Galaxy S22 Ultra',
    platformName: 'Android',
    platformVersion: '12.0'
});

// BrowserStack Capabilities
const customCapabilities = {
    platformName: 'Android',

    'appium:automationName': 'UiAutomator2',
    'appium:app': process.env.BROWSERSTACK_APP_ID,

    'bstack:options': {
        deviceName: 'Samsung Galaxy S22 Ultra',
        platformVersion: '12.0',

        projectName: 'DoruSQA - Mobile Automation',
        buildName: buildName,
        sessionName: 'Android Mobile Tests',

        debug: true,
        networkLogs: true
    }
};

exports.config = {

    // Shared Configuration
    ...sharedConfig,

    // BrowserStack Authentication
    user: process.env.BROWSERSTACK_USERNAME,
    key: process.env.BROWSERSTACK_ACCESS_KEY,

    hostname: 'hub-cloud.browserstack.com',
    port: 443,
    protocol: 'https',

    // BrowserStack Capabilities
    capabilities: [customCapabilities],

    // BrowserStack Service
    services: [
        ['browserstack', {
            testObservability: true,
            testObservabilityOptions: {
                projectName: 'DoruSQA - Mobile Automation',
                buildName: buildName,
                buildTag: 'Mobile App BDD'
            }
        }]
    ]
};
