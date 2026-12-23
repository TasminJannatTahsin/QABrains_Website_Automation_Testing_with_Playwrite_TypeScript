


import { test, expect } from '@playwright/test';

import { LoginPage } from '../src/pages/LoginPage';

test('Verify QABrains Login Page', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigateToLoginPage();

    // Verify Login Fields
    await expect(loginPage.emailField).toBeVisible();
    await expect(loginPage.passwordField).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();

    // Enter Login Credentials
    await loginPage.login('qa_testers@qabrains.com', 'Password123');

    // Verify Successful Login
    await expect(loginPage.successMessage).toBeVisible();

    // Display Message in Console
    console.log('Login Successful');

});