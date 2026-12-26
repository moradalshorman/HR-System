import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Dialog } from './dialog';
import { LanguageService } from './language-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Dialog],
  templateUrl: './app.html'
})
export class App {
  language = inject(LanguageService);
  t = this.language.t;
  menuOpen = signal(true);

  toggleMenu() {
    this.menuOpen.set(!this.menuOpen());
  }
}