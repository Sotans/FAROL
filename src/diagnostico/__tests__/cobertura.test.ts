import { conferirQuestao, type Referencias } from '@/conteudo/conferencia';
import constituicao from '@/conteudo/referencias/constituicao.json';
import lei8112 from '@/conteudo/referencias/lei-8112.json';
import lei8429 from '@/conteudo/referencias/lei-8429.json';

import {
  calcularMapa,
  diagnosticoCobre,
  duracaoDoDiagnostico,
  materiasDoMapa,
  questoesDoDiagnostico,
  type Mapa,
} from '../dados';

describe('diagnosticoCobre', () => {
  it('cobre Português, que tem questões no diagnóstico', () => {
    expect(diagnosticoCobre('portugues')).toBe(true);
  });

  it('cobre Direito Constitucional, que tem 3 questões no diagnóstico', () => {
    expect(diagnosticoCobre('constitucional')).toBe(true);
  });

  it('cobre Direito Administrativo, que tem 3 questões no diagnóstico', () => {
    expect(diagnosticoCobre('administrativo')).toBe(true);
  });

  it('não cobre Raciocínio Lógico, que ainda não tem questões nele', () => {
    expect(diagnosticoCobre('raciocinioLogico')).toBe(false);
  });
});

describe('questões de Administrativo no diagnóstico', () => {
  const doAdministrativo = questoesDoDiagnostico.filter((q) => q.materia === 'administrativo');

  it('são 3, dos níveis 1, 2 e 3', () => {
    expect(doAdministrativo.map((q) => q.nivel)).toEqual([1, 2, 3]);
  });

  it('o diagnóstico fica em dificuldade crescente, com 9 questões', () => {
    const niveis = questoesDoDiagnostico.map((q) => q.nivel);
    expect(niveis).toHaveLength(9);
    expect([...niveis].sort((a, b) => a - b)).toEqual(niveis);
  });

  // A base fica aqui, e não na questão: o tipo das questões do diagnóstico não tem `base`.
  const bases: Record<string, string[]> = {
    'd-ad-1': ['8429:art2.caput'],
    'd-ad-2': ['8112:art5.caput', '8112:art5.I'],
    'd-ad-3': ['8429:art1.p1'],
  };
  const referencias = { cf: constituicao, '8112': lei8112, '8429': lei8429 } as Referencias;

  it.each(doAdministrativo.map((q) => [q.id, q] as const))('%s bate com a letra da lei', (id, q) => {
    expect(bases[id]).toBeDefined();
    expect(conferirQuestao({ ...q, base: bases[id] }, referencias, id)).toEqual([]);
  });

  it('o mapa calculado tem a linha de Administrativo', () => {
    const respostas = doAdministrativo.map((q) => ({ id: q.id, escolhida: q.correta }));
    expect(calcularMapa(respostas).administrativo).toMatchObject({ acertos: 3, total: 3, nivel: 'avancado' });
  });
});

describe('materiasDoMapa', () => {
  const linha = { nivel: 'iniciante' as const, acertos: 0, total: 3, fracao: 0.15, pontoForte: null };

  it('um mapa novo mostra as três matérias, na ordem do diagnóstico', () => {
    expect(materiasDoMapa(calcularMapa([]))).toEqual(['portugues', 'constitucional', 'administrativo']);
  });

  it('um mapa salvo antes de Administrativo mostra só as matérias que tem', () => {
    const antigo = { portugues: linha, constitucional: linha } as unknown as Mapa;
    expect(materiasDoMapa(antigo)).toEqual(['portugues', 'constitucional']);
  });
});

describe('duracaoDoDiagnostico', () => {
  it('diz quantas perguntas o diagnóstico tem e quantos minutos leva, a uns 20 segundos cada', () => {
    expect(duracaoDoDiagnostico()).toBe('9 perguntas, 3 minutos');
  });
});
