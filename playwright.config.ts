import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
dotenv.config();

export default defineConfig({
    expect: { timeout: 30000 },
    timeout: 120000,
    retries: 1,
    testDir: 'tests',
    reporter: [
        ['list'],
        ['allure-playwright', {
            detail: false,
            outputFolder: 'allure-results',
            suiteTitle: true,
            autoAttachScreenshots: true,
        }],
        ['junit', { outputFile: 'test-results/junit-report.xml' }],
    ],
    workers: 2,
    use: {
        navigationTimeout: 30000,
        actionTimeout: 30000,
        baseURL: process.env.BASE_URL,
        ignoreHTTPSErrors: true,
        headless: true,    
        screenshot: 'off',
        video: 'retain-on-failure',
        trace: 'retain-on-failure',
    },

    projects: [
        {
            name: 'api-tests',
            testDir: 'tests/api',
            use: {
                baseURL: process.env.BASE_URL,
                ignoreHTTPSErrors: true,
                // Explicitly disable browser features for API tests
                screenshot: 'off',
                actionTimeout: 40000,
                video: 'off',
                trace: 'off',
            },
        },
        {
            name: 'ui-tests',
            testDir: 'tests/ui',
            testIgnore: '**/api/**',
            use: {
                ...devices['Desktop Chrome'],
                baseURL: process.env.BASE_URL,
                ignoreHTTPSErrors: true,
                headless: false,
                screenshot: 'off',
                video: 'retain-on-failure',
                trace: 'retain-on-failure',
               
            },
        },
    ],
});
