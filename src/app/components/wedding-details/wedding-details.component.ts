import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'app-wedding-details',
  templateUrl: './wedding-details.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WeddingDetailsComponent {
  readonly details = signal({
    date: '21st May 2026',
    time: '09:30 AM - 04:00 PM',
    venue: 'Avenra Beach Hotel',
    address: 'Hikkaduwa, Sri Lanka',
    mapUrl: 'https://maps.google.com/?q=Avenra+Beach+Hotel+Hikkaduwa',
  });

  readonly timeline = signal([
    {
      title: 'Ceremony',
      time: '09:30 AM - 10:30 AM',
      description: 'An intimate beachfront Poruwa ceremony with ocean breezes and joyful vows.',
    },
    {
      title: 'Reception',
      time: '10:30 AM - 04:00 PM',
      description: 'A golden afternoon of celebration, toasts, and dancing together.',
    },
  ]);
}
