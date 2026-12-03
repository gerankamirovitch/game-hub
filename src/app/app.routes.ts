import { Routes } from '@angular/router';
import { AuthGuard } from './auth.guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home.page').then((module) => module.HomePage) },
  { path: 'catalog', loadComponent: () => import('./pages/home.page').then((module) => module.HomePage) },
  { path: 'game/:id', loadComponent: () => import('./pages/game.page').then((module) => module.GamePage) },
  { path: 'news', loadComponent: () => import('./pages/news.page').then((module) => module.NewsPage) },
  { path: 'news/:id', loadComponent: () => import('./pages/news.page').then((module) => module.NewsPage) },
  { path: 'login', loadComponent: () => import('./pages/auth.page').then((module) => module.AuthPage) },
  { path: 'register', loadComponent: () => import('./pages/auth.page').then((module) => module.AuthPage) },
  { path: 'profile', canActivate: [AuthGuard], loadComponent: () => import('./pages/profile.page').then((module) => module.ProfilePage) },
  { path: '**', redirectTo: '' },
];
