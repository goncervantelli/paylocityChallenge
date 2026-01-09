import { faker } from '@faker-js/faker';
import { test, expect } from '../../tests/test-base';
import { EmployeesApi } from '../../src/api/EmployeesApi';
import { EmployeeBuilder } from '../../src/api/builders/EmployeeBuilder';
import { uuidRegex, errorMessages, defaultedValues } from '../../src/constants/consts';
import { invalidSalaryValues } from '../../src/config/test-data';
import PostConditionsRequest from '../../src/utils/PostConditionsRequest';
import PreConditionsRequest from '../../src/utils/PreConditionsRequest';
import { getRandomEmployee } from '../../src/utils/Helpers';
import { env } from '../../src/config/env';
import { EmployeeUpdateRequest } from '../../src/api/types/api/Employee.types';
let employeesApi: EmployeesApi;
let postConditions: PostConditionsRequest;
let preConditions: PreConditionsRequest;
test.describe('Employees API - Update Employee', () => {

    // use authenticated context
    test.use({ noAuth: false });

    let randomEmployee: any;
    test.beforeEach(async ({ apiContext }) => {
        employeesApi = new EmployeesApi(apiContext);
        postConditions = new PostConditionsRequest(apiContext);
        preConditions = new PreConditionsRequest(apiContext);
    });
    test.describe('Update Employee - Positive scenarios', () => {
        test.beforeEach(async ({ }) => {
            const existingEmployees = await preConditions.getAllEmployees();
            randomEmployee = await getRandomEmployee(existingEmployees);
        });
        test('should update employee information for new employee id', async () => {
            let newEmployee = await preConditions.addANewEmployee();
            const payload = new EmployeeBuilder().buildUpdate(newEmployee.id);
            const updatedEmployee = await employeesApi.updateEmployee(payload);
            expect(updatedEmployee.id).toMatch(uuidRegex);
            expect(updatedEmployee).toMatchObject({
                id: newEmployee.id,
                firstName: payload.firstName,
                lastName: payload.lastName,
                dependants: payload.dependants,
                username: defaultedValues.username,
                salary: defaultedValues.salary
            });
            // validate Employee was created
            const employeeById = await employeesApi.getEmployeeById(updatedEmployee.id);
            expect(updatedEmployee, "Expected Employee created").toEqual(employeeById);
            await postConditions.deleteEmployee(updatedEmployee.id);
        });

        test('should update employee information for an existing employee id', async () => {

            const payload = new EmployeeBuilder().buildUpdate(randomEmployee.id);
            const updatedEmployee = await employeesApi.updateEmployee(payload);
            expect(updatedEmployee.id).toMatch(uuidRegex);
            expect(updatedEmployee).toMatchObject({
                id: randomEmployee.id,
                firstName: payload.firstName,
                lastName: payload.lastName,
                dependants: payload.dependants,
                username: defaultedValues.username,
                salary: defaultedValues.salary
            });
            // validate Employee was created
            const employeeById = await employeesApi.getEmployeeById(updatedEmployee.id);
            expect(updatedEmployee, "Expected Employee created").toEqual(employeeById);
            await postConditions.deleteEmployee(updatedEmployee.id);
        });
        test('should calculate net salary correctly and defaulted to 52000', async () => {
            const payload = new EmployeeBuilder()
                .withId(randomEmployee.id)
                .withSalary(123000)
                .buildCreate();
            const updatedEmployee = await employeesApi.updateEmployee(payload as EmployeeUpdateRequest);
            expect(updatedEmployee.net).toBeCloseTo(
                updatedEmployee.gross - updatedEmployee.benefitsCost,
                2
            );
            await postConditions.deleteEmployee(updatedEmployee.id);
        });


        test('should calculate net salary correctly and defaulted to 52000 when salary is not provided', async () => {
            const payload = new EmployeeBuilder()
                .withId(randomEmployee.id)
                .withSalary(undefined)
                .buildCreate();
            const updatedEmployee = await employeesApi.updateEmployee(payload as EmployeeUpdateRequest);
            expect(updatedEmployee.net).toBeCloseTo(
                updatedEmployee.gross - updatedEmployee.benefitsCost,
                2
            );
            await postConditions.deleteEmployee(updatedEmployee.id);
        });

        test('should default username to username provided in athorization header', async () => {
            const payload = new EmployeeBuilder()
                .withId(randomEmployee.id)
                .withUsername(undefined)
                .buildCreate();
            const response = await employeesApi.updateEmployee(payload as EmployeeUpdateRequest);
            expect(response.username).toBe(env.USERNAME);
            await postConditions.deleteEmployee(response.id);
        });
    });


    test.describe('Add Employee - Negative scenarios', () => {

        test('should fail when id is not provided', async () => {
            const payload = new EmployeeBuilder().buildCreate();
            const response = await employeesApi.updateEmployeeWithInvalidPayload(payload);
            expect(response.status()).toBe(400);
        });
        test('should fail when required fields are missing', async () => {
            const invalidPayload = {
                salary: 50000,
            };
            const response = await employeesApi.updateEmployeeWithInvalidPayload(invalidPayload);
            expect(response.status()).toBe(400);
        });


        invalidSalaryValues.forEach((salaryValue) => {
            test(`should fail when salary is ${salaryValue.description}`, async () => {
                const payload = new EmployeeBuilder()
                    .withId(randomEmployee.id)
                    .withSalary(salaryValue.salary)
                    .buildCreate();
                const response = await employeesApi.updateEmployeeWithInvalidPayload(payload);
                expect(response.status()).toBe(400);
                await postConditions.validateEmployeeIsNotPresent(payload.firstName, payload.lastName);
            });
        });
        test('should fail when dependants is negative', async () => {
            const payload = new EmployeeBuilder()
                .withId(randomEmployee.id)
                .withDependants(-1)
                .buildCreate();
            const response = await employeesApi.updateEmployeeWithInvalidPayload(payload);
            expect(response.status()).toBe(400);
            await postConditions.validateEmployeeIsNotPresent(payload.firstName, payload.lastName);
        });


        test('should fail when dependants is zero', async () => {
            const payload = new EmployeeBuilder()
                .withId(randomEmployee.id)
                .withDependants(0)
                .buildCreate();
            const response = await employeesApi.updateEmployeeWithInvalidPayload(payload);
            expect(response.status()).toBe(400);
            await postConditions.validateEmployeeIsNotPresent(payload.firstName, payload.lastName);
        });

        test('should fail when dependants is null', async () => {
            const payload = new EmployeeBuilder()
                .withId(randomEmployee.id)
                .withDependants(-1)
                .buildCreate();
            const response = await employeesApi.updateEmployeeWithInvalidPayload(payload);
            expect(response.status()).toBe(400);
            await postConditions.validateEmployeeIsNotPresent(payload.firstName, payload.lastName);
        });

        test('should fail when dependants is greater than 32', async () => {
            const payload = new EmployeeBuilder()
                .withId(randomEmployee.id)
                .withDependants(33)
                .buildCreate();
            const response = await employeesApi.updateEmployeeWithInvalidPayload(payload);
            expect(response.status()).toBe(400);
            await postConditions.validateEmployeeIsNotPresent(payload.firstName, payload.lastName);
        });

        test('should fail when expiration is in invalid format', async () => {
            const payload = new EmployeeBuilder()
                .withId(randomEmployee.id)
                .withExpiration(faker.date.past().toDateString())
                .buildCreate();
            const response = await employeesApi.updateEmployeeWithInvalidPayload(payload);
            expect(response.status()).toBe(400);
            await postConditions.validateEmployeeIsNotPresent(payload.firstName, payload.lastName);
        });
        test('should fail when firstName is empty', async () => {
            const payload = new EmployeeBuilder()
                .withId(randomEmployee.id)
                .withFirstName('')
                .buildCreate();
            const response = await employeesApi.updateEmployeeWithInvalidPayload(payload);
            expect(response.status()).toBe(400);
            const responseBody = await response.json()
            expect(responseBody[0].errorMessage).toBe(errorMessages.firstNameRequired);
            await postConditions.validateEmployeeIsNotPresent(payload.firstName, payload.lastName);
        });
        test('should fail when lastName is empty', async () => {
            const payload = new EmployeeBuilder()
                .withId(randomEmployee.id)
                .withLastName('')
                .buildCreate();
            const response = await employeesApi.updateEmployeeWithInvalidPayload(payload);
            expect(response.status()).toBe(400);
            const responseBody = await response.json()
            expect(responseBody[0].errorMessage).toBe(errorMessages.lastNameRequired);
            await postConditions.validateEmployeeIsNotPresent(payload.firstName, payload.lastName);
        });


        test.describe('Add Employee - Unauthorized', () => {
            test.use({ noAuth: true });

            test('should fail when not authenticated', async () => {

                const payload = new EmployeeBuilder().buildUpdate(randomEmployee.id);
                const response = await employeesApi.addEmployeeWithInvalidPayload(payload);
                expect(response.status()).toBe(401);
            });
        });
    });
});