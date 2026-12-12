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
- [Framework Architecture](#framework-architecture)
- [Test Execution](#test-execution)
- [Reports and Execution Output](#reports-and-execution-output)
- [Conclusion](#conclusion)

---

## 📖 Overview

This project is a **BDD-based Mobile Application Test Automation Framework** developed using JavaScript, WebdriverIO, Appium, Cucumber, and Node.js.

The framework automates mobile application workflows on Android devices, covering the following modules:

- Authentication
- Product Catalog
- Shopping Cart
- Checkout
- Purchase Workflows

Both **positive and negative testing scenarios** are covered, including functional validations, input constraints, sorting, product selection, cart operations, and end-to-end user journeys.

**Application Under Test:** Sauce Labs Mobile Sample App

**Execution Environments:**
- Local Android Emulator
- BrowserStack Real Device Cloud

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| JavaScript (ES2022+) | Programming language |
| Node.js | JavaScript runtime environment |
| WebdriverIO | Mobile automation framework and WebDriver client |
| Appium | Mobile automation server |
| UiAutomator2 | Android automation driver |
| Cucumber | BDD implementation using Gherkin scenarios and Step Definitions |
| npm | Dependency management and script execution |
| Multiple Cucumber HTML Reporter | HTML test execution reports |
| GitHub Actions | Continuous Integration (CI) |
| BrowserStack | Cloud-based mobile device testing |
| BrowserStack Test Observability | Test execution monitoring and visibility |

---

## ✨ Framework Features

- **Behavior-Driven Development (BDD):** Human-readable test scenarios written in Gherkin using `Given`, `When`, and `Then`.
- **Screen Object Model:** Separation of screen-specific locators and interactions from test scenarios and Step Definitions.
- **Reusable Step Definitions:** Shared step implementations across multiple feature files to reduce code duplication.
- **Android UI Automation:** Automated interaction with native mobile application elements using Appium and UiAutomator2.
- **Local Device Execution:** Support for running automated tests on a locally configured Android emulator.
- **BrowserStack Execution:** Remote test execution on cloud-based Android devices.
- **Tag-Based Execution:** Selective test execution using Cucumber tags such as `@Smoke`, `@Regression`, and module-specific tags.
- **Reusable Utilities:** Shared helper methods for common mobile interactions and test operations.
- **Test Reporting:** Timestamped HTML reports generated after test execution.
- **Execution Metadata:** Reports include device and platform information.
- **Console Output:** Structured test execution output directly in the terminal.
- **GitHub Actions CI:** Workflow-based test execution with configurable test suite selection.
- **BrowserStack Test Observability:** Centralized visibility into cloud test execution results.

---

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

## Test Execution

### Run Tests Locally

```bash
# Run all tests on the local Android emulator
npm run test:android:local
```

### Run Tests on BrowserStack

```bash
# Run all tests on BrowserStack
npm run test:android:browserstack
```

### Run Specific Test Suites

Cucumber tags can be used to execute selected scenarios or modules.

```bash
# Run Smoke Tests
npm run test:android:browserstack -- --cucumberOpts.tags "@Smoke"

# Run Regression Tests
npm run test:android:browserstack -- --cucumberOpts.tags "@Regression"

# Run Authentication Tests
npm run test:android:browserstack -- --cucumberOpts.tags "@Authentication"

# Run Shopping Cart Tests
npm run test:android:browserstack -- --cucumberOpts.tags "@Cart"

# Run Product Catalog Tests
npm run test:android:browserstack -- --cucumberOpts.tags "@Inventory"
```

### Custom BrowserStack Build Name

BrowserStack build names can be customized through a command-line argument.

```bash
npm run test:android:browserstack -- --cucumberOpts.tags "@Smoke" --bsBuildName="TE-01: Smoke Tests"
```

---

## Reports and Execution Output

### Reports

Test execution reports are generated using the **Multiple Cucumber HTML Reporter** and saved in the `reports/` directory.

The framework generates:

- **Cucumber JSON Reports:** Raw test execution results used to generate HTML reports.
- **HTML Reports:** Detailed execution reports containing feature and scenario results, individual step statuses, execution duration, and failure information.

Reports are generated in timestamped folders to preserve previous test execution results.

**Report locations:**

```text
reports/
├── cucumber-json/
└── cucumber-html/
    └── <timestamp>_Mobile-App-BDD-Report/
        └── index.html
```

### Execution Output

WebdriverIO and Cucumber provide detailed execution output directly in the terminal.

This output includes feature and scenario names, executed Gherkin steps, execution status, and failure information, helping identify and investigate unsuccessful test scenarios.

Console output is separate from the generated HTML reports.

---

## Conclusion

The main focus of this project was to demonstrate a practical understanding of **Mobile Test Automation** and **Behavior-Driven Development (BDD)** concepts through Gherkin scenarios within a structured and configurable automation framework.

The project also demonstrates mobile test execution across local Android emulators and cloud-based devices using BrowserStack, together with automated reporting and CI integration.

**Author:** [DoruSQA](https://github.com/DoruSQA) | [LinkedIn](https://www.linkedin.com/in/sava-doru/)

<p align="right"><a href="#top">Back to Top</a></p>