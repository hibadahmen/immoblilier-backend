import { HttpInterceptorFn } from '@angular/common/http';

// Ajoute  Authorization: Bearer <token>  à chaque requête
export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');

  if (token) {
    req = req.clone({
      setHeaders: { Authorization: 'Bearer ' + token }
    });
  }
  return next(req);
};
