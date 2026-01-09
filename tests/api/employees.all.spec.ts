
import { test, expect } from '../../tests/test-base';
import { getEmployeesSizeList } from '../../src/utils/Helpers';

test.describe('Get All Employees - Scenarios', () => {
    // use authenticated context
    test.use({ noAuth: false });
    test('should get all employees', async ({ employeesApi }) => {
        const response = await employeesApi.getEmployees();
        expect(response.length).toBeGreaterThan(0);
    });

    test('should return empty array when no employees exist', async ({ employeesApi, postConditions }) => {
        await postConditions.deleteAllEmployees();
        const response = await employeesApi.getEmployees();
        expect(response.length).toBe(0);
    });

    test.describe('Get All Employees - Unauthorized', () => {
        test.use({ noAuth: true }); 
        test('should fail when not authenticated', async ({ employeesApi }) => {
            const response = await employeesApi.getEmployees();
            expect(getEmployeesSizeList(response)).toBeGreaterThan(0);
        });
    });
});