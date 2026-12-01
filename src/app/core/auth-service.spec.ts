import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { API_URL } from './api';
import { AuthService } from './auth-service';

describe('AuthService', () => {
  let service: AuthService;
  let controller: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(AuthService);
    controller = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    controller.verify();
    localStorage.clear();
  });

  it('senha certa: guarda o accessToken', () => {
    service.entrar('emilys', 'emilyspass').subscribe();

    const req = controller.expectOne(`${API_URL}/auth/login`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ username: 'emilys', password: 'emilyspass' });
    req.flush({ accessToken: 'eyJ.token' });

    expect(service.token()).toBe('eyJ.token');
  });

  it('senha errada (400): não grava token nenhum', () => {
    service.entrar('emilys', 'errada').subscribe({ error: () => undefined });

    controller
      .expectOne(`${API_URL}/auth/login`)
      .flush({ message: 'Invalid credentials' }, { status: 400, statusText: 'Bad Request' });

    expect(service.token()).toBeNull();
  });

  it('sair apaga o token', () => {
    localStorage.setItem('token', 'x');
    service.sair();
    expect(service.token()).toBeNull();
  });

  it('perfil chama /auth/me', () => {
    service.perfil().subscribe();
    const req = controller.expectOne(`${API_URL}/auth/me`);
    expect(req.request.method).toBe('GET');
    req.flush({});
  });
});
