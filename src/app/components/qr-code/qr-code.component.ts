import { ChangeDetectionStrategy, Component, effect, input, signal } from '@angular/core';
import QRCode from 'qrcode';

@Component({
  selector: 'app-qr-code',
  templateUrl: './qr-code.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QrCodeComponent {
  readonly url = input.required<string>();
  readonly label = input<string>('Scan to upload');

  readonly dataUrl = signal<string | null>(null);
  readonly isLoading = signal(false);

  constructor() {
    effect(() => {
      void this.generate();
    }, { allowSignalWrites: true });
  }

  private async generate(): Promise<void> {
    const value = this.url();
    if (!value) {
      this.dataUrl.set(null);
      return;
    }

    this.isLoading.set(true);

    try {
      const result = await QRCode.toDataURL(value, {
        margin: 1,
        width: 180,
        color: {
          dark: '#4a3b2e',
          light: '#fffdf8',
        },
      });
      this.dataUrl.set(result);
    } catch {
      this.dataUrl.set(null);
    } finally {
      this.isLoading.set(false);
    }
  }
}
