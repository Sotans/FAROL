import { materias } from '@/conteudo/materias';
import { moduloCrase } from '@/conteudo/portugues/crase';
import type { Modulo } from '@/conteudo/tipos';
import { trilhaDePortugues } from '@/conteudo/trilha';
import { totalDeNos } from '@/estado/modulos';
import { conquistas, faroisAcesos, formatarNumero, resumoDaMateria } from '../resumo';

const [primeiro, segundo] = trilhaDePortugues;

describe('faroisAcesos', () => {
  it('conta os módulos com todos os nós concluídos', () => {
    const modulos = {
      [primeiro.id]: { concluidas: totalDeNos(primeiro), dominadas: [] },
      [segundo.id]: { concluidas: 1, dominadas: [] },
    };
    expect(faroisAcesos(trilhaDePortugues, modulos)).toBe(1);
  });
});

describe('conquistas', () => {
  it('no começo, nenhuma está alcançada', () => {
    const lista = conquistas({
      xp: 0,
      sequencia: 0,
      faroisAcesos: 0,
      modulos: {},
      trilha: trilhaDePortugues,
      fezOMapa: false,
    });
    expect(lista.every((c) => !c.alcancada)).toBe(true);
  });

  it('marca cada conquista pelo seu critério', () => {
    const lista = conquistas({
      xp: 1200,
      sequencia: 7,
      faroisAcesos: 1,
      modulos: { [primeiro.id]: { concluidas: 3, dominadas: [1] } },
      trilha: trilhaDePortugues,
      fezOMapa: true,
    });
    expect(lista.filter((c) => c.alcancada).map((c) => c.id)).toEqual([
      'primeira-licao',
      'mapa',
      'sequencia-7',
      'desafio',
      'farol',
      'xp-1000',
    ]);
  });
});

describe('formatarNumero', () => {
  it('separa os milhares com ponto', () => {
    expect(formatarNumero(0)).toBe('0');
    expect(formatarNumero(1240)).toBe('1.240');
    expect(formatarNumero(1234567)).toBe('1.234.567');
  });
});

describe('faróis de várias matérias', () => {
  it('conta os faróis acesos de todas as matérias', () => {
    const outra = { ...moduloCrase, id: 'rl-teste', materia: 'raciocinioLogico' as const };
    const aceso = (m: Modulo) => ({ concluidas: totalDeNos(m), dominadas: [] });
    expect(faroisAcesos([moduloCrase, outra], { [moduloCrase.id]: aceso(moduloCrase), [outra.id]: aceso(outra) })).toBe(
      2,
    );
  });
});

describe('resumoDaMateria', () => {
  const portugues = materias.find((m) => m.id === 'portugues')!;

  it('sem progresso: nenhum farol, e marca o conteúdo em revisão', () => {
    expect(resumoDaMateria(portugues, {})).toEqual({ acesos: 0, total: 2, emRevisao: true });
  });

  it('conta o farol aceso da Crase', () => {
    const modulos = { [moduloCrase.id]: { concluidas: totalDeNos(moduloCrase), dominadas: [] } };
    expect(resumoDaMateria(portugues, modulos).acesos).toBe(1);
  });
});
