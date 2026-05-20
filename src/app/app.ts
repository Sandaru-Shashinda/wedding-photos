import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastComponent } from './components/toast/toast.component';
import { MusicToggleComponent } from './components/music-toggle/music-toggle.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ToastComponent, MusicToggleComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
}
