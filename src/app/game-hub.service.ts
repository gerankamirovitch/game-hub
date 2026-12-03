import { Injectable, computed, inject, signal } from '@angular/core';
import { Game } from './data';
import { ContentService } from './content.service';

export interface PlayerProfile {
  email: string;
  nickname: string;
  about: string;
  avatar: string;
  password: string;
  language: 'ru' | 'en';
}

export interface Review {
  gameId: string;
  author: string;
  score: number;
  text: string;
  date: string;
}

const DEMO_PROFILE: PlayerProfile = {
  email: 'player@gamehub.ru',
  nickname: 'PixelPilot',
  about: 'Люблю исследовать новые миры и находить истории в неожиданных местах.',
  avatar: 'P',
  password: 'player123',
  language: 'ru',
};

@Injectable({ providedIn: 'root' })
export class GameHubService {
  private readonly content = inject(ContentService);
  private readonly profileState = signal<PlayerProfile | null>(this.read<PlayerProfile | null>('gh-profile', null));
  private readonly favoritesState = signal<string[]>(this.read<string[]>('gh-favorites', []));
  private readonly historyState = signal<string[]>(this.read<string[]>('gh-history', []));
  private readonly reviewsState = signal<Review[]>(this.read<Review[]>('gh-reviews', []));
  private readonly themeState = signal<'dark' | 'light'>(this.read<'dark' | 'light'>('gh-theme', 'dark'));
  private readonly languageState = signal<'ru' | 'en'>(this.read<'ru' | 'en'>('gh-language', 'ru'));

  readonly profile = this.profileState.asReadonly();
  readonly favorites = this.favoritesState.asReadonly();
  readonly history = this.historyState.asReadonly();
  readonly reviews = this.reviewsState.asReadonly();
  readonly theme = this.themeState.asReadonly();
  readonly language = this.languageState.asReadonly();
  readonly isLoggedIn = computed(() => this.profileState() !== null);
  readonly favoriteGames = computed(() => this.content.games.filter((game) => this.favoritesState().includes(game.id)));
  readonly historyGames = computed(() => this.historyState().map((id) => this.content.gameById(id)).filter((game): game is Game => !!game));

  private read<T>(key: string, fallback: T): T {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) as T : fallback;
    } catch {
      return fallback;
    }
  }

  private save<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  }

  signIn(email: string, password: string): boolean {
    const stored = this.read<PlayerProfile[]>('gh-users', []);
    const users = [DEMO_PROFILE, ...stored.filter((user) => user.email !== DEMO_PROFILE.email)];
    const user = users.find((item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password);
    if (!user) return false;
    this.profileState.set(user);
    this.languageState.set(user.language);
    this.save('gh-profile', user);
    return true;
  }

  register(email: string, nickname: string, password: string): boolean {
    const users = this.read<PlayerProfile[]>('gh-users', []);
    if (email.toLowerCase() === DEMO_PROFILE.email || users.some((user) => user.email.toLowerCase() === email.toLowerCase())) return false;
    const user: PlayerProfile = { email, nickname, about: 'Расскажи о своих игровых приключениях.', avatar: nickname.slice(0, 1).toUpperCase(), password, language: 'ru' };
    this.save('gh-users', [...users, user]);
    this.profileState.set(user);
    this.save('gh-profile', user);
    return true;
  }

  signOut(): void {
    this.profileState.set(null);
    localStorage.removeItem('gh-profile');
  }

  updateProfile(changes: Partial<Pick<PlayerProfile, 'nickname' | 'about'>>): void {
    const profile = this.profileState();
    if (!profile) return;
    const updated = { ...profile, ...changes, avatar: changes.nickname?.slice(0, 1).toUpperCase() ?? profile.avatar };
    this.profileState.set(updated);
    this.save('gh-profile', updated);
    const users = this.read<PlayerProfile[]>('gh-users', []);
    this.save('gh-users', users.map((user) => user.email === updated.email ? updated : user));
  }

  toggleFavorite(gameId: string): void {
    const current = this.favoritesState();
    const next = current.includes(gameId) ? current.filter((id) => id !== gameId) : [gameId, ...current];
    this.favoritesState.set(next);
    this.save('gh-favorites', next);
  }

  addToHistory(gameId: string): void {
    const next = [gameId, ...this.historyState().filter((id) => id !== gameId)].slice(0, 12);
    this.historyState.set(next);
    this.save('gh-history', next);
  }

  addReview(review: Review): void {
    const current = this.reviewsState().filter((item) => item.gameId !== review.gameId || item.author !== review.author);
    const next = [review, ...current];
    this.reviewsState.set(next);
    this.save('gh-reviews', next);
  }

  reviewsFor(gameId: string): Review[] {
    return this.reviewsState().filter((item) => item.gameId === gameId);
  }

  setTheme(theme: 'dark' | 'light'): void {
    this.themeState.set(theme);
    this.save('gh-theme', theme);
    document.documentElement.dataset['theme'] = theme;
  }

  setLanguage(language: 'ru' | 'en'): void {
    this.languageState.set(language);
    this.save('gh-language', language);
    const profile = this.profileState();
    if (profile) {
      const updated = { ...profile, language };
      this.profileState.set(updated);
      this.save('gh-profile', updated);
      const users = this.read<PlayerProfile[]>('gh-users', []);
      this.save('gh-users', users.map((user) => user.email === updated.email ? updated : user));
    }
  }
}
