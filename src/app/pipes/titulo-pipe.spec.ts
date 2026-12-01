import { TituloPipe } from './titulo-pipe';

describe('TituloPipe', () => {
  const pipe = new TituloPipe();

  it('mantém palavras de ligação em minúsculo', () => {
    expect(pipe.transform('semana de tecnologia da unijorge'))
      .toBe('Semana de Tecnologia da Unijorge');
  });
  it('maiúsculas viram título; ligação no início fica maiúscula', () => {
    expect(pipe.transform('DE VOLTA AO CAMPUS')).toBe('De Volta ao Campus');
  });
  it('só espaços não quebra', () => {
    expect(pipe.transform('   ')).toBe('');
  });
  it('vazio e null', () => {
    expect(pipe.transform('')).toBe('');
    expect(pipe.transform(null)).toBe('');
  });
});
