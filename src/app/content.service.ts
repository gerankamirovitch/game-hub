import { Injectable } from '@angular/core';
import { Game, GAMES, NEWS, NewsItem } from './data';

@Injectable({ providedIn: 'root' })
export class ContentService {
  readonly games = GAMES;
  readonly news = NEWS;

  gameById(id: string | null | undefined): Game | undefined {
    return this.games.find((game) => game.id === id);
  }

  newsById(id: string | null | undefined): NewsItem | undefined {
    return this.news.find((item) => item.id === id);
  }
}
