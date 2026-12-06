const { spawn, execFile } = require('node:child_process');
const { promisify } = require('node:util');
const path = require('node:path');

const execFileAsync = promisify(execFile);

const ANDROID_SDK = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT;

if (!ANDROID_SDK) {
    throw new Error('ANDROID_HOME or ANDROID_SDK_ROOT is not configured.');
}

const ADB = path.join(ANDROID_SDK, 'platform-tools', 'adb.exe');
const EMULATOR = path.join(ANDROID_SDK, 'emulator', 'emulator.exe');

const AVD_NAME = 'Pixel_Android_15';
const AVD_HOME = process.env.ANDROID_AVD_HOME || 'D:\\AndroidAVD';
const DEVICE_ID = 'emulator-5554';

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

function run(command, args, options = {}) {
    return new Promise((resolve, reject) => {
        const child = spawn(command, args, {
            stdio: 'inherit',
            ...options
        });

        child.on('error', reject);

        child.on('close', code => {
            if (code === 0) {
                resolve();
            } else {
                reject(new Error(`${command} exited with code ${code}`));
            }
        });
    });
}

async function isEmulatorRunning() {
    try {
        const { stdout } = await execFileAsync(
            ADB,
            ['-s', DEVICE_ID, 'get-state'],
            { timeout: 5000 }
        );

        return stdout.trim() === 'device';
    } catch {
        return false;
    }
}

async function waitForEmulatorBoot() {
    console.log('\nWaiting for Android emulator to boot...');

    await execFileAsync(ADB, ['-s', DEVICE_ID, 'wait-for-device'], {
        timeout: 180000
    });

    for (let attempt = 0; attempt < 90; attempt++) {
        try {
            const { stdout } = await execFileAsync(
                ADB,
                ['-s', DEVICE_ID, 'shell', 'getprop', 'sys.boot_completed'],
                { timeout: 5000 }
            );

            if (stdout.trim() === '1') {
                console.log('Android emulator is ready!\n');
                return;
            }
        } catch {
            // Emulator is still starting.
        }

        await delay(2000);
    }

    throw new Error('Android emulator boot timed out.');
}

async function main() {
    let emulatorStartedByScript = false;

    try {
        await execFileAsync(ADB, ['start-server']);

        if (await isEmulatorRunning()) {
            console.log('Android emulator is already running.');
        } else {
            console.log(`Starting Android emulator: ${AVD_NAME}`);

            const emulatorProcess = spawn(
                EMULATOR,
                ['-avd', AVD_NAME],
                {
                    detached: false,
                    stdio: 'ignore',
                    windowsHide: true,
                    env: {
                        ...process.env,
                        ANDROID_AVD_HOME: AVD_HOME
                    }
                }
            );

            emulatorProcess.on('error', error => {
                console.error('Failed to start emulator:', error);
            });

            emulatorStartedByScript = true;
        }

        await waitForEmulatorBoot();

        console.log('Starting WebdriverIO tests...\n');

        const wdioCli = path.resolve(
            __dirname,
            '../node_modules/@wdio/cli/bin/wdio.js'
        );

        const wdioArgs = [
    wdioCli,
    'run',
    './config/wdio.local.conf.js'
    ];

if (process.env.CUCUMBER_TAGS) {
    wdioArgs.push('--cucumberOpts.tags', process.env.CUCUMBER_TAGS);
}

await run(process.execPath, wdioArgs);

    } finally {
        if (emulatorStartedByScript) {
            console.log('\nShutting down Android emulator...');

            try {
                await execFileAsync(
                    ADB,
                    ['-s', DEVICE_ID, 'emu', 'kill'],
                    { timeout: 15000 }
                );

                console.log('Android emulator stopped.');
            } catch (error) {
                console.error('Could not shut down emulator:', error.message);
            }
        }
    }
}

main().catch(error => {
    console.error('\nLocal test execution failed:', error.message);
    process.exitCode = 1;
});