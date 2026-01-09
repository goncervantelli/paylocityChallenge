
import { APIRequestContext } from '@playwright/test';
import { BaseApi } from './BaseApi';
import { ApiResponse, EmployeeResponse } from './models/EmployeeResponse';
import { EmployeeCreateRequest, EmployeeUpdateRequest } from './types/api/Employee.types';


export class EmployeesApi extends BaseApi {
  protected baseEndpoint = '/Prod/api/Employees';
  constructor(api: APIRequestContext) {
    super(api);
  }

  /**
   * Add a new employee
   * @param payload 
   * @returns 
   */
  async addEmployee(payload: EmployeeCreateRequest) {
    return await this.post<EmployeeResponse>(payload);
  }

  /**
   * Get all employees
   * @returns 
   */
  async getEmployees() {
    return await this.get<EmployeeResponse[]>();
  }

  /**
   * Get an employee by id
   * @param id 
   * @returns 
   */
  async getEmployeeById(id?: string) {
    return await this.get<EmployeeResponse>(`/${id ? id : ''}`);
  }

  /**
   * Update an employee
   * @param payload 
   * @returns 
   */
  async updateEmployee(payload: EmployeeUpdateRequest) {
    return await this.put<EmployeeResponse>(payload);
  }

  /**
   * Delete an employee
   * @param id 
   * @returns 
   */
  async deleteEmployee(id?: string) {
    return await this.delete(id);
  }

  /**
   * Add a new employee without validation
   * @param payload 
   * @returns 
   */
  async addEmployeeWithInvalidPayload(payload: any) {
    return await this.postRaw(payload);
  }
  /**
   * Update an employee without validation
   * @param payload 
   * @returns 
   */
   async updateEmployeeWithInvalidPayload(payload: any) {
    return await this.putRaw(payload);
  }
}