

import { test } from '@playwright/test';
import { ForgotPasswordPage } from '../src/pages/ForgotPasswordPage';

test('Verify QABrains Forgot Password Functionality', async ({ page }) => {

    // 1. Navigate to Login Page
    await page.goto('https://practice.qabrains.com/forgot-password', {
        waitUntil: 'domcontentloaded'
    });

    // 2. Create Page Object
    const forgotPasswordPage = new ForgotPasswordPage(page);

    // 3. Perform Forgot Password Process
    await forgotPasswordPage.forgotPasswordProcess(
        'your-email@example.com'
    );

    // 4. Verify Success Message
    await forgotPasswordPage.verifyResetPasswordSuccess();

});
