import { Component, ElementRef, effect, inject, viewChild } from '@angular/core';
import { DialogService } from './dialog-service';
import { LanguageService } from './language-service';

@Component({
  selector: 'app-dialog',
  template: `
    <div aria-live="assertive">
      @if (dialog.toast(); as toast) {
        <div class="toast" [class.error]="toast.type === 'error'" (click)="dialog.toast.set(null)">
          <span class="toast-icon" aria-hidden="true">
            @if (toast.type === 'success') {
              <svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" /></svg>
            } @else {
              <svg viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></svg>
            }
          </span>
          <div>
            <strong>{{ toast.type === 'success' ? t().success : t().error }}</strong>
            <div>{{ toast.message }}</div>
          </div>
        </div>
      }
    </div>

    @if (dialog.message()) {
      <dialog #box class="dialog" aria-labelledby="dialog-message" (cancel)="dialog.close(false)">
        <p id="dialog-message">{{ dialog.message() }}</p>
        <div class="dialog-actions">
          <button class="secondary" (click)="dialog.close(false)">{{ t().cancel }}</button>
          <button [class.danger]="dialog.danger()" (click)="dialog.close(true)">{{ dialog.confirmText() }}</button>
                  </div>
      </dialog>
    }
  `
})
export class Dialog {
  dialog = inject(DialogService);
  t = inject(LanguageService).t;
  box = viewChild<ElementRef<HTMLDialogElement>>('box');

  constructor() {
    // أول ما تظهر النافذة، افتحها فوق كل الصفحة
    effect(() => this.box()?.nativeElement.showModal());
  }
}