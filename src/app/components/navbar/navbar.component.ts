import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:scroll)': 'onScroll()',
  },
})
export class NavbarComponent {
  readonly isScrolled = signal(false);
  readonly isMenuOpen = signal(false);
  readonly headerClass = computed(() =>
    `fixed top-0 z-50 w-full transition duration-300 ${
      this.isScrolled() ? 'bg-white/90 shadow-card backdrop-blur-lg' : 'bg-transparent'
    }`
  );

  onScroll(): void {
    this.isScrolled.set(window.scrollY > 16);
  }

  toggleMenu(): void {
    this.isMenuOpen.update((value) => !value);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  scrollTo(sectionId: string): void {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      this.closeMenu();
    }
  }
}
