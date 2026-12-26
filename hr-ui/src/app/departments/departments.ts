import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Department, DepartmentService } from '../department-service';
import { DialogService } from '../dialog-service';
import { LanguageService } from '../language-service';

@Component({
  selector: 'app-departments',
  imports: [RouterLink],
  templateUrl: './departments.html'
})
export class Departments {
  private service = inject(DepartmentService);
  private dialog = inject(DialogService);
  t = inject(LanguageService).t;
  departments = signal<Department[]>([]);

  constructor() {
    this.load();
  }

  load() {
    this.service.getAll().subscribe(data => this.departments.set(data));
  }

  async remove(id: number) {
    if (!await this.dialog.confirm(this.t().confirmDeleteDepartment, this.t().delete)) return;

    this.service.delete(id).subscribe({
      next: () => {
        this.load();
        this.dialog.success(this.t().deleted);
      },
      // 400 يعني الـ API رفض لأن القسم فيه موظفين
      error: err => this.dialog.failed(err, err.status === 400 ? this.t().departmentNotEmpty : this.t().deleteFailed)
    });
  }
}