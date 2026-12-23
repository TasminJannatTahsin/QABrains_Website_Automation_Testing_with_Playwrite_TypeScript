

import { defineConfig } from '@playwright/test';

export default defineConfig({

    testDir: './tests',

    fullyParallel: false,

    reporter: 'html',

    timeout: 30000,

    use: {
        baseURL: 'https://practice.qabrains.com',
        headless: false,
        screenshot: 'only-on-failure',
        trace: 'on-first-retry'
    }

});

