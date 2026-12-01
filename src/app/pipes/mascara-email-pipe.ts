import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mascaraEmail'
})
export class MascaraEmailPipe implements PipeTransform {
  transform(email: string | null | undefined): string {
    if (!email) return '';

    const arroba = email.lastIndexOf('@');
    if (arroba <= 0) return email; // não parece e-mail: devolve como chegou

    const usuario = email.slice(0, arroba);
    const dominio = email.slice(arroba);

    // usuário de até 2 letras: esconde tudo, senão o e-mail inteiro apareceria
    if (usuario.length <= 2) return '*'.repeat(usuario.length) + dominio;

    return usuario.slice(0, 2) + '*'.repeat(usuario.length - 2) + dominio;
  }
}
