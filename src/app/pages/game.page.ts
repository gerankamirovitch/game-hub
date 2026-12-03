import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Game } from '../data';
import { GameHubService } from '../game-hub.service';
import { ContentService } from '../content.service';

@Component({
  selector: 'app-game-page',
  imports: [DatePipe, FormsModule, RouterLink],
  templateUrl: './game.page.html',
  styleUrl: './game.page.scss',
})
export class GamePage {
  readonly hub = inject(GameHubService);
  readonly games = inject(ContentService).games;
  readonly game: Game | undefined;
  readonly galleryIndex = signal(0);
  readonly selectedRating = signal(5);
  readonly reviewText = signal('');
  readonly notice = signal('');
  readonly reviewList = computed(() => this.game ? this.hub.reviewsFor(this.game.id) : []);
  readonly averageScore = computed(() => {
    const reviews = this.reviewList();
    return reviews.length ? reviews.reduce((sum, item) => sum + item.score * 2, 0) / reviews.length : this.game?.score ?? 0;
  });
  readonly relatedGames: Game[];

  reviewCountLabel(): string {
    const count = this.reviewList().length;
    const lastTwoDigits = count % 100;
    const lastDigit = count % 10;
    const word = lastTwoDigits >= 11 && lastTwoDigits <= 14 ? 'отзывов' : lastDigit === 1 ? 'отзыв' : lastDigit >= 2 && lastDigit <= 4 ? 'отзыва' : 'отзывов';
    return `${count} ${word}`;
  }

  constructor() {
    const id = inject(ActivatedRoute).snapshot.paramMap.get('id');
    this.game = this.games.find((item) => item.id === id);
    this.relatedGames = this.games.filter((item) => item.id !== id && (item.genre === this.game?.genre || item.platform.some((platform) => this.game?.platform.includes(platform)))).slice(0, 3);
    if (this.game) this.hub.addToHistory(this.game.id);
  }

  nextScreenshot(direction: number): void {
    const count = this.game?.screenshots.length ?? 1;
    this.galleryIndex.update((index) => (index + direction + count) % count);
  }

  toggleFavorite(): void {
    if (this.game) this.hub.toggleFavorite(this.game.id);
  }

  submitReview(): void {
    if (!this.game || !this.hub.profile()) {
      this.notice.set('Чтобы оставить отзыв, войди в аккаунт или создай новый.');
      return;
    }
    const text = this.reviewText().trim();
    if (text.length < 8) {
      this.notice.set('Добавь несколько слов — отзыв должен содержать не менее 8 символов.');
      return;
    }
    this.hub.addReview({ gameId: this.game.id, author: this.hub.profile()!.nickname, score: this.selectedRating(), text, date: new Date().toISOString() });
    this.reviewText.set('');
    this.notice.set('Отзыв сохранён. Спасибо, что поделился впечатлениями!');
  }
}
