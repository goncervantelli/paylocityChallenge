import { test, expect } from '../../tests/test-base';
import { EmployeeBuilder } from '../../src/api/builders/EmployeeBuilder';
import { uuidRegex, defaultedValues } from '../../src/constants/consts';


test.describe('Add Employee - Integreation Test', () => {
    test.use({ noAuth: false });
    test('should create employee and then update it and then delete it', async ({ employeesApi, postConditions, preConditions }) => {

        // Add an Employee
        const payload = new EmployeeBuilder().buildCreate();
        const addEmployeeResponse = await employeesApi.addEmployee(payload);
        expect(addEmployeeResponse.id).toMatch(uuidRegex);
        expect(addEmployeeResponse).toMatchObject({
            firstName: payload.firstName,
            lastName: payload.lastName,
            dependants: payload.dependants,
            username: defaultedValues.username,
            salary: defaultedValues.salary
        });
        // validate Employee was created
        const employeeById = await employeesApi.getEmployeeById(addEmployeeResponse.id);
        expect(employeeById, "Expected Employee created").toMatchObject({
            id: addEmployeeResponse.id,
            firstName: addEmployeeResponse.firstName,
            lastName: addEmployeeResponse.lastName,
            dependants: addEmployeeResponse.dependants,
            username: addEmployeeResponse.username,
            gross: addEmployeeResponse.gross,
            benefitsCost: addEmployeeResponse.benefitsCost,
            net: addEmployeeResponse.net,
            salary: addEmployeeResponse.salary
        });


        // Update the Employee
        const updatePayload = new EmployeeBuilder().buildUpdate(employeeById.id);
        const updatedEmployee = await employeesApi.updateEmployee(updatePayload);
        expect(updatedEmployee.id).toMatch(uuidRegex);
        expect(updatedEmployee).toMatchObject({
            id: employeeById.id,
            firstName: updatePayload.firstName,
            lastName: updatePayload.lastName,
            dependants: updatePayload.dependants,
            username: defaultedValues.username,
            salary: updatePayload.salary
        });


        // Delete the Employee and validate it was deleted successfully.
        await postConditions.deleteEmployee(updatedEmployee.id);
        await preConditions.getEmployeeById(updatedEmployee.id);
    });
});

