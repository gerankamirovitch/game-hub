import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { GameHubService } from './game-hub.service';

export const AuthGuard: CanActivateFn = () => {
  const hub = inject(GameHubService);
  return hub.isLoggedIn() || inject(Router).createUrlTree(['/login'], { queryParams: { returnUrl: '/profile' } });
};
