# QABrains Website Automation Testing with Playwright

## 📌 Project Overview

This project focuses on web application automation testing of the **QABrains Practice Website** using **Playwright with TypeScript**.

The project follows the **Page Object Model (POM)** design pattern to maintain reusable, organized, and maintainable automation test scripts.

It covers different functional testing scenarios, including Login, Registration, Forgot Password, Form Submission, and E-commerce functionality.

## 🌐 Application Under Test

- **Website:** https://practice.qabrains.com/
- **Testing Type:** Functional Testing & Web Automation Testing
- **Automation Framework:** Playwright
- **Programming Language:** TypeScript

## 🛠️ Tools & Technologies

- Playwright
- TypeScript
- Node.js
- Visual Studio Code
- Page Object Model (POM)
- Git & GitHub
- HTML Test Reporting
- GitHub Actions

## 📂 Project Structure

```text
PlaywriteTypeScript/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── src/
│   └── pages/
│       ├── EcommercePage.ts
│       ├── ForgotPasswordPage.ts
│       ├── FormSubmissionPage.ts
│       ├── LoginPage.ts
│       └── RegistrationPage.ts
│
├── tests/
│   ├── EcommerceTest.spec.ts
│   ├── ForgotPasswordTest.spec.ts
│   ├── FormSubmissionTest.spec.ts
│   ├── LoginTest.spec.ts
│   └── RegistrationTest.spec.ts
│
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── README.md
```

## 🧪 Test Scenarios

### 1. Login Testing
- Verify successful login.
- Verify login with invalid credentials.
- Validate login functionality.

### 2. Registration Testing
- Verify registration functionality.
- Validate registration form fields.

### 3. Forgot Password Testing
- Verify forgot password functionality.
- Validate password reset flow.

### 4. Form Submission Testing
- Verify successful form submission.
- Validate form submission functionality.

### 5. E-commerce Testing
- Verify product listing.
- Add products to cart.
- Remove products from cart.
- Update product quantities.
- Continue shopping.
- Verify product sorting.
- Test checkout functionality.

## 🏗️ Framework Design

This project follows the **Page Object Model (POM)** design pattern.

- **Pages:** Contains reusable page classes and web element interactions.
- **Tests:** Contains test cases and validation steps.
- **Playwright Configuration:** Manages browser settings, test execution, and reporting.

## ⚙️ Installation & Setup

**Step 1: Clone the repository**

```bash
git clone [https://github.com/TasminJannatTahsin/QABrains_Website_Automation_Testing_with_Playwrite_TypeScript.git]
```

**Step 2: Navigate to the project directory**

```bash
cd QABrains_Ecommerce_Playwright_Automation
```

**Step 3: Install dependencies**

```bash
npm install
```

**Step 4: Install Playwright browsers**

```bash
npx playwright install
```

## ▶️ Run Tests

**Run all tests**

```bash
npx playwright test
```

**Run tests in headed mode**

```bash
npx playwright test --headed
```

**Run a specific test file**

```bash
npx playwright test tests/LoginTest.spec.ts
```

**Run tests in debug mode**

```bash
npx playwright test --debug
```

## 📊 Test Reports

Generate and view the Playwright HTML report:

```bash
npx playwright show-report
```

The HTML report provides information about test execution, passed tests, failed tests, and execution details.

## 🤖 Continuous Integration

This project includes a GitHub Actions workflow under:

`.github/workflows/playwright.yml`

It can be used to execute Playwright tests automatically through GitHub Actions.

## 🎯 Project Objectives

- Gain practical experience in web automation testing.
- Implement the Page Object Model design pattern.
- Develop reusable automation scripts using TypeScript.
- Improve functional testing and debugging skills.
- Understand automated test execution and reporting.
- Practice maintaining automation projects using Git and GitHub.

## 👩‍💻 Author
**Tasmin Jannat Tahsin**

**Aspiring SQA Engineer**

## 🔗 Connect With Me
- **LinkedIn:** https://www.linkedin.com/in/tasmin-tahsin-164441215/

---

⭐ If you find this project helpful, feel free to explore the repository!
