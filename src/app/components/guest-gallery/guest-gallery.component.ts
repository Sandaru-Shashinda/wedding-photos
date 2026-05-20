import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { PhotosService } from '../../services/photos.service';
import { Photo } from '../../shared/models';
import { ToastService } from '../../shared/toast.service';
import { cloudinaryTransform } from '../../shared/cloudinary';

const REPORTED_KEY = 'samashi-reported-photos';

@Component({
  selector: 'app-guest-gallery',
  templateUrl: './guest-gallery.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GuestGalleryComponent implements OnInit {
  private static readonly PHOTOS_PAGE_SIZE = 5;

  private readonly photosService = inject(PhotosService);
  private readonly toastService = inject(ToastService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly dateFormatter = new Intl.DateTimeFormat(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  private readonly timeFormatter = new Intl.DateTimeFormat(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  });

  readonly photos = signal<Photo[]>([]);
  readonly visibleCount = signal(GuestGalleryComponent.PHOTOS_PAGE_SIZE);
  readonly isLoading = signal(false);
  readonly errorMessage = signal('');
  readonly toastMessage = signal('');
  readonly reportedIds = signal<Set<string>>(new Set());
  readonly visiblePhotos = computed(() => this.photos().slice(0, this.visibleCount()));
  readonly canLoadMorePhotos = computed(() => this.visibleCount() < this.photos().length);

  constructor() {
    this.loadReportedIds();
  }

  async ngOnInit(): Promise<void> {
    await this.loadPhotos();
  }

  async loadPhotos(): Promise<void> {
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.visibleCount.set(GuestGalleryComponent.PHOTOS_PAGE_SIZE);

    try {
      const photos = await firstValueFrom(this.photosService.getVisiblePhotos());
      this.photos.set(photos);
    } catch {
      this.errorMessage.set('Unable to load guest photos right now.');
    } finally {
      this.isLoading.set(false);
    }
  }

  loadMorePhotos(): void {
    const nextCount = this.visibleCount() + GuestGalleryComponent.PHOTOS_PAGE_SIZE;
    this.visibleCount.set(Math.min(nextCount, this.photos().length));
  }

  async report(photo: Photo): Promise<void> {
    const id = this.getPhotoId(photo);
    if (!id) {
      return;
    }

    if (this.reportedIds().has(id)) {
      this.showToast('You have already reported this photo.');
      return;
    }

    try {
      await firstValueFrom(this.photosService.reportPhoto(id));
      this.reportedIds.update((set) => new Set(set).add(id));
      this.persistReportedIds();
      this.photos.update((items) =>
        items.map((item) => (this.getPhotoId(item) === id ? { ...item, isReported: true } : item))
      );
      this.showToast('Photo reported. Thank you for keeping this space safe.');
    } catch {
      this.showToast('Unable to report this photo. Please try again.');
    }
  }

  isReportDisabled(photo: Photo): boolean {
    const id = this.getPhotoId(photo);
    return !id || this.reportedIds().has(id) || photo.isReported;
  }

  getThumbnailUrl(photo: Photo): string {
    return cloudinaryTransform(photo.url, 800);
  }

  formatUploadedDate(value: string | Date | undefined): string {
    if (!value) {
      return '';
    }
    return this.dateFormatter.format(new Date(value));
  }

  formatUploadedTime(value: string | Date | undefined): string {
    if (!value) {
      return '';
    }
    return this.timeFormatter.format(new Date(value));
  }

  private showToast(message: string): void {
    this.toastMessage.set(message);
    this.toastService.show(message, 'info');
    const timer = window.setTimeout(() => this.toastMessage.set(''), 3000);
    this.destroyRef.onDestroy(() => window.clearTimeout(timer));
  }

  private loadReportedIds(): void {
    const stored = window.localStorage.getItem(REPORTED_KEY);
    if (!stored) {
      return;
    }

    try {
      const parsed = JSON.parse(stored) as string[];
      this.reportedIds.set(new Set(parsed));
    } catch {
      this.reportedIds.set(new Set());
    }
  }

  private persistReportedIds(): void {
    const ids = Array.from(this.reportedIds());
    window.localStorage.setItem(REPORTED_KEY, JSON.stringify(ids));
  }

  private getPhotoId(photo: Photo): string | null {
    return photo._id ?? null;
  }
}
