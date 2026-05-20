import { ChangeDetectionStrategy, Component, effect, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { PreshootService } from '../services/preshoot.service';
import { PhotosService } from '../services/photos.service';
import { cloudinaryTransform } from '../shared/cloudinary';
import { PreshootItem } from '../shared/models';

interface SlideItem {
  url: string;
  caption: string;
  fileType: string;
}

@Component({
  selector: 'app-slideshow',
  templateUrl: './slideshow.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:keydown)': 'onKeydown($event)',
  },
})
export class SlideshowComponent {
  private readonly photosService = inject(PhotosService);
  private readonly preshootService = inject(PreshootService);

  readonly slides = signal<SlideItem[]>([]);
  readonly currentIndex = signal(0);
  readonly isPlaying = signal(true);
  readonly isFullscreen = signal(false);
  readonly isLoading = signal(false);
  readonly errorMessage = signal('');

  constructor() {
    void this.loadSlides();
    void this.enterFullscreen();

    effect(() => {
      if (!this.isPlaying()) {
        return;
      }

      const timer = window.setInterval(() => this.next(), 4000);
      return () => window.clearInterval(timer);
    });
  }

  async loadSlides(): Promise<void> {
    this.isLoading.set(true);
    this.errorMessage.set('');

    try {
      const guestPhotos = await firstValueFrom(this.photosService.getVisiblePhotos());
      const guestSlides = guestPhotos.map((photo) => ({
        url:
          photo.fileType === 'video'
            ? photo.url
            : cloudinaryTransform(photo.url, 1400),
        caption: photo.uploadedBy,
        fileType: photo.fileType ?? 'image',
      }));
      const preshootItems = await firstValueFrom(this.preshootService.getAll());
      const preShootSlides = this.mapPreshootSlides(preshootItems);

      this.slides.set([...guestSlides, ...preShootSlides]);
      this.currentIndex.set(0);
    } catch {
      this.errorMessage.set('Unable to load slideshow right now.');
    } finally {
      this.isLoading.set(false);
    }
  }

  next(): void {
    const items = this.slides();
    if (items.length === 0) {
      return;
    }

    this.currentIndex.update((value) => (value + 1) % items.length);
  }

  previous(): void {
    const items = this.slides();
    if (items.length === 0) {
      return;
    }

    this.currentIndex.update((value) => (value - 1 + items.length) % items.length);
  }

  togglePlay(): void {
    this.isPlaying.update((value) => !value);
  }

  async toggleFullscreen(): Promise<void> {
    if (this.isFullscreen()) {
      await this.exitFullscreen();
      return;
    }

    await this.enterFullscreen();
  }

  private async enterFullscreen(): Promise<void> {
    if (!document.documentElement.requestFullscreen) {
      return;
    }

    try {
      await document.documentElement.requestFullscreen();
      this.isFullscreen.set(true);
    } catch {
      this.isFullscreen.set(false);
    }
  }

  private async exitFullscreen(): Promise<void> {
    if (!document.exitFullscreen) {
      return;
    }

    try {
      await document.exitFullscreen();
      this.isFullscreen.set(false);
    } catch {
      this.isFullscreen.set(false);
    }
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') {
      this.next();
    }
    if (event.key === 'ArrowLeft') {
      this.previous();
    }
    if (event.code === 'Space') {
      this.togglePlay();
    }
    if (event.key.toLowerCase() === 'f') {
      void this.toggleFullscreen();
    }
  }

  private mapPreshootSlides(items: PreshootItem[]): SlideItem[] {
    return items.map((item) => ({
      url: item.fileUrl,
      caption: 'Pre-shoot memory',
      fileType: item.fileType,
    }));
  }
}
