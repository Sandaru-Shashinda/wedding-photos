import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { GuestUploadsService } from '../../services/guest-uploads.service';
import { ToastService } from '../../shared/toast.service';
import { Photo } from '../../shared/models';

@Component({
  selector: 'app-guest-uploads',
  imports: [DatePipe],
  templateUrl: './guest-uploads.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GuestUploadsComponent implements OnInit {
  private readonly guestUploadsService = inject(GuestUploadsService);
  private readonly toastService = inject(ToastService);

  readonly uploads = signal<Photo[]>([]);
  readonly isLoading = signal(false);
  readonly errorMessage = signal('');

  async ngOnInit(): Promise<void> {
    await this.loadUploads();
  }

  async loadUploads(): Promise<void> {
    this.isLoading.set(true);
    this.errorMessage.set('');

    try {
      const uploads = await firstValueFrom(this.guestUploadsService.getAll());
      this.uploads.set(uploads);
    } catch {
      this.errorMessage.set('Unable to load guest uploads.');
    } finally {
      this.isLoading.set(false);
    }
  }

  async remove(upload: Photo): Promise<void> {
    const id = upload._id;
    if (!id) {
      return;
    }

    const confirmed = window.confirm('Delete this upload?');
    if (!confirmed) {
      return;
    }

    try {
      await firstValueFrom(this.guestUploadsService.delete(id));
      this.uploads.update((current) => current.filter((item) => item._id !== id));
      this.toastService.show('File deleted successfully.', 'success');
    } catch {
      this.toastService.show('Unable to delete file.', 'error');
    }
  }
}
