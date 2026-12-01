import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { API_URL } from './api';
import { authInterceptor } from './auth-interceptor';

describe('authInterceptor', () => {
  let http: HttpClient;
  let controller: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting()
      ]
    });
    http = TestBed.inject(HttpClient);
    controller = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    controller.verify();
    localStorage.clear();
  });

  it('põe o Authorization na chamada para a nossa API quando há token', () => {
    localStorage.setItem('token', 'abc123');
    http.get(`${API_URL}/auth/me`).subscribe();

    const req = controller.expectOne(`${API_URL}/auth/me`);
    expect(req.request.headers.get('Authorization')).toBe('Bearer abc123');
    req.flush({});
  });

  it('NÃO põe o Authorization na chamada para outro site (ViaCEP)', () => {
    localStorage.setItem('token', 'abc123');
    http.get('https://viacep.com.br/ws/40140110/json/').subscribe();

    const req = controller.expectOne('https://viacep.com.br/ws/40140110/json/');
    expect(req.request.headers.has('Authorization')).toBeFalse();
    req.flush({});
  });

  it('não põe o Authorization quando não há token', () => {
    http.get(`${API_URL}/auth/me`).subscribe();

    const req = controller.expectOne(`${API_URL}/auth/me`);
    expect(req.request.headers.has('Authorization')).toBeFalse();
    req.flush({});
  });
});
