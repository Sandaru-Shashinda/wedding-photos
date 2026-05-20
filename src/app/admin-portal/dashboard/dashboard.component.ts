import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { GuestUploadsService } from '../../services/guest-uploads.service';
import { PreshootService } from '../../services/preshoot.service';
import { Photo, PreshootItem } from '../../shared/models';

interface RecentItem {
  id: string;
  label: string;
  createdAt: string;
  fileUrl: string;
  fileType: string;
}

@Component({
  selector: 'app-admin-dashboard',
  imports: [DatePipe],
  templateUrl: './dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent implements OnInit {
  private readonly preshootService = inject(PreshootService);
  private readonly guestUploadsService = inject(GuestUploadsService);

  readonly preshoot = signal<PreshootItem[]>([]);
  readonly guestUploads = signal<Photo[]>([]);
  readonly isLoading = signal(false);
  readonly errorMessage = signal('');

  readonly totalPreshoot = computed(() => this.preshoot().length);
  readonly totalGuestUploads = computed(() => this.guestUploads().length);
  readonly totalVideos = computed(() =>
    this.preshoot().filter((item) => item.fileType === 'video').length +
    this.guestUploads().filter((item) => item.fileType === 'video').length
  );

  readonly recentUploads = computed(() => {
    const preshootItems: RecentItem[] = this.preshoot().map((item) => ({
      id: item._id ?? item.fileUrl,
      label: 'Pre-shoot',
      createdAt: item.createdAt,
      fileUrl: item.fileUrl,
      fileType: item.fileType,
    }));

    const guestItems: RecentItem[] = this.guestUploads().map((item) => ({
      id: item._id ?? item.url,
      label: `Guest: ${item.uploadedBy}`,
      createdAt: item.createdAt,
      fileUrl: item.url,
      fileType: item.fileType ?? 'image',
    }));

    return [...preshootItems, ...guestItems]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 6);
  });

  async ngOnInit(): Promise<void> {
    this.isLoading.set(true);
    this.errorMessage.set('');

    try {
      const [preshoot, guestUploads] = await Promise.all([
        firstValueFrom(this.preshootService.getAll()),
        firstValueFrom(this.guestUploadsService.getAll()),
      ]);
      this.preshoot.set(preshoot);
      this.guestUploads.set(guestUploads);
    } catch {
      this.errorMessage.set('Unable to load dashboard data.');
    } finally {
      this.isLoading.set(false);
    }
  }
}
