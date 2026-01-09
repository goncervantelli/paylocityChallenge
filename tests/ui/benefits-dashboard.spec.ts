import { test, expect } from '../test-base';
import { env } from '../../src/config/env'; 
import { faker } from '@faker-js/faker';
test.describe('Benfits Dashboard Page', () => {
    test.use({ user: { username: process.env.USERNAME, password: process.env.PASSWORD } });
 
     test('Login with valid credentials', async ({ benefitsDashboardPage }) => {
      let employeeId = await benefitsDashboardPage.addEmployee( faker.person.firstName(), faker.person.lastName(), faker.number.int({ min: 0, max: 32 }).toString());
       await benefitsDashboardPage.verifyEmployeeInTable(employeeId);
       await benefitsDashboardPage.editEmployee(faker.person.firstName(), faker.person.lastName(), faker.number.int({ min: 0, max: 32 }).toString());
       await benefitsDashboardPage.verifyEmployeeInTable(employeeId);
       await benefitsDashboardPage.deleteEmployeeButton(employeeId);
       await benefitsDashboardPage.verifyEmployeeInTable(employeeId, false);
     });
   
   
});