
import { Page, Locator } from '@playwright/test';

export class RegistrationPage {

    readonly page: Page;

    // Locators
    readonly registration: Locator;
    readonly nameField: Locator;
    readonly countryField: Locator;
    readonly accountField: Locator;
    readonly emailField: Locator;
    readonly passwordField: Locator;
    readonly confirmPasswordField: Locator;
    readonly submitBtn: Locator;
    readonly successMessage: Locator;

    // Constructor
    constructor(page: Page) {

        this.page = page;

        // Registration Locators
        this.registration = page.locator(
            "//span[normalize-space()='Registration']"
        );

        this.nameField = page.locator("//input[@id='name']");

        this.countryField = page.locator("//select[@id='country']");

        this.accountField = page.locator("//select[@id='account']");

        this.emailField = page.locator("//input[@id='email']");

        this.passwordField = page.locator("//input[@id='password']");

        this.confirmPasswordField = page.locator(
            "//input[@id='confirm_password']"
        );

        this.submitBtn = page.locator("//button[@type='submit']");

        this.successMessage = page.locator(
            "//span[@class='title text-black text-md']"
        );
    }

    // Navigate to Registration Page
    async navigateToRegistrationPage() {

        await this.page.goto('https://practice.qabrains.com/');

    }
    // Open Registration Form
async openRegistrationForm() {

    await this.registration.click();

    await this.nameField.waitFor({
        state: 'visible'
    });
}

    // Registration Process
    async registrationAllProcess() {

        // 1. Click Registration
        await this.registration.click();

        // 2. Enter Name
        await this.nameField.fill('TestOne');

        // 3. Select Country
        await this.countryField.selectOption({
            label: 'Bangladesh'
        });

        // 4. Select Account Type
        await this.accountField.selectOption({
            label: 'Engineer'
        });

        // 5. Enter Email
        await this.emailField.fill('test23@gmail.com');

        // 6. Enter Password
        await this.passwordField.fill('password123');

        // 7. Confirm Password
        await this.confirmPasswordField.fill('password123');

        // 8. Scroll Submit Button to Center
        await this.submitBtn.evaluate((element) => {
            element.scrollIntoView({
                block: 'center',
                inline: 'center'
            });
        });

        // 9. Click Submit Button
        await this.submitBtn.click();

    }

}
