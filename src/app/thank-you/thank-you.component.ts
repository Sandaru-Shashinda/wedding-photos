import { NgOptimizedImage } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { PhotosService } from '../services/photos.service';
import { WishesService } from '../services/wishes.service';
import { cloudinaryTransform } from '../shared/cloudinary';
import { preShootImages } from '../shared/preshot-images';
import { Wish, Photo } from '../shared/models';
import { NavbarComponent } from '../components/navbar/navbar.component';
import { FooterComponent } from '../components/footer/footer.component';

@Component({
  selector: 'app-thank-you',
  imports: [NgOptimizedImage, NavbarComponent, FooterComponent],
  templateUrl: './thank-you.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ThankYouComponent implements OnInit {
  private readonly photosService = inject(PhotosService);
  private readonly wishesService = inject(WishesService);

  readonly wishes = signal<Wish[]>([]);
  readonly photos = signal<Photo[]>([]);
  readonly isLoading = signal(false);

  readonly highlightPhotos = computed(() => {
    const guest = this.photos().slice(0, 3).map((photo) => ({
      src: cloudinaryTransform(photo.url, 900),
      alt: photo.uploadedBy,
    }));
    const preshoot = preShootImages.slice(0, 3).map((image) => ({
      src: image.src,
      alt: image.alt,
    }));
    return [...guest, ...preshoot].slice(0, 4);
  });

  async ngOnInit(): Promise<void> {
    this.isLoading.set(true);

    try {
      const [photos, wishes] = await Promise.all([
        firstValueFrom(this.photosService.getVisiblePhotos()),
        firstValueFrom(this.wishesService.getWishes()),
      ]);
      this.photos.set(photos);
      this.wishes.set(wishes.slice(0, 3));
    } finally {
      this.isLoading.set(false);
    }
  }
}
