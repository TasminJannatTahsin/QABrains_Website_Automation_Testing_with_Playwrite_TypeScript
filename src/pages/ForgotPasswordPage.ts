

import { Page, Locator, expect } from '@playwright/test';

export class ForgotPasswordPage {

    private page: Page;

    // Locators
    private forgotPassword: Locator;
    private emailField: Locator;
    private resetPasswordBtn: Locator;
    private successMessage: Locator;

    // Constructor
    constructor(page: Page) {

        this.page = page;

        this.forgotPassword =
            page.getByText('Forgot Password', { exact: true });

        this.emailField =
            page.locator("//input[@id='email']");

        this.resetPasswordBtn =
            page.locator("//button[@type='submit']");

        this.successMessage =
            page.locator("//span[@class='title text-black text-md']");
    }

    // Forgot Password Process
    async forgotPasswordProcess(email: string) {

        // 1. Check Forgot Password link
        await expect(this.forgotPassword.first()).toBeVisible();

        // 2. Click Forgot Password link
        await this.forgotPassword.first().click();

        // 3. Wait for Email Field
        await expect(this.emailField).toBeVisible();

        // 4. Enter Email
        await this.emailField.fill(email);

        // 5. Scroll Submit Button into View
        await this.resetPasswordBtn.scrollIntoViewIfNeeded();

        // 6. Click Reset Password Button
        await this.resetPasswordBtn.click();
    }

    // Get Reset Password Success Message
    async getSuccessMessage(): Promise<string> {

        await expect(this.successMessage).toBeVisible();

        return await this.successMessage.innerText();
    }

    // Reset Password Success Assertion
    async verifyResetPasswordSuccess() {

        const actualMessage = await this.getSuccessMessage();

        const expectedMessage =
            "Password is reset successfully.";

        expect(actualMessage).toBe(expectedMessage);

        console.log(
            "Password is reset successfully. Assertion passed."
        );
    }
}
