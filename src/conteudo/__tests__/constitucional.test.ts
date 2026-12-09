import { readdirSync, readFileSync } from 'fs';
import path from 'path';

import { conferirQuestao } from '../conferencia';
import { carregarRascunho } from '../rascunho';
import referencia from '../referencias/constituicao.json';
import type { Referencia } from '../referencias/lei';

/**
 * Cada questão de Direito Constitucional (rascunhos dc-*) conferida contra o texto oficial da
 * Constituição guardado em referencias/constituicao.json (doc 19 e spec de 2026-12-09).
 */
const pasta = path.join(__dirname, '..', 'rascunhos');
const arquivos = readdirSync(pasta).filter((a) => /^dc-.*\.json$/.test(a));

type Rascunho = {
  id: string;
  partes: { questoes: Record<string, unknown>[] }[];
  farol: Record<string, unknown>[];
};

describe('rascunhos de Direito Constitucional', () => {
  it('existe o rascunho de Direitos e garantias individuais', () => {
    expect(arquivos).toContain('dc-direitos-individuais.json');
  });

  it.each(arquivos)('%s: toda questão bate com a letra da Constituição', (arquivo) => {
    const r = JSON.parse(readFileSync(path.join(pasta, arquivo), 'utf8')) as Rascunho;
    const problemas = [
      ...r.partes.flatMap((p, i) =>
        p.questoes.flatMap((q, j) => conferirQuestao(q, referencia as Referencia, `${r.id} p${i + 1}-${j + 1}`)),
      ),
      ...r.farol.flatMap((q, j) => conferirQuestao(q, referencia as Referencia, `${r.id} farol-${j + 1}`)),
    ];
    expect(problemas).toEqual([]);
  });

  it.each(arquivos)('%s: passa no validador dos módulos', (arquivo) => {
    expect(() => carregarRascunho(JSON.parse(readFileSync(path.join(pasta, arquivo), 'utf8')))).not.toThrow();
  });
});
