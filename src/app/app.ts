import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { GameHubService } from './game-hub.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly hub = inject(GameHubService);
  readonly mobileMenuOpen = signal(false);
  readonly searchText = signal('');
  private readonly router = inject(Router);

  constructor() {
    document.documentElement.dataset['theme'] = this.hub.theme();
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => this.mobileMenuOpen.set(false));
  }

  submitSearch(): void {
    const query = this.searchText().trim();
    this.router.navigate(['/'], { queryParams: query ? { q: query } : {} });
  }

  toggleTheme(): void {
    this.hub.setTheme(this.hub.theme() === 'dark' ? 'light' : 'dark');
  }
}
