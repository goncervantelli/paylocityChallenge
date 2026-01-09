import { test, expect } from '../../tests/test-base';
import { getRandomEmployee } from '../../src/utils/Helpers';
import { v4 as uuid } from 'uuid';
 let randomEmployee: any;
test.describe('Delete Employee - Scenarios', () => {
    // use authenticated context
    test.use({ noAuth: false });
    test('should delete employee by id', async ({ employeesApi, preConditions, postConditions }) => {
        const existingEmployees = await preConditions.getAllEmployees()
        randomEmployee = await getRandomEmployee(existingEmployees);
        const response = await employeesApi.deleteEmployee(randomEmployee.id);
        expect(response.ok()).toBeTruthy();
        await postConditions.validateEmployeeIsNotPresent(randomEmployee.firstName, randomEmployee.lastName);
    });
    test('should fail when id is not provided', async ({ employeesApi }) => {
        const response = await employeesApi.deleteEmployee();
        expect(response.status()).toBe(400);
    });

});

test.describe('Delete Employee - Unauthorized', () => {
    test.use({ noAuth: true });
    test('should fail when not authenticated', async ({ employeesApi }) => {
        const response = await employeesApi.deleteEmployee(uuid());
        expect(response.status()).toBe(401);
    });
});