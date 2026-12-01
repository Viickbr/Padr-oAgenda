import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from './auth-service';

export const erroInterceptor: HttpInterceptorFn = (req, next) => {
  // todo inject() fica no topo: dentro do catchError daria NG0203
  const auth = inject(AuthService);
  const router = inject(Router);

  return next(req).pipe(
    catchError((erro: HttpErrorResponse) => {
      if (erro.status === 401) {
        // crachá vencido ou falso: limpa e volta para o login
        auth.sair();
        router.navigate(['/entrar']);
      }
      // a tela também precisa saber do erro
      return throwError(() => erro);
    })
  );
};
