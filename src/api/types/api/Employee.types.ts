// Base fields shared by requests
interface EmployeeBase {
  firstName: string;
  lastName: string;
  username?: string;
  dependants: number;
  expiration: string;
  salary?: number | string | null;
}

// POST (id optional)
export interface EmployeeCreateRequest extends EmployeeBase {
  id?: string;
}

// PUT (id required)
export interface EmployeeUpdateRequest extends EmployeeBase {
  id: string;
}

// Response (id always generated)
export interface EmployeeResponse extends EmployeeBase {
  id: string;
  partitionKey: string;
  sortKey: string;
  gross: number;
  benefitsCost: number;
  net: number;
}
