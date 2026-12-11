/**
 * Apoio dos testes de conteúdo: o que uma questão apresenta como certo.
 * Os testes que proíbem uma tese errada (por exemplo, "o juiz revoga o ato") olham só para isso,
 * e não para as alternativas erradas nem para a afirmação marcada como errada.
 */
type Questao = Record<string, unknown>;

const texto = (v: unknown): string[] => (typeof v === 'string' && v ? [v] : []);
const lista = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);

export function oQueEnsina(q: Questao): string[] {
  const saida = ['enunciado', 'contexto', 'explicacao', 'dica', 'armadilha'].flatMap((c) => texto(q[c]));
  const opcoes = lista(q.opcoes);
  const certa = typeof q.correta === 'number' ? opcoes[q.correta] : undefined;
  switch (q.tipo) {
    case 'certoErrado':
      if (q.certo === true) saida.push(...texto(q.afirmacao));
      break;
    case 'lacunaLei':
      if (certa) saida.push(String(q.texto).replace('___', certa));
      break;
    case 'certoErradoCorrige': {
      const trechos = lista(q.trechos);
      const correcao = lista(q.correcoes)[Number(q.correcao)];
      if (correcao !== undefined) trechos[Number(q.errado)] = correcao;
      saida.push(trechos.join(' '));
      break;
    }
    case 'classificar': {
      const colunas = lista(q.colunas);
      const itens = Array.isArray(q.itens) ? (q.itens as { texto: string; coluna: number }[]) : [];
      saida.push(...itens.map((i) => `${colunas[i.coluna]}: ${i.texto}`));
      break;
    }
    default:
      if (certa) saida.push(certa);
  }
  return saida;
}

/** Todo o texto que a pessoa lê numa questão, inclusive alternativas erradas, itens de classificar e pares. */
export function todoTexto(v: unknown): string[] {
  if (typeof v === 'string') return [v];
  if (Array.isArray(v)) return v.flatMap(todoTexto);
  if (v && typeof v === 'object') return Object.values(v).flatMap(todoTexto);
  return [];
}

const NEGACAO = /\b(não|nunca|nem)\b/i;

/**
 * A questão ensina a tese da regex como certa? Não conta quando a frase em que ela aparece,
 * do começo até o fim do trecho achado, tem negação ("o juiz não revoga"; "Não cabe: juiz revoga").
 */
export function ensina(q: Questao, tese: RegExp): boolean {
  const global = new RegExp(tese.source, tese.flags.includes('g') ? tese.flags : `${tese.flags}g`);
  return oQueEnsina(q).some((t) =>
    [...t.matchAll(global)].some((m) => {
      const inicio = t.lastIndexOf('.', m.index) + 1;
      return !NEGACAO.test(t.slice(inicio, m.index + m[0].length));
    }),
  );
}
