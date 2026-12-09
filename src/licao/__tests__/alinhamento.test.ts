import { questoesDeDemonstracao } from '@/conteudo/demonstracao';
import { trilhaDePortugues } from '@/conteudo/trilha';
import { alinhamentoDaResposta } from '../tipos';

const todas = [...questoesDeDemonstracao, ...trilhaDePortugues.flatMap((m) => m.partes.flatMap((p) => p.questoes))];
const umaDo = (tipo: string) => {
  const q = todas.find((x) => x.tipo === tipo);
  if (!q) throw new Error(`sem questão do tipo ${tipo}`);
  return q;
};

describe('alinhamentoDaResposta', () => {
  it('questões de escolha ficam no centro do espaço livre', () => {
    expect(alinhamentoDaResposta(umaDo('multipla'))).toBe('centro');
    expect(alinhamentoDaResposta(umaDo('certoErrado'))).toBe('centro');
  });

  it('questões de arrastar e montar ficam logo abaixo do enunciado', () => {
    expect(alinhamentoDaResposta(umaDo('classificar'))).toBe('topo');
    expect(alinhamentoDaResposta(umaDo('ordenar'))).toBe('topo');
    expect(alinhamentoDaResposta(umaDo('ligarPares'))).toBe('topo');
  });
});
