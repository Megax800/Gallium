import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserLoginService } from '../services/userLoginService';
import { User } from '../services/user';
import { catchError, map, of } from 'rxjs';

export const authGuard: CanActivateFn = (route, state) => {
  const userLoginService = inject(UserLoginService);
  const userService = inject(User);
  const router = inject(Router);
  if (!userLoginService.isLogged()) {
    return router.parseUrl('/login');
  }
  return userService.validateToken().pipe(
    map((valid) => {
      if (valid) {
        return true;
      }
      userLoginService.logout();
      return router.parseUrl('/login');
    }),
    catchError(() => {
      userLoginService.logout();
      return of(router.parseUrl('/login'));
    }),
  );
};
