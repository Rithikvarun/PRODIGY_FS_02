
export enum EmployeeStatus {
  ACTIVE = 'Active',
  INACTIVE = 'Inactive',
  ON_LEAVE = 'On Leave'
}

export enum Department {
  ENGINEERING = 'Engineering',
  DESIGN = 'Design',
  MARKETING = 'Marketing',
  SALES = 'Sales',
  HR = 'HR',
  FINANCE = 'Finance'
}

export interface Employee {
  id: string; // Internal unique ID
  employeeId: string; // Displayed corporate ID
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  role: string;
  department: Department;
  joinDate: string;
  salary: number;
  status: EmployeeStatus;
  avatar: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager';
}
