import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Pessoa } from './pessoa/pessoa';
import { Padrao } from './padrao/padrao';
import { EventoLista } from './evento/evento';
import { ParticipantesLista } from './participantes/participantes';
import { Entrar } from './pages/entrar/entrar';
import { Perfil } from './pages/perfil/perfil';
import { NaoEncontrada } from './nao-encontrada/nao-encontrada';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  { path: 'home',   component: Home },
  { path: 'pessoa', component: Pessoa },
  { path: 'padrao', component: Padrao },
  { path: 'entrar', component: Entrar },
  { path: 'perfil', component: Perfil },
  { path: 'eventos', component: EventoLista },
  { path: 'eventos/:id/participantes', component: ParticipantesLista },

  // curinga: precisa ser SEMPRE a ultima rota
  { path: '**', component: NaoEncontrada }
];
