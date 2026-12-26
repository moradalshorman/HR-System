import { Routes } from '@angular/router';
import { DepartmentForm } from './department-form/department-form';
import { Departments } from './departments/departments';
import { EmployeeForm } from './employee-form/employee-form';
import { Employees } from './employees/employees';

export const routes: Routes = [
  { path: 'employees', component: Employees },
  { path: 'employees/add', component: EmployeeForm, data: { mode: 'add' } },
  { path: 'employees/:id/edit', component: EmployeeForm, data: { mode: 'edit' } },

  { path: 'departments', component: Departments },
  { path: 'departments/add', component: DepartmentForm, data: { mode: 'add' } },
  { path: 'departments/:id/edit', component: DepartmentForm, data: { mode: 'edit' } },

  { path: '', redirectTo: 'employees', pathMatch: 'full' }
];