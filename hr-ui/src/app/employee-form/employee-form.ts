import { Component, OnInit, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Department, DepartmentService } from '../department-service';
import { DialogService } from '../dialog-service';
import { Employee, EmployeeService } from '../employee-service';
import { LanguageService } from '../language-service';

@Component({
  selector: 'app-employee-form',
  imports: [FormsModule, RouterLink],
  templateUrl: './employee-form.html'
})
export class EmployeeForm implements OnInit {
  private service = inject(EmployeeService);
  private departmentService = inject(DepartmentService);
  private dialog = inject(DialogService);
  private router = inject(Router);
  t = inject(LanguageService).t;

  // هذول بيجوا من الرابط (app.routes.ts)
  mode = input<'add' | 'edit'>('add');
  id = input<string>();

  departments = signal<Department[]>([]);
  form = signal<Employee>({
    id: 0, fullName: '', email: '', salary: 0, hireDate: '', departmentId: 0
  });

  ngOnInit() {
    this.departmentService.getAll().subscribe(d => this.departments.set(d));

    if (this.mode() === 'edit') {
      this.service.getById(Number(this.id())).subscribe(e => e ? this.form.set(e) : this.back());
    }
  }

  submit() {
    const e = this.form();

    if (!e.fullName.trim() || !e.hireDate || !e.departmentId) {
      this.dialog.alert(this.t().required);
      return;
    }

    const request = this.mode() === 'add' ? this.service.add(e) : this.service.update(e);
    request.subscribe({
      next: () => {
        this.back();
        this.dialog.success(this.mode() === 'add' ? this.t().added : this.t().updated);
      },
      error: err => this.dialog.failed(err, this.t().saveFailed)
    });
  }

  back() {
    this.router.navigate(['/employees']);
  }
}