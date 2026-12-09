import { trilhaDeRaciocinioLogico } from '@/conteudo/raciocinio';
import { contarFormas } from '@/licao/interativas';
import type { Questao, QuestaoDeTabelaVerdade, ValorLogico } from '@/licao/tipos';

/**
 * Conferência das contas de Raciocínio Lógico: cada resposta é refeita por código.
 * Uma conta errada derruba a confiança no app inteiro (docs/superpowers/specs, seção 2).
 */

// ---- Tabela-verdade: avalia a expressão da última coluna em cada linha ----

type No = { op: string; args: No[] } | { variavel: string };

/** Precedência, da mais fraca para a mais forte: ↔, →, ∨ e ⊻, ∧, ¬. */
function analisar(expressao: string): No {
  const fichas = expressao.replace(/\s+/g, '').split('');
  let i = 0;
  const olhar = () => fichas[i];
  const binario = (ops: string[], abaixo: () => No, direita = false): (() => No) => {
    const f = (): No => {
      let esq = abaixo();
      while (ops.includes(olhar())) {
        const op = fichas[i++];
        const dir = direita ? f() : abaixo();
        esq = { op, args: [esq, dir] };
        if (direita) break;
      }
      return esq;
    };
    return f;
  };
  const atomo = (): No => {
    const t = fichas[i++];
    if (t === '¬') return { op: '¬', args: [atomo()] };
    if (t === '(') {
      const dentro = bi();
      if (fichas[i++] !== ')') throw new Error(`parêntese sem fechar em "${expressao}"`);
      return dentro;
    }
    if (t && /[A-Z]/.test(t)) return { variavel: t };
    throw new Error(`símbolo não reconhecido "${t}" em "${expressao}"`);
  };
  const e = binario(['∧'], atomo);
  const ou = binario(['∨', '⊻'], e);
  const se = binario(['→'], ou, true);
  const bi = binario(['↔'], se, true);
  const arvore = bi();
  if (i !== fichas.length) throw new Error(`sobrou "${fichas.slice(i).join('')}" em "${expressao}"`);
  return arvore;
}

function avaliar(no: No, valores: Record<string, boolean>): boolean {
  if ('variavel' in no) {
    if (!(no.variavel in valores)) throw new Error(`a proposição ${no.variavel} não está nas colunas`);
    return valores[no.variavel];
  }
  const [a, b] = no.args.map((x) => avaliar(x, valores));
  switch (no.op) {
    case '¬':
      return !a;
    case '∧':
      return a && b;
    case '∨':
      return a || b;
    case '⊻':
      return a !== b;
    case '→':
      return !a || b;
    case '↔':
      return a === b;
  }
  throw new Error(`conectivo não reconhecido: ${no.op}`);
}

function resultadoCalculado(q: QuestaoDeTabelaVerdade): ValorLogico[] {
  const arvore = analisar(q.colunas[q.colunas.length - 1]);
  const nomes = q.colunas.slice(0, -1);
  return q.linhas.map((linha) => {
    const valores = Object.fromEntries(nomes.map((n, j) => [n, linha[j] === 'V']));
    return avaliar(arvore, valores) ? 'V' : 'F';
  });
}

// ---- Contas numéricas: a conta de cada questão, escrita à mão ----

/** A resposta certa de cada questão numérica, refeita aqui. */
const contas: Record<string, () => number> = {
  // Proposições e tabela-verdade
  'rl-proposicoes-p6-02': () => 2 ** 3,
  'rl-proposicoes-p6-08': () => 2 ** 5,
  // Porcentagem, razão e proporção
  'rl-porcentagem-p1-02': () => 350 * 0.1,
  'rl-porcentagem-p1-05': () => 40 * 0.3,
  'rl-porcentagem-p1-08': () => 80 * 0.15,
  'rl-porcentagem-p2-03': () => 2000 * 1.1,
  'rl-porcentagem-p2-05': () => 250 * (1 - 0.12),
  'rl-porcentagem-p2-09': () => 150 / 1.25,
  'rl-porcentagem-p3-04': () => 200 * 1.1 * 0.9,
  'rl-porcentagem-p3-05': () => 50 * 0.8 * 1.2,
  'rl-porcentagem-p3-08': () => 1000 * 1.1 ** 2,
  'rl-porcentagem-p4-04': () => (12 * 3) / 2,
  'rl-porcentagem-p4-06': () => (35 / (3 + 4)) * 3,
  'rl-porcentagem-p4-09': () => (3.5 * 200) / 100,
  'rl-porcentagem-p5-03': () => (12 / 3) * 5,
  'rl-porcentagem-p5-04': () => (30 / 2) * 7,
  'rl-porcentagem-p5-05': () => (40 / 8) * 14,
  'rl-porcentagem-p5-07': () => (72 / 6) * 15,
  'rl-porcentagem-p5-09': () => (450 / 10) * 24,
  // Inversas: o produto fica constante.
  'rl-porcentagem-p6-03': () => (60 * 4) / 80,
  'rl-porcentagem-p6-05': () => (6 * 10) / 4,
  'rl-porcentagem-p6-07': () => (20 * 15) / 25,
};

function respostaNumerica(q: Questao): number | null {
  switch (q.tipo) {
    case 'regua':
      return q.correta;
    case 'proporcao': {
      const [a, b, c] = q.montagens[0];
      return (b * c) / a;
    }
    case 'passoAPasso':
      return Number(
        q.opcoes[q.correta]
          .replace(/\./g, '')
          .replace(',', '.')
          .replace(/[^\d.-]/g, ''),
      );
    default:
      return null;
  }
}

const todas = trilhaDeRaciocinioLogico.flatMap((m) => [...m.partes.flatMap((p) => p.questoes), ...m.farol]);

describe('Raciocínio Lógico: conferência das respostas', () => {
  it('a trilha tem módulos', () => {
    expect(trilhaDeRaciocinioLogico.length).toBeGreaterThan(0);
  });

  const tabelas = todas.filter((q): q is QuestaoDeTabelaVerdade => q.tipo === 'tabelaVerdade');
  it.each(tabelas.map((q) => [q.id, q] as const))('tabela-verdade %s', (_id, q) => {
    expect(resultadoCalculado(q)).toEqual(q.resultado);
    expect(q.linhas).toHaveLength(2 ** (q.colunas.length - 1));
  });

  it('cada combinatória bate com o último número da explicação', () => {
    todas.forEach((q) => {
      if (q.tipo !== 'combinatoria') return;
      const numeros = q.explicacao.match(/\d+/g) ?? [];
      expect([q.id, contarFormas(q.n, q.p, q.ordemImporta)]).toEqual([q.id, Number(numeros[numeros.length - 1])]);
    });
  });

  const numericas = todas.filter((q) => respostaNumerica(q) !== null);
  it.each(numericas.map((q) => [q.id, q] as const))('conta de %s', (id, q) => {
    const conta = contas[id];
    if (!conta) throw new Error(`falta a conta de ${id} no mapa "contas"`);
    expect(respostaNumerica(q)).toBeCloseTo(conta(), 9);
  });

  it('o mapa de contas não tem questões que não existem', () => {
    const ids = new Set(todas.map((q) => q.id));
    expect(Object.keys(contas).filter((id) => !ids.has(id))).toEqual([]);
  });
});

describe('o avaliador da tabela-verdade', () => {
  it('confere os conectivos básicos', () => {
    const linhas: ValorLogico[][] = [
      ['V', 'V'],
      ['V', 'F'],
      ['F', 'V'],
      ['F', 'F'],
    ];
    const tabela = (exp: string) =>
      resultadoCalculado({ colunas: ['P', 'Q', exp], linhas } as unknown as QuestaoDeTabelaVerdade).join('');
    expect(tabela('P ∧ Q')).toBe('VFFF');
    expect(tabela('P ∨ Q')).toBe('VVVF');
    expect(tabela('P ⊻ Q')).toBe('FVVF');
    expect(tabela('P → Q')).toBe('VFVV');
    expect(tabela('P ↔ Q')).toBe('VFFV');
    expect(tabela('(P → Q) ∧ P')).toBe('VFFF');
    expect(tabela('¬P → Q')).toBe('VVVF');
  });
});
