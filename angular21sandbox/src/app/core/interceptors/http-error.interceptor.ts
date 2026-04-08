import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const httpErrorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let message = 'Something went wrong.';

      if (error.status === 0) {
        message = 'Network error. Check your internet connection.';
      } else if (error.status >= 500) {
        message = 'Server error. Please try again later.';
      } else if (typeof error.error === 'object' && error.error?.Error) {
        message = String(error.error.Error);
      }

      return throwError(() => new Error(message));
    })
  );
};
