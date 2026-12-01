import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService, Perfil as PerfilUsuario } from '../../core/auth-service';
import { CepService, EnderecoCep } from '../../core/cep-service';

@Component({
  selector: 'app-perfil',
  imports: [FormsModule],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css'
})
export class Perfil {
  private auth = inject(AuthService);
  private cepService = inject(CepService);

  perfil = signal<PerfilUsuario | null>(null);
  cep = signal('40140-110');
  endereco = signal<EnderecoCep | null>(null);
  mensagemCep = signal('');

  constructor() {
    // se o crachá for inválido, o erroInterceptor já cuida de voltar para /entrar
    this.auth.perfil().subscribe({
      next: (p) => this.perfil.set(p),
      error: () => this.perfil.set(null)
    });
  }

  buscarCep(): void {
    this.endereco.set(null);
    this.mensagemCep.set('');

    if (this.cep().replace(/\D/g, '').length !== 8) {
      this.mensagemCep.set('O CEP deve ter 8 dígitos.');
      return;
    }

    this.cepService.buscar(this.cep()).subscribe({
      next: (e) => {
        if (e) this.endereco.set(e);
        else this.mensagemCep.set('CEP não encontrado.');
      },
      error: () => this.mensagemCep.set('Não foi possível buscar o CEP.')
    });
  }
}
