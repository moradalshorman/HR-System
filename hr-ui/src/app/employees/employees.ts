import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DialogService } from '../dialog-service';
import { Employee, EmployeeService } from '../employee-service';
import { LanguageService } from '../language-service';

@Component({
  selector: 'app-employees',
  imports: [RouterLink],
  templateUrl: './employees.html'
})
export class Employees {
  private service = inject(EmployeeService);
  private dialog = inject(DialogService);
  t = inject(LanguageService).t;
  employees = signal<Employee[]>([]);

  constructor() {
    this.load();
  }

  load() {
    this.service.getAll().subscribe(data => this.employees.set(data));
  }

  async remove(id: number) {
    if (!await this.dialog.confirm(this.t().confirmDelete, this.t().delete)) return;

    this.service.delete(id).subscribe({
      next: () => {
        this.load();
        this.dialog.success(this.t().deleted);
      },
      error: err => this.dialog.failed(err, err.status === 400 ? this.t().employeeHasLeaves : this.t().deleteFailed)    });
  }
}