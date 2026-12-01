import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EVENTOS, PARTICIPANTES } from '../evento/evento.dados';
import { Evento, Participante } from '../evento/evento.model';
import { DiasParaPipe } from '../pipes/dias-para-pipe';
import { FormaPagamentoPipe } from '../pipes/forma-pagamento-pipe';
import { IniciaisPipe } from '../pipes/iniciais-pipe';
import { MascaraEmailPipe } from '../pipes/mascara-email-pipe';
import { TelefonePipe } from '../pipes/telefone-pipe';

@Component({
  selector: 'app-participantes',
  imports: [
    DatePipe, RouterLink,
    IniciaisPipe, TelefonePipe, FormaPagamentoPipe, DiasParaPipe, MascaraEmailPipe
  ],
  templateUrl: './participantes.html',
  styleUrl: './participantes.css'
})
export class ParticipantesLista {
  private rota = inject(ActivatedRoute);

  private eventoId = Number(this.rota.snapshot.paramMap.get('id'));

  evento: Evento | undefined = EVENTOS.find((e) => e.id === this.eventoId);
  participantes: Participante[] = PARTICIPANTES.filter((p) => p.eventoId === this.eventoId);
}
