import { Pipe, PipeTransform } from '@angular/core';
import { FormaPagamento } from '../evento/evento.model';

// Record obriga a ter UMA entrada para cada valor de FormaPagamento:
// se alguém criar uma forma nova e esquecer daqui, o TypeScript reclama.
const ROTULOS: Record<FormaPagamento, string> = {
  pix: 'Pix',
  cartao: 'Cartão de crédito',
  boleto: 'Boleto',
  dinheiro: 'Dinheiro',
  '': 'Não informado'
};

@Pipe({
  name: 'formaPagamento'
})
export class FormaPagamentoPipe implements PipeTransform {
  transform(forma: FormaPagamento | null | undefined): string {
    if (!forma) return ROTULOS[''];
    return ROTULOS[forma];
  }
}
