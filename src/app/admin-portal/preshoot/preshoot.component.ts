import { DatePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { PreshootService } from '../../services/preshoot.service';
import { ToastService } from '../../shared/toast.service';
import { PreshootItem } from '../../shared/models';

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'video/mp4'];

interface UploadPreview {
  file: File;
  url: string;
  type: 'image' | 'video';
}

@Component({
  selector: 'app-preshoot',
  imports: [DatePipe],
  templateUrl: './preshoot.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PreshootComponent implements OnInit {
  private readonly preshootService = inject(PreshootService);
  private readonly toastService = inject(ToastService);
  private readonly destroyRef = inject(DestroyRef);

  readonly items = signal<PreshootItem[]>([]);
  readonly previews = signal<UploadPreview[]>([]);
  readonly isLoading = signal(false);
  readonly isUploading = signal(false);
  readonly errorMessage = signal('');

  async ngOnInit(): Promise<void> {
    await this.loadItems();
  }

  async loadItems(): Promise<void> {
    this.isLoading.set(true);
    this.errorMessage.set('');

    try {
      const items = await firstValueFrom(this.preshootService.getAll());
      this.items.set(items);
    } catch {
      this.errorMessage.set('Unable to load pre-shoot items.');
    } finally {
      this.isLoading.set(false);
    }
  }

  handleFiles(event: Event): void {
    const input = event.target as HTMLInputElement;
    const files = Array.from(input.files ?? []);

    const valid = files.filter((file) => {
      if (!ALLOWED_TYPES.includes(file.type)) {
        this.toastService.show('Only jpg, png, webp, and mp4 files are allowed.', 'error');
        return false;
      }
      if (file.size > MAX_FILE_SIZE) {
        this.toastService.show('Each file must be 10MB or smaller.', 'error');
        return false;
      }
      return true;
    });

    const previews = valid.map((file) => {
      const url = URL.createObjectURL(file);
      this.destroyRef.onDestroy(() => URL.revokeObjectURL(url));
      return {
        file,
        url,
        type: file.type.startsWith('video/') ? 'video' : 'image',
      } as UploadPreview;
    });

    this.previews.set(previews);
  }

  async upload(): Promise<void> {
    if (this.previews().length === 0) {
      this.toastService.show('Select files to upload.', 'info');
      return;
    }

    this.isUploading.set(true);

    try {
      const files = this.previews().map((item) => item.file);
      const items = await firstValueFrom(this.preshootService.upload(files));
      this.items.update((current) => [...items, ...current]);
      this.previews.set([]);
      this.toastService.show('Upload successful.', 'success');
    } catch {
      this.toastService.show('Upload failed.', 'error');
    } finally {
      this.isUploading.set(false);
    }
  }

  async remove(item: PreshootItem): Promise<void> {
    if (!item._id) {
      return;
    }

    const confirmed = window.confirm('Delete this file?');
    if (!confirmed) {
      return;
    }

    try {
      await firstValueFrom(this.preshootService.delete(item._id));
      this.items.update((current) => current.filter((entry) => entry._id !== item._id));
      this.toastService.show('File deleted successfully.', 'success');
    } catch {
      this.toastService.show('Unable to delete file.', 'error');
    }
  }
}
