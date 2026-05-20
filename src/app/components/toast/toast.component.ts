import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ToastService } from '../../shared/toast.service';

@Component({
  selector: 'app-toast',
  templateUrl: './toast.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToastComponent {
  private readonly toastService = inject(ToastService);

  readonly toast = this.toastService.toast;
  readonly toastClass = computed(() => {
    const current = this.toast();
    if (!current) {
      return '';
    }

    const base =
      'rounded-2xl px-5 py-3 text-sm font-semibold shadow-card backdrop-blur-lg transition';

    if (current.type === 'success') {
      return `${base} bg-gold/90 text-white`;
    }

    if (current.type === 'error') {
      return `${base} bg-red-600/90 text-white`;
    }

    return `${base} bg-white/90 text-cocoa`;
  });
}
