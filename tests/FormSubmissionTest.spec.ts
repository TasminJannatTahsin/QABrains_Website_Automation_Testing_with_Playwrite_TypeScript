
import { test } from '@playwright/test';
import { FormSubmissionPage } from '../src/pages/FormSubmissionPage';

test('Verify QABrains Form Submission Functionality', async ({ page }) => {

    // 1. Navigate to QABrains
    await page.goto('https://practice.qabrains.com/', {
        waitUntil: 'domcontentloaded'
    });

    // 2. Create Page Object
    const formSubmissionPage = new FormSubmissionPage(page);

    // 3. Perform Form Submission Process
    await formSubmissionPage.formSubmissionProcess();

    // 4. Verify Success Message
    await formSubmissionPage.verifyFormSubmissionSuccess();

});
