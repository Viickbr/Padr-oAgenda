import { DiasParaPipe } from './dias-para-pipe';

describe('DiasParaPipe', () => {
  const pipe = new DiasParaPipe();
  // a tabela supõe que hoje é 10/11/2026 (o mês do Date começa em 0)
  const hoje = new Date(2026, 10, 10);

  it('hoje', () => expect(pipe.transform('2026-11-10', hoje)).toBe('Hoje'));
  it('amanhã', () => expect(pipe.transform('2026-11-11', hoje)).toBe('Amanhã'));
  it('faltam 10 dias', () => {
    expect(pipe.transform('2026-11-20', hoje)).toBe('Faltam 10 dias');
  });
  it('faltam 21 dias', () => {
    expect(pipe.transform('2026-12-01', hoje)).toBe('Faltam 21 dias');
  });
  it('encerrado', () => {
    expect(pipe.transform('2026-11-09', hoje)).toBe('Encerrado');
  });
  it('vazio', () => {
    expect(pipe.transform('', hoje)).toBe('');
  });
  it('não depende do horário de "hoje" (fim do dia)', () => {
    expect(pipe.transform('2026-11-10', new Date(2026, 10, 10, 23, 59))).toBe('Hoje');
  });
});
