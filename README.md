 <a id="top"></a>
# 📱 Project 16 – Mobile App BDD Test Automation Framework

![JavaScript](https://img.shields.io/badge/JavaScript-ES2022+-yellow?logo=javascript)
![WebdriverIO](https://img.shields.io/badge/WebdriverIO-10.2.0-EA5906?logo=webdriverio&logoColor=white)
![Appium](https://img.shields.io/badge/Appium-Mobile%20Automation-662D91?logo=appium&logoColor=white)
![Cucumber](https://img.shields.io/badge/Cucumber-BDD-23D96C?logo=cucumber&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?logo=nodedotjs&logoColor=white)
![Android](https://img.shields.io/badge/Platform-Android-3DDC84?logo=android&logoColor=white)
![BDD](https://img.shields.io/badge/Testing-BDD-purple)

> **Note:** This project is part of my personal QA Automation portfolio.

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Framework Features](#framework-features)
- [Prerequisites](#prerequisites)
<!--- [Framework Architecture](#framework-architecture)-->
- [Test Execution](#test-execution)
- [Reports and Execution Output](#reports-and-execution-output)
- [Conclusion](#conclusion)

---

## 📖 Overview

This project is a **BDD-based Mobile Application Test Automation Framework** developed using **JavaScript**, **WebdriverIO**, **Appium**, **Cucumber** and **Node.js.**

The framework automates mobile application workflows on Android devices, covering the following modules:

- Authentication
- Product Catalog
- Shopping Cart
- Checkout
- Purchase Workflows

**Application Under Test:** [Sauce Labs My Demo App (React Native)](https://github.com/saucelabs/my-demo-app-rn/releases/tag/v1.3.0)

A short <a href="https://dorusqa.github.io/assets/mobile-ui.mp4">▶️demo</a> of the project.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| JavaScript (ES2022+) | Programming language |
| Node.js | JavaScript runtime environment |
| WebdriverIO | Mobile automation framework and WebDriver client |
| Cucumber | BDD implementation using Gherkin scenarios and Step Definitions |
| npm | Dependency management and script execution |
| Multiple Cucumber HTML Reporter | HTML test execution reports |
| GitHub Actions | Continuous Integration (CI) |

---

## ✨ Framework Features

- **Behavior-Driven Development (BDD):** Human-readable test scenarios written in Gherkin using `Given`, `When`, and `Then`.
- **Screen Object Model:** Separation of screen-specific locators and interactions from test scenarios and Step Definitions.
- **Test Reporting:** Timestamped HTML reports generated after test execution.
- **Console Output:** Structured test execution output directly in the terminal.
- Test execution control through **npm** scripts and **CLI parameters.**
- **GitHub Actions CI:** Workflow-based test execution with configurable test suite selection.
- **Local Device Execution:** Support for running automated tests on a locally configured Android emulator.
- **BrowserStack Execution:** Remote test execution on cloud-based Android devices.

---

<!--
## 🏗️ Framework Architecture

The framework is organized into dedicated components, each with a clear responsibility to improve maintainability, reusability, and separation of concerns.

| Component | Purpose |
|-----------|---------|
| Config | Contains shared, local, and BrowserStack WebdriverIO configurations |
| Features | Defines application behavior and test scenarios using Gherkin syntax |
| Step Definitions | Implements reusable Cucumber steps and test assertions |
| Support | Contains shared Cucumber hooks and test lifecycle configuration |
| Screens | Encapsulates screen-specific locators and mobile interactions using the Screen Object Model |
| Utils | Provides reusable helper methods and common functionality |
| App | Stores the Android application package used for local execution |
| Reports | Stores generated Cucumber JSON and HTML test reports |

---

-->

## ⚙️ Prerequisites

Before running the automation tests, ensure the following software and tools are installed and configured.

### Required Tools

| Tool | Requirement |
|---|---|
| Node.js | LTS version |
| npm | Included with Node.js |
| Java JDK | Required for Android tooling |
| Android Studio | Android SDK and Emulator |
| Android SDK Platform-Tools | ADB (Android Debug Bridge) |
| Appium Server | Version 3.x |
| Appium UiAutomator2 Driver | Android automation driver |

### Local Android Execution

For local test execution, the following components must also be configured:

- Android SDK environment variables (`ANDROID_HOME`).
- Java environment variable (`JAVA_HOME`).
- An Android Emulator or a connected Android device with USB Debugging enabled.
- Appium Server and the UiAutomator2 driver properly installed.

### BrowserStack Cloud Execution

For remote execution, a BrowserStack account and the following credentials are required:

- BrowserStack Username
- BrowserStack Access Key
- BrowserStack App ID (uploaded Android application)

### Environment Configuration

Create a `.env` file in the project root directory and configure the following variables:

```env
BROWSERSTACK_USERNAME=your_username
BROWSERSTACK_ACCESS_KEY=your_access_key
BROWSERSTACK_APP_ID=bs://your_app_id
```

**Note:** Replace the placeholder values with your own BrowserStack credentials and uploaded application ID.

---

## Test Execution

### 📱 Local Execution – Android Emulator

Make sure the **Android Emulator** and **Appium Server** are running before executing the tests.

```bash
# Run all tests
npm run test:android:local

# Run Smoke Tests
npm run test:android:local -- --cucumberOpts.tags "@Smoke"

# Run Shopping Cart Tests
npm run test:android:local -- --cucumberOpts.tags "@Cart"

# Run a specific test case
npm run test:android:local -- --cucumberOpts.tags "@TC_LOGIN_001"
```

### ☁️ Remote Execution – BrowserStack 

Run tests on a real Android device hosted by BrowserStack.

```bash
# Run all tests
npm run test:android:browserstack

# Run Smoke Tests
npm run test:android:browserstack -- --cucumberOpts.tags "@Smoke"

# Run Authentication Tests
npm run test:android:browserstack -- --cucumberOpts.tags "@Authentication"

# Run Product Catalog Tests
npm run test:android:browserstack -- --cucumberOpts.tags "@Inventory"

# Run test suite with a specific tag and custom build name
npm run test:android:browserstack -- --cucumberOpts.tags "@Smoke" --bsBuildName="TE-04: Smoke Tests"

```

---

## Reports and Execution Output

### Reports

Test execution reports are generated using the **Multiple Cucumber HTML Reporter** and saved in the `reports/` directory.

<details>
<summary>📊 <strong>Report Preview</strong></summary>

<br>

![Cucumber Report](docs/report-preview.png)

</details>

### Execution Output

WebdriverIO and Cucumber provide detailed execution output directly in the terminal.
Console output is separate from the generated HTML reports.

<details>
<summary>📝 <strong>Console Output</strong></summary>

<br>

![Console Output](docs/logs-preview.jpg)

</details>

---

## Conclusion

The main focus of this project was to demonstrate a practical understanding of **Mobile Test Automation** using **WebdriverIO**, **Appium** and **Cucumber**, within a structured automation framework, covering local and cloud-based test execution, automated reporting, and CI integration.

**Author:** [DoruSQA](https://github.com/DoruSQA) | [LinkedIn](https://www.linkedin.com/in/sava-doru/)

<p align="right"><a href="#top">Back to Top</a></p>