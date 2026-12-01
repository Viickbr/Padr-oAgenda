import { Pipe, PipeTransform } from '@angular/core';

const LIGACAO = [
  'a', 'o', 'as', 'os', 'e', 'de', 'da', 'do', 'das', 'dos',
  'ao', 'aos', 'em', 'na', 'no', 'nas', 'nos', 'para', 'com', 'por'
];

@Pipe({
  name: 'titulo'
})
export class TituloPipe implements PipeTransform {
  transform(texto: string | null | undefined): string {
    if (!texto) return '';

    // só espaços vira lista vazia: não pode quebrar
    const palavras = texto.trim().split(/\s+/).filter((p) => p.length > 0);
    if (palavras.length === 0) return '';

    return palavras
      .map((palavra, i) => {
        const minuscula = palavra.toLowerCase();
        if (i > 0 && LIGACAO.includes(minuscula)) return minuscula;
        return minuscula[0].toUpperCase() + minuscula.slice(1);
      })
      .join(' ');
  }
}
