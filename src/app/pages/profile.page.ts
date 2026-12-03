import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Game } from '../data';
import { GameHubService } from '../game-hub.service';

@Component({
  selector: 'app-profile-page',
  imports: [FormsModule, RouterLink],
  templateUrl: './profile.page.html',
  styleUrl: './profile.page.scss',
})
export class ProfilePage {
  readonly hub = inject(GameHubService);
  readonly activeTab = signal<'overview' | 'activity' | 'settings'>('overview');
  readonly editing = signal(false);
  readonly nickname = signal(this.hub.profile()?.nickname ?? '');
  readonly about = signal(this.hub.profile()?.about ?? '');
  readonly savedMessage = signal('');
  private readonly router = inject(Router);

  saveProfile(): void {
    this.hub.updateProfile({ nickname: this.nickname().trim(), about: this.about().trim() });
    this.editing.set(false);
    this.savedMessage.set('Профиль обновлён.');
    setTimeout(() => this.savedMessage.set(''), 2600);
  }

  removeFavorite(game: Game): void { this.hub.toggleFavorite(game.id); }

  signOut(): void {
    this.hub.signOut();
    this.router.navigate(['/']);
  }
}
