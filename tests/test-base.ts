import { APIRequestContext, Locator, Page, test as base, expect } from '@playwright/test';
import path from 'path';
import { BenefitsDashboardPage } from '../src/ui/BenefitsDashboardPage';
import { LoginPage } from '../src/ui/LoginPage';
import { EmployeesApi } from '../src/api/EmployeesApi';
import PostConditionsRequest from '../src/utils/PostConditionsRequest';
import PreConditionsRequest from '../src/utils/PreConditionsRequest';

type Fixtures = {
    loginPage: LoginPage;
    benefitsDashboardPage: BenefitsDashboardPage;
    page: Page;
    apiContext: APIRequestContext;
    user: any;
    employeesApi: EmployeesApi;
    postConditions: PostConditionsRequest;
    preConditions: PreConditionsRequest;
};

//Test oprions
type TestOptions = {
    noAuth: boolean;
    user: any; // Disable any authentication
};

// Centralized env variables
const ENV = {
    AUTH_TOKEN: process.env.AUTH_TOKEN,
    BASE_URL: process.env.BASE_URL,
    API_BASE_URL: process.env.API_BASE_URL,
};

function isApiTest(testInfo: any): boolean {
    const f = testInfo?.file as string | undefined;
    if (!f) return false;
    const sep = path.sep;
    const needle = `${sep}api${sep}`;
    return f.includes(needle);
}


// Declare test options
const test = base.extend<Fixtures & TestOptions>({
    noAuth: [false, { option: true }],
    user: [{}, { option: true }],

    // create authorized API context with/without Bearer token

    apiContext: async ({ playwright, noAuth }, use) => {
        const context = await playwright.request.newContext({
            baseURL: ENV.BASE_URL,
            extraHTTPHeaders: {
                Accept: 'application/json',
                ...(noAuth
                    ? {}
                    : { Authorization: `Basic ${ENV.AUTH_TOKEN}` }),
            },
            ignoreHTTPSErrors: true,
        });

        await use(context);
        await context.dispose();
    },

    /**
     * Creates browser context with or without authenticated storage state.
     */
    page: async ({ browser, noAuth }, use, testInfo) => {
        // Skip UI tests for API only files
        if (isApiTest(testInfo)) {
            await use(undefined as unknown as Page);
            return;
        }
        if (noAuth) {
            const context = await browser.newContext({
                baseURL: ENV.BASE_URL,
                ignoreHTTPSErrors: true,
            });

            const page = await context.newPage();
            try {
                await use(page);
            } catch (e) {
                try {
                    testInfo.attachments.push({
                        name: 'screenshot',
                        contentType: 'image/png',
                        body: await page.screenshot(),
                    });
                } catch { }
                throw e;
            } finally {
                await context.close();
            }
            return;
        }
    },

    // Page Objects
    loginPage: async ({ page }, use) => await use(new LoginPage(page)),
    benefitsDashboardPage: async ({ page }, use) => await use(new BenefitsDashboardPage(page)),
    // API Objects
    employeesApi: async ({ apiContext }, use) => await use(new EmployeesApi(apiContext)),
    postConditions: async ({ apiContext }, use) => await use(new PostConditionsRequest(apiContext)),
    preConditions: async ({ apiContext }, use) => await use(new PreConditionsRequest(apiContext)),
});

// Before each UI test, navigate to the home page
test.beforeEach(async ({ page, noAuth, user }, testInfo) => {
    try {
        const f = (testInfo as any).file as string | undefined;
        const isApi = !!f && f.includes(`${path.sep}api${path.sep}`);

        if (!isApi) {
            await page.goto('/Prod/Account/LogIn');
            if (!noAuth) {
                let loginPage = new LoginPage(page);
                await loginPage.loginWithCredentials(user.username, user.password);
                await loginPage.isDashboardPageVisible();
            }

        }
    } catch (e) {
        testInfo.attachments.push({
            name: 'screenshot',
            contentType: 'image/png',
            body: await page.screenshot(),
        });
        throw e;
    }
});

test.afterEach(async ({ page }, testInfo) => {

});

export { expect, test };
