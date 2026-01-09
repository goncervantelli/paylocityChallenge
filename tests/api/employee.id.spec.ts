
import { test, expect } from '../../tests/test-base';
import { getRandomEmployee } from '../../src/utils/Helpers';
import { v4 as uuid } from 'uuid';
test.describe('Get Employee by ID - Scenarios', () => {
    // use authenticated context
    test.use({ noAuth: false });
    test('should get employee by id', async ({ employeesApi, preConditions }) => {
        const existingEmployees = await preConditions.getAllEmployees()
        const randomEmployee = getRandomEmployee(existingEmployees);
        const response = await employeesApi.getEmployeeById(randomEmployee.id);
        expect(response.id).toBe(randomEmployee.id);
        expect(response).toMatchObject(randomEmployee);
    });
    test('Bug - should fail when id is not provided', async ({ employeesApi }) => {
        const response = await employeesApi.getEmployeeById();
        expect(response.status).toBe(400);
    });
    test('should return empty body when id is not found', async ({ employeesApi }) => {
        const response = await employeesApi.getEmployeeById(uuid());
        expect(response.status).toBe(200);
        expect(response).toEqual({});
    });
 test('should fail when id is not a valid uuid ', async ({ employeesApi }) => {
        const response = await employeesApi.getEmployeeById(uuid().replace(/-/g, ''));
        expect(response.status).toBe(404);
    });
});

test.describe('Get Employee by ID - Unauthorized', () => {
    test.use({ noAuth: true });
    test('should fail when not authenticated', async ({ employeesApi }) => {
        const response = await employeesApi.getEmployeeById(uuid());
        expect(response.status).toBe(401);
    });
});