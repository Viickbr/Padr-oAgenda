import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { API_URL } from './api';
import { erroInterceptor } from './erro-interceptor';

describe('erroInterceptor', () => {
  let http: HttpClient;
  let controller: HttpTestingController;
  let router: jasmine.SpyObj<Router>;

  beforeEach(() => {
    localStorage.setItem('token', 'inventado');
    router = jasmine.createSpyObj<Router>('Router', ['navigate']);
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([erroInterceptor])),
        provideHttpClientTesting(),
        { provide: Router, useValue: router }
      ]
    });
    http = TestBed.inject(HttpClient);
    controller = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    controller.verify();
    localStorage.clear();
  });

  it('401: limpa o token, volta para /entrar e repassa o erro à tela', () => {
    let status = 0;
    http.get(`${API_URL}/auth/me`).subscribe({ error: (e) => (status = e.status) });

    controller.expectOne(`${API_URL}/auth/me`).flush({}, { status: 401, statusText: 'Unauthorized' });

    expect(localStorage.getItem('token')).toBeNull();
    expect(router.navigate).toHaveBeenCalledWith(['/entrar']);
    expect(status).toBe(401);
  });

  it('400 (senha errada) passa direto: não mexe no token nem na rota', () => {
    let status = 0;
    http.post(`${API_URL}/auth/login`, {}).subscribe({ error: (e) => (status = e.status) });

    controller.expectOne(`${API_URL}/auth/login`).flush({}, { status: 400, statusText: 'Bad Request' });

    expect(localStorage.getItem('token')).toBe('inventado');
    expect(router.navigate).not.toHaveBeenCalled();
    expect(status).toBe(400);
  });
});
