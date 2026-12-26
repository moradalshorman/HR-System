import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Employee } from './employee-service';

export type LeaveType = 'Annual' | 'Sick' | 'Unpaid';
export type LeaveStatus = 'Pending' | 'Approved' | 'Rejected';

export interface Leave {
  id: number;
  employeeId: number;
  employee?: Employee;
  type: LeaveType;
  startDate: string;
  endDate: string;
  reason: string;
  status: LeaveStatus;
}

@Injectable({ providedIn: 'root' })
export class LeaveService {
  private http = inject(HttpClient);
  private url = 'http://localhost:5031/api/leaverequests';

  getAll() { return this.http.get<Leave[]>(this.url); }
  add(leave: Leave) { return this.http.post(this.url, leave); }
  approve(id: number) { return this.http.put(`${this.url}/${id}/approve`, null); }
  reject(id: number) { return this.http.put(`${this.url}/${id}/reject`, null); }
}