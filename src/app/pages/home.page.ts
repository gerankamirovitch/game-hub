import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Game, GENRES, PLATFORMS } from '../data';
import { GameHubService } from '../game-hub.service';
import { ContentService } from '../content.service';

@Component({
  selector: 'app-home-page',
  imports: [FormsModule, RouterLink],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export class HomePage {
  readonly hub = inject(GameHubService);
  private readonly content = inject(ContentService);
  readonly games = this.content.games;
  readonly featuredGame = this.games.find((game) => game.id === 'starfall-protocol')!;
  readonly leadArticle = this.content.news[0];
  readonly genres = GENRES;
  readonly platforms = PLATFORMS;
  readonly query = signal('');
  readonly genre = signal('Все жанры');
  readonly platform = signal('Все платформы');
  readonly year = signal('Любой год');
  readonly minScore = signal(0);
  readonly sort = signal('popular');
  readonly visibleCount = signal(6);
  readonly sortedGames = computed(() => {
    let result = this.games.filter((game) => {
      const matchesQuery = game.title.toLocaleLowerCase().includes(this.query().trim().toLocaleLowerCase());
      const matchesGenre = this.genre() === 'Все жанры' || game.genre === this.genre();
      const matchesPlatform = this.platform() === 'Все платформы' || game.platform.includes(this.platform());
      const matchesYear = this.year() === 'Любой год' || game.year === Number(this.year());
      return matchesQuery && matchesGenre && matchesPlatform && matchesYear && game.score >= this.minScore();
    });
    if (this.sort() === 'rating') result = [...result].sort((a, b) => b.score - a.score);
    if (this.sort() === 'alphabet') result = [...result].sort((a, b) => a.title.localeCompare(b.title, 'ru'));
    if (this.sort() === 'newest') result = [...result].sort((a, b) => b.year - a.year);
    if (this.sort() === 'popular') result = [...result].sort((a, b) => Number.parseFloat(b.players) - Number.parseFloat(a.players));
    return result;
  });
  readonly visibleGames = computed(() => this.sortedGames().slice(0, this.visibleCount()));
  private searchTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(ActivatedRoute).queryParamMap.subscribe((params) => {
      this.query.set(params.get('q') ?? '');
      if (params.get('q')) document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  toggleFavorite(gameId: string, event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.hub.toggleFavorite(gameId);
  }

  clearFilters(): void {
    this.query.set('');
    this.genre.set('Все жанры');
    this.platform.set('Все платформы');
    this.year.set('Любой год');
    this.minScore.set(0);
  }

  trackGame(_: number, game: Game): string { return game.id; }

  scheduleSearch(value: string): void {
    clearTimeout(this.searchTimer);
    this.searchTimer = setTimeout(() => this.query.set(value), 250);
  }
}
