import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth-service';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const _route = inject(Router);
  const toastr = inject(ToastrService);

  if (!authService.currentUserValue) {
    toastr.error('You must be logged in to access this page.', 'Access Denied');
    _route.navigate(['/login']);
    return false;
  }

  return true;
};
