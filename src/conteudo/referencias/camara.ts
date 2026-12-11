/**
 * Funções para ler o texto atualizado de uma lei na página "norma atualizada" da Câmara
 * (www2.camara.leg.br/legin/...normaatualizada-pl.html). Usadas por `scripts/extrair-lei.mts`.
 * Só sintaxe que o Node consegue apagar: o script roda direto no Node.
 */
import type { Dispositivo, Situacao } from './lei';

export type LeiDaCamara = '8112' | '8429' | '14133' | '9784' | '5172' | 'dl200';

/**
 * Decisões do STF que a página da Câmara não anota. Forçam `decisaoJudicial`: o dispositivo não
 * serve de base de questão até o fundador decidir. Lista escrita à mão; conferir no doc 20.
 */
export const DECISOES_CONHECIDAS: Record<LeiDaCamara, Record<string, string>> = {
  '8112': {
    'art20.caput':
      'Prazo de 24 meses superado: estágio e estabilidade em três anos (CF, art. 41, EC 19/1998; STF e STJ)',
    'art21.caput': 'Estabilidade em dois anos superada: são três anos (CF, art. 41, EC 19/1998)',
  },
  '8429': {
    'art1.p8': 'ADI 7236 (liminar de 27/12/2022): conferir com o fundador',
    'art12.p1': 'ADI 7236 (liminar de 27/12/2022): conferir com o fundador',
    'art12.p10': 'ADI 7236 (liminar de 27/12/2022): conferir com o fundador',
    'art17B.p3': 'ADI 7236 (liminar de 27/12/2022): conferir com o fundador',
    'art21.p4': 'ADI 7236 (liminar de 27/12/2022): conferir com o fundador',
    'art23C.caput': 'ADI 7236 (liminar de 27/12/2022): conferir com o fundador',
  },
  '14133': {},
  '9784': {},
  '5172': {},
  dl200: {
    'art5.II':
      'Superado pela CF, art. 37, XIX (EC 19/1998), e pela Lei 13.303/2016: a lei autoriza a criação, e o capital pode ser de qualquer ente',
    'art5.III': 'Superado pela CF, art. 37, XIX (EC 19/1998), e pela Lei 13.303/2016: a lei autoriza a criação',
  },
};

const ENTIDADES: Record<string, string> = { nbsp: ' ', amp: '&', quot: '"', lt: '<', gt: '>', ordm: 'º', sect: '§' };

function decodificar(texto: string): string {
  return texto
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (inteira, nome: string) => ENTIDADES[nome.toLowerCase()] ?? inteira);
}

function espacos(texto: string): string {
  return texto
    .replace(/\s+/g, ' ')
    .replace(/\s+([;:,.])/g, '$1')
    .trim();
}

/** Parágrafos da página como texto puro, na ordem. */
function paragrafos(html: string): string[] {
  return html
    .split(/<\/p>/i)
    .map((trecho) => espacos(decodificar(trecho.replace(/<[^>]+>/g, ' '))))
    .filter(Boolean);
}

const ARTIGO = /^Art\.\s*(\d+)\s*[º°o]?\s*(?:-\s*([A-Z]))?\s*\.?\s*(.*)$/;
const PARAGRAFO = /^§\s*(\d+)\s*[º°o]?\s*(?:-\s*([A-Z]))?\s*\.?\s*(.*)$/;
const PARAGRAFO_UNICO = /^Parágrafo único\s*\.?\s*(.*)$/i;
const INCISO = /^([IVXLC]+)\s*[-–—]\s*(.*)$/;
const ALINEA = /^([a-z])\)\s*(.*)$/;

/** Chave do dispositivo → texto bruto, com as notas da Câmara. Guarda a primeira ocorrência. */
export function dispositivosDaPagina(html: string): Record<string, string> {
  const saida: Record<string, string> = {};
  let artigo = '';
  let paragrafo = '';
  let inciso = '';
  const guardar = (chave: string, texto: string) => {
    if (!(chave in saida)) saida[chave] = texto;
  };
  for (const linha of paragrafos(html)) {
    let m: RegExpMatchArray | null;
    if ((m = linha.match(ARTIGO))) {
      artigo = `art${m[1]}${m[2] ?? ''}`;
      paragrafo = '';
      inciso = '';
      guardar(`${artigo}.caput`, m[3]);
    } else if (!artigo) continue;
    else if ((m = linha.match(PARAGRAFO_UNICO))) {
      paragrafo = 'pu';
      inciso = '';
      guardar(`${artigo}.pu`, m[1]);
    } else if ((m = linha.match(PARAGRAFO))) {
      paragrafo = `p${m[1]}${m[2] ?? ''}`;
      inciso = '';
      guardar(`${artigo}.${paragrafo}`, m[3]);
    } else if ((m = linha.match(INCISO))) {
      inciso = [artigo, paragrafo, m[1]].filter(Boolean).join('.');
      guardar(inciso, m[2]);
    } else if ((m = linha.match(ALINEA))) {
      if (inciso || paragrafo) guardar(`${inciso || `${artigo}.${paragrafo}`}.${m[1]}`, m[2]);
      else console.warn(`atenção: alínea ${m[1]}) do ${artigo} sem inciso nem parágrafo acima; ficou de fora`);
    }
  }
  return saida;
}

const NOTA =
  /\([^()]*?(?:redação dada|acrescid|incluíd|revogad|renumerad|vide\b|vetad|alterad|inconstitucional|suspens|transformad)[^()]*\)/gi;

function notas(bruto: string): string[] {
  return bruto.match(NOTA) ?? [];
}

/** Situação de um dispositivo pelas notas da Câmara. "Vide" só conta como decisão se cita ADI, ADC, ADO ou ADPF. */
export function situacaoPelasNotas(bruto: string): Situacao {
  const n = notas(bruto);
  if (n.some((x) => /revogad[oa]|vetad[oa]/i.test(x))) return 'revogado';
  if (n.some((x) => /\bAD(?:I|C|O|PF)s?\b|suspens|inconstitucional/i.test(x))) return 'decisaoJudicial';
  return 'vigente';
}

/** O texto do dispositivo sem as notas de redação, acréscimo, revogação e "Vide". */
export function textoSemNotas(bruto: string): string {
  return espacos(bruto.replace(NOTA, ' '));
}

export function lerDispositivo(lei: LeiDaCamara, chave: string, bruto: string): Dispositivo {
  const pelasNotas = situacaoPelasNotas(bruto);
  const situacao: Situacao =
    pelasNotas === 'revogado' ? 'revogado' : DECISOES_CONHECIDAS[lei][chave] ? 'decisaoJudicial' : pelasNotas;
  return { texto: textoSemNotas(bruto), situacao };
}

/** A lei de data mais recente citada na página, como "Lei nº 15.269, de 24/11/2025". */
export function atualizadoAte(html: string): string {
  const texto = paragrafos(html).join(' ');
  let melhor = '';
  let data = '';
  // Lei ordinária ou complementar; o CTN escreve a data com um algarismo ("4/9/2026", "1º/12/1967").
  for (const m of texto.matchAll(/Lei (?:Complementar )?nº ([\d.]+), de (\d{1,2})º?\/(\d{1,2})\/(\d{4})/g)) {
    const chave = `${m[4]}${m[3].padStart(2, '0')}${m[2].padStart(2, '0')}`;
    if (chave > data) {
      data = chave;
      melhor = m[0];
    }
  }
  return melhor;
}
