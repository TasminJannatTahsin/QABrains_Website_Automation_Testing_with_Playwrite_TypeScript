
import { Page, Locator } from '@playwright/test';

export class LoginPage {

    readonly page: Page;
    readonly emailField: Locator;
    readonly passwordField: Locator;
    readonly loginButton: Locator;
    readonly successMessage: Locator;

    constructor(page: Page) {

        this.page = page;

        this.emailField = page.locator("//input[@id='email']");
        this.passwordField = page.locator("//input[@id='password']");
        this.loginButton = page.locator("//button[@type='submit']");

        // Success Message Locator
        this.successMessage = page.locator("//span[@class='title text-black text-md']");
    }

    async navigateToLoginPage() {
        await this.page.goto('https://practice.qabrains.com/');
    }

    async login(email: string, password: string) {
        await this.emailField.fill(email);
        await this.passwordField.fill(password);
        await this.loginButton.click();
    }
}
