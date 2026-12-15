# Playwright E2E Tests – Sauce Demo

![Playwright Tests](https://github.com/gouvea77/playwright-saucedemo/actions/workflows/playwright.yml/badge.svg)

End-to-end test automation for [saucedemo.com](https://www.saucedemo.com), a demo e-commerce store, built with **Playwright** and **TypeScript** using the **Page Object Model**.

## What is covered

| Area | Scenarios |
|---|---|
| **Login** | valid login, locked-out user, wrong password, empty username, empty password, protected page without login |
| **Product list** | sort A–Z, Z–A, price low→high, price high→low, every product has a name and a valid price |
| **Cart** | add and remove items, cart badge count, cart page content, cart kept after page reload |
| **Checkout** | full purchase flow, order math check (items + tax = total), required-field validation |

Tests run on **Chromium**, **Firefox** and a **mobile viewport (Pixel 7)**.

## Tech stack

- [Playwright Test](https://playwright.dev) + TypeScript
- Page Object Model (`pages/`)
- Centralized test data (`test-data/`)
- HTML report, screenshots, video and trace on failure
- GitHub Actions CI on every push and pull request

## Project structure

```
├── pages/                 # Page Objects (one class per page)
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── tests/                 # Test specs grouped by feature
│   ├── login.spec.ts
│   ├── inventory.spec.ts
│   ├── cart.spec.ts
│   └── checkout.spec.ts
├── test-data/users.ts     # Test users, customer data and product IDs
├── playwright.config.ts   # Browsers, base URL, reporters
└── .github/workflows/     # CI pipeline
```

## How to run

```bash
npm install
npx playwright install
npm test                 # run all tests
npm run test:headed      # watch the browser while tests run
npm run test:chromium    # Chromium only
npm run report           # open the HTML report
```

## Author

**Gabriel Gouvea** – QA Analyst (manual and automated testing with Playwright and Cypress)
