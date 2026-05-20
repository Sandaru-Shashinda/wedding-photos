import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { PreshootService } from '../../services/preshoot.service';
import { PreshootItem } from '../../shared/models';

interface GalleryItem {
  id: string;
  url: string;
  alt: string;
  fileType: string;
}

@Component({
  selector: 'app-gallery',
  imports: [],
  templateUrl: './gallery.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'onEscape()',
  },
})
export class GalleryComponent implements OnInit {
  private readonly preshootService = inject(PreshootService);

  readonly items = signal<GalleryItem[]>([]);
  readonly isLoading = signal(false);
  readonly errorMessage = signal('');
  readonly selectedItem = signal<GalleryItem | null>(null);

  async ngOnInit(): Promise<void> {
    this.isLoading.set(true);
    this.errorMessage.set('');

    try {
      const data = await firstValueFrom(this.preshootService.getAll());
      this.items.set(this.mapItems(data));
    } catch {
      this.errorMessage.set('Unable to load pre-shoot gallery right now.');
    } finally {
      this.isLoading.set(false);
    }
  }

  open(item: GalleryItem): void {
    this.selectedItem.set(item);
  }

  close(): void {
    this.selectedItem.set(null);
  }

  onEscape(): void {
    this.close();
  }

  private mapItems(items: PreshootItem[]): GalleryItem[] {
    return items.map((item) => ({
      id: item._id ?? item.fileUrl,
      url: item.fileUrl,
      alt: 'Pre-shoot memory',
      fileType: item.fileType,
    }));
  }
}
