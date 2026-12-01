import { Component } from '@angular/core';
import { DatePipe, DecimalPipe, UpperCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EVENTOS } from './evento.dados';
import { Evento } from './evento.model';
import { DiasParaPipe } from '../pipes/dias-para-pipe';
import { ResumoPipe } from '../pipes/resumo-pipe';

@Component({
  selector: 'app-evento',
  imports: [DatePipe, UpperCasePipe, DecimalPipe, RouterLink, DiasParaPipe, ResumoPipe],
  templateUrl: './evento.html',
  styleUrl: './evento.css'
})
export class EventoLista {
  eventos: Evento[] = EVENTOS;
}
