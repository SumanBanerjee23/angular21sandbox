import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const validImdbIdGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const id = route.paramMap.get('id') ?? '';
  const valid = /^tt\d+$/.test(id);
  return valid ? true : router.createUrlTree(['/movies']);
};
