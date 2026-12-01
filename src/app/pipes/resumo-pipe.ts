import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'resumo'
})
export class ResumoPipe implements PipeTransform {
  transform(texto: string | null | undefined, limite: number = 30): string {
    if (!texto) return '';
    if (texto.length <= limite) return texto;

    // olha um caractere além do limite: se for espaço, a palavra coube inteira
    let corte = texto.slice(0, limite + 1);
    if (!/\s/.test(corte[limite])) {
      const ultimoEspaco = corte.search(/\s\S*$/);
      // palavra única maior que o limite: corta seco
      corte = ultimoEspaco > 0 ? corte.slice(0, ultimoEspaco) : corte.slice(0, limite);
    } else {
      corte = corte.slice(0, limite);
    }
    return corte.trimEnd() + '…';
  }
}
