import { Page, expect } from '@playwright/test';

export class BenefitsDashboardPage {
  constructor(readonly page: Page) { }
  get employeeTable() {
    return this.page.locator('table#employeesTable');
  }
  get benefitsDashboardNavBar() {
    return this.page.locator('a:has-text("Paylocity Benefits Dashboard")');
  }
  get logoutButton() {
    return this.page.locator('a:has-text("Log Out")');
  }

  get addEmployeeButton() {
    return this.page.locator('button#add');
  }

  get firstNameInput() {
    return this.page.locator('#FirstName');
  }
  get lastNameInput() {
    return this.page.locator('#LastName');
  }
  get dependentsInput() {
    return this.page.locator('#Dependents');
  }
  get addButton() {
    return this.page.locator('button#addEmployee');
  }

  get updateButton() {
    return this.page.locator('button#updateEmployee');
  }

  async deleteEmployeeButton(id: any) {
    this.page.locator(`button#delete-${id}`).click();
  }

  get getDeleteEmployeeButton() {
    return this.page.locator(`button:has-text("Delete")`);
  }

  async verifyEmployeeInTable(employeeId: any, isVisible: boolean = true) {
    if (isVisible)
      await expect(this.employeeTable.locator(`//td[contains(text(), '${employeeId}')]`)).toBeVisible();
    else
      await expect(this.employeeTable.locator(`//td[contains(text(), '${employeeId}')]`)).not.toBeVisible();
  }

  async addEmployee(firstName: string, lastName: string, dependents: string) {
    await this.addEmployeeButton.click();
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.dependentsInput.fill(dependents);
    await this.addButton.click();
    let capturedId: string | undefined;
    await this.page.route('**/Prod/api/Employees', async (route, request) => {
      // Continue the request and get the response
      const response = await route.fetch();
      const responseBody = await response.json();

      // Assuming the response JSON has an `id` field
      capturedId = responseBody.id;

      // Continue the response
      route.fulfill({
        response,
      });
    });

    return capturedId;

  }
  async editEmployee(firstName: string, lastName: string, dependents: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.dependentsInput.fill(dependents);
    await this.updateButton.click();
  }
}
