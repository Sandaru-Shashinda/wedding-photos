import { DatePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Observable, firstValueFrom } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { PhotosService } from '../services/photos.service';
import { WishesService } from '../services/wishes.service';
import { Photo } from '../shared/models';
import { Wish } from '../shared/models';

@Component({
  selector: 'app-admin',
  imports: [ReactiveFormsModule, DatePipe],
  templateUrl: './admin.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminComponent implements OnInit {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly photosService = inject(PhotosService);
  private readonly wishesService = inject(WishesService);
  private readonly authService = inject(AuthService);

  readonly photos = signal<Photo[]>([]);
  readonly wishes = signal<Wish[]>([]);
  readonly isLoading = signal(false);
  readonly errorMessage = signal('');
  readonly isAuthorized = signal(false);

  readonly form = this.formBuilder.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]],
  });

  readonly canSubmit = computed(() => this.form.valid);
  readonly totalWishes = computed(() => this.wishes().length);
  readonly totalPhotos = computed(() => this.photos().length);
  readonly reportedPhotos = computed(() => this.photos().filter((photo) => photo.isReported).length);

  ngOnInit(): void {
    this.isAuthorized.set(this.authService.isLoggedIn());
    if (this.isAuthorized()) {
      void this.loadDashboard();
    }
  }

  async submit(): Promise<void> {
    if (!this.form.valid) {
      this.form.markAllAsTouched();
      return;
    }

    this.errorMessage.set('');

    try {
      await firstValueFrom(this.authService.login(this.form.getRawValue()));
      this.authService.setAuthenticated(true);
      this.isAuthorized.set(true);
      await this.loadDashboard();
    } catch {
      this.errorMessage.set('Invalid credentials.');
    }
  }

  async loadDashboard(): Promise<void> {
    this.isLoading.set(true);
    this.errorMessage.set('');

    try {
      const [photos, wishes] = await Promise.all([
        firstValueFrom(this.photosService.getAllPhotos()),
        firstValueFrom(this.wishesService.getWishes()),
      ]);
      this.photos.set(photos);
      this.wishes.set(wishes);
    } catch {
      this.errorMessage.set('Unable to load photos.');
    } finally {
      this.isLoading.set(false);
    }
  }

  async hide(photo: Photo): Promise<void> {
    await this.updatePhoto(photo, (id) => this.photosService.hidePhoto(id));
  }

  async unhide(photo: Photo): Promise<void> {
    await this.updatePhoto(photo, (id) => this.photosService.unhidePhoto(id));
  }

  async remove(photo: Photo): Promise<void> {
    const id = this.getPhotoId(photo);
    if (!id) {
      return;
    }

    const confirmed = window.confirm('Delete this photo?');
    if (!confirmed) {
      return;
    }

    try {
      await firstValueFrom(this.photosService.deletePhoto(id));
      this.photos.update((items) => items.filter((item) => this.getPhotoId(item) !== id));
    } catch {
      this.errorMessage.set('Unable to delete photo.');
    }
  }

  async removeWish(wish: Wish): Promise<void> {
    const id = wish._id;
    if (!id) {
      return;
    }

    const confirmed = window.confirm('Delete this wish?');
    if (!confirmed) {
      return;
    }

    try {
      await firstValueFrom(this.wishesService.deleteWish(id));
      this.wishes.update((items) => items.filter((item) => item._id !== id));
    } catch {
      this.errorMessage.set('Unable to delete wish.');
    }
  }

  private async updatePhoto(
    photo: Photo,
    action: (id: string) => Observable<Photo>
  ): Promise<void> {
    const id = this.getPhotoId(photo);
    if (!id) {
      return;
    }

    try {
      const updated = await firstValueFrom(action(id));
      this.photos.update((items) =>
        items.map((item) => (this.getPhotoId(item) === id ? updated : item))
      );
    } catch {
      this.errorMessage.set('Unable to update photo.');
    }
  }

  private getPhotoId(photo: Photo): string | null {
    return photo._id ?? null;
  }
}
