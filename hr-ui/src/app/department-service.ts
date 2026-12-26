import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { map } from 'rxjs';

export interface Department {
  id: number;
  name: string;
}

@Injectable({ providedIn: 'root' })
export class DepartmentService {
  private http = inject(HttpClient);
  private url = 'http://localhost:5031/api/departments';

  getAll() { return this.http.get<Department[]>(this.url); }
  getById(id: number) { return this.getAll().pipe(map(list => list.find(d => d.id === id))); }
  add(d: Department) { return this.http.post(this.url, d); }
  update(d: Department) { return this.http.put(`${this.url}/${d.id}`, d); }
  delete(id: number) { return this.http.delete(`${this.url}/${id}`); }
}