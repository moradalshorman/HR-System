import { Component, OnInit, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Department, DepartmentService } from '../department-service';
import { DialogService } from '../dialog-service';
import { LanguageService } from '../language-service';

@Component({
  selector: 'app-department-form',
  imports: [FormsModule, RouterLink],
  templateUrl: './department-form.html'
})
export class DepartmentForm implements OnInit {
  private service = inject(DepartmentService);
  private dialog = inject(DialogService);
  private router = inject(Router);
  t = inject(LanguageService).t;

  mode = input<'add' | 'edit'>('add');
  id = input<string>();
  form = signal<Department>({ id: 0, name: '' });

  ngOnInit() {
    if (this.mode() === 'edit') {
      this.service.getById(Number(this.id())).subscribe(d => d ? this.form.set(d) : this.back());
    }
  }

  submit() {
    const d = this.form();

    if (!d.name.trim()) {
      this.dialog.alert(this.t().requiredName);
      return;
    }

    const request = this.mode() === 'add' ? this.service.add(d) : this.service.update(d);
    request.subscribe({
      next: () => {
        this.back();
        this.dialog.success(this.mode() === 'add' ? this.t().added : this.t().updated);
      },
      error: err => this.dialog.failed(err, this.t().saveFailed)
    });
  }

  back() {
    this.router.navigate(['/departments']);
  }
}