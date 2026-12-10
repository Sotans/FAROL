/**
 * Funções para ler a lei do jeito que a API do Senado (normas.leg.br) a entrega.
 * Usadas pelo script `scripts/extrair-constituicao.mts` e pela conferência das questões.
 * Só sintaxe que o Node consegue apagar (sem enum, sem namespace): o script roda direto no Node.
 */

export type Versao = { legislationDate: string; legislationType: string; text?: string };
export type Situacao = 'vigente' | 'revogado' | 'decisaoJudicial';
export type Dispositivo = { texto: string; situacao: Situacao };
export type Referencia = {
  fonte: string;
  extraidoEm: string;
  ultimaEmenda: number;
  dispositivos: Record<string, Dispositivo>;
};

/** Referência de uma lei ordinária lida da Câmara: `atualizadoAte` é a lei mais recente citada nas notas. */
export type ReferenciaDeLei = {
  fonte: string;
  extraidoEm: string;
  atualizadoAte: string;
  dispositivos: Record<string, Dispositivo>;
};

const ROMANOS: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100 };

function deRomano(r: string): number {
  let total = 0;
  for (let i = 0; i < r.length; i++) {
    const v = ROMANOS[r[i]];
    const prox = ROMANOS[r[i + 1]] ?? 0;
    total += v < prox ? -v : v;
  }
  return total;
}

const ROMANO = /^[IVXLC]+$/;
const LETRA = /^[a-z]$/;

/**
 * Chave da referência → final do identificador do Senado.
 * `art5.XI` → `art5_cpt_inc11`; `art37.p6` → `art37_par6`; `art4.pu` → `art4_par1u`;
 * `art37.XVI.a` → `art37_cpt_inc16_ali1`; `art41.p1.II` → `art41_par1_inc2`.
 */
export function chaveParaUrn(chave: string): string {
  const partes = chave.split('.');
  const artigo = partes[0];
  if (!/^art\d+[A-Z]?$/.test(artigo) || partes.length < 2) throw new Error(`Chave fora do formato: ${chave}`);
  const [segunda, ...resto] = partes.slice(1);
  let urn = artigo;
  let restante = resto;
  if (segunda === 'caput') urn += '_cpt';
  else if (segunda === 'pu') urn += '_par1u';
  else if (/^p\d+$/.test(segunda)) urn += `_par${segunda.slice(1)}`;
  else if (ROMANO.test(segunda)) {
    urn += '_cpt';
    restante = [segunda, ...resto];
  } else throw new Error(`Chave fora do formato: ${chave}`);
  for (const p of restante) {
    if (ROMANO.test(p)) urn += `_inc${deRomano(p)}`;
    else if (LETRA.test(p)) urn += `_ali${p.charCodeAt(0) - 96}`;
    else throw new Error(`Chave fora do formato: ${chave}`);
  }
  return urn;
}

const REVOGACAO = new Set(['Repeal_Version', 'Suppression_Version', 'Suppression_By_Moviment_Version']);

/** A versão mais recente de um dispositivo e se ele está em vigor, revogado ou mudado por decisão judicial. */
export function versaoVigente(versoes: Versao | Versao[]): { texto: string; situacao: Situacao; data: string } {
  const lista = Array.isArray(versoes) ? versoes : [versoes];
  const ultima = [...lista].sort((a, b) => a.legislationDate.localeCompare(b.legislationDate)).at(-1);
  if (!ultima) throw new Error('Dispositivo sem versões');
  // O tipo pode vir combinado: "Text_Change_Version, Court_Decision_Version".
  const tipos = ultima.legislationType.split(',').map((t) => t.trim());
  const situacao: Situacao = tipos.some((t) => REVOGACAO.has(t))
    ? 'revogado'
    : tipos.includes('Court_Decision_Version')
      ? 'decisaoJudicial'
      : 'vigente';
  return { texto: limparTexto(ultima.text ?? ''), situacao, data: ultima.legislationDate };
}

/** Tira as notas de redação ("Redação dada por…", "Incluído pela…", "Vide…") e o rodapé da página. */
export function limparTexto(texto: string): string {
  return texto
    .replace(/<[^>]+>/g, '')
    .replace(/Proposições em tramitação/g, '')
    .replace(/\((?:Redação dada|Incluíd[oa]|Acrescentad[oa]|Revogad[oa]|Vide|Regulamento|Renumerad[oa])[^)]*\)/g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s+([;:,.])/g, '$1')
    .trim();
}
