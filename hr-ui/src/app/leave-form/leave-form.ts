import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { DialogService } from '../dialog-service';
import { Employee, EmployeeService } from '../employee-service';
import { LanguageService } from '../language-service';
import { Leave, LeaveService } from '../leave-service';

@Component({
  selector: 'app-leave-form',
  imports: [FormsModule, RouterLink],
  templateUrl: './leave-form.html'
})
export class LeaveForm {
  private service = inject(LeaveService);
  private dialog = inject(DialogService);
  private router = inject(Router);
  t = inject(LanguageService).t;

  employees = signal<Employee[]>([]);
  form = signal<Leave>({
    id: 0, employeeId: 0, type: 'Annual', startDate: '', endDate: '', reason: '', status: 'Pending'
  });

  constructor() {
    inject(EmployeeService).getAll().subscribe(list => this.employees.set(list));
  }

  submit() {
    const leave = this.form();

    if (!leave.employeeId || !leave.startDate || !leave.endDate) {
      this.dialog.alert(this.t().requiredLeave);
      return;
    }

    if (leave.endDate < leave.startDate) {
      this.dialog.alert(this.t().wrongDates);
      return;
    }

    this.service.add(leave).subscribe({
      next: () => {
        this.router.navigate(['/leaves']);
        this.dialog.success(this.t().leaveAdded);
      },
      // 400 = الـ API رفض الطلب لأن الأيام محجوزة بطلب ثاني
      error: err => this.dialog.failed(err, err.status === 400 ? this.t().leaveOverlap : this.t().saveFailed)
    });
  }
}