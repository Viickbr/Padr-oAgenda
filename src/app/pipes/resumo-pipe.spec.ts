import { ResumoPipe } from './resumo-pipe';

describe('ResumoPipe', () => {
  const pipe = new ResumoPipe();
  const longo = 'Semana de Tecnologia da Unijorge com palestras e oficinas';

  it('sem parâmetro corta em 30 sem partir palavra', () => {
    expect(pipe.transform(longo)).toBe('Semana de Tecnologia da…');
  });
  it('com parâmetro', () => {
    expect(pipe.transform(longo, 40)).toBe('Semana de Tecnologia da Unijorge com…');
  });
  it('texto curto não ganha reticências', () => {
    expect(pipe.transform('Curto')).toBe('Curto');
  });
  it('palavra única maior que o limite: corta seco', () => {
    expect(pipe.transform('Supercalifragilistico', 5)).toBe('Super…');
  });
  it('vazio e null', () => {
    expect(pipe.transform('')).toBe('');
    expect(pipe.transform(null)).toBe('');
  });
});
