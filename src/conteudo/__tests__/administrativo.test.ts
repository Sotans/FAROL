import { readdirSync, readFileSync } from 'fs';
import path from 'path';

import { conferirQuestao, type Referencias } from '../conferencia';
import { carregarRascunho } from '../rascunho';
import { ensina } from '../testes/ensina';
import constituicao from '../referencias/constituicao.json';
import lei14133 from '../referencias/lei-14133.json';
import lei5172 from '../referencias/lei-5172.json';
import lei8112 from '../referencias/lei-8112.json';
import lei8429 from '../referencias/lei-8429.json';
import lei9784 from '../referencias/lei-9784.json';
import leiDl200 from '../referencias/lei-dl200.json';

/**
 * Cada questão de Direito Administrativo (rascunhos da-*) conferida contra o texto oficial das leis
 * guardado em referencias/ (doc 20 e spec de 2026-12-09).
 */
const pasta = path.join(__dirname, '..', 'rascunhos');
const DOC_21 = path.join(__dirname, '..', '..', '..', 'docs', '21-doutrina-para-revisar.md');
const arquivos = readdirSync(pasta).filter((a) => /^da-.*\.json$/.test(a));
const referencias = {
  cf: constituicao,
  '8112': lei8112,
  '8429': lei8429,
  '14133': lei14133,
  '9784': lei9784,
  '5172': lei5172,
  dl200: leiDl200,
} as Referencias;

type Questao = Record<string, unknown>;
type Rascunho = { id: string; partes: { questoes: Questao[] }[]; farol: Questao[] };

const ler = (arquivo: string) => JSON.parse(readFileSync(path.join(pasta, arquivo), 'utf8')) as Rascunho;
const todas = (r: Rascunho): [string, Questao][] => [
  ...r.partes.flatMap((p, i) => p.questoes.map((q, j): [string, Questao] => [`${r.id} p${i + 1}-${j + 1}`, q])),
  ...r.farol.map((q, j): [string, Questao] => [`${r.id} farol-${j + 1}`, q]),
];

/** Junta todo o texto que a pessoa lê numa questão. */
function textos(q: Questao): string[] {
  return Object.values(q).flatMap((v) =>
    typeof v === 'string' ? [v] : Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [],
  );
}

describe('rascunhos de Direito Administrativo', () => {
  it('existe o rascunho da Lei 8.112', () => {
    expect(arquivos).toContain('da-lei-8112.json');
  });

  it('existe o rascunho de Processo administrativo', () => {
    expect(arquivos).toContain('da-processo.json');
  });

  it('existe o rascunho de Organização administrativa', () => {
    expect(arquivos).toContain('da-organizacao.json');
  });

  it('existe o rascunho de Responsabilidade civil do Estado', () => {
    expect(arquivos).toContain('da-responsabilidade.json');
  });

  it('existe o rascunho de Controle da administração', () => {
    expect(arquivos).toContain('da-controle.json');
  });

  it.each(arquivos)('%s: não ensina que o Judiciário revoga ato administrativo', (arquivo) => {
    const juizRevoga = /(judiciário|juiz)[^.]*revog/i;
    const erradas = todas(ler(arquivo))
      .filter(([, q]) => ensina(q, juizRevoga))
      .map(([onde]) => onde);
    expect(erradas).toEqual([]);
  });

  it.each(arquivos)(
    '%s: não ensina que o Tribunal de Contas julga as contas do Presidente (CF, art. 71, I)',
    (arquivo) => {
      const tcJulgaPresidente = /(Tribunal de Contas|TCU)[^.]*\bjulga[^.]*contas[^.]*Presidente/i;
      const erradas = todas(ler(arquivo))
        .filter(([, q]) => ensina(q, tcJulgaPresidente))
        .map(([onde]) => onde);
      expect(erradas).toEqual([]);
    },
  );

  it.each(arquivos)('%s: não ensina risco integral como regra geral', (arquivo) => {
    const riscoIntegralRegra = /risco integral[^.]*regra geral|regra geral[^.]*risco integral/i;
    const erradas = todas(ler(arquivo))
      .filter(([, q]) => ensina(q, riscoIntegralRegra))
      .map(([onde]) => onde);
    expect(erradas).toEqual([]);
  });

  it.each(arquivos)('%s: não ensina que estatal é criada por lei (CF, art. 37, XIX: a lei autoriza)', (arquivo) => {
    const criadaPorLei = /(empresas? públicas?|economia mista)[^.]*criad[ao]s? por lei/i;
    const erradas = todas(ler(arquivo))
      .filter(([, q]) => ensina(q, criadaPorLei))
      .map(([onde]) => onde);
    expect(erradas).toEqual([]);
  });

  it.each(arquivos)('%s: toda questão bate com a letra da lei', (arquivo) => {
    const problemas = todas(ler(arquivo)).flatMap(([onde, q]) => conferirQuestao(q, referencias, onde));
    expect(problemas).toEqual([]);
  });

  it.each(arquivos)('%s: toda chave da base diz de que lei é', (arquivo) => {
    const semPrefixo = todas(ler(arquivo)).flatMap(([onde, q]) =>
      ((q.base as string[]) ?? [])
        .filter((b) => !/^(cf|8112|8429|14133|9784|5172|dl200|doutrina|jurisprudencia):/.test(b))
        .map((b) => `${onde}: ${b}`),
    );
    expect(semPrefixo).toEqual([]);
  });

  it.each(arquivos)('%s: nenhuma questão liga a estabilidade a 24 meses ou a dois anos', (arquivo) => {
    const erradas = todas(ler(arquivo)).flatMap(([onde, q]) =>
      textos(q)
        .filter((t) => /estáve|estabilidade/i.test(t) && /24|vinte e quatro|dois anos|2 \(dois\)/i.test(t))
        .map((t) => `${onde}: ${t}`),
    );
    expect(erradas).toEqual([]);
  });

  it.each(arquivos)('%s: nenhuma questão cobra o valor da dispensa, que um decreto atualiza todo ano', (arquivo) => {
    const comValor = todas(ler(arquivo)).flatMap(([onde, q]) =>
      textos(q)
        .filter((t) => /100\.000|50\.000|cem mil|cinquenta mil/i.test(t))
        .map((t) => `${onde}: ${t}`),
    );
    expect(comValor).toEqual([]);
  });

  it.each(arquivos)('%s: a lacuna só fala em Constituição quando o texto é da Constituição', (arquivo) => {
    const erradas = todas(ler(arquivo))
      .filter(([, q]) => q.tipo === 'lacunaLei' && /Constituição/.test(String(q.enunciado)))
      .filter(([, q]) => !(q.base as string[]).every((b) => b.startsWith('cf:')))
      .map(([onde, q]) => `${onde}: ${String(q.enunciado)}`);
    expect(erradas).toEqual([]);
  });

  it.each(arquivos)('%s: toda questão de doutrina ou jurisprudência está na lista do fundador (doc 21)', (arquivo) => {
    const lista = readFileSync(DOC_21, 'utf8');
    const fora = todas(ler(arquivo))
      .filter(([, q]) => (q.base as string[]).some((b) => /^(doutrina|jurisprudencia):/.test(b)))
      .filter(([onde]) => !lista.includes(`\`${onde}\``))
      .map(([onde]) => onde);
    expect(fora).toEqual([]);
  });

  it.each(arquivos)('%s: toda questão de jurisprudência está na seção Jurisprudência do seu módulo', (arquivo) => {
    const r = ler(arquivo);
    const lista = readFileSync(DOC_21, 'utf8');
    const inicio = lista.indexOf(`(\`${r.id}\`)`);
    const fim = lista.indexOf('\n## ', inicio);
    const modulo = inicio < 0 ? '' : lista.slice(inicio, fim < 0 ? undefined : fim);
    const secao = modulo.includes('### Jurisprudência') ? modulo.slice(modulo.indexOf('### Jurisprudência')) : '';
    const fora = todas(r)
      .filter(([, q]) => (q.base as string[]).some((b) => b.startsWith('jurisprudencia:')))
      .filter(([onde]) => !secao.includes(`\`${onde}\``))
      .map(([onde]) => onde);
    expect(fora).toEqual([]);
  });

  it.each(arquivos)('%s: passa no validador dos módulos', (arquivo) => {
    expect(() => carregarRascunho(ler(arquivo))).not.toThrow();
  });
});
