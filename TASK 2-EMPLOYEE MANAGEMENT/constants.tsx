
import { Employee, Department, EmployeeStatus } from './types';

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: '1',
    employeeId: 'EMP-1001',
    firstName: 'Alex',
    lastName: 'Rivera',
    email: 'alex.rivera@nexushr.com',
    phoneNumber: '555-0101',
    role: 'Senior Software Engineer',
    department: Department.ENGINEERING,
    joinDate: '2022-03-15',
    salary: 125000,
    status: EmployeeStatus.ACTIVE,
    avatar: 'https://picsum.photos/seed/alex/200'
  },
  {
    id: '2',
    employeeId: 'EMP-1002',
    firstName: 'Sarah',
    lastName: 'Chen',
    email: 'sarah.chen@nexushr.com',
    phoneNumber: '555-0102',
    role: 'Product Designer',
    department: Department.DESIGN,
    joinDate: '2021-11-02',
    salary: 110000,
    status: EmployeeStatus.ACTIVE,
    avatar: 'https://picsum.photos/seed/sarah/200'
  },
  {
    id: '3',
    employeeId: 'EMP-1003',
    firstName: 'Michael',
    lastName: 'Vance',
    email: 'michael.vance@nexushr.com',
    phoneNumber: '555-0103',
    role: 'Marketing Lead',
    department: Department.MARKETING,
    joinDate: '2023-01-10',
    salary: 95000,
    status: EmployeeStatus.ACTIVE,
    avatar: 'https://picsum.photos/seed/michael/200'
  }
];
