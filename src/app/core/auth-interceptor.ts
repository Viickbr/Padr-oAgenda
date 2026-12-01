import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { API_URL } from './api';
import { AuthService } from './auth-service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // 1. Tem crachá?
  const token = inject(AuthService).token();
  // 2. Vai para a NOSSA API? (o token nunca pode ir para outro site, como o ViaCEP)
  const ehNossaApi = req.url.startsWith(API_URL);

  if (!token || !ehNossaApi) {
    return next(req); // passa como veio
  }

  // a chamada chega lacrada: fazemos uma cópia com o crachá e mandamos a cópia
  const comToken = req.clone({
    setHeaders: { Authorization: `Bearer ${token}` }
  });
  return next(comToken);
};
