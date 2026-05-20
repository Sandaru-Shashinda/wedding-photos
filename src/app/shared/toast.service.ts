import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastMessage {
  message: string;
  type: ToastType;
}

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private timeoutId: number | null = null;
  readonly toast = signal<ToastMessage | null>(null);

  show(message: string, type: ToastType = 'info', duration = 2800): void {
    this.toast.set({ message, type });

    if (this.timeoutId) {
      window.clearTimeout(this.timeoutId);
    }

    this.timeoutId = window.setTimeout(() => {
      this.toast.set(null);
      this.timeoutId = null;
    }, duration);
  }
}
