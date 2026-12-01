import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth-service';

@Component({
  selector: 'app-entrar',
  imports: [FormsModule],
  templateUrl: './entrar.html',
  styleUrl: './entrar.css'
})
export class Entrar {
  private auth = inject(AuthService);
  private router = inject(Router);

  usuario = signal('emilys');
  senha = signal('emilyspass');
  erro = signal('');

  entrar(): void {
    this.erro.set('');
    this.auth.entrar(this.usuario(), this.senha()).subscribe({
      next: () => this.router.navigate(['/perfil']),
      error: () => this.erro.set('Usuário ou senha inválidos.')
    });
  }
}
