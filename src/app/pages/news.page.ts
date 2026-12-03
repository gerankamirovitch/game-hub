import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NewsItem } from '../data';
import { ContentService } from '../content.service';

@Component({
  selector: 'app-news-page',
  imports: [RouterLink],
  templateUrl: './news.page.html',
  styleUrl: './news.page.scss',
})
export class NewsPage {
  private readonly content = inject(ContentService);
  readonly articles = this.content.news;
  readonly category = signal('Все материалы');
  readonly categories = ['Все материалы', ...new Set(this.articles.map((item) => item.category))];
  readonly selected = signal<NewsItem | null>(null);
  readonly filteredArticles = computed(() => this.category() === 'Все материалы' ? this.articles : this.articles.filter((item) => item.category === this.category()));

  constructor() {
    inject(ActivatedRoute).paramMap.subscribe((params) => {
      const id = params.get('id');
      this.selected.set(id ? this.content.newsById(id) ?? null : null);
    });
  }
}
