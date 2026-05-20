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
import { firstValueFrom } from 'rxjs';
import { WishesService } from '../../services/wishes.service';
import { Wish } from '../../shared/models';
import { ToastService } from '../../shared/toast.service';

@Component({
  selector: 'app-wishes',
  imports: [ReactiveFormsModule, DatePipe],
  templateUrl: './wishes.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WishesComponent implements OnInit {
  private static readonly WISHES_PAGE_SIZE = 5;

  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly wishesService = inject(WishesService);
  private readonly toastService = inject(ToastService);

  readonly wishes = signal<Wish[]>([]);
  readonly visibleCount = signal(WishesComponent.WISHES_PAGE_SIZE);
  readonly isLoading = signal(false);
  readonly isSubmitting = signal(false);
  readonly successMessage = signal('');
  readonly errorMessage = signal('');

  readonly visibleWishes = computed(() => this.wishes().slice(0, this.visibleCount()));
  readonly canLoadMoreWishes = computed(() => this.visibleCount() < this.wishes().length);

  readonly form = this.formBuilder.group({
    name: ['', [Validators.required, Validators.maxLength(50)]],
    message: ['', [Validators.required, Validators.maxLength(300)]],
  });

  async ngOnInit(): Promise<void> {
    await this.loadWishes();
  }

  async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    try {
      const newWish = await firstValueFrom(
        this.wishesService.createWish(this.form.getRawValue())
      );
      this.wishes.update((items) => [newWish, ...items]);
      this.form.reset({ name: '', message: '' });
      this.successMessage.set('Your wish has been shared. Thank you.');
      this.toastService.show('Wish sent successfully.', 'success');
    } catch {
      this.errorMessage.set('Unable to send your wish. Please try again.');
      this.toastService.show('Unable to send your wish.', 'error');
    } finally {
      this.isSubmitting.set(false);
    }
  }

  loadMoreWishes(): void {
    const nextCount = this.visibleCount() + WishesComponent.WISHES_PAGE_SIZE;
    this.visibleCount.set(Math.min(nextCount, this.wishes().length));
  }

  private async loadWishes(): Promise<void> {
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.visibleCount.set(WishesComponent.WISHES_PAGE_SIZE);

    try {
      const wishes = await firstValueFrom(this.wishesService.getWishes());
      this.wishes.set(wishes);
    } catch {
      this.errorMessage.set('Unable to load wishes right now.');
    } finally {
      this.isLoading.set(false);
    }
  }
}
