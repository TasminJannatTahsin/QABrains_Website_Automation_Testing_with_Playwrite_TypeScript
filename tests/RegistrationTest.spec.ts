
import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../src/pages/registrationPage';

test('Verify QABrains Registration Page', async ({ page }) => {

    const registrationPage = new RegistrationPage(page);

    // Navigate to Website
    await registrationPage.navigateToRegistrationPage();

    // Click Registration Link
    await registrationPage.openRegistrationForm();

    // Verify Registration Form
    await expect(registrationPage.nameField).toBeVisible();

    await expect(registrationPage.countryField).toBeVisible();

    await expect(registrationPage.accountField).toBeVisible();

    await expect(registrationPage.emailField).toBeVisible();

    await expect(registrationPage.passwordField).toBeVisible();

    await expect(registrationPage.confirmPasswordField).toBeVisible();

    console.log('Registration form displayed successfully!');

    // Perform Registration
    await registrationPage.registrationAllProcess();

    // Verify Success Message
    await expect(registrationPage.successMessage)
        .toHaveText('Registration Successful');

    console.log('Registration successful! Assertion passed.');

});