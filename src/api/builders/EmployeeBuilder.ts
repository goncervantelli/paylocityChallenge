import { faker } from '@faker-js/faker';
import { v4 as uuid } from 'uuid';
import {
  EmployeeCreateRequest,
  EmployeeUpdateRequest,
} from '../types/api/Employee.types';

export class EmployeeBuilder {
  private baseEmployee = {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    username: faker.internet.username() || undefined,
    dependants: faker.number.int({ min: 0, max: 32 }),
    expiration: faker.date.future().toISOString(),
    salary: faker.number.int({ min: 30000, max: 120000 }) || undefined || '',
  };

  private id?: string;

  withId(id?: string) {
    this.id = id || undefined;
    return this;
  }

  withDependants(count: number) {
    this.baseEmployee.dependants = count;
    return this;
  }

  withSalary(amount?: number | undefined | string) {
    this.baseEmployee.salary = amount || undefined || '';
    return this;
  }
  withExpiration(date: string) {
    this.baseEmployee.expiration = date;
    return this;
  }
  withFirstName(firstName: string) {
    this.baseEmployee.firstName = firstName;
    return this;
  }
  withLastName(lastName: string) {
    this.baseEmployee.lastName = lastName;
    return this;
  }

  withUsername(username: string | undefined) {
    this.baseEmployee.username = username || undefined;
    return this;
  }

  buildCreate(): EmployeeCreateRequest {
    return this.id
      ? { ...this.baseEmployee, id: this.id }
      : { ...this.baseEmployee };
  }

  buildUpdate(id: string): EmployeeUpdateRequest {
    return {
      ...this.baseEmployee,
      id,
    };
  }
}
