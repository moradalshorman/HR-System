import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { map } from 'rxjs';
import { Department } from './department-service';

export interface Employee {
  id: number;
  fullName: string;
  email: string;
  salary: number;
  hireDate: string;
  departmentId: number;
  department?: Department;
}

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private http = inject(HttpClient);
  private url = 'http://localhost:5031/api/employees';

  getAll() { return this.http.get<Employee[]>(this.url); }
  getById(id: number) { return this.getAll().pipe(map(list => list.find(e => e.id === id))); }
  add(e: Employee) { return this.http.post(this.url, e); }
  update(e: Employee) { return this.http.put(`${this.url}/${e.id}`, e); }
  delete(id: number) { return this.http.delete(`${this.url}/${id}`); }
}