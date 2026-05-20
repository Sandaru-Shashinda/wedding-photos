import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  ViewChild,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-music-toggle',
  templateUrl: './music-toggle.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MusicToggleComponent {
  @ViewChild('audioRef') audioRef?: ElementRef<HTMLAudioElement>;

  readonly isPlaying = signal(false);
  readonly isMuted = signal(true);
  readonly audioSrc =
    'https://res.cloudinary.com/denea8v73/video/upload/v1779268362/Edd_Sheeran_-_Perfect__mp3.pm_kmhaoc.mp3';

  async toggle(): Promise<void> {
    const audio = this.audioRef?.nativeElement;
    if (!audio) {
      return;
    }

    if (this.isPlaying()) {
      audio.pause();
      this.isPlaying.set(false);
      return;
    }

    this.isMuted.set(false);
    audio.muted = false;

    try {
      await audio.play();
      this.isPlaying.set(true);
    } catch {
      this.isPlaying.set(false);
    }
  }
}
