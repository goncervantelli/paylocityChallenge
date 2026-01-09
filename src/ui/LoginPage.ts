import { Page, expect } from '@playwright/test';
import { BenefitsDashboardPage } from './BenefitsDashboardPage';

export class LoginPage {
  readonly BenefitsDashboardPage: BenefitsDashboardPage;
  constructor(readonly page: Page) {
    this.BenefitsDashboardPage = new BenefitsDashboardPage(page);
  }

  get emailInput() {
    return this.page.locator('#Username');
  }

  get passwordInput() {
    return this.page.locator('#Password');
  }

  get loginButton() {
    return this.page.locator('button[type="submit"]');
  }

  get errorMessageLabel() {
    return this.page.locator('.text-danger.validation-summary-errors');
  }

  async loginWithCredentials(user: string, password: string) {
    await this.emailInput.fill(user);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async isDashboardPageVisible() {
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForURL(/Prod\/Benefits/);
    await this.BenefitsDashboardPage.employeeTable.isVisible();
  }
  async isLoginPageVisible() {
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForURL(/Prod\/Login/);
    await this.loginButton.isVisible();
  }
  async getErrorMessage(expectedError: string) {
    await expect(this.errorMessageLabel).toHaveText(expectedError);
  }
}

