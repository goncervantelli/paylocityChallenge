export interface EmployeeResponse {
  partitionKey: string;
  sortKey: string;
  username: string;
  id: string;
  firstName: string;
  lastName: string;
  dependants: number;
  expiration: string;
  salary: number;
  gross: number;
  benefitsCost: number;
  net: number;
}

export type ApiResponse<T> = T & { status: number; }