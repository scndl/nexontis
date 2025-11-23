📘 Test Automation Framework – Playwright + Cucumber (BDD) + TypeScript + Allure

This project contains a full end-to-end automation framework for:

✅ Web UI tests (SauceDemo)
✅ API tests (Reqres API with API Key)
✅ BDD scenarios (Cucumber + Gherkin)
✅ Page Object Model (POM)
✅ Allure reporting (steps, attachments, screenshots)
✅ Playwright Request API for fast backend tests

Framework is designed to be clean, maintainable, scalable, interview-ready, and built using industry standards.

🚀 Tech Stack
Component	Technology
UI Automation	Playwright
API Automation	Playwright APIRequestContext
Test Runner	Cucumber.js (BDD)
Language	TypeScript
Design Pattern	Page Object Model (POM)
Test Reports	Allure Reports v2
Dependencies	ts-node, cucumber-js, allure-cucumberjs
📂 Project Structure
.
└── tests/
    ├── web/
    │   ├── saucedemo.feature
    │   ├── saucedemo.steps.ts
    │   └── pages/
    │       ├── LoginPage.ts
    │       ├── InventoryPage.ts
    │       ├── ProductDetailsPage.ts
    │       ├── CartPage.ts
    │       └── CheckoutPages.ts
    ├── api/
    │   ├── reqres.feature
    │   ├── reqres.steps.ts
    │   └── reqresClient.ts
    └── support/
        ├── hooks.ts
        ├── world.ts
        └── types.ts


Additional config:

cucumber.js
playwright.config.ts
package.json
tsconfig.json
README.md

🧪 Test Scenarios Implemented
🌐 UI Tests – SauceDemo
Scenario 1 – Purchase flow

Login as standard_user

Add all products to cart

Remove one item

Continue checkout

Validate total items

Complete purchase

Verify success message

Scenario 2 – Add item from product page

Login as problem_user

Open product details

Add item to cart

Validate it appears in cart

Scenario 3 – Sorting

Login as standard user

Sort products by name

Verify correct ordering

Scenario 4 – Locked out user

Login as locked_out_user

Validate login fails with correct error

🧪 API Tests – Reqres API

All requests include x-api-key: reqres-free-v1.

Scenario 1: Get list of users

✔ Validate status
✔ Extract users with odd IDs
✔ Print to console & report

Scenario 2: Create new user

✔ Validate status 201
✔ Validate creation date = today

Scenario 3: Update user

✔ Validate response matches request body

Scenario 4: Delayed response

✔ Test with delay=0 and delay=3
✔ SLA check for delay=0 (<1000ms)
✔ Validate ~3s delay for delay=3

Scenario 5: Login without password

✔ Validate login fails
✔ Validate error field

📥 Installation
npm install
npx playwright install

▶️ Running Tests
Run all tests
npm test

Only UI tests
npm run test:ui

Only API tests
npm run test:api

📊 Allure Report

After tests:

npm run allure:generate
npm run allure:open


Report shows:

Scenarios

Steps

Attachments

Screenshots (if enabled)

API responses (if attached)

🏗 Framework Architecture
✔ Page Object Model (POM)

Each page encapsulates:

Locators

Actions

Assertions

Pages used:

LoginPage

InventoryPage

ProductDetailsPage

CartPage

CheckoutPages

✔ Cucumber World

world.ts injects:

page

apiContext

last response

runtime variables

✔ Hooks

hooks.ts handles:

Before: launch browser & API context

After: close context

Optional: screenshot on failure

✔ API Client Wrapper

ReqresClient.ts provides:

listUsers()

createUser()

updateUser()

login()

All requests automatically add:

{x-api-key: 'reqres-free-v1'}

⚙️ Useful npm Scripts
"scripts": {
  "test": "cucumber-js",
  "test:ui": "cucumber-js --tags '@ui'",
  "test:api": "cucumber-js --tags '@api'",
  "allure:generate": "allure generate allure-results --clean -o allure-report",
  "allure:open": "allure open allure-report"
}

🧩 Design Decisions
Why Playwright?

Fast, reliable, auto-waiting

Built-in API client

Perfect for hybrid UI+API automation

Why Cucumber (BDD)?

Readable business scenarios

Demostrates QA engineering skillset

Common in enterprise projects

Why POM?

Clean separation of concerns

Scalable

Extensible

Why Allure?

Rich reports

Attachments

Screenshots

Step logs

🔍 Known Behavior of SauceDemo Users
User	Behavior
standard_user	Normal flow
problem_user	UI glitches, wrong locators, broken buttons
locked_out_user	Login error message

Framework handles these variations.