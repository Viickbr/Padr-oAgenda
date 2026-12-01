import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { API_URL } from './api';

export interface RespostaLogin {
  accessToken: string;
}

export interface Perfil {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);

  entrar(usuario: string, senha: string): Observable<RespostaLogin> {
    return this.http
      .post<RespostaLogin>(`${API_URL}/auth/login`, { username: usuario, password: senha })
      .pipe(
        // "dar uma olhada sem mudar": a resposta segue igual e o token fica guardado.
        // Com a senha errada (400) o tap nunca roda, então nada é gravado.
        tap((r) => localStorage.setItem('token', r.accessToken))
      );
  }

  // repare: o serviço não fala de token. Quem põe o header é o authInterceptor.
  perfil(): Observable<Perfil> {
    return this.http.get<Perfil>(`${API_URL}/auth/me`);
  }

  token(): string | null {
    return localStorage.getItem('token');
  }

  sair(): void {
    localStorage.removeItem('token');
  }
}
