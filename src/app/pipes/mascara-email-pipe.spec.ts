import { MascaraEmailPipe } from './mascara-email-pipe';

describe('MascaraEmailPipe', () => {
  const pipe = new MascaraEmailPipe();

  it('duas primeiras letras, um * por letra escondida, domínio inteiro', () => {
    expect(pipe.transform('joaozinho@gmail.com')).toBe('jo*******@gmail.com');
  });
  it('usuário curto é todo escondido', () => {
    expect(pipe.transform('ab@x.com')).toBe('**@x.com');
  });
  it('o que não parece e-mail volta como chegou', () => {
    expect(pipe.transform('sem-arroba')).toBe('sem-arroba');
  });
  it('vazio e null', () => {
    expect(pipe.transform('')).toBe('');
    expect(pipe.transform(null)).toBe('');
  });
});
