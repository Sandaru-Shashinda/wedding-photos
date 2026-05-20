import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UploadPhotoComponent } from '../components/upload-photo/upload-photo.component';
import { GuestGalleryComponent } from '../components/guest-gallery/guest-gallery.component';
import { FooterComponent } from '../components/footer/footer.component';
import { NavbarComponent } from '../components/navbar/navbar.component';
import { RevealOnScrollDirective } from '../shared/reveal-on-scroll.directive';

@Component({
  selector: 'app-upload-page',
  imports: [
    NavbarComponent,
    UploadPhotoComponent,
    GuestGalleryComponent,
    FooterComponent,
    RevealOnScrollDirective,
  ],
  templateUrl: './upload-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UploadPageComponent {}
