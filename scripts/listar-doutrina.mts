/**
 * Regrava docs/21-doutrina-para-revisar.md com todas as questões de doutrina e de jurisprudência dos
 * rascunhos de Direito Administrativo (base com chave `doutrina:<tema>` ou `jurisprudencia:<tema>`).
 * As de jurisprudência ficam numa seção "Jurisprudência" no fim de cada módulo. Essas questões não passam pela
 * conferência contra a letra da lei; o fundador confere cada uma por esta lista.
 *
 *   node scripts/listar-doutrina.mts
 *
 * O teste `administrativo.test.ts` reprova questão de doutrina que não esteja aqui.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

type Questao = {
  tipo: string;
  base: string[];
  enunciado?: string;
  contexto?: string;
  afirmacao?: string;
  texto?: string;
  opcoes?: string[];
  correta?: number;
  certo?: boolean;
  colunas?: string[];
  itens?: { texto: string; coluna: number }[];
  explicacao: string;
};
type Rascunho = { id: string; nome: string; partes: { nome: string; questoes: Questao[] }[]; farol: Questao[] };

const pasta = new URL('../src/conteudo/rascunhos/', import.meta.url);
const saida = new URL('../docs/21-doutrina-para-revisar.md', import.meta.url);

function pergunta(q: Questao): string {
  return [q.contexto, q.enunciado, q.afirmacao, q.texto].filter(Boolean).join(' ');
}

function resposta(q: Questao): string {
  if (q.tipo === 'certoErrado') return q.certo ? 'Certo' : 'Errado';
  if (q.tipo === 'classificar' && q.itens && q.colunas)
    return q.itens.map((i) => `${i.texto} → ${q.colunas![i.coluna]}`).join('; ');
  if (q.opcoes && typeof q.correta === 'number') return q.opcoes[q.correta];
  return '(ver rascunho)';
}

const linhas: string[] = [
  '# Questões de doutrina e jurisprudência para revisar',
  '',
  'Gerado por `node scripts/listar-doutrina.mts`; não edite à mão. Estas questões têm na base uma chave `doutrina:<tema>` ou `jurisprudencia:<tema>` e não passam pela conferência contra a letra da lei (cada módulo tem seu desenho em `docs/superpowers/specs/`; a regra das duas camadas vem de `2026-12-10-atos-administrativos-design.md`). Cada uma precisa da conferência do fundador antes de o módulo sair de "em revisão".',
];

let total = 0;
for (const arquivo of readdirSync(pasta)
  .filter((a) => /^da-.*\.json$/.test(a))
  .sort()) {
  const r = JSON.parse(readFileSync(new URL(arquivo, pasta), 'utf8')) as Rascunho;
  const grupos: [string, [string, Questao][]][] = [
    ...r.partes.map((p, i): [string, [string, Questao][]] => [
      `Parte ${i + 1}: ${p.nome}`,
      p.questoes.map((q, j): [string, Questao] => [`${r.id} p${i + 1}-${j + 1}`, q]),
    ]),
    ['Farol', r.farol.map((q, j): [string, Questao] => [`${r.id} farol-${j + 1}`, q])],
  ];
  const temMarca = (q: Questao, marca: string) => q.base.some((b) => b.startsWith(`${marca}:`));
  // Questão com jurisprudência vai para a seção própria, mesmo se também citar doutrina.
  const deDoutrina = grupos
    .map(([nome, qs]): [string, [string, Questao][]] => [
      nome,
      qs.filter(([, q]) => temMarca(q, 'doutrina') && !temMarca(q, 'jurisprudencia')),
    ])
    .filter(([, qs]) => qs.length);
  const deJurisprudencia = grupos.flatMap(([, qs]) => qs.filter(([, q]) => temMarca(q, 'jurisprudencia')));
  if (deJurisprudencia.length) deDoutrina.push(['Jurisprudência', deJurisprudencia]);
  if (!deDoutrina.length) continue;
  linhas.push('', `## ${r.nome} (\`${r.id}\`)`);
  for (const [nome, qs] of deDoutrina) {
    linhas.push('', `### ${nome}`);
    for (const [onde, q] of qs) {
      total += 1;
      const temas = q.base.filter((b) => /^(doutrina|jurisprudencia):/.test(b)).map((b) => b.replace(/^[a-z]+:/, ''));
      linhas.push(
        '',
        `- [ ] \`${onde}\` (${temas.join(', ')}): ${pergunta(q)}`,
        `  - Resposta: ${resposta(q)}`,
        `  - Explicação: ${q.explicacao}`,
      );
    }
  }
}
linhas.push('');
writeFileSync(saida, linhas.join('\n'));
console.log(`${total} questões de doutrina e jurisprudência em docs/21-doutrina-para-revisar.md`);
