# Playwright Automation Testing Project

## Project Overview

This project is a hands-on UI test automation project built using **Playwright with JavaScript**.

The project uses the SauceDemo demo application to practice automating common e-commerce workflows, including login, product selection, shopping cart operations, and checkout.

It also demonstrates important Playwright concepts such as Page Object Model, reusable test data, data-driven testing, assertions, hooks, and handling web elements.

## Technologies Used

- Playwright
- JavaScript
- Node.js
- Git and GitHub
- Visual Studio Code / GitHub Codespaces

## Project Structure

```text
playwright-automation-project/
│
├── data/
│   └── testData.js
│
├── pages/
│   ├── LoginPage.js
│   └── InventoryPage.js
│
├── tests/
│   └── example.spec.js
│
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js
└── README.md
```

## Test Scenarios and Concepts

### 1. Login Testing
- Verify successful login with valid credentials.
- Verify login behavior with invalid credentials.
- Validate successful navigation to the inventory page.

### 2. Shopping Cart and Checkout
- Add products to the shopping cart.
- Verify products in the cart.
- Remove products and verify cart contents.
- Complete the checkout process.
- Verify order confirmation.

### 3. Page Object Model (POM)
- Created reusable page classes for Login and Inventory pages.
- Separated page locators and actions from test logic.
- Improved test organization and maintainability.

### 4. Test Data and Data-Driven Testing
- Stored test data separately in `data/testData.js`.
- Used multiple sets of login credentials.
- Executed tests using a data-driven approach.

### 5. Playwright Hooks
- `beforeAll()`
- `beforeEach()`
- `afterEach()`
- `afterAll()`

### 6. Assertions and Element Handling
- Visibility and text assertions.
- URL validation.
- Element count verification.
- Handling multiple matching elements using `first()`, `last()`, and `nth()`.

### 7. Dropdowns and Sorting
- Selected product sorting options.
- Verified ascending and descending price order.
- Retrieved and validated product prices.

### 8. Tables and Lists
- Located table rows and cells.
- Retrieved specific row and column values.
- Located records using text filters.
- Counted and validated list items.

## Installation and Setup

Clone the repository:

```bash
git clone https://github.com/punitapatel/playwright-automation-project.git
```

Navigate to the project directory:

```bash
cd playwright-automation-project
```

Install dependencies:

```bash
npm install
```

Install the Chromium browser:

```bash
npx playwright install chromium
```

## Running Tests

Run all tests using Chromium:

```bash
npx playwright test --project=chromium
```

Run a specific test:

```bash
npx playwright test -g "login using Page Object Model" --project=chromium
```

Run the HTML test report:

```bash
npx playwright show-report
```

## Learning Objectives

The goal of this project is to develop practical test automation skills, improve JavaScript knowledge, and build a strong foundation in Playwright automation.

This is an ongoing learning project, and additional test scenarios and automation concepts will be added as I continue learning.

---

**Author:** Quality Assurance Engineer  
**GitHub:** https://github.com/punitapatel
  
