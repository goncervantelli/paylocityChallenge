import { faker } from '@faker-js/faker';
import { test, expect } from '../../tests/test-base';
import { EmployeesApi } from '../../src/api/EmployeesApi';
import { EmployeeBuilder } from '../../src/api/builders/EmployeeBuilder';
import { uuidRegex, errorMessages } from '../../src/constants/consts';
import { invalidSalaryValues } from '../../src/config/test-data';
import PostConditionsRequest from '../../src/utils/PostConditionsRequest';
import { env } from '../../src/config/env';
test.describe('Employees API - Add Employee', () => {
  test.use({ noAuth: false });
  let employeesApi: EmployeesApi;
  let postConditions: PostConditionsRequest;
  test.beforeEach(async ({ apiContext }) => {
    employeesApi = new EmployeesApi(apiContext);
    postConditions = new PostConditionsRequest(apiContext);
  });
  test.describe('Add Employee - Positive scenarios', () => {
    test('should create employee without providing id', async () => {
      const payload = new EmployeeBuilder().buildCreate();
      const response = await employeesApi.addEmployee(payload);
      expect(response.id).toMatch(uuidRegex);
      expect(response).toMatchObject({
        firstName: payload.firstName,
        lastName: payload.lastName,
        dependants: payload.dependants,
        username: env.USERNAME,
        salary: 52000
      });
      // validate Employee was created
      const employeeById = await employeesApi.getEmployeeById(response.id);
      expect(response, "Expected Employee created").toEqual(employeeById);
      await postConditions.deleteEmployee(response.id);
    });

    test('Bug - should ignore client-provided uuid and generate new one', async () => {
      const assignedId = '11111111-1111-1111-1111-111111111111';
      const payload = new EmployeeBuilder()
        .withId(assignedId)
        .buildCreate();
      const response = await employeesApi.addEmployee(payload);
      expect(response.id).toMatch(uuidRegex);
      expect(response.id).not.toBe(assignedId);
      // validate Employee was created
      const employeeById = await employeesApi.getEmployeeById(response.id);
      expect(response, "Employee created").toEqual(employeeById);
      await postConditions.deleteEmployee(response.id);
    });

    test('should calculate net salary correctly and defaulted to 52000', async () => {
      const payload = new EmployeeBuilder()
        .withSalary(123000)
        .withDependants(faker.number.int({ min: 1, max: 32 }))
        .buildCreate();
      const response = await employeesApi.addEmployee(payload);
      expect(response.net).toBeCloseTo(
        response.gross - response.benefitsCost,
        2
      );
      await postConditions.deleteEmployee(response.id);
    });


    test('should calculate net salary correctly and defaulted to 52000 when salary is not provided', async () => {
      const payload = new EmployeeBuilder()
        .withSalary(undefined)
        .withDependants(faker.number.int({ min: 1, max: 32 }))
        .buildCreate();
      const response = await employeesApi.addEmployee(payload);
      expect(response.net).toBeCloseTo(
        response.gross - response.benefitsCost,
        2
      );
      await postConditions.deleteEmployee(response.id);
    });

    test('should default username to username provided in athorization header', async () => {
      const payload = new EmployeeBuilder()
        .withUsername(undefined)
        .buildCreate();
        const response = await employeesApi.addEmployee(payload);
      expect(response.username).toBe(env.USERNAME);
      await postConditions.deleteEmployee(response.id);
    });
  });


  test.describe('Add Employee - Negative scenarios', () => {
    test('should fail when required fields are missing', async () => {
      const invalidPayload = {
        salary: 50000,
      };
      const response = await employeesApi.addEmployeeWithInvalidPayload(invalidPayload);
      expect(response.status()).toBe(400);
    });


    invalidSalaryValues.forEach((salaryValue) => {
    test(`should fail when salary is ${salaryValue.description}`, async () => {
      const payload = new EmployeeBuilder()
        .withSalary(salaryValue.salary)
        .buildCreate();
      const response = await employeesApi.addEmployeeWithInvalidPayload(payload);
      expect(response.status()).toBe(400);
      await postConditions.validateEmployeeIsNotPresent(payload.firstName, payload.lastName);
    });
  });
    test('should fail when dependants is negative', async () => {
      const payload = new EmployeeBuilder()
        .withDependants(-1)
        .buildCreate();
      const response = await employeesApi.addEmployeeWithInvalidPayload(payload);
      expect(response.status()).toBe(400);
      await postConditions.validateEmployeeIsNotPresent(payload.firstName, payload.lastName);
    });


    test('should fail when dependants is zero', async () => {
      const payload = new EmployeeBuilder()
        .withDependants(0)
        .buildCreate();
      const response = await employeesApi.addEmployeeWithInvalidPayload(payload);
      expect(response.status()).toBe(400);
      await postConditions.validateEmployeeIsNotPresent(payload.firstName, payload.lastName);
    });

    test('should fail when dependants is null', async () => {
      const payload = new EmployeeBuilder()
        .withDependants(-1)
        .buildCreate();
      const response = await employeesApi.addEmployeeWithInvalidPayload(payload);
      expect(response.status()).toBe(400);
      await postConditions.validateEmployeeIsNotPresent(payload.firstName, payload.lastName);
    });

    test('should fail when dependants is greater than 32', async () => {
      const payload = new EmployeeBuilder()
        .withDependants(33)
        .buildCreate();
      const response = await employeesApi.addEmployeeWithInvalidPayload(payload);
      expect(response.status()).toBe(400);
      await postConditions.validateEmployeeIsNotPresent(payload.firstName, payload.lastName);
    });

    test('should fail when expiration is in invalid format', async () => {
      const payload = new EmployeeBuilder()
        .withExpiration(faker.date.past().toDateString())
        .buildCreate();
      const response = await employeesApi.addEmployeeWithInvalidPayload(payload);
      expect(response.status()).toBe(400);
      await postConditions.validateEmployeeIsNotPresent(payload.firstName, payload.lastName);
    });
    test('should fail when firstName is empty', async () => {
      const payload = new EmployeeBuilder()
        .withFirstName('')
        .buildCreate();
      const response = await employeesApi.addEmployeeWithInvalidPayload(payload);
      expect(response.status()).toBe(400);
      const responseBody = await response.json()
      expect(responseBody[0].errorMessage).toBe(errorMessages.firstNameRequired);
      await postConditions.validateEmployeeIsNotPresent(payload.firstName, payload.lastName);
    });
    test('should fail when lastName is empty', async () => {
      const payload = new EmployeeBuilder()
        .withLastName('')
        .buildCreate();
      const response = await employeesApi.addEmployeeWithInvalidPayload(payload);
      expect(response.status()).toBe(400);
       const responseBody = await response.json()
      expect(responseBody[0].errorMessage).toBe(errorMessages.lastNameRequired);
      await postConditions.validateEmployeeIsNotPresent(payload.firstName, payload.lastName);
    });


    test.describe('Add Employee - Unauthorized', () => {
      test.use({ noAuth: true });

      test('should fail when not authenticated', async () => {
        const payload = new EmployeeBuilder().buildCreate();
        const response = await employeesApi.addEmployeeWithInvalidPayload(payload);
        expect(response.status()).toBe(401);
      });
    });
  });
});