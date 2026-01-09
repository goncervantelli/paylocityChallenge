
import { EmployeesApi } from '../api/EmployeesApi';
import { APIRequestContext, expect } from '@playwright/test';

export default class PostConditionsRequest {
    private employeesApi: EmployeesApi;
    constructor(api: APIRequestContext) {
        this.employeesApi = new EmployeesApi(api);
    }

    async deleteAllEmployees() {
        const employees = await this.employeesApi.getEmployees();
        for (const employee of employees) {
            const response = await this.employeesApi.deleteEmployee(employee.id);
            expect(response.ok()).toBeTruthy();
        }
    }

    async deleteEmployee(id?: string) {
        const response = await this.employeesApi.deleteEmployee(id);
        expect(response.ok()).toBeTruthy();
    }

    async validateEmployeeIsNotPresent(firstName: string, lastName: string) {
        const employees = await this.employeesApi.getEmployees();
        
        for (const employee of employees) {
            expect(employee.firstName).not.toBe(firstName);
            expect(employee.lastName).not.toBe(lastName);
        }
    }
}