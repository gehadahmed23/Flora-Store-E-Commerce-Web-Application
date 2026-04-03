import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);

  return next(req).pipe(
    catchError((error) => {
      if (error.status === 0) {
        alert("request failed, please check your network connection");
      }
      else if (error.status === 401) {
        alert("Unauthorized (401) - Please log in again.");
        router.navigate(['/login']);
      }
      else if (error.status === 404) {
        alert("Resource not found (404)");
      }
      else if (error.status === 500) {
        alert("Internal Server Error (500) - Please try again later.");
      }
      return throwError(() => error);
    })
  );
};
