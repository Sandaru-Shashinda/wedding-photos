import { NgOptimizedImage } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  signal,
} from '@angular/core';

interface Countdown {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

interface CountdownMilestone {
  label: string;
  target: Date;
}

@Component({
  selector: 'app-landing',
  imports: [NgOptimizedImage],
  templateUrl: './landing.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingComponent implements OnInit, OnDestroy {
  readonly heroImageUrl =
    'https://res.cloudinary.com/denea8v73/image/upload/v1779171092/ChatGPT_Image_May_19_2026_11_41_02_AM_an1niz.png';
  readonly countdown = signal<Countdown>({
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00',
  });
  readonly countdownLabel = signal('To Start The Poruwa Ceromony');
  readonly uploadUrl = 'https://momentswithsamashi.com/upload';

  private intervalId?: ReturnType<typeof setInterval>;
  private readonly milestones: CountdownMilestone[] = [
    {
      label: 'To Start The Poruwa Ceromony',
      target: new Date(2026, 4, 21, 9, 32, 0),
    },
    {
      label: 'To Start Registartion',
      target: new Date(2026, 4, 21, 10, 14, 0),
    },
    {
      label: 'Bar Opening',
      target: new Date(2026, 4, 21, 11, 15, 0),
    },
    {
      label: 'Lunch Buffet',
      target: new Date(2026, 4, 21, 12, 30, 0),
    },
    {
      label: 'Going Away',
      target: new Date(2026, 4, 21, 16, 2, 0),
    },
  ];

  ngOnInit(): void {
    this.updateCountdown();
    this.intervalId = setInterval(() => this.updateCountdown(), 1000);
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  scrollToDetails(): void {
    const section = document.getElementById('details');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  private updateCountdown(): void {
    const now = new Date().getTime();

    const activeMilestone = this.milestones.find((milestone) => milestone.target.getTime() > now);

    if (!activeMilestone) {
      this.countdownLabel.set(this.milestones.at(-1)?.label ?? '');
      this.countdown.set({ days: '00', hours: '00', minutes: '00', seconds: '00' });
      if (this.intervalId) {
        clearInterval(this.intervalId);
      }
      return;
    }

    this.countdownLabel.set(activeMilestone.label);
    const distance = activeMilestone.target.getTime() - now;

    if (distance <= 0) {
      this.countdown.set({ days: '00', hours: '00', minutes: '00', seconds: '00' });
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    this.countdown.set({
      days: String(days).padStart(2, '0'),
      hours: String(hours).padStart(2, '0'),
      minutes: String(minutes).padStart(2, '0'),
      seconds: String(seconds).padStart(2, '0'),
    });
  }
}
