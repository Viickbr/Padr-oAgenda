import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { CepService, EnderecoCep } from './cep-service';

describe('CepService', () => {
  let service: CepService;
  let controller: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(CepService);
    controller = TestBed.inject(HttpTestingController);
  });

  afterEach(() => controller.verify());

  it('tira o traço, chama o ViaCEP e traduz o DTO (localidade vira cidade)', () => {
    let resultado = null as EnderecoCep | null;
    service.buscar('40140-110').subscribe((e) => (resultado = e));

    controller.expectOne('https://viacep.com.br/ws/40140110/json/').flush({
      logradouro: 'Avenida Sete de Setembro',
      bairro: 'Barra',
      localidade: 'Salvador',
      uf: 'BA'
    });

    expect(resultado).toEqual({
      rua: 'Avenida Sete de Setembro',
      bairro: 'Barra',
      cidade: 'Salvador',
      uf: 'BA'
    });
  });

  it('CEP inexistente volta com 200 e { erro } e vira null', () => {
    let resultado: EnderecoCep | null | undefined;
    service.buscar('99999-999').subscribe((e) => (resultado = e));

    controller.expectOne('https://viacep.com.br/ws/99999999/json/').flush({ erro: 'true' });

    expect(resultado).toBeNull();
  });
});
