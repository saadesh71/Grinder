import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';

import { Auth } from './auth.service';

/**
 * Blocks every page but /login when Supabase is configured and nobody is
 * signed in. In local-only builds there is no auth, so this always passes.
 */
export const authGuard: CanActivateFn = (_route, state) => {
  const auth = inject(Auth);
  const router = inject(Router);

  if (auth.signedIn()) return true;

  return router.createUrlTree(['/login'], {
    queryParams: state.url === '/dashboard' ? undefined : { redirectTo: state.url },
  });
};

/** Keeps a signed-in user off the login page. */
export const guestGuard: CanActivateFn = () => {
  const auth = inject(Auth);
  const router = inject(Router);
  return auth.signedIn() ? router.createUrlTree(['/dashboard']) : true;
};
