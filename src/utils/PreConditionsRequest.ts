
import {EmployeesApi} from '../api/EmployeesApi';
import { APIRequestContext } from '@playwright/test';
import { EmployeeBuilder } from '../api/builders/EmployeeBuilder';

export default class PreConditionsRequest {
  private employeesApi: EmployeesApi;
  constructor(api: APIRequestContext) {
    this.employeesApi = new EmployeesApi(api);
  }

  async getAllEmployees() {
    return await this.employeesApi.getEmployees();;
  }

  async getEmployeeById(id?: string) {
    return await this.employeesApi.getEmployeeById(id);
  }

  async addANewEmployee() {
    const payload = new EmployeeBuilder().buildCreate();
    const response = await this.employeesApi.addEmployee(payload);
    return response;
  }
}

