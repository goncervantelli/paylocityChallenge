import { test, expect } from '../test-base';
import { env } from '../../src/config/env';
import { invalidLoginData } from '../../src/config/test-data';
test.describe('Login page positive scenarios', () => {
  test.use({ noAuth: true });

  test('Login with valid credentials', async ({ loginPage }) => {
    await loginPage.loginWithCredentials(env.USERNAME, env.PASSWORD);
    await loginPage.isDashboardPageVisible();
  });

});


test.describe('Login page negative scenarios', () => {
  test.use({ noAuth: true });

  invalidLoginData.forEach((data) => {
    test(`Login with ${data.description}`, async ({ loginPage }) => {
      await loginPage.loginWithCredentials(data.username, data.password);
      await loginPage.getErrorMessage(data.expectedError);
      await loginPage.isLoginPageVisible();
    });
  });

});
