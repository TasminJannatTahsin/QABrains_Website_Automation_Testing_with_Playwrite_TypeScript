
import { Page, Locator, expect } from '@playwright/test';

export class FormSubmissionPage {

    private page: Page;

    // Locators
    private formSubmission: Locator;
    private nameField: Locator;
    private emailField: Locator;
    private contactNm: Locator;
    private date: Locator;
    private uploadFile: Locator;
    private selectColor: Locator;
    private selectFood: Locator;
    private country: Locator;
    private submitBtn: Locator;
    private successMessage: Locator;

    // Constructor
    constructor(page: Page) {

        this.page = page;

        // Locators
        this.formSubmission =
            page.getByText('Form Submission', { exact: true });

        this.nameField =
            page.locator("//input[@id='name']");

        this.emailField =
            page.locator("//input[@id='email']");

        this.contactNm =
            page.locator("//input[@id='contact']");

        this.date =
            page.locator("//input[@id='date']");

        this.uploadFile =
            page.locator("//input[@id='file']");

        this.selectColor =
            page.locator("//label[@for='Green']");

        this.selectFood =
            page.locator("//label[@for='Pasta']");

        this.country =
            page.locator("//select[@id='country']");

        this.submitBtn =
            page.locator("//button[@type='submit']");

        this.successMessage =
            page.locator("//span[@class='title text-black text-md']");
    }

    // Form Submission Process
    async formSubmissionProcess() {

        // 1. Click Form Submission
        await this.formSubmission.click();

        // 2. Enter Name
        await this.nameField.fill('Tahsin');

        // 3. Enter Email
        await this.emailField.fill('test23@gmail.com');

        // 4. Enter Contact Number
        await this.contactNm.fill('01645966568');

        // 5. Enter Date
        await this.date.fill('2026-09-12');

        // 6. Upload File
        await this.uploadFile.setInputFiles(
            'C:\\Users\\user\\OneDrive\\Pictures\\Screenshots\\test.png'
        );

        // 7. Select Color - Green
        await this.selectColor.scrollIntoViewIfNeeded();
        await this.selectColor.click();

        // 8. Select Food - Pasta
        await this.selectFood.scrollIntoViewIfNeeded();
        await this.selectFood.click();

        // 9. Select Country - Bangladesh
        await this.country.selectOption({ label: 'Bangladesh' });

        // 10. Scroll Submit Button into View
        await this.submitBtn.scrollIntoViewIfNeeded();

        // 11. Click Submit Button
        await this.submitBtn.click();
    }

    // Get Form Submission Success Message
    async getSuccessMessage(): Promise<string> {

        await expect(this.successMessage).toBeVisible();

        return await this.successMessage.innerText();
    }

    // Form Submission Success Assertion
    async verifyFormSubmissionSuccess() {

        const actualMessage = await this.getSuccessMessage();

        const expectedMessage = 'Form submit successfully.';

        expect(actualMessage).toBe(expectedMessage);

        console.log(
            'Form submit successfully. Assertion passed.'
        );
    }
}
