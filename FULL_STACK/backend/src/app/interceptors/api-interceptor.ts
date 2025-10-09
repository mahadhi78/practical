import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthServiceService } from '../Services/auth-service.service';

export const ApiInterceptor: HttpInterceptorFn = (req, next) => {
  const authservice = inject(AuthServiceService);
  const token = authservice.getToken();

  if (token) {
    const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });

    return next(authReq);
  }

  return next(req);
};
