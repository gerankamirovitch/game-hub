import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { GameHubService } from '../game-hub.service';

@Component({
  selector: 'app-auth-page',
  imports: [FormsModule, RouterLink],
  templateUrl: './auth.page.html',
  styleUrl: './auth.page.scss',
})
export class AuthPage {
  readonly hub = inject(GameHubService);
  readonly isRegister = signal(false);
  readonly isRecovering = signal(false);
  readonly email = signal('');
  readonly nickname = signal('');
  readonly password = signal('');
  readonly message = signal('');
  private readonly router = inject(Router);
  private readonly returnUrl: string;

  constructor() {
    const route = inject(ActivatedRoute);
    this.isRegister.set(route.snapshot.routeConfig?.path === 'register');
    this.returnUrl = route.snapshot.queryParamMap.get('returnUrl') || '/profile';
  }

  submit(): void {
    this.message.set('');
    if (this.isRecovering()) {
      this.message.set('Если аккаунт существует, инструкция по восстановлению будет отправлена на указанную почту. В демо-версии письма не отправляются.');
      return;
    }
    if (this.isRegister()) {
      const email = this.email().trim().toLowerCase();
      const nickname = this.nickname().trim();
      const password = this.password();
      if (nickname.length < 2) { this.message.set('Ник должен содержать не менее 2 символов.'); return; }
      if (password.length < 6) { this.message.set('Пароль должен содержать не менее 6 символов.'); return; }
      if (!this.hub.register(email, nickname, password)) { this.message.set('Аккаунт с этой почтой уже существует.'); return; }
    } else if (!this.hub.signIn(this.email().trim(), this.password())) {
      this.message.set('Не удалось войти. Проверь почту и пароль.');
      return;
    }
    this.router.navigateByUrl(this.returnUrl);
  }

  useDemoAccount(): void {
    this.email.set('player@gamehub.ru');
    this.password.set('player123');
    if (this.hub.signIn(this.email(), this.password())) this.router.navigateByUrl(this.returnUrl);
  }
}
