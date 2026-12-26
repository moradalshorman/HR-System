import { HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { LanguageService } from './language-service';

interface Toast {
  type: 'success' | 'error';
  message: string;
}

@Injectable({ providedIn: 'root' })
export class DialogService {
  private t = inject(LanguageService).t;

  // نافذة التأكيد
  message = signal('');                 // فاضي = النافذة مسكرة
  confirmText = signal('');
  danger = signal(true);                // زر التأكيد أحمر؟
  private answer = (ok: boolean) => {};

  // الإشعار بالزاوية
  toast = signal<Toast | null>(null);   // null = مخفي
  private timer = 0;

  // العملية نجحت: أخضر، 4 ثواني
  success(message: string) {
    this.show({ type: 'success', message }, 4000);
  }

  // في إشي غلط: أحمر، 7 ثواني عشان يلحق يقرأه
  alert(message: string) {
    this.show({ type: 'error', message }, 7000);
  }

  // الـ API رجّع خطأ. status = 0 يعني ما وصلنا للسيرفر أصلاً
  failed(err: HttpErrorResponse, message: string) {
    this.alert(err.status === 0 ? this.t().serverDown : message);
  }

  // سؤال قبل الحذف أو الموافقة أو الرفض
  confirm(message: string, confirmText: string, danger = true) {
    this.toast.set(null);
    this.confirmText.set(confirmText);
    this.danger.set(danger);
    this.message.set(message);
    return new Promise<boolean>(resolve => this.answer = resolve);
  }

  close(ok: boolean) {
    this.message.set('');
    this.answer(ok);
  }

  private show(toast: Toast, time: number) {
    this.toast.set(toast);
    clearTimeout(this.timer);
    this.timer = window.setTimeout(() => this.toast.set(null), time);
  }
}