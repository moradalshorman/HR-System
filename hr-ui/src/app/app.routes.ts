import { Routes } from '@angular/router';
import { DepartmentForm } from './department-form/department-form';
import { Departments } from './departments/departments';
import { EmployeeForm } from './employee-form/employee-form';
import { Employees } from './employees/employees';
import { LeaveForm } from './leave-form/leave-form';
import { Leaves } from './leaves/leaves';

export const routes: Routes = [
  { path: 'employees', component: Employees },
  { path: 'employees/add', component: EmployeeForm, data: { mode: 'add' } },
  { path: 'employees/:id/edit', component: EmployeeForm, data: { mode: 'edit' } },

  { path: 'departments', component: Departments },
  { path: 'departments/add', component: DepartmentForm, data: { mode: 'add' } },
  { path: 'departments/:id/edit', component: DepartmentForm, data: { mode: 'edit' } },

  { path: 'leaves', component: Leaves },
  { path: 'leaves/add', component: LeaveForm },

  { path: '', redirectTo: 'employees', pathMatch: 'full' }
];