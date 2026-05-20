import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { PhotosService } from '../../services/photos.service';
import { ToastService } from '../../shared/toast.service';

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

@Component({
  selector: 'app-upload-photo',
  imports: [ReactiveFormsModule],
  templateUrl: './upload-photo.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UploadPhotoComponent {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly photosService = inject(PhotosService);
  private readonly toastService = inject(ToastService);
  private readonly destroyRef = inject(DestroyRef);

  readonly selectedFile = signal<File | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly isUploading = signal(false);
  readonly successMessage = signal('');
  readonly errorMessage = signal('');
  readonly uploadUrl = 'https://momentswithsamashi.com/upload';

  readonly form = this.formBuilder.group({
    uploadedBy: ['', [Validators.required, Validators.maxLength(50)]],
  });

  handleFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;

    if (!file) {
      this.clearPreview();
      return;
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      this.errorMessage.set('Only jpg, png, and webp images are allowed.');
      input.value = '';
      this.clearPreview();
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      this.errorMessage.set('Image must be 10MB or smaller.');
      input.value = '';
      this.clearPreview();
      return;
    }

    this.errorMessage.set('');
    this.selectedFile.set(file);
    this.setPreview(file);
  }

  async submit(): Promise<void> {
    if (this.form.invalid || !this.selectedFile()) {
      this.form.markAllAsTouched();
      if (!this.selectedFile()) {
        this.errorMessage.set('Please select an image to upload.');
      }
      return;
    }

    this.isUploading.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    try {
      await firstValueFrom(
        this.photosService.uploadPhoto(this.selectedFile()!, this.form.getRawValue().uploadedBy)
      );
      this.successMessage.set('Your photo has been shared successfully.');
      this.toastService.show('Photo uploaded successfully.', 'success');
      this.form.reset({ uploadedBy: '' });
      this.clearPreview();
    } catch {
      this.errorMessage.set('Upload failed. Please try again.');
      this.toastService.show('Upload failed. Please try again.', 'error');
    } finally {
      this.isUploading.set(false);
    }
  }

  private setPreview(file: File): void {
    this.clearPreview(false);
    const url = URL.createObjectURL(file);
    this.previewUrl.set(url);
    this.destroyRef.onDestroy(() => URL.revokeObjectURL(url));
  }

  private clearPreview(clearSelectedFile = true): void {
    const current = this.previewUrl();
    if (current) {
      URL.revokeObjectURL(current);
    }
    this.previewUrl.set(null);
    if (clearSelectedFile) {
      this.selectedFile.set(null);
    }
  }
}
