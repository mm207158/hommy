import { CanActivateFn, Router } from '@angular/router';
import { AuthServices } from '../../modules/auth/services/auth-services';
import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformServer } from '@angular/common';

export const authGuard: CanActivateFn = (route, state) => {
  const platformId = inject(PLATFORM_ID);

  // Allow navigation during server-side rendering to avoid 404 responses.
  if (isPlatformServer(platformId)) {
    return true;
  }

  const authServices = inject(AuthServices);
  if (authServices.isLoggedIn()) {
    return true;
  }

  const router = inject(Router);
  return router.parseUrl('/login');
};
