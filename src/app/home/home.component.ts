import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NavbarComponent } from '../components/navbar/navbar.component';
import { LandingComponent } from '../components/landing/landing.component';
import { WeddingDetailsComponent } from '../components/wedding-details/wedding-details.component';
import { GalleryComponent } from '../components/gallery/gallery.component';
import { WishesComponent } from '../components/wishes/wishes.component';
import { UploadPhotoComponent } from '../components/upload-photo/upload-photo.component';
import { GuestGalleryComponent } from '../components/guest-gallery/guest-gallery.component';
import { FooterComponent } from '../components/footer/footer.component';
import { RevealOnScrollDirective } from '../shared/reveal-on-scroll.directive';

@Component({
  selector: 'app-home',
  imports: [
    NavbarComponent,
    LandingComponent,
    WeddingDetailsComponent,
    GalleryComponent,
    WishesComponent,
    UploadPhotoComponent,
    GuestGalleryComponent,
    FooterComponent,
    RevealOnScrollDirective,
  ],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {}
