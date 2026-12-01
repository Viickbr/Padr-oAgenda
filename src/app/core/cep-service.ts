import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

// o que o ViaCEP devolve (o DTO)
interface ViaCepDTO {
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: boolean | string;
}

// o que a nossa tela usa
export interface EnderecoCep {
  rua: string;
  bairro: string;
  cidade: string;
  uf: string;
}

@Injectable({
  providedIn: 'root'
})
export class CepService {
  private http = inject(HttpClient);

  buscar(cep: string): Observable<EnderecoCep | null> {
    const digitos = cep.replace(/\D/g, ''); // tira o traço
    return this.http.get<ViaCepDTO>(`https://viacep.com.br/ws/${digitos}/json/`).pipe(
      map((dto) =>
        dto.erro
          ? null // CEP inexistente volta como 200 com { erro: true }: nem todo erro vem como status de erro
          : { rua: dto.logradouro, bairro: dto.bairro, cidade: dto.localidade, uf: dto.uf }
      )
    );
  }
}
