import type { Dispositivo } from './referencias/lei';

type UmaReferencia = { dispositivos: Record<string, Dispositivo> };
/** Referências por prefixo de lei: `cf`, `8112`, `8429`, `14133`, `9784`, `5172` e `dl200`. */
export type Referencias = Record<string, UmaReferencia>;

function ehUmaSo(ref: UmaReferencia | Referencias): ref is UmaReferencia {
  return typeof (ref as UmaReferencia).dispositivos === 'object' && !('cf' in ref);
}

/**
 * `8429:art9.caput` busca na referência `8429`; chave sem prefixo é da Constituição (`cf`),
 * ou da referência única, quando só uma é passada.
 */
function acharDispositivo(
  chave: string,
  ref: UmaReferencia | Referencias,
): Dispositivo | 'leiDesconhecida' | undefined {
  const i = chave.indexOf(':');
  const prefixo = i < 0 ? 'cf' : chave.slice(0, i);
  const resto = i < 0 ? chave : chave.slice(i + 1);
  if (ehUmaSo(ref)) return i < 0 || prefixo === 'cf' ? ref.dispositivos[resto] : 'leiDesconhecida';
  const lei = ref[prefixo];
  return lei ? lei.dispositivos[resto] : 'leiDesconhecida';
}

/** Minúsculas, aspas retas, "§1º" como "§ 1º", espaços simples e sem pontuação no fim. */
export function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .replace(/[“”„‟]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/§\s*/g, '§ ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[\s.;:,]+$/, '');
}

const CAMPOS_COM_TEXTO = ['enunciado', 'contexto', 'afirmacao', 'explicacao', 'armadilha', 'dica', 'texto', 'trechos'];
const CITACAO = /["“]([^"“”]+)["”]/g;
const PALAVRAS_PARA_CONFERIR = 4;

function textoDe(valor: unknown): string {
  if (typeof valor === 'string') return valor;
  if (Array.isArray(valor)) return valor.filter((v) => typeof v === 'string').join(' ');
  return '';
}

/** Marcas da base que não apontam para texto de lei: `doutrina:<tema>` e `jurisprudencia:<tema>`. */
const MARCAS_SEM_LEI = ['doutrina', 'jurisprudencia'];

/**
 * Confere uma questão de Direito contra o texto oficial da lei guardado no repositório
 * (docs/superpowers/specs/2026-12-09-constitucional-design.md, seção 5.3).
 * Recebe a questão como está no rascunho em JSON, com `base` e, se for o caso, `literal`.
 */
export function conferirQuestao(q: Record<string, unknown>, ref: UmaReferencia | Referencias, onde: string): string[] {
  const problemas: string[] = [];
  const diga = (msg: string) => problemas.push(`${onde}: ${msg}`);

  const base = Array.isArray(q.base) ? (q.base as unknown[]).filter((b): b is string => typeof b === 'string') : [];
  if (!base.length) {
    diga('sem base (as chaves dos dispositivos da lei em que a questão se apoia)');
    return problemas;
  }
  const leis: string[] = [];
  for (const chave of base) {
    // Questão de doutrina ou de jurisprudência: não há texto de lei para conferir. Vai para a lista
    // do fundador (doc 21).
    const marca = MARCAS_SEM_LEI.find((m) => chave.startsWith(`${m}:`));
    if (marca) {
      if (!chave.slice(marca.length + 1).trim()) diga(`a base cita ${chave}: ${marca} sem tema`);
      continue;
    }
    const d = acharDispositivo(chave, ref);
    if (d === 'leiDesconhecida') diga(`a base cita ${chave}, de uma lei desconhecida`);
    else if (!d) diga(`a base cita ${chave}, que não está na referência`);
    else if (d.situacao === 'revogado') diga(`${chave} está revogado`);
    else if (d.situacao === 'decisaoJudicial')
      diga(`${chave} foi alterado por decisão judicial; precisa de decisão do fundador`);
    else leis.push(normalizar(d.texto));
  }
  if (problemas.length) return problemas;
  const estaNaLei = (trecho: string) => leis.some((lei) => lei.includes(normalizar(trecho)));

  if (q.tipo === 'lacunaLei' && typeof q.texto === 'string' && Array.isArray(q.opcoes)) {
    const preencher = (opcao: unknown) => (q.texto as string).replace('___', String(opcao));
    (q.opcoes as unknown[]).forEach((opcao, i) => {
      const reproduz = estaNaLei(preencher(opcao));
      if (i === q.correta && !reproduz) diga(`a lacuna preenchida com "${opcao}" não reproduz a lei`);
      if (i !== q.correta && reproduz) diga(`a opção errada "${opcao}" também reproduz a lei`);
    });
  }

  for (const campo of CAMPOS_COM_TEXTO) {
    for (const [, citacao] of textoDe(q[campo]).matchAll(CITACAO)) {
      if (citacao.trim().split(/\s+/).length < PALAVRAS_PARA_CONFERIR) continue;
      if (!estaNaLei(citacao)) diga(`a citação "${citacao}" (${campo}) não está na lei`);
    }
  }

  if (q.tipo === 'certoErradoCorrige' && q.literal === true && Array.isArray(q.trechos)) {
    const trechos = [...(q.trechos as string[])];
    const montar = (correcao: unknown) => {
      const t = [...trechos];
      t[q.errado as number] = String(correcao);
      return t.join(' ');
    };
    if (typeof q.errado === 'number' && Array.isArray(q.correcoes) && typeof q.correcao === 'number') {
      trechos[q.errado] = String(q.correcoes[q.correcao]);
      q.correcoes.forEach((c, i) => {
        if (i !== q.correcao && estaNaLei(montar(c))) diga(`a correção errada "${c}" também reproduz a lei`);
      });
    }
    const frase = trechos.join(' ');
    if (!estaNaLei(frase)) diga(`a frase com a correção aplicada não reproduz a lei: "${frase}"`);
  }

  return problemas;
}
