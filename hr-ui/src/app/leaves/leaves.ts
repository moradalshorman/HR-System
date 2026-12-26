import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DialogService } from '../dialog-service';
import { LanguageService } from '../language-service';
import { Leave, LeaveService } from '../leave-service';

@Component({
  selector: 'app-leaves',
  imports: [RouterLink],
  templateUrl: './leaves.html'
})
export class Leaves {
  private service = inject(LeaveService);
  private dialog = inject(DialogService);
  t = inject(LanguageService).t;
  leaves = signal<Leave[]>([]);

  constructor() {
    this.load();
  }

  load() {
    this.service.getAll().subscribe(data => this.leaves.set(data));
  }

  // عدد الأيام، وبيحسب أول يوم وآخر يوم
  days(l: Leave) {
    const oneDay = 24 * 60 * 60 * 1000;
    return (Date.parse(l.endDate) - Date.parse(l.startDate)) / oneDay + 1;
  }

  async approve(id: number) {
    const t = this.t();
    if (!await this.dialog.confirm(t.confirmApprove, t.approve, false)) return;

    this.service.approve(id).subscribe(this.after(t.approved));
  }

  async reject(id: number) {
    const t = this.t();
    if (!await this.dialog.confirm(t.confirmReject, t.reject)) return;

    this.service.reject(id).subscribe(this.after(t.rejected));
  }

  // شو بيصير بعد الموافقة أو الرفض
  private after(message: string) {
    return {
      next: () => {
        this.load();
        this.dialog.success(message);
      },
      error: (err: HttpErrorResponse) => {
        this.load();
        this.dialog.failed(err, err.status === 400 ? this.t().alreadyDecided : this.t().decideFailed);
      }
    };
  }
}